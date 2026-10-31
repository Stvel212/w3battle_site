import contextlib
import gzip
import io
import ipaddress
import json
from pathlib import Path
import socket
import struct
import tempfile
import time
import unittest
from unittest.mock import patch

from country import Countries, load_countries
from dnswire import Authority, question
from ecs import read_ecs
from outbox import Outbox
from serve import Service
from test_receiver import query, TICKET, ZONE


def opt(body, code=8):
    option = struct.pack("!HH", code, len(body)) + body
    return b"\0" + struct.pack("!HHIH", 41, 1232, 0, len(option)) + option


def ecs_query(host=None, subnet="1.2.3.0/24", kind=1, extra=None):
    net = ipaddress.ip_network(subnet)
    body = struct.pack("!HBB", 1 if net.version == 4 else 2, net.prefixlen, 0)
    body += net.network_address.packed[:(net.prefixlen + 7) // 8]
    packet = query(host or f"r1-0-s-0.{TICKET}.{ZONE}", kind)
    return packet[:10] + b"\0\1" + packet[12:] + (opt(body) if extra is None else extra)


class CountryTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "country.csv.gz"
        with gzip.open(self.path, "wt") as out:
            out.write("1.2.3.0,1.2.3.127,FR\n1.2.3.128,1.2.3.255,FR\n"
                      "1.2.4.0,1.2.4.127,FR\n1.2.4.128,1.2.4.255,DE\n"
                      "1.2.5.0,1.2.5.63,FR\n1.2.5.128,1.2.5.255,FR\n"
                      "2001:4860::,2001:4860:ffff:ffff:ffff:ffff:ffff:ffff,US\n")
        self.countries = Countries(self.path)
        self.authority = Authority(ZONE, "ns1.w3battle.net", self.countries)

    def test_lookup_requires_a_whole_public_unambiguous_subnet(self):
        for subnet, country in [("1.2.3.0/24", "FR"), ("1.2.3.64/26", "FR"),
                                ("1.2.4.0/24", None), ("1.2.5.0/24", None),
                                ("1.2.6.0/24", None), ("0.0.0.0/0", None),
                                ("10.0.0.0/24", None), ("127.0.0.0/8", None),
                                ("2001:4860:1234::/48", "US"), ("::/0", None),
                                ("fc00::/7", None)]:
            with self.subTest(subnet=subnet):
                self.assertEqual(self.countries.lookup(ipaddress.ip_network(subnet)), country)
        with patch("country.time.time", return_value=time.time() + 91 * 86400):
            self.assertIsNone(self.countries.lookup(ipaddress.ip_network("1.2.3.0/24")))

    def test_missing_or_corrupt_database_is_optional_and_does_not_log_values(self):
        with contextlib.redirect_stdout(io.StringIO()) as log:
            self.assertIsNone(load_countries(self.path.with_name("missing")))
            self.path.write_bytes(b"not gzip")
            self.assertIsNone(load_countries(self.path))
        self.assertNotIn(str(self.path), log.getvalue())
        self.assertIsNone(load_countries(None))

    def test_all_query_types_echo_ecs_with_global_scope_even_without_a_database(self):
        for subnet in ("1.2.3.0/24", "2001:4860:1234::/48", "0.0.0.0/0", "::/0"):
            for kind in (1, 28, 2, 6, 16, 43):
                for host in (ZONE, f"{TICKET}.{ZONE}", f"unknown.{ZONE}", "outside.example"):
                    packet = ecs_query(host, subnet, kind)
                    ecs = read_ecs(packet, 12 + len(question(packet)[5]))
                    for authority in (self.authority, Authority(ZONE, "ns1.w3battle.net")):
                        response = authority.reply(packet, lambda _: None)
                        self.assertEqual(struct.unpack_from("!H", response, 10)[0], 1)
                        self.assertTrue(response.endswith(ecs[1]))
        def fail(_):
            raise RuntimeError("queue unavailable")
        packet = ecs_query()
        response = self.authority.reply(packet, fail)
        self.assertEqual(struct.unpack_from("!H", response, 2)[0] & 15, 2)
        self.assertEqual(struct.unpack_from("!H", response, 10)[0], 1)

    def test_malformed_metadata_does_not_discard_results_or_invent_countries(self):
        bodies = [b"", b"\0\1\x21\0", b"\0\3\x08\0\x01",
                  b"\0\1\x18\1\x01\x02\x03", b"\0\1\x19\0\x01\x02\x03\x01",
                  b"\0\1\x18\0\x01\x02", b"\0\1\x18\0\x01\x02\x03\x04"]
        for body in bodies:
            events = []
            self.authority.reply(ecs_query(extra=opt(body)), events.append)
            self.assertEqual(len(events), 1)
            self.assertNotIn("country", events[0])
        # Unknown EDNS option, truncated TLV, duplicate ECS and duplicate OPT.
        valid = b"\0\1\x18\0\x01\x02\x03"
        twice = struct.pack("!HH", 8, len(valid)) + valid
        extras = [opt(valid, 15), b"\0" + struct.pack("!HHIH", 41, 1232, 0, 1) + b"\0",
                  b"\0" + struct.pack("!HHIH", 41, 1232, 0, len(twice)*2) + twice*2]
        for extra in extras:
            events = []
            self.authority.reply(ecs_query(extra=extra), events.append)
            self.assertNotIn("country", events[0])
        packet = ecs_query()
        duplicate = packet[:10] + b"\0\2" + packet[12:] + opt(valid)
        events = []
        self.authority.reply(duplicate, events.append)
        self.assertNotIn("country", events[0])

    def test_no_ecs_never_uses_the_resolver_and_all_report_formats_keep_sender(self):
        events = []
        self.authority.reply(query(f"r1-0-s-0.{TICKET}.{ZONE}"), events.append)
        self.assertNotIn("country", events[0])
        prefixes = ["r1-2-w0-0", "r2-2-l1-0",
                    "r3-2-0-0." + "0"*50 + "." + "0"*50,
                    "r4-2-0." + "0"*59 + "." + "0"*58 + "." + "0"*58,
                    "r5-2-0." + "0"*14 + ("." + "0"*55)*3,
                    "r6-2-0." + "0"*14 + ("." + "0"*52)*3]
        for prefix in prefixes:
            events = []
            self.authority.reply(ecs_query(f"{prefix}.{TICKET}.{ZONE}"), events.append)
            self.assertEqual(events[0]["slot"], 2)
            self.assertEqual(events[0]["country"]["code"], "FR")
            self.assertEqual(set(events[0]["country"]), {"code", "source", "observed_at"})

    def test_udp_tcp_queue_only_country_and_ecs_retry_survives_deduplication(self):
        queue = Outbox(Path(self.tmp.name) / "queue.sqlite")
        self.addCleanup(queue.close)
        service = Service("127.0.0.1", 0, self.authority, queue)
        service.start()
        try:
            address = service.udp.server_address
            plain = query(f"r1-0-s-0.{TICKET}.{ZONE}")
            with contextlib.closing(socket.socket(socket.AF_INET, socket.SOCK_DGRAM)) as udp:
                udp.settimeout(2)
                for packet in (plain, ecs_query(), ecs_query()):
                    udp.sendto(packet, address)
                    udp.recv(4096)
            packet = ecs_query()
            with socket.create_connection(address, timeout=2) as tcp:
                wire = struct.pack("!H", len(packet)) + packet
                tcp.sendall(wire[:1]); tcp.sendall(wire[1:])
                self.assertTrue(tcp.recv(4096))
            rows = queue.db.execute("SELECT body FROM queue").fetchall()
            self.assertEqual(len(rows), 2)
            records = [json.loads(row[0]) for row in rows]
            enriched = next(row for row in records if "country" in row)
            self.assertEqual(enriched["country"]["code"], "FR")
            enriched.update(ip="1.2.3.4", subnet="1.2.3.0/24", packet="raw", event="l")
            enriched["country"]["ip"] = "1.2.3.4"
            queue.add(enriched)
            stored = json.dumps(queue.db.execute("SELECT * FROM queue").fetchall())
            for private in ("1.2.3", "127.0.0.1", "subnet", '"ip"', "packet"):
                self.assertNotIn(private, stored)
            with contextlib.redirect_stdout(io.StringIO()) as log:
                service.udp.handle_error(None, ("1.2.3.4", 1234))
                service.tcp.handle_error(None, ("1.2.3.4", 1234))
            self.assertNotIn("1.2.3.4", log.getvalue())
        finally:
            service.close()

    def test_newer_same_country_observation_is_redelivered_and_old_ack_cannot_drop_it(self):
        queue = Outbox(Path(self.tmp.name) / "queue.sqlite")
        self.addCleanup(queue.close)
        def data(code, when):
            return {"ticket": TICKET, "slot": 0, "event": "s",
                    "country": {"code": code, "source": "dns_ecs", "observed_at": when}}
        first = int(time.time()) - 30
        queue.add(data("FR", first))
        key, body, attempts = queue.take()
        queue.finish(key, attempts, 201, body)
        queue.add(data("US", first + 10))
        key_us, body_us, attempts_us = queue.take()
        queue.finish(key_us, attempts_us, 201, body_us)
        queue.add(data("FR", first + 20))
        row = queue.take()
        self.assertEqual(json.loads(row[1])["country"]["observed_at"], first + 20)
        queue.add(data("FR", first + 30))
        queue.finish(row[0], row[2], 201, row[1])
        pending = queue.take()
        self.assertEqual(json.loads(pending[1])["country"]["observed_at"], first + 30)
        queue.add(data("FR", first + 5))
        self.assertEqual(queue.take(), pending)
        queue.finish(pending[0], pending[2], 200, pending[1])
        self.assertIsNone(queue.take())
