"""Offline DB-IP Lite lookup; no client addresses, prefixes or packets are stored."""
from bisect import bisect_right
import csv
import gzip
import ipaddress
import re
import time
import zlib
from pathlib import Path


class Countries:
    def __init__(self, path):
        self.ranges = {4: ([], [], []), 6: ([], [], [])}
        path = Path(path)
        self.loaded_at = path.stat().st_mtime
        with gzip.open(path, "rt", encoding="utf-8", newline="") as source:
            for row in csv.reader(source):
                if len(row) != 3:
                    raise ValueError("invalid country database")
                first, last = ipaddress.ip_address(row[0]), ipaddress.ip_address(row[1])
                if first.version != last.version or int(first) > int(last):
                    raise ValueError("invalid country range")
                starts, ends, codes = self.ranges[first.version]
                if starts and int(first) <= ends[-1]:
                    raise ValueError("unordered country database")
                starts.append(int(first))
                ends.append(int(last))
                codes.append(row[2] if re.fullmatch(r"[A-Z]{2}", row[2]) and row[2] != "ZZ" else None)
        if not all(self.ranges[v][0] for v in (4, 6)):
            raise ValueError("incomplete country database")

    def lookup(self, network):
        # Suppress stale estimates and non-public/unspecified prefixes. Never fall
        # back to the socket peer: that address normally belongs to a resolver.
        if time.time() - self.loaded_at > 90 * 86400 or network.prefixlen == 0:
            return None
        if not network.network_address.is_global or not network.broadcast_address.is_global:
            return None
        starts, ends, codes = self.ranges[network.version]
        first, last = int(network.network_address), int(network.broadcast_address)
        index = bisect_right(starts, first) - 1
        if index < 0 or ends[index] < first or codes[index] is None:
            return None
        code = codes[index]
        # An ECS subnet can span several DB ranges. Every address must resolve to
        # the same country; checking only its first address would invent a flag.
        while ends[index] < last:
            index += 1
            if index >= len(starts) or starts[index] != ends[index - 1] + 1 or codes[index] != code:
                return None
        return code


def load_countries(path):
    if not path:
        return None
    try:
        return Countries(path)
    except (OSError, ValueError, EOFError, csv.Error, zlib.error):
        # A broken/missing optional database must not stop result collection.
        print('{"country_database":"unavailable"}', flush=True)
        return None
