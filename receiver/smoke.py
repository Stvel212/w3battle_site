"""Exercise local UDP/TCP -> durable queue -> live API using an isolated test match."""
import argparse
import http.client
import json
import os
from pathlib import Path
import socket
import struct
import threading
import time
import uuid

from dnswire import Authority, name
from outbox import Outbox
from serve import Service, deliver


def api(path, key, data=None):
    connection = http.client.HTTPSConnection("api.w3battle.net", timeout=10)
    try:
        connection.request("POST" if data is not None else "GET", path,
                           json.dumps(data) if data is not None else None,
                           {"Authorization": "Bearer " + key, "Content-Type": "application/json"})
        response = connection.getresponse()
        body = json.loads(response.read(16385))
        if response.status not in (200, 201):
            raise RuntimeError(f"API returned {response.status}: {body.get('error', 'unknown')}")
        return body
    finally:
        connection.close()


def run(folder):
    key = os.environ["W3LADDER_COLLECTOR_KEY"]
    match_id = "receiver-smoke-" + uuid.uuid4().hex
    session = api("/v1/ladder/sessions", key, {
        "match_id": match_id, "map_name": "Survival Chaos Reforged Rank", "map_version": "1.59",
        "mode": "test", "players": [{"slot": i, "battletag": f"LadderRelayTest{i}#900001"} for i in range(4)]})
    folder.mkdir(parents=True, exist_ok=False)
    queue = Outbox(folder / "outbox.sqlite")
    service = Service("127.0.0.1", 0, Authority("results.w3battle.net", "ns1.w3battle.net"), queue)
    stop = threading.Event()
    sender = threading.Thread(target=deliver, args=(queue,
        "https://api.w3battle.net/v1/ladder/receipts", key, stop), daemon=True)
    service.start()
    sender.start()
    result = None
    try:
        for slot in range(4):
            # End before start deliberately exercises resolver reordering.
            for event in ("w0" if slot == 0 else "l", "s"):
                for retry in range(3):
                    host = f"r1-{slot}-{event}-{retry}.{session['ticket']}.results.w3battle.net"
                    query = struct.pack("!6H", 234, 256, 1, 0, 0, 0) + name(host) + struct.pack("!HH", 1, 1)
                    if retry == 1:
                        with socket.create_connection(service.tcp.server_address, timeout=3) as sock:
                            sock.sendall(struct.pack("!H", len(query)) + query)
                            length = sock.recv(2)
                            assert len(length) == 2
                            response = b""
                            while len(response) < struct.unpack("!H", length)[0]:
                                block = sock.recv(4096)
                                assert block
                                response += block
                    else:
                        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
                            sock.settimeout(3)
                            sock.sendto(query, service.udp.server_address)
                            response = sock.recv(4096)
                    flags, _, answers = struct.unpack("!3H", response[2:8])
                    assert (flags & 15, answers) == (0, 1)
        deadline = time.monotonic() + 60
        while time.monotonic() < deadline:
            match = api("/v1/matches/" + match_id, key)
            with queue.lock:
                rows = queue.db.execute("SELECT count(*),sum(done) FROM queue").fetchone()
            if match["status"] == "validated" and rows == (8, 8):
                assert match["ranked"] == 0 and match["reports_received"] == 4
                result = {"match_id": match_id, "mode": "test", "status": match["status"],
                          "reports": 4, "udp": True, "tcp": True, "public_dns": False,
                          "native_game": False, "duplicate_queries": 16}
                break
            time.sleep(1)
        assert result, "test match did not finalize"
        with queue.lock:
            rows = queue.db.execute("SELECT count(*),sum(done) FROM queue").fetchone()
        assert rows == (8, 8), rows
        # Test matches must not change even their own synthetic player records.
        url = "/v1/profiles?" + "&".join(f"battletag=LadderRelayTest{i}%23900001" for i in range(4))
        records = api(url, key)["players"]
        assert all(p["wins"] == 0 and p["losses"] == 0 for p in records)
        result["public_records_unchanged"] = True
    finally:
        stop.set()
        sender.join(30)
        assert not sender.is_alive(), "sender did not stop"
        service.close()
        queue.close()
    reopened = Outbox(folder / "outbox.sqlite")
    assert reopened.take() is None
    reopened.close()
    result["durable_completed_queue"] = True
    (folder / "result.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    run(parser.parse_args().output)
