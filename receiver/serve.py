"""Authoritative UDP/TCP DNS receiver; requires only Python 3.12 or newer."""
import argparse
import http.client
import json
import os
from pathlib import Path
import re
import signal
import socket
import socketserver
import sqlite3
import struct
import threading
import time
from urllib.parse import urlsplit

from dnswire import Authority
from outbox import Outbox
from country_refresh import watch_countries


class Service:
    def __init__(self, address, port, authority, queue):
        self.authority, self.queue = authority, queue
        self.rate_lock, self.rate_time, self.rate_count = threading.Lock(), 0, 0
        service = self

        class UDP(socketserver.BaseRequestHandler):
            def handle(self):
                packet, sock = self.request
                answer = service.answer(packet)
                if answer:
                    sock.sendto(answer, self.client_address)

        class TCP(socketserver.BaseRequestHandler):
            def handle(self):
                self.request.settimeout(2)
                def read(size):
                    result = b""
                    while len(result) < size:
                        block = self.request.recv(size-len(result))
                        if not block:
                            raise OSError("truncated TCP query")
                        result += block
                    return result
                try:
                    length = struct.unpack("!H", read(2))[0]
                    if not 12 <= length <= 4096:
                        return
                    answer = service.answer(read(length))
                    if answer:
                        self.request.sendall(struct.pack("!H", len(answer)) + answer)
                except OSError:
                    pass

        # One short TCP read at a time avoids unbounded connection threads.
        class QuietErrors:
            def handle_error(self, request, client_address):
                # socketserver's default handler prints the peer IP and traceback.
                print('{"receiver_request":"failed"}', flush=True)

        class UDPServer(QuietErrors, socketserver.UDPServer):
            pass

        class TCPServer(QuietErrors, socketserver.TCPServer):
            pass

        self.udp = UDPServer((address, port), UDP)
        try:
            self.tcp = TCPServer((address, self.udp.server_address[1]), TCP)
        except BaseException:
            self.udp.server_close()
            raise
        self.threads = []

    def answer(self, packet):
        with self.rate_lock:
            second = int(time.monotonic())
            if second != self.rate_time:
                self.rate_time, self.rate_count = second, 0
            self.rate_count += 1
            if self.rate_count > 200:
                return None
        try:
            return self.authority.reply(packet, self.store)
        except (ValueError, UnicodeError, sqlite3.Error, OSError):
            return None

    def store(self, data):
        try:
            self.queue.add(data)
        except sqlite3.Error as error:
            raise RuntimeError("receipt storage unavailable") from error

    def start(self):
        for server in (self.udp, self.tcp):
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            self.threads.append(thread)

    def close(self):
        for server in (self.udp, self.tcp):
            server.shutdown()
            server.server_close()
        for thread in self.threads:
            thread.join()


def deliver(queue, endpoint, key, stop):
    url = urlsplit(endpoint)
    if url.scheme != "https" or url.username or url.password or url.query or url.fragment:
        raise ValueError("collector endpoint must be HTTPS")
    while not stop.is_set():
        row = queue.take()
        if not row:
            stop.wait(0.5)
            continue
        ident, body, attempts = row
        status = 0
        connection = http.client.HTTPSConnection(url.hostname, url.port or 443, timeout=8)
        try:
            connection.request("POST", url.path, body, {
                "Authorization": "Bearer " + key, "Content-Type": "application/json"})
            response = connection.getresponse()
            status = response.status
            response.read(16385)
        except (OSError, http.client.HTTPException):
            pass
        finally:
            connection.close()
        queue.finish(ident, attempts, status, body)
        # No ticket, player identity, credential or DNS resolver address in logs.
        print(json.dumps({"delivery_status": status, "attempt": attempts+1}), flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--listen", default="0.0.0.0")
    parser.add_argument("--port", type=int, default=53)
    args = parser.parse_args()
    key = os.environ.get("W3LADDER_COLLECTOR_KEY", "")
    if not re.fullmatch(r"[A-Za-z0-9_-]{43,128}", key):
        parser.error("W3LADDER_COLLECTOR_KEY is missing or invalid")
    queue = Outbox(Path(os.environ.get("W3LADDER_OUTBOX", "/var/lib/w3ladder/outbox.sqlite")))
    authority = Authority("results.w3battle.net", "ns1.w3battle.net")
    service = Service(args.listen, args.port, authority, queue)
    stop = threading.Event()
    signal.signal(signal.SIGTERM, lambda *_: stop.set())
    service.start()
    threading.Thread(target=watch_countries,
                     args=(os.environ.get("W3LADDER_COUNTRY_DB"), authority, stop),
                     daemon=True).start()
    try:
        # systemd waits until both DNS sockets are bound before declaring success.
        notify = os.environ.get("NOTIFY_SOCKET")
        if notify:
            with socket.socket(socket.AF_UNIX, socket.SOCK_DGRAM) as notification:
                notification.sendto(b"READY=1", "\0" + notify[1:] if notify.startswith("@") else notify)
        deliver(queue, "https://api.w3battle.net/v1/ladder/receipts", key, stop)
    except KeyboardInterrupt:
        stop.set()
    finally:
        service.close()
        queue.close()
