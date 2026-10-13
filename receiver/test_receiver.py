import contextlib
import os
from pathlib import Path
import signal
import socket
import struct
import subprocess
import sys
import tempfile
import unittest

from dnswire import Authority, name, question
from outbox import Outbox
from serve import Service


ZONE = "results.w3ladder.net"
TICKET = "0123456789abcde"


def query(host, kind=1):
    return struct.pack("!6H", 123, 0x100, 1, 0, 0, 0) + name(host) + struct.pack("!HH", kind, 1)


class ReceiverTest(unittest.TestCase):
    def test_peer_departures_have_a_separate_version_and_target(self):
        a, events = Authority(ZONE, "ns1.w3ladder.net"), []
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(str(Path(tmp) / "departures.sqlite"))
            try:
                for kind in (1, 28):
                    for attempt in range(3):
                        a.reply(query(f"r2-0-l1-{attempt}.{TICKET}.{ZONE}", kind), q.add)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 1)
                self.assertIn('"version":2', q.take()[1])
                a.reply(query(f"r2-0-l2-0.{TICKET}.{ZONE}"), q.add)
                a.reply(query(f"r1-0-l-0.{TICKET}.{ZONE}"), q.add)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 3)
            finally:
                q.close()
        for prefix in ("r1-0-l1-0", "r2-0-l0-0", "r2-4-l1-0", "r2-0-w1-0", "r2-0-l1-3"):
            a.reply(query(f"{prefix}.{TICKET}.{ZONE}"), events.append)
        a.reply(query(f"r2-0-l1-0.{TICKET}.{ZONE}", 2), events.append)
        self.assertEqual(events, [])

    @unittest.skipUnless(os.name == "posix", "systemd notification and POSIX signals require Linux")
    def test_service_notifies_after_binding_and_stops_cleanly_on_sigterm(self):
        with tempfile.TemporaryDirectory() as tmp:
            address = str(Path(tmp) / "notify.sock")
            with socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM) as notification:
                notification.bind(address)
                notification.settimeout(5)
                child = subprocess.Popen([sys.executable, str(Path(__file__).with_name("serve.py")),
                    "--listen", "127.0.0.1", "--port", "0"], env={**os.environ,
                        "W3LADDER_COLLECTOR_KEY": "synthetic_local_test_key_" + "x" * 30,
                        "W3LADDER_OUTBOX": str(Path(tmp) / "queue.sqlite"), "NOTIFY_SOCKET": address},
                    stdout=subprocess.PIPE, stderr=subprocess.PIPE)
                try:
                    self.assertEqual(notification.recv(128), b"READY=1")
                    child.send_signal(signal.SIGTERM)
                    stdout, stderr = child.communicate(timeout=5)
                    self.assertEqual(child.returncode, 0, stderr.decode())
                    self.assertEqual(stdout, b"", "an empty queue sends no HTTP request")
                finally:
                    if child.poll() is None:
                        child.kill()
                        child.communicate()

    def test_protocol_and_dns_case_folding(self):
        a, events = Authority(ZONE, "ns1.w3ladder.net"), []
        for kind in (1, 28):
            response = a.reply(query(f"R1-3-W2-0.{TICKET.upper()}.{ZONE}", kind), events.append)
            ident, flags, qd, an, ns, ar = struct.unpack("!6H", response[:12])
            self.assertEqual((ident, qd, an, ns, ar), (123, 1, 0, 1, 0))
            self.assertEqual(flags & 15, 3)
            self.assertFalse(flags & 128, "not a recursive resolver")
            self.assertEqual(response[-4:], b"\0\0\0\0", "negative cache TTL is zero")
        self.assertEqual(events, [{"ticket": TICKET, "slot": 3, "event": "w2"}] * 2)
        for host in ("google.com", "r1-4-w0-0."+TICKET+"."+ZONE,
                     "r1-0-w0-9."+TICKET+"."+ZONE, "r1-0-w0-0."+TICKET+"."+ZONE+".evil"):
            a.reply(query(host), events.append)
        self.assertEqual(len(events), 2)
        for kind in (2, 6):
            self.assertEqual(struct.unpack("!6H", a.reply(query(ZONE, kind), events.append)[:12])[3], 1)
        for host in (TICKET+"."+ZONE, f"r1-0-s-0.{TICKET}.{ZONE}"):
            self.assertEqual(struct.unpack("!6H", a.reply(query(host, 2), events.append)[:12])[1] & 15, 0)
        self.assertEqual(len(events), 2, "ancestor and NS queries do not manufacture reports")
        with self.assertRaises(ValueError):
            question(b"\0" * 12 + b"\xc0\x0c")

    def test_queue_is_durable_deduplicated_and_bounded(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "outbox.sqlite"
            q = Outbox(path, capacity=1)
            data = {"ticket": TICKET, "slot": 1, "event": "l"}
            q.add(data)
            q.add(data)
            row = q.take()
            self.assertEqual(row[2], 0)
            q.close()
            q = Outbox(path, capacity=1)
            self.assertEqual(q.take(), row)
            with self.assertRaises(RuntimeError):
                q.add({**data, "slot": 2})
            q.finish(row[0], 0, 503)
            self.assertIsNone(q.take())
            self.assertEqual(q.db.execute("SELECT done,attempts FROM queue").fetchone(), (0, 1))
            q.finish(row[0], 1, 401)
            self.assertEqual(q.db.execute("SELECT done FROM queue").fetchone()[0], 0)
            q.finish(row[0], 2, 404)
            self.assertEqual(q.db.execute("SELECT done FROM queue").fetchone()[0], 1)
            q.add(data)
            self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 1)
            q.close()

    def test_storage_failure_is_servfail(self):
        def fail(_):
            raise RuntimeError("disk unavailable")
        response = Authority(ZONE, "ns1.w3ladder.net").reply(query(f"r1-0-s-0.{TICKET}.{ZONE}"), fail)
        self.assertEqual(struct.unpack("!6H", response[:12])[1] & 15, 2)

    def test_udp_and_fragmented_tcp_use_the_same_durable_queue(self):
        with tempfile.TemporaryDirectory() as tmp:
            q = Outbox(Path(tmp) / "outbox.sqlite")
            service = Service("127.0.0.1", 0, Authority(ZONE, "ns1.w3ladder.net"), q)
            service.start()
            try:
                address = service.udp.server_address
                packet = query(f"r1-0-w0-0.{TICKET}.{ZONE}")
                with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_DGRAM)) as udp:
                    udp.settimeout(2)
                    udp.sendto(packet, address)
                    expected = udp.recv(4096)
                with socket.create_connection(address, timeout=2) as tcp:
                    wire = struct.pack("!H", len(packet)) + packet
                    tcp.sendall(wire[:1])
                    tcp.sendall(wire[1:17])
                    tcp.sendall(wire[17:])
                    received = b""
                    while len(received) < len(expected)+2:
                        received += tcp.recv(4096)
                    self.assertEqual(received, struct.pack("!H", len(expected)) + expected)
                self.assertEqual(q.db.execute("SELECT count(*) FROM queue").fetchone()[0], 1)
            finally:
                service.close()
                q.close()


if __name__ == "__main__":
    unittest.main()
