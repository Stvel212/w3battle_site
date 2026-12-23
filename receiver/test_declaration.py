import contextlib
import http.client
import io
import collections
import json
from pathlib import Path
import socket
import random
import struct
import tempfile
import types
import unittest
from unittest import mock

import dnswire
from dnswire import Authority, name
import outbox
from outbox import Outbox
import serve
from serve import Service
from test_receiver import EMPTY, answer, query, ZONE, TICKET


GAME = "g" + TICKET
HEXA, B32 = "0123456789abcdef" * 4, "0123456789abcdefghijklmnopqrstuv" * 2
# The largest format-1 record: 267 bytes = 428 base32hex characters = 3 parts.
RECORD = ("0123456789abcdefghijklmnopqrstuv" * 14)[:428]


def declaration(record, sender=0, attempt=0, game=GAME):
    # Split like the map: 180-character parts of 60-character labels.
    parts = [record[i:i + 180] for i in range(0, len(record), 180)]
    return [f"r7-{sender}-{part}-{len(parts)}-{attempt}." + ".".join(
        chunk[i:i + 60] for i in range(0, len(chunk), 60)) + f".{game}.{ZONE}"
        for part, chunk in enumerate(parts)]


def short_declaration(record, sender=0, attempt=0, game=GAME):
    # Split like the map since 1.59 (SCOpenSend): each 180-character part as r8
    # pieces of 25 under kind d<part><parts>.
    parts = [record[i:i + 180] for i in range(0, len(record), 180)]
    return [f"r8-{sender}-d{part}{len(parts)}-{i}{(len(chunk) + 24) // 25}-{attempt}.z{chunk[i * 25:i * 25 + 25]}.{game}.{ZONE}"
            for part, chunk in enumerate(parts) for i in range((len(chunk) + 24) // 25)]


def reports(ticket):
    # One accepted name per r1..r6 grammar and its receipt.
    return {
        f"r1-3-w2-2.{ticket}": {"ticket": ticket, "slot": 3, "event": "w2"},
        f"r2-0-l1-1.{ticket}": {"ticket": ticket, "slot": 0, "event": "l1", "version": 2},
        f"r3-1-2-0.{HEXA[:50]}.{HEXA[:45]}.{ticket}": {"ticket": ticket, "slot": 1, "event": "stats",
            "version": 3, "part": 2, "payload": HEXA[:50] + HEXA[:45]},
        f"r4-2-1.{B32[:59]}.{B32[:58]}.{B32[:58]}.{ticket}": {"ticket": ticket, "slot": 2, "event": "final",
            "version": 4, "payload": B32[:59] + B32[:58] + B32[:58]},
        f"r5-3-1.{B32[:14]}.{B32[:55]}.{B32[:55]}.{B32[:55]}.{ticket}": {"ticket": ticket, "slot": 3,
            "event": "timeline", "version": 5, "header": B32[:14], "payload": B32[:55] * 3},
        f"r6-0-0.{B32[:14]}.{B32[:52]}.{B32[:52]}.{B32[:52]}.{ticket}": {"ticket": ticket, "slot": 0,
            "event": "timeline", "version": 6, "header": B32[:14], "payload": B32[:52] * 3},
    }


def rejected(ticket):
    return [f"r1-4-s-0.{ticket}", f"r1-0-s-3.{ticket}", f"r1-0-l1-0.{ticket}", f"r2-1-l1-0.{ticket}",
            f"r3-0-2-0.{HEXA[:50]}.{HEXA[:50]}.{ticket}", f"r3-0-0-0.{HEXA[:50]}.{HEXA[:45]}.{ticket}",
            f"r4-0-0.{B32[:59]}.{B32[:58]}.{B32[:57]}.{ticket}",
            f"r5-0-2.{B32[:14]}.{B32[:55]}.{B32[:55]}.{B32[:55]}.{ticket}",
            f"r6-0-0.{B32[:14]}.{B32[:55]}.{B32[:55]}.{B32[:55]}.{ticket}"]


EPOCH = 1793000000.0  # t = 0 is a whole second: dnswire stamps observed_at with int(time.time()).


def with_subnet(packet):
    # One EDNS Client Subnet option (RFC 7871), 81.2.3.0/24, as an ECS resolver sends it.
    option = struct.pack("!HHHBB", 8, 7, 1, 24, 0) + bytes([81, 2, 3])
    return packet[:10] + b"\0\1" + packet[12:] + b"\0" + struct.pack("!HHIH", 41, 1232, 0, len(option)) + option


class France:
    # A country database that places every ECS subnet in France.
    def lookup(self, network):
        return "FR"


def map_traffic(record, ecs=0, game=GAME, start=0):
    # The map (contract section 4): every sender sends every part on attempts 0, 1
    # and 2 of the 2 s poll, then its start receipt. Resolvers ask A and AAAA.
    # Only sender `ecs` (None: nobody) comes through an ECS resolver.
    questions = []
    for sender in range(4):
        for attempt in range(3):
            hosts = [*declaration(record, sender, attempt, game), f"r1-{sender}-s-{attempt}.{game}.{ZONE}"]
            for i, host in enumerate(hosts):
                for kind in (1, 28):
                    packet = query(host, kind)
                    questions.append((start + 2 * attempt + 0.03 * sender + 0.005 * i + 0.002 * (kind == 28),
                                      with_subnet(packet) if sender == ecs else packet))
    return questions


def bot(i, t):
    # Bot ticket i's start receipt, asked at t.
    return t, query(f"r1-{i % 4}-s-0.{i:015x}.{ZONE}")


def backoff(attempts):
    # The delay after a row's attempts-th failure (outbox.finish).
    return min(300, 2 ** min(attempts, 9))


class HeadOutbox(Outbox):
    """take() and finish() as at 50d94e1, before the re-arm: the reference for
    everything the re-arm must leave alone."""
    TAKE = ("SELECT id,body,attempts FROM queue WHERE done=0 AND next<=? ORDER BY CASE WHEN "
            "json_extract(body,'$.version') IN (5,6) THEN 1 ELSE 0 END,next,created,id LIMIT 1")

    def take(self):
        with self.lock:
            self.db.execute("DELETE FROM queue WHERE created<?", (outbox.time.time() - 90000,))
            return self.db.execute(self.TAKE, (outbox.time.time(),)).fetchone()

    def finish(self, key, attempts, status, body=None):
        terminal = 200 <= status < 300 or (400 <= status < 500 and status not in (401, 403, 408, 429))
        with self.lock:
            self.db.execute("UPDATE queue SET attempts=?,next=?,done=?,status=? WHERE id=? AND (? IS NULL OR body=?)",
                            (attempts + 1, outbox.time.time() + backoff(attempts + 1), int(terminal), status,
                             key, body, body))


class Outage:
    """The real serve.deliver loop and Outbox on a fake clock; t = 0 is the first
    declaration attempt and DNS questions reach the real Authority at their time.
    Each HTTPS request goes to a fake worker that opens no socket and takes 0.15 s.
    worker(t, receipt, stored) says whether it stores the receipt, and the status
    the receiver reads or the error it gets instead: TimeoutError once serve.py's
    socket timeout runs out, or RemoteDisconnected before the status line."""

    def __init__(self, questions, worker, queue=Outbox):
        self.now, self.questions = EPOCH, sorted(questions, key=lambda question: question[0])
        self.worker, self.log, self.stored = worker, [], []
        self.queue = queue(":memory:")
        self.authority = Authority(ZONE, "ns1.w3battle.net", France())

    def time(self):
        return self.now

    def advance(self, seconds):
        target = self.now + seconds
        while self.questions and EPOCH + self.questions[0][0] <= target:
            when, packet = self.questions.pop(0)
            self.now = max(self.now, EPOCH + when)
            self.authority.reply(packet, self.queue.add)
        self.now = target

    def run(self, until):
        outage = self

        class Connection:
            def __init__(self, host, port, timeout):
                self.timeout = timeout

            def request(self, method, path, body, headers):
                self.receipt = json.loads(body)

            def getresponse(self):
                stored, status = outage.worker(outage.now - EPOCH, self.receipt, outage.stored)
                outage.advance(0.15)
                if stored:
                    outage.stored.append((outage.now - EPOCH, self.receipt))
                if status is TimeoutError:
                    outage.advance(self.timeout - 0.15)
                outage.log.append((outage.now - EPOCH, self.receipt, status))
                if not isinstance(status, int):
                    raise status("no response")
                return types.SimpleNamespace(status=status, read=lambda size: b"")

            def close(self):
                pass

        stop = types.SimpleNamespace(is_set=lambda: self.now - EPOCH >= until, wait=self.advance)
        with mock.patch.object(outbox, "time", self), mock.patch.object(dnswire, "time", self), \
                mock.patch.object(serve.http.client, "HTTPSConnection", Connection), \
                contextlib.redirect_stdout(io.StringIO()):
            try:
                self.advance(0)
                serve.deliver(self.queue, "https://worker.invalid/v1/ladder/receipts", "k" * 43, stop)
            finally:
                self.queue.close()
        return self


def available(up, refuses=lambda receipt: False):
    # Down (503) until t = up, then the worker stores every receipt it does not refuse.
    def worker(t, receipt, stored):
        ok = t >= up and not refuses(receipt)
        return ok, 201 if ok else 503
    return worker


def declared(stored):
    # When each sender's declaration became complete at the worker.
    parts = {}
    for t, receipt in stored:
        if receipt["ticket"] == GAME and receipt.get("version") == 7:
            parts.setdefault((receipt["slot"], int(receipt["header"])), {}).setdefault(receipt["part"], t)
    return {slot: max(times.values()) for (slot, count), times in parts.items() if len(times) == count}


def window(stored):
    # The senders the worker counts: complete within 60 s of the first one (T0).
    done = declared(stored)
    return sorted(slot for slot, t in done.items() if t < min(done.values()) + 60)


def failing_again_after_t0(gap):
    # Down until 130 s; once a declaration is complete (T0), down again for gap s.
    def worker(t, receipt, stored):
        done = declared(stored)
        down = t < 130 or bool(done) and t < min(done.values()) + gap
        return not down, 503 if down else 201
    return worker


def losing_first_declaration(loss, gap=0):
    # Down until 130 s. The worker then stores the game's first declaration, but
    # the receiver gets `loss` instead of 201. After the next 201 it is down again
    # for gap s.
    accepted = []

    def worker(t, receipt, stored):
        if t < 130 or accepted and t < accepted[0] + gap:
            return False, 503
        if receipt.get("version") == 7 and not any(r.get("version") == 7 for _, r in stored):
            return True, loss
        accepted.append(t)
        return True, 201
    return worker


class DeclarationTest(unittest.TestCase):
    def setUp(self):
        self.authority = Authority(ZONE, "ns1.w3battle.net")

    def rcode(self, host, kind=1, events=None):
        return answer(self.authority.reply(query(host, kind), (events if events is not None else []).append))

    def assert_reports(self, ticket):
        for prefix, receipt in reports(ticket).items():
            for kind in (1, 28):
                events = []
                self.assertEqual(self.rcode(f"{prefix}.{ZONE}", kind, events), EMPTY)
                self.assertEqual(events, [receipt])
            labels = prefix.split(".")
            for start in range(len(labels)):
                for kind in ((2,) if start == 0 else (1, 2)):
                    events = []
                    self.assertEqual(self.rcode(".".join(labels[start:]) + "." + ZONE, kind, events), 0)
                    self.assertEqual(events, [])
        for prefix in rejected(ticket):
            for kind in (1, 28, 2):
                events = []
                self.assertEqual(self.rcode(f"{prefix}.{ZONE}", kind, events), 3, prefix)
                self.assertEqual(events, [])

    def test_bot_tickets_accept_and_reject_exactly_as_before(self):
        self.assert_reports(TICKET)
        # The empty parent may be remembered for five minutes, the report's own name not at all.
        for host, kind, ttl in ((f"r1-0-s-0.{TICKET}.{ZONE}", 2, 0), (f"{TICKET}.{ZONE}", 2, 300), (f"{TICKET}.{ZONE}", 1, 300)):
            packet = query(host, kind)
            soa = name("ns1.w3battle.net") + name("hostmaster." + ZONE) + struct.pack("!5I", 1, 3600, 600, 86400, ttl)
            self.assertEqual(self.authority.reply(packet, [].append),
                             struct.pack("!6H", 123, 0x8500, 1, 0, 1, 0) + packet[12:] +
                             name(ZONE) + struct.pack("!HHIH", 6, 1, ttl, len(soa)) + soa)
        # A bot ticket never carries a declaration, so those names and their
        # parents stay unknown; the bare ticket remains the only shared parent.
        for host in declaration(RECORD, game=TICKET):
            labels = host.split(".")
            for start in range(len(labels) - 4):
                for kind in (1, 28, 2):
                    events = []
                    self.assertEqual(self.rcode(".".join(labels[start:]), kind, events), 3)
                    self.assertEqual(events, [])
        for host in (f"g{TICKET[:14]}.{ZONE}", f"r1-0-s-0.g{TICKET[:14]}.{ZONE}", f"r1-0-s-0.{GAME}0.{ZONE}"):
            self.assertEqual(self.rcode(host), 3)

    def test_game_ids_reuse_every_result_grammar_and_its_dns_parents(self):
        self.assert_reports(GAME)
        events = []
        self.assertEqual(self.rcode(f"R1-0-S-0.{GAME.upper()}.{ZONE}", 1, events), EMPTY)
        self.assertEqual(events, [{"ticket": GAME, "slot": 0, "event": "s"}])

    def test_declaration_receipts_fold_case_and_deduplicate_retries(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "declaration.sqlite")
            try:
                for attempt in range(3):
                    for kind in (1, 28):
                        for host in declaration(RECORD, sender=2, attempt=attempt):
                            response = self.authority.reply(query(host.upper(), kind), q.add)
                            ident, flags, qd, an, ns, ar = struct.unpack("!6H", response[:12])
                            self.assertEqual((ident, flags & 0x40f, qd, an, ns, ar), (123, 0x400, 1, 1, 0, 0))
                            self.assertEqual(answer(response), EMPTY)
                bodies = [row[0] for row in q.db.execute("SELECT body FROM queue ORDER BY json_extract(body,'$.part')")]
                self.assertEqual(bodies, [json.dumps({"ticket": GAME, "slot": 2, "event": "declaration",
                    "version": 7, "part": part, "header": "3", "payload": RECORD[part * 180:part * 180 + 180]},
                    separators=(",", ":")) for part in range(3)])
            finally:
                q.close()

    def test_largest_declaration_fits_dns_limits_and_every_parent_exists(self):
        hosts = declaration(RECORD)
        longest = f"r7-3-3-4-2.{'v' * 60}.{'v' * 60}.{'v' * 60}.{GAME}.{ZONE}"
        self.assertEqual([len(h) for h in hosts], [231, 231, 118])
        self.assertEqual(len(longest), 231)
        self.assertLessEqual(len(name(longest)), 255)
        events = []
        for host in (*hosts, longest):
            self.assertTrue(all(len(label) <= 60 for label in host.split(".")))
            self.assertEqual(self.rcode(host, 28, events), EMPTY)
        self.assertEqual("".join(e["payload"] for e in events[:3]), RECORD)
        self.assertEqual([(e["part"], e["header"]) for e in events], [(0, "3"), (1, "3"), (2, "3"), (3, "4")])
        events = []
        for host in (*hosts, longest):
            labels = host.split(".")
            self.assertEqual(self.rcode(host, 2, events), 0)
            for start in range(1, len(labels) - 3):
                for kind in (1, 28, 2, 6, 16):
                    response = self.authority.reply(query(".".join(labels[start:]), kind), events.append)
                    self.assertEqual((response[3] & 15, struct.unpack("!H", response[6:8])[0]), (0, 0))
        self.assertEqual(events, [])
        with self.assertRaises(ValueError):
            self.authority.reply(query(f"r7-0-0-1-0.{'v' * 64}.{GAME}.{ZONE}"), events.append)

    def test_wrong_split_wrong_part_or_bot_ticket_declarations_are_rejected(self):
        full, short = "v" * 60, "v" * 8
        good = {f"r7-0-0-1-0.{short}": short, f"r7-0-0-1-0.{full}.{short}": full + short,
                f"r7-0-0-2-0.{full}.{full}.{full}": full * 3, f"r7-0-1-2-0.{short}": short}
        bad = [f"r7-0-0-2-0.{full}.{full}.{'v' * 59}", f"r7-0-0-2-0.{full}.{full}", f"r7-0-0-2-0.{short}",
               f"r7-0-0-1-0.{'v' * 59}.{full}", f"r7-0-0-1-0.{short}.{short}",
               f"r7-0-0-1-0.{full}.{full}.{full}.{short}", f"r7-0-0-1-0.{'v' * 61}", f"r7-0-0-1-0.{short}w",
               f"r7-0-1-1-0.{short}", f"r7-0-2-1-0.{short}", f"r7-0-3-3-0.{short}", f"r7-0-0-0-0.{short}",
               f"r7-0-0-5-0.{short}", f"r7-0-4-4-0.{short}", f"r7-4-0-1-0.{short}", f"r7-0-0-1-3.{short}",
               f"r7-0-0-1.{short}", "r7-0-0-1-0"]
        for prefix, payload in good.items():
            events = []
            self.assertEqual(self.rcode(f"{prefix}.{GAME}.{ZONE}", 1, events), EMPTY)
            self.assertEqual([e["payload"] for e in events], [payload])
        for prefix in bad:
            for kind in (1, 28, 2):
                events = []
                self.assertEqual(self.rcode(f"{prefix}.{GAME}.{ZONE}", kind, events), 3, prefix)
                self.assertEqual(events, [], prefix)
        for prefix in good:
            events = []
            self.assertEqual(self.rcode(f"{prefix}.{TICKET}.{ZONE}", 1, events), 3)
            self.assertEqual(events, [])

    def test_conflicting_declarations_are_kept_for_the_worker_veto(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "conflict.sqlite")
            try:
                for host in (*declaration(RECORD), *declaration(RECORD[:-1] + "0"), *declaration(RECORD, sender=1)):
                    self.authority.reply(query(host), q.add)
                rows = [json.loads(row[0]) for row in q.db.execute("SELECT body FROM queue")]
                self.assertEqual(len(rows), 7)
                self.assertEqual(sorted(r["payload"][-1] for r in rows if (r["slot"], r["part"]) == (0, 2)), ["0", "b"])
                # The same payload under another part count or part number is another row.
                for part, count in ((0, 1), (0, 2), (1, 2)):
                    self.authority.reply(query(f"r7-3-{part}-{count}-0.{'v' * 60}.{'v' * 60}.{'v' * 60}.{GAME}.{ZONE}"), q.add)
                rows = [json.loads(row[0]) for row in q.db.execute("SELECT body FROM queue")]
                self.assertEqual(sorted((r["part"], r["header"]) for r in rows if r["slot"] == 3), [(0, "1"), (0, "2"), (1, "2")])
                self.assertEqual(len(rows), 10)
            finally:
                q.close()

    def test_declarations_are_critical_receipts_not_history(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "q.sqlite", capacity=10)
            try:
                for i in range(9):
                    q.add(dict(ticket=GAME, slot=0, event="timeline", version=5, header=str(i), payload="a"))
                with self.assertRaises(RuntimeError):
                    q.add(dict(ticket=GAME, slot=0, event="timeline", version=6, header="9", payload="a"))
                q.add(dict(ticket=GAME, slot=1, event="declaration", version=7, part=0, header="1", payload="a"))
                self.assertEqual(json.loads(q.take()[1])["event"], "declaration")
                with self.assertRaises(RuntimeError):
                    q.add(dict(ticket=GAME, slot=2, event="declaration", version=7, part=0, header="1", payload="a"))
            finally:
                q.close()

    def test_game_ids_and_bot_tickets_have_separate_queue_budgets(self):
        # Custom games must never crowd bot receipts out of the queue, nor the reverse.
        # With capacity 10, 9 history rows fill the 90 % reserve and 1 critical row the rest.
        game = [f"r5-0-0.{i:014}.{B32[:55]}.{B32[:55]}.{B32[:55]}.{GAME}.{ZONE}" for i in range(10)] + [
            f"r7-{sender}-0-1-0.{B32[:8]}.{GAME}.{ZONE}" for sender in range(2)]
        bot = [f"r6-0-0.{i:014}.{B32[:52]}.{B32[:52]}.{B32[:52]}.{TICKET}.{ZONE}" for i in range(10)] + [
            f"r1-{slot}-s-0.{TICKET}.{ZONE}" for slot in range(2)]
        expected = [EMPTY] * 9 + [2, EMPTY, 2]

        def rcodes(q, hosts):
            return [answer(self.authority.reply(query(host), q.add)) for host in hosts]
        for first, second in ((game, bot), (bot, game)):
            with tempfile.TemporaryDirectory() as tmp:
                q = Outbox(Path(tmp) / "budget.sqlite", capacity=10)
                try:
                    self.assertEqual(rcodes(q, first), expected)
                    # Delivered rows still deduplicate retries for 25 h, so they keep counting.
                    while row := q.take():
                        q.finish(row[0], row[2], 200)
                    self.assertEqual(rcodes(q, first), expected)
                    self.assertEqual(rcodes(q, second), expected)
                    self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 20)
                finally:
                    q.close()

    def test_storage_failure_is_servfail_for_game_ids_and_declarations(self):
        def fail(_):
            raise RuntimeError("disk unavailable")
        for host in (f"r1-0-s-0.{GAME}.{ZONE}", *declaration(RECORD)):
            self.assertEqual(self.authority.reply(query(host), fail)[3] & 15, 2)

    def test_after_an_outage_every_senders_declaration_reaches_the_worker_together(self):
        # The worker counts the declarations it received within 60 s of the first
        # one. Down for 130 s, each row kept its own backoff (sender 0's ECS
        # refreshes restart it): sender 0 arrived at 132 s, the others at 256 s,
        # and the game was decided unconfirmed. One part, like four usual BattleTags.
        record, other = RECORD[:80], "g" + "f" * 15
        queued = [(40, query(f"r1-1-s-0.{TICKET}.{ZONE}")), (40, query(declaration(record, 1, game=other)[0]))]
        outage = Outage(map_traffic(record) + queued, available(130)).run(until=600)
        done = declared(outage.stored)
        self.assertEqual(sorted(done), [0, 1, 2, 3])
        self.assertGreaterEqual(min(done.values()), 130)
        self.assertLess(max(done.values()) - min(done.values()), 5)
        # The game's start receipts, a bot receipt and another game's declaration
        # keep their own backoff (sender 0's rows restart it on each ECS refresh).
        rows = {}
        for t, r, status in outage.log:
            if (r["ticket"], r.get("version")) != (GAME, 7) and "country" not in r:
                rows.setdefault((r["ticket"], r["slot"], r["event"]), []).append((t, status))
        self.assertEqual(len(rows), 5)
        for row, history in rows.items():
            failed = [t for t, status in history if status != 201]
            accepted = next(t for t, status in history if status == 201)
            self.assertGreater(accepted - failed[-1], min(300, 2 ** min(len(failed), 9)), row)

    def test_after_an_outage_a_bot_backlog_keeps_its_place_and_the_game_its_window(self):
        # take() orders rows as before: behind 300 bot receipts already due, the
        # re-armed declarations wait for their turn, and still reach the worker
        # inside its window.
        record = RECORD[:80]
        backlog = [(0.5 + i / 100, query(f"r1-{i % 4}-s-0.{i:015x}.{ZONE}")) for i in range(300)]
        outage = Outage(map_traffic(record) + backlog, available(130)).run(until=600)
        done = declared(outage.stored)
        self.assertEqual(window(outage.stored), [0, 1, 2, 3])
        self.assertLess(max(done.values()) - min(done.values()), 15)

    def test_a_second_outage_right_after_the_first_declaration_is_bridged_by_a_fresh_backoff(self):
        # Back at 130 s, the worker stores one complete declaration (T0), then fails
        # again for `gap` s. That acceptance gives the others a fresh backoff, tried
        # at about T0 + 0.15, 2.3, 6.5, 14.6 and 30.8 s. Their old backoff (attempts
        # 6 to 8 after the first outage) next tried them 64 to 256 s later.
        for record in (RECORD[:80], RECORD):
            for gap in (10, 25):
                outage = Outage(map_traffic(record), failing_again_after_t0(gap)).run(until=400)
                t0 = min(declared(outage.stored).values())
                self.assertTrue(any(status == 503 and r.get("version") == 7 and t > t0
                                    for t, r, status in outage.log), gap)
                self.assertEqual(window(outage.stored), [0, 1, 2, 3], (len(record), gap))
                # Only declarations restart their backoff: the rest keep theirs.
                tries = {}
                for t, r, status in outage.log:
                    if r.get("version") != 7 and t > t0:
                        tries.setdefault(json.dumps(r, sort_keys=True), []).append(t)
                self.assertTrue(any(len(history) > 1 for history in tries.values()))
                for history in tries.values():
                    self.assertTrue(all(after - before >= 8 for before, after in zip(history, history[1:])), history)

    def test_a_lost_response_to_the_first_declaration_still_brings_the_others_inside_the_window(self):
        # Back at 130 s, the worker stores the game's first declaration (T0), but
        # the receiver reads no 2xx: its 8 s timeout fires, the connection closes
        # before the status line, or a 503 follows the commit. Nothing re-armed
        # the others, so they arrived at 256 s. The same sender's start receipt is
        # the game's first accepted receipt: that re-arms them, also across a
        # second outage of 20 s after it.
        for loss, gap in ((TimeoutError, 0), (http.client.RemoteDisconnected, 0), (503, 0), (TimeoutError, 20)):
            outage = Outage(map_traffic(RECORD[:80]), losing_first_declaration(loss, gap)).run(until=400)
            first = next(r for t, r in outage.stored if r.get("version") == 7)
            self.assertEqual([status for t, r, status in outage.log if r is first], [loss])
            self.assertEqual(window(outage.stored), [0, 1, 2, 3], (loss, gap))

    def test_a_declaration_the_worker_keeps_refusing_backs_off_instead_of_looping(self):
        # The worker refuses sender 1's declaration and another game's forever.
        other = "g" + "f" * 15
        queued = [(40, query(declaration(RECORD[:80], 1, game=other)[0]))]
        outage = Outage(map_traffic(RECORD) + queued, available(130, refuses=lambda r: r.get("version") == 7 and (
            r["slot"] == 1 or r["ticket"] == other))).run(until=1500)
        done = declared(outage.stored)
        self.assertEqual(sorted(done), [0, 2, 3])
        self.assertLess(max(done.values()) - min(done.values()), 5)
        # A game with no accepted receipt keeps the plain backoff: 2, 4, 8 ... 300 s.
        tries = [t for t, r, status in outage.log if r["ticket"] == other]
        for k, (before, after) in enumerate(zip(tries, tries[1:]), 1):
            self.assertTrue(backoff(k) <= after - before < backoff(k) + 1.5, (k, before, after))
        self.assertGreaterEqual(len(tries), 12)
        # Sender 1's rows restart the plain backoff only when the worker accepts
        # a declaration of their game, or the game's first receipt.
        accepted = [(t, r) for t, r, status in outage.log if status == 201 and r["ticket"] == GAME]
        rearms = {accepted[0][0]} | {t for t, r in accepted if r.get("version") == 7}
        for part in range(3):
            tries = [t for t, r, status in outage.log
                     if (r["ticket"], r.get("version"), r["slot"], r.get("part")) == (GAME, 7, 1, part)]
            self.assertLess(len(tries), 30)
            failures = 0
            for before, after in zip(tries, tries[1:]):
                failures += 1
                if any(before < t < after for t in rearms):
                    failures = 0
                else:
                    self.assertGreaterEqual(after - before, backoff(failures), (before, after))
            # After the last re-arm: 2, 4, 8 ... 300 s again, like the other game.
            late = [after - before for before, after in zip(tries, tries[1:]) if before > max(rearms)]
            for k, gap in enumerate(late, 1):
                self.assertTrue(backoff(k) <= gap < backoff(k) + 1.5, (part, k, gap))
            self.assertGreaterEqual(len(late), 9)

    def test_bot_receipts_are_ordered_and_backed_off_exactly_as_before(self):
        # Random statuses (botdiff). take() always picks HEAD's row, and every bot
        # row gets HEAD's backoff. Without declarations, nothing differs at all.
        statuses = [201, 200, 503, 500, 429, 408, 401, 400, 409, TimeoutError, 0]
        checks = []

        class Checked(Outbox):
            def take(self):
                expected = self.db.execute(HeadOutbox.TAKE, (outbox.time.time(),)).fetchone()
                row = super().take()
                checks.append(row == expected)
                return row

            def finish(self, key, attempts, status, body=None):
                super().finish(key, attempts, status, body)
                if not key.startswith("g"):
                    row = self.db.execute("SELECT next,attempts FROM queue WHERE id=?", (key,)).fetchone()
                    checks.append(row == (outbox.time.time() + backoff(attempts + 1), attempts + 1))

        for seed in range(12):
            rng = random.Random(seed)
            traffic = [bot(rng.randrange(60), rng.uniform(0, 300)) for _ in range(120)]
            traffic += [(rng.uniform(0, 300), query(f"r1-{rng.randrange(4)}-s-0.g{rng.randrange(5):015x}.{ZONE}"))
                        for _ in range(20)]
            games = [map_traffic(rng.choice((RECORD[:80], RECORD)), None, f"g{i:015x}", rng.uniform(0, 250))
                     for i in range(4)]

            def worker(seed):
                answers = random.Random(seed + 1000)

                def answer(t, receipt, stored):
                    status = answers.choice(statuses)
                    return status in (200, 201), status
                return answer

            if seed % 2:
                logs = [Outage(traffic, worker(seed), queue).run(until=1200).log for queue in (Outbox, HeadOutbox)]
                self.assertEqual(logs[0], logs[1], seed)
            else:
                checks.clear()
                log = Outage(traffic + sum(games, []), worker(seed), Checked).run(until=1200).log
                self.assertTrue(any(r.get("version") == 7 and status == 201 for t, r, status in log))
                self.assertGreater(len(checks), 200)
                self.assertTrue(all(checks), seed)

    def test_a_declaration_that_keeps_timing_out_delays_bot_receipts_no_more_than_before(self):
        # hog2: one sender's declaration times out (8 s) forever while the rest of
        # its game is accepted, and a bot receipt arrives every 2 s.
        traffic = map_traffic(RECORD, None) + [bot(i, 1 + 2 * i) for i in range(150)]
        arrived = {f"{i:015x}": 1 + 2 * i for i in range(150)}

        def worker(t, receipt, stored):
            if (receipt["ticket"], receipt.get("version"), receipt["slot"]) == (GAME, 7, 1):
                return False, TimeoutError
            return True, 201

        def bots(queue):
            log = Outage(traffic, worker, queue).run(until=400).log
            return {r["ticket"]: t for t, r, status in log if r["ticket"] in arrived and status == 201}
        now, before = bots(Outbox), bots(HeadOutbox)
        self.assertEqual(len(now), 150)
        self.assertLessEqual(min(now.values()), min(before.values()))
        self.assertLessEqual(max(t - arrived[b] for b, t in now.items()),
                             max(t - arrived[b] for b, t in before.items()))

    def test_a_refused_declaration_costs_at_most_one_request_more_than_before(self):
        # The worker refuses every declaration of the game forever, but accepts a
        # new timeline receipt of it every 20 s for 30 minutes. A 429 backs off
        # like any other failure, and only the game's first accepted receipt
        # re-arms the declarations.
        traffic = map_traffic(RECORD, None) + [bot(i, 3 + 10 * i) for i in range(180)]
        traffic += [(10 + 20 * k, query(f"r5-{k % 4}-0.{k:014d}.{B32[:55]}.{B32[:55]}.{B32[:55]}.{GAME}.{ZONE}"))
                    for k in range(90)]
        for refusal in (503, 429, TimeoutError):
            def worker(t, receipt, stored, refusal=refusal):
                refused = (receipt["ticket"], receipt.get("version")) == (GAME, 7)
                return not refused, refusal if refused else 201

            def tries(queue):
                log = Outage(traffic, worker, queue).run(until=1900).log
                self.assertGreaterEqual(sum(r.get("version") == 5 and status == 201 for t, r, status in log), 85)
                return collections.Counter(json.dumps(r, sort_keys=True) for t, r, status in log
                                           if (r["ticket"], r.get("version")) == (GAME, 7))
            now, before = tries(Outbox), tries(HeadOutbox)
            self.assertEqual(len(now), 12)
            self.assertEqual(now.keys(), before.keys())
            for row, count in now.items():
                self.assertLessEqual(count, before[row] + 1, (refusal, row))

    def test_native_udp_tcp_queue_the_largest_declaration(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "declaration.sqlite")
            service = Service("127.0.0.1", 0, Authority(ZONE, "ns1.w3battle.net"), q)
            service.start()
            try:
                address = service.udp.server_address
                for host in declaration(RECORD):
                    packet = query(host)
                    with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_DGRAM)) as udp:
                        udp.settimeout(2)
                        udp.sendto(packet, address)
                        expected = udp.recv(4096)
                    self.assertEqual(answer(expected), EMPTY)
                    with socket.create_connection(address, timeout=2) as tcp:
                        wire = struct.pack("!H", len(packet)) + packet
                        tcp.sendall(wire[:7])
                        tcp.sendall(wire[7:])
                        received = b""
                        while len(received) < len(expected) + 2:
                            block = tcp.recv(4096)
                            self.assertTrue(block, "receiver closed the TCP reply early")
                            received += block
                        self.assertEqual(received, struct.pack("!H", len(expected)) + expected)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 3)
            finally:
                service.close()
                q.close()


