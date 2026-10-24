"""Durable, bounded delivery queue. The API also deduplicates every receipt."""
import json
import re
import sqlite3
import threading
import time


class Outbox:
    def __init__(self, path, capacity=10000):
        self.db = sqlite3.connect(path, check_same_thread=False, isolation_level=None)
        self.lock = threading.Lock()
        self.capacity = capacity
        self.db.execute("PRAGMA journal_mode=WAL")
        self.db.execute("PRAGMA synchronous=FULL")
        self.db.execute("""CREATE TABLE IF NOT EXISTS queue(
          id TEXT PRIMARY KEY, body TEXT NOT NULL, created REAL NOT NULL,
          next REAL NOT NULL, attempts INTEGER NOT NULL DEFAULT 0,
          done INTEGER NOT NULL DEFAULT 0, status INTEGER)""")

    def add(self, data):
        # Keep only wire fields and country metadata. IPs, ECS prefixes and raw
        # packets have no persistence path, even if a caller passes extra keys.
        country = data.get("country")
        data = {k: data[k] for k in ("ticket", "slot", "event", "version", "part", "header", "payload") if k in data}
        if (isinstance(country, dict) and isinstance(country.get("code"), str) and
                re.fullmatch(r"[A-Z]{2}", country["code"]) and country.get("source") == "dns_ecs" and
                type(country.get("observed_at")) is int):
            data["country"] = {k: country[k] for k in ("code", "source", "observed_at")}
        key = f"{data['ticket']}/{data['slot']}/{data['event']}"
        if data.get("version") == 3:
            # Preserve conflicting fragments for the API to reject, and dedupe
            # ordinary A/AAAA/retry requests without dropping sibling parts.
            key += f"/{data['part']}/{data['payload']}"
        elif data.get("version") == 4:
            key += f"/{data['payload']}"
        elif data.get("version") in (5, 6):
            key += f"/{data['version']}/{data['header']}/{data['payload']}"
        elif data.get("version") == 7:
            # Keep a sender's conflicting declaration parts so the API can veto the game.
            key += f"/{data['part']}/{data['header']}/{data['payload']}"
        if "country" in data:
            # A retry may be the first ECS-capable request after a non-ECS A/AAAA.
            # Deliver that enrichment even when the result itself is already sent.
            key += "/country/" + data["country"]["code"]
        now = time.time()
        with self.lock:
            # Keep delivered IDs for the ticket's lifetime, bounding disk usage too.
            self.db.execute("DELETE FROM queue WHERE created<?", (now - 90000,))
            previous = self.db.execute("SELECT body FROM queue WHERE id=?", (key,)).fetchone()
            if previous:
                # A sender may move FR -> US -> FR within one ticket. Redeliver a
                # newer observation even when this country's key was already sent.
                older = json.loads(previous[0]).get("country", {}).get("observed_at", 0)
                if "country" in data and data["country"]["observed_at"] > older:
                    self.db.execute("UPDATE queue SET body=?,next=?,attempts=0,done=0,status=NULL WHERE id=?",
                                    (json.dumps(data, separators=(",", ":")), now, key))
                return
            # Reserve capacity for start/WIN/loss receipts even during a history burst.
            limit = int(self.capacity * 0.9) if data.get("version") in (5, 6) else self.capacity
            # Game ids ("g" + 15 hex) get their own budget, so custom games never crowd
            # out bot receipts. Every bot ticket is 15 hex digits and sorts before "g".
            scope = "id>='g'" if data["ticket"].startswith("g") else "id<'g'"
            if self.db.execute(f"SELECT count(*) FROM queue WHERE {scope}").fetchone()[0] >= limit:
                raise RuntimeError("receiver queue full")
            self.db.execute("INSERT INTO queue(id,body,created,next) VALUES(?,?,?,?)",
                            (key, json.dumps(data, separators=(",", ":")), now, now))

    def take(self):
        with self.lock:
            self.db.execute("DELETE FROM queue WHERE created<?", (time.time() - 90000,))
            return self.db.execute("SELECT id,body,attempts FROM queue WHERE done=0 AND next<=? ORDER BY CASE WHEN json_extract(body,'$.version') IN (5,6) THEN 1 ELSE 0 END,next,created,id LIMIT 1",
                                   (time.time(),)).fetchone()

    def finish(self, key, attempts, status, body=None):
        terminal = 200 <= status < 300 or (400 <= status < 500 and status not in (401, 403, 408, 429))
        with self.lock:
            # An HTTP response for an older observation must not acknowledge its
            # replacement, which may have arrived while the request was in flight.
            self.db.execute("UPDATE queue SET attempts=?,next=?,done=?,status=? WHERE id=? AND (? IS NULL OR body=?)",
                            (attempts+1, time.time()+min(300, 2**min(attempts+1, 9)), int(terminal), status, key, body, body))

    def close(self):
        with self.lock:
            self.db.close()
