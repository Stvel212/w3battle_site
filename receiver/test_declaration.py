import contextlib
import json
from pathlib import Path
import socket
import struct
import tempfile
import unittest

from dnswire import Authority, name
from outbox import Outbox
from serve import Service
from test_receiver import query, ZONE, TICKET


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


class DeclarationTest(unittest.TestCase):
    def setUp(self):
        self.authority = Authority(ZONE, "ns1.w3ladder.net")

    def rcode(self, host, kind=1, events=None):
        return self.authority.reply(query(host, kind), (events if events is not None else []).append)[3] & 15

    def assert_reports(self, ticket):
        for prefix, receipt in reports(ticket).items():
            for kind in (1, 28):
                events = []
                self.assertEqual(self.rcode(f"{prefix}.{ZONE}", kind, events), 3)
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
        soa = name("ns1.w3ladder.net") + name("hostmaster." + ZONE) + struct.pack("!5I", 1, 3600, 600, 86400, 0)
        for host, kind, rcode in ((f"r1-0-s-0.{TICKET}.{ZONE}", 1, 3), (f"{TICKET}.{ZONE}", 2, 0)):
            packet = query(host, kind)
            self.assertEqual(self.authority.reply(packet, [].append),
                             struct.pack("!6H", 123, 0x8500 | rcode, 1, 0, 1, 0) + packet[12:] +
                             name(ZONE) + struct.pack("!HHIH", 6, 1, 0, len(soa)) + soa)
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
        self.assertEqual(self.rcode(f"R1-0-S-0.{GAME.upper()}.{ZONE}", 1, events), 3)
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
                            self.assertEqual((ident, flags & 0x40f, qd, an, ns, ar), (123, 0x403, 1, 0, 1, 0))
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
            self.assertEqual(self.rcode(host, 28, events), 3)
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
            self.assertEqual(self.rcode(f"{prefix}.{GAME}.{ZONE}", 1, events), 3)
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
        expected = [3] * 9 + [2, 3, 2]

        def rcodes(q, hosts):
            return [self.authority.reply(query(host), q.add)[3] & 15 for host in hosts]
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

    def test_native_udp_tcp_queue_the_largest_declaration(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "declaration.sqlite")
            service = Service("127.0.0.1", 0, Authority(ZONE, "ns1.w3ladder.net"), q)
            service.start()
            try:
                address = service.udp.server_address
                for host in declaration(RECORD):
                    packet = query(host)
                    with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_DGRAM)) as udp:
                        udp.settimeout(2)
                        udp.sendto(packet, address)
                        expected = udp.recv(4096)
                    self.assertEqual(expected[3] & 15, 3)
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


if __name__ == "__main__":
    unittest.main()
