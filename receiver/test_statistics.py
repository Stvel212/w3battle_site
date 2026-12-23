import contextlib
import json
from pathlib import Path
import socket
import struct
import tempfile
import unittest

from dnswire import Authority
from outbox import Outbox
from serve import Service
from test_receiver import EMPTY, answer, query, ZONE, TICKET


def host(part, attempt=0, payload=None):
    data = payload or "41313943" * 12 + "0000"
    data = data[:95 if part == 2 else 100]
    return f"r3-0-{part}-{attempt}.{data[:50]}.{data[50:]}.{TICKET}.{ZONE}"


class StatisticsTest(unittest.TestCase):
    def test_single_final_bundle_and_its_dns_parents(self):
        a, events = Authority(ZONE, "ns1.w3battle.net"), []
        payload = "a" * 59 + "b" * 58 + "c" * 58
        full = f"r4-0-0.{payload[:59]}.{payload[59:117]}.{payload[117:]}.{TICKET}.{ZONE}"
        self.assertLessEqual(len(full), 253)
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "final.sqlite")
            try:
                for kind in (1, 28):
                    for attempt in range(3):
                        a.reply(query(full.replace('r4-0-0', f'r4-0-{attempt}').upper(), kind), q.add)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 1)
                self.assertEqual(json.loads(q.take()[1]), {"ticket": TICKET, "slot": 0,
                    "event": "final", "version": 4, "payload": payload})
                a.reply(query(full.replace('c' * 58, 'd' * 58)), q.add)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 2)
            finally:
                q.close()
        for start in range(5):
            response = a.reply(query('.'.join(full.split('.')[start:]), 2), events.append)
            self.assertEqual(response[3] & 15, 0)
        for bad in (full.replace('r4-0-0','r4-4-0'), full.replace('r4-0-0','r4-0-3'), full.replace('c'*58,'c'*57)):
            a.reply(query(bad), events.append)
        self.assertEqual(events, [])

    def test_parts_retries_case_and_minimization(self):
        a, events = Authority(ZONE, "ns1.w3battle.net"), []
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "stats.sqlite")
            try:
                for part in (2, 0, 1):
                    for attempt in range(3):
                        for kind in (1, 28):
                            response = a.reply(query(host(part, attempt).upper(), kind), q.add)
                            self.assertEqual(answer(response), EMPTY)
                rows = q.db.execute("SELECT body FROM queue").fetchall()
                self.assertEqual(len(rows), 3)
                parsed = [json.loads(r[0]) for r in rows]
                self.assertEqual({p["part"] for p in parsed}, {0, 1, 2})
                self.assertEqual({p["version"] for p in parsed}, {3})
                self.assertEqual(sorted(len(p["payload"]) for p in parsed), [95, 100, 100])
                a.reply(query(host(0, payload="f" * 100)), q.add)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 4)
            finally:
                q.close()
        labels = host(2).split(".")
        for start in (0, 1, 2, 3):
            response = a.reply(query(".".join(labels[start:]), 2), events.append)
            self.assertEqual(response[3] & 15, 0)
        for bad in (host(2).replace("r3-0-2-0", "r3-4-2-0"),
                    host(0).replace("r3-0-0-0", "r3-0-2-0"),
                    host(0).replace("r3-0-0-0", "r3-0-0-3")):
            a.reply(query(bad), events.append)
        self.assertEqual(events, [])

    def test_native_udp_tcp_durably_queue_the_same_statistics(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "stats.sqlite")
            service = Service("127.0.0.1", 0, Authority(ZONE, "ns1.w3battle.net"), q)
            service.start()
            try:
                address = service.udp.server_address
                bundle = f"r4-0-0.{'a'*59}.{'b'*58}.{'c'*58}.{TICKET}.{ZONE}"
                for packet in [*(query(host(part)) for part in range(3)), query(bundle)]:
                    with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_DGRAM)) as udp:
                        udp.settimeout(2)
                        udp.sendto(packet, address)
                        expected = udp.recv(4096)
                    with socket.create_connection(address, timeout=2) as tcp:
                        wire = struct.pack("!H", len(packet)) + packet
                        tcp.sendall(wire[:7])
                        tcp.sendall(wire[7:])
                        received = b""
                        while len(received) < len(expected) + 2:
                            received += tcp.recv(4096)
                        self.assertEqual(received, struct.pack("!H", len(expected)) + expected)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 4)
            finally:
                service.close()
                q.close()


if __name__ == "__main__":
    unittest.main()