class ShortDeclarationTest(unittest.TestCase):
    def setUp(self):
        self.authority = Authority(ZONE, "ns1.w3battle.net")

    def rows(self, hosts, kinds=(1, 28)):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "short.sqlite")
            try:
                for host in hosts:
                    for kind in kinds:
                        self.assertEqual(answer(self.authority.reply(query(host, kind), q.add)), EMPTY, host)
                return [json.loads(row[0]) for row in
                        q.db.execute("SELECT body FROM queue ORDER BY json_extract(body,'$.part')")]
            finally:
                q.close()

    def test_complete_pieces_become_the_long_names_receipts(self):
        # Any order, upper case and three attempts: each part is queued once, exactly
        # as its r7 name would be.
        hosts = [h.upper() for attempt in range(3) for h in short_declaration(RECORD, 2, attempt)]
        random.Random(7).shuffle(hosts)
        self.assertEqual(max(len(h) for h in hosts), len(f"r8-2-d03-77-0.z{'v' * 25}.{GAME}.{ZONE}"))
        self.assertEqual(self.rows(hosts), [{"ticket": GAME, "slot": 2, "event": "declaration", "version": 7,
            "part": part, "header": "3", "payload": RECORD[part * 180:part * 180 + 180]} for part in range(3)])

    def test_an_incomplete_part_waits_and_a_retry_fills_its_gap(self):
        first, second = short_declaration(RECORD[:80]), short_declaration(RECORD[:80], attempt=1)
        self.assertEqual(self.rows(first[:-1]), [])
        self.assertEqual([r["payload"] for r in self.rows(first[:-1] + second[-1:])], [RECORD[:80]])

    def test_malformed_pieces_and_bot_tickets_are_never_declared(self):
        piece, short = "v" * 25, "v" * 5
        bad = [f"r8-0-d11-01-0.z{piece}",  # part >= parts
               f"r8-0-d01-22-0.z{short}",  # index >= count
               f"r8-0-d01-99-0.z{short}",  # more than 8 pieces
               f"r8-0-d01-02-0.z{short}",  # a non-last piece shorter than 25
               f"r8-4-d01-01-0.z{short}", f"r8-0-d05-01-0.z{short}", f"r8-0-d01-01-3.z{short}",
               f"r8-0-d01-01-0.z{'v' * 26}", f"r8-0-d01-01-0.z{short}w"]
        for prefix in bad:
            for kind in (1, 28, 2):
                events = []
                self.assertEqual(self.authority.reply(query(f"{prefix}.{GAME}.{ZONE}", kind), events.append)[3] & 15, 3, prefix)
                self.assertEqual(events, [], prefix)
        # A complete set under a bot ticket stays unknown.
        events = []
        for host in short_declaration(RECORD[:80], game=TICKET):
            self.assertEqual(self.authority.reply(query(host), events.append)[3] & 15, 3)
        self.assertEqual(events, [])
        # A non-last part must hold 180 characters: 3 pieces declared as part 0 of 2.
        self.assertEqual(self.rows([f"r8-0-d02-{i}3-0.z{(piece, piece, short)[i]}.{GAME}.{ZONE}" for i in range(3)]), [])

    def test_pieces_answer_like_reports_and_their_parents_exist(self):
        host = short_declaration(RECORD[:80])[0]
        events = []
        self.assertEqual(self.authority.reply(query(host, 2), events.append)[3] & 15, 0)
        labels = host.split(".")
        for start in (1, 2):
            for kind in (1, 28, 2):
                self.assertEqual(self.authority.reply(query(".".join(labels[start:]), kind), events.append)[3] & 15, 0)
        self.assertEqual(events, [])

    def test_a_queue_failure_is_servfail_and_the_next_attempt_queues_the_part(self):
        def fail(_):
            raise RuntimeError("disk unavailable")
        hosts = short_declaration(RECORD[:80])
        for host in hosts[:-1]:
            self.assertEqual(answer(self.authority.reply(query(host), fail)), EMPTY)
        self.assertEqual(self.authority.reply(query(hosts[-1]), fail)[3] & 15, 2)
        events = []
        self.authority.reply(query(short_declaration(RECORD[:80], attempt=1)[0]), events.append)
        self.assertEqual([e["payload"] for e in events], [RECORD[:80]])


if __name__ == "__main__":
    unittest.main()
