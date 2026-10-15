"""Durable, bounded delivery queue. The API also deduplicates every receipt."""
import json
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
        key = f"{data['ticket']}/{data['slot']}/{data['event']}"
        if data.get("version") == 3:
            # Preserve conflicting fragments for the API to reject, and dedupe
            # ordinary A/AAAA/retry requests without dropping sibling parts.
            key += f"/{data['part']}/{data['payload']}"
        elif data.get("version") == 4:
            key += f"/{data['payload']}"
        elif data.get("version") in (5, 6):
            key += f"/{data['version']}/{data['header']}/{data['payload']}"
        now = time.time()
        with self.lock:
            # Keep delivered IDs for the ticket's lifetime, bounding disk usage too.
            self.db.execute("DELETE FROM queue WHERE created<?", (now - 90000,))
            if self.db.execute("SELECT 1 FROM queue WHERE id=?", (key,)).fetchone():
                return
            # Reserve capacity for start/WIN/loss receipts even during a history burst.
            limit = int(self.capacity * 0.9) if data.get("version") in (5, 6) else self.capacity
            if self.db.execute("SELECT count(*) FROM queue").fetchone()[0] >= limit:
                raise RuntimeError("receiver queue full")
            self.db.execute("INSERT INTO queue(id,body,created,next) VALUES(?,?,?,?)",
                            (key, json.dumps(data, separators=(",", ":")), now, now))

    def take(self):
        with self.lock:
            self.db.execute("DELETE FROM queue WHERE created<?", (time.time() - 90000,))
            return self.db.execute("SELECT id,body,attempts FROM queue WHERE done=0 AND next<=? ORDER BY CASE WHEN json_extract(body,'$.version') IN (5,6) THEN 1 ELSE 0 END,next,created,id LIMIT 1",
                                   (time.time(),)).fetchone()

    def finish(self, key, attempts, status):
        terminal = 200 <= status < 300 or (400 <= status < 500 and status not in (401, 403, 408, 429))
        with self.lock:
            self.db.execute("UPDATE queue SET attempts=?,next=?,done=?,status=? WHERE id=?",
                            (attempts+1, time.time()+min(300, 2**min(attempts+1, 9)), int(terminal), status, key))

    def close(self):
        with self.lock:
            self.db.close()
