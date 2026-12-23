"""Small authoritative DNS protocol surface; no recursion or remote lookups."""
import re
import struct
import threading
import time

from ecs import read_ecs, with_ecs


def name(value):
    return b"".join(bytes([len(p)]) + p.encode("ascii") for p in value.split(".")) + b"\0"


def question(packet):
    if len(packet) < 12 or len(packet) > 4096:
        raise ValueError("invalid DNS length")
    ident, flags, count, answers, authority, _ = struct.unpack("!6H", packet[:12])
    if flags & 0xf800 or count != 1 or answers or authority:
        raise ValueError("only one ordinary DNS question is accepted")
    labels, cursor = [], 12
    while True:
        if cursor >= len(packet):
            raise ValueError("truncated name")
        size = packet[cursor]
        cursor += 1
        if not size:
            break
        if size > 63 or cursor + size > len(packet):
            raise ValueError("compressed or invalid question")
        labels.append(packet[cursor:cursor + size].decode("ascii").lower())
        cursor += size
        if cursor - 12 > 254:
            raise ValueError("name too long")
    if cursor + 4 > len(packet):
        raise ValueError("truncated question")
    kind, cls = struct.unpack("!HH", packet[cursor:cursor+4])
    return ident, flags, ".".join(labels), kind, cls, packet[12:cursor+4]


class Authority:
    def __init__(self, zone, nameserver, countries=None):
        for host in (zone, nameserver):
            if len(host) > 200 or not re.fullmatch(r"[a-z0-9-]+(?:\.[a-z0-9-]+)+", host):
                raise ValueError("invalid DNS configuration")
        self.zone, self.nameserver = zone, nameserver
        self.countries = countries
        # Short declaration fragments (r8 d) waiting for the rest of their part,
        # keyed by game, sender, part, part count and fragment count.
        self.fragments, self.fragment_lock = {}, threading.Lock()

    def _declaration_part(self, ticket, slot, part, parts, index, count, piece):
        # Retries resend identical pieces, so attempts fill each other's gaps; the
        # first piece of an index wins. A complete part becomes the receipt its
        # long r7 name carries, on every later fragment too: the outbox dedupes,
        # and a queue failure is retried by the map's next attempt.
        now = time.time()
        key = (ticket, slot, part, parts, count)
        with self.fragment_lock:
            for stale in [k for k, (seen, _) in self.fragments.items() if seen < now - 900]:
                del self.fragments[stale]
            if key not in self.fragments and len(self.fragments) >= 4096:
                return None
            pieces = self.fragments.setdefault(key, (now, {}))[1]
            pieces.setdefault(index, piece)
            if len(pieces) < count:
                return None
            payload = "".join(pieces[i] for i in range(count))
        # Only the last part may carry fewer than 180 characters, as for r7.
        if part < parts - 1 and len(payload) != 180:
            return None
        return {"ticket": ticket, "slot": slot, "event": "declaration", "version": 7,
                "part": part, "header": str(parts), "payload": payload}

    def reply(self, packet, accept):
        ident, flags, host, kind, cls, query = question(packet)
        ecs = read_ecs(packet, 12 + len(query))

        def store(receipt):
            # Lookup only accepted report names; discard ECS bytes before queuing.
            country = self.countries.lookup(ecs[0]) if ecs and self.countries else None
            if country:
                receipt["country"] = {"code": country, "source": "dns_ecs",
                                      "observed_at": int(time.time())}
            accept(receipt)

        return with_ecs(self._reply(ident, flags, host, kind, cls, query, store), ecs)

    def _reply(self, ident, flags, host, kind, cls, query, accept):
        in_zone = host == self.zone or host.endswith("." + self.zone)
        if not in_zone or cls != 1:
            return struct.pack("!6H", ident, 0x8005 | (flags & 0x100), 1, 0, 0, 0) + query
        # Upper/lowercase DNS is equivalent. Retry suffixes are not report identity.
        # A bot ticket is 15 hex digits; a game id drawn by the map is "g" + 15 hex.
        prefix = host[:-(len(self.zone)+1)] if host != self.zone else ""
        match = re.fullmatch(r"r1-([0-3])-(s|l|w[0-3]|v)-([0-2])\.(g?[0-9a-f]{15})", prefix)
        departure = re.fullmatch(r"r2-([0-3])-(l[0-3])-([0-2])\.(g?[0-9a-f]{15})", prefix)
        statistics = re.fullmatch(r"r3-([0-3])-([0-2])-([0-2])\.([0-9a-f]{50})\.([0-9a-f]{45,50})\.(g?[0-9a-f]{15})", prefix)
        final = re.fullmatch(r"r4-([0-3])-([0-2])\.([0-9a-v]{59})\.([0-9a-v]{58})\.([0-9a-v]{58})\.(g?[0-9a-f]{15})", prefix)
        timeline = re.fullmatch(r"r5-([0-3])-([0-1])\.([0-9a-v]{14})\.([0-9a-v]{55})\.([0-9a-v]{55})\.([0-9a-v]{55})\.(g?[0-9a-f]{15})", prefix)
        timeline6 = re.fullmatch(r"r6-([0-3])-([0-1])\.([0-9a-v]{14})\.([0-9a-v]{52})\.([0-9a-v]{52})\.([0-9a-v]{52})\.(g?[0-9a-f]{15})", prefix)
        # A declaration needs a game id: sender, part, part count, attempt, 1-3 labels.
        declaration = re.fullmatch(r"r7-([0-3])-([0-3])-([1-4])-([0-2])\.((?:[0-9a-v]{60}\.){0,2}[0-9a-v]{1,60})\.(g[0-9a-f]{15})", prefix)
        # The compact c02 card: sender, index, part count, attempt, one 1-25 char piece.
        card = re.fullmatch(r"r8-([0-3])-c02-([0-9])([0-9])-([0-2])\.z([0-9a-v]{1,25})\.(g?[0-9a-f]{15})", prefix)
        # The c03 picks card of a W3Champions game (game ids only): the same grammar,
        # sent in rounds during play; its attempt field is the round.
        picks = re.fullmatch(r"r8-([0-3])-c03-([0-9])([0-9])-([0-2])\.z([0-9a-v]{1,25})\.(g[0-9a-f]{15})", prefix)
        card = card or picks
        # The same short grammar for a declaration part (kind d<part><parts>): the
        # map sends its 180-digit parts as up to 8 pieces of 25. Game ids only.
        fragment = re.fullmatch(r"r8-([0-3])-d([0-3])([1-4])-([0-9])([0-9])-([0-2])\.z([0-9a-v]{1,25})\.(g[0-9a-f]{15})", prefix)
        timeline = timeline6 or timeline
        if statistics and len(statistics[5]) != (45 if statistics[2] == "2" else 50):
            statistics = None
        if departure and departure[1] == departure[2][1]:
            departure = None
        if declaration:
            # Canonical split: only the last label of a part may be short, and only
            # the last part (part == count-1) may carry fewer than 180 characters.
            part, count, payload = int(declaration[2]), int(declaration[3]), declaration[5].replace(".", "")
            if part >= count or (part < count - 1 and len(payload) != 180):
                declaration = None
        if card and (int(card[2]) >= int(card[3]) or not 1 <= int(card[3]) <= 3
                     or (int(card[2]) < int(card[3]) - 1 and len(card[5]) != 25)):
            card = picks = None
        if fragment and (int(fragment[2]) >= int(fragment[3]) or int(fragment[4]) >= int(fragment[5])
                         or int(fragment[5]) > 8 or (int(fragment[4]) < int(fragment[5]) - 1 and len(fragment[7]) != 25)):
            fragment = None
        match = match or departure
        report = match or statistics or final or timeline or declaration or card or fragment
        # A name to time one lookup with (a player with a VPN, a check after an update):
        # answered like a report, kept nowhere.
        probe = re.fullmatch(r"r0-[0-3]-[0-9a-f]{5}", prefix)
        if report and kind in (1, 28):
            try:
                if fragment:
                    receipt = self._declaration_part(fragment[8], int(fragment[1]), int(fragment[2]), int(fragment[3]),
                                                     int(fragment[4]), int(fragment[5]), fragment[7])
                elif declaration:
                    receipt = {"ticket": declaration[6], "slot": int(declaration[1]), "event": "declaration",
                               "version": 7, "part": part, "header": declaration[3], "payload": payload}
                elif timeline:
                    receipt = {"ticket": timeline[7], "slot": int(timeline[1]), "event": "timeline",
                               "version": 6 if timeline6 else 5, "header": timeline[3], "payload": timeline[4] + timeline[5] + timeline[6]}
                elif final:
                    receipt = {"ticket": final[6], "slot": int(final[1]), "event": "final",
                               "version": 4, "payload": final[3] + final[4] + final[5]}
                elif statistics:
                    receipt = {"ticket": statistics[6], "slot": int(statistics[1]), "event": "stats",
                               "version": 3, "part": int(statistics[2]), "payload": statistics[4] + statistics[5]}
                elif card:
                    receipt = {"ticket": card[6], "slot": int(card[1]), "event": "picks" if picks else "card",
                               "version": 8, "part": int(card[2]), "parts": int(card[3]), "payload": card[5]}
                    if picks:
                        receipt["round"] = int(card[4])
                else:
                    receipt = {"ticket": match[4], "slot": int(match[1]), "event": match[2]}
                if departure and not statistics:
                    receipt["version"] = 2
                # An incomplete declaration part has no receipt yet.
                if receipt:
                    accept(receipt)
            except (OSError, RuntimeError):
                # Never acknowledge a receipt that could not be durably queued.
                return struct.pack("!6H", ident, 0x8402 | (flags & 0x100), 1, 0, 0, 0) + query
        if (report or probe) and kind in (1, 28):
            # The game stands still until Windows has given up on the name. "No such name"
            # does not end that on a PC with a VPN: Windows then asks the name servers of the
            # other network adapters too, and where the VPN blocks them it waits 11 s, for
            # every report. An address ends the search. It has to be 0.0.0.0 (:: for IPv6):
            # Windows takes it for "no address" and gives up without sending a packet, while
            # any other address costs 11 s (refused) or 21 s (no reply) of connecting.
            address = bytes(4 if kind == 1 else 16)
            rr = b"\xc0\x0c" + struct.pack("!HHIH", kind, 1, 60, len(address)) + address
            return struct.pack("!6H", ident, 0x8400 | (flags & 0x100), 1, 1, 0, 0) + query + rr
        def soa(minimum):
            return (name(self.nameserver) + name("hostmaster." + self.zone)
                    + struct.pack("!5I", 1, 3600, 600, 86400, minimum))
        if host == self.zone and kind in (2, 6):
            data = name(self.nameserver) if kind == 2 else soa(0)
            rr = name(self.zone) + struct.pack("!HHIH", kind, 1, 60, len(data)) + data
            return struct.pack("!6H", ident, 0x8400 | (flags & 0x100), 1, 1, 0, 0) + query + rr
        # QNAME-minimizing resolvers first ask about ticket.<zone>. That empty
        # nonterminal must exist, or they may never send the complete report name.
        # Declaration parents exist only below a game id, never below a bot ticket.
        parent = re.fullmatch(r"g?[0-9a-f]{15}", prefix) or re.fullmatch(
            r"(?:[0-9a-f]{50}\.)?[0-9a-f]{45,50}\.g?[0-9a-f]{15}", prefix) or re.fullmatch(
            r"(?:[0-9a-v]{59}\.)?(?:[0-9a-v]{58}\.)?[0-9a-v]{58}\.g?[0-9a-f]{15}", prefix) or re.fullmatch(
            r"(?:[0-9a-v]{14}\.)?(?:[0-9a-v]{55}\.){1,3}g?[0-9a-f]{15}", prefix) or re.fullmatch(
            r"(?:[0-9a-v]{14}\.)?(?:[0-9a-v]{52}\.){1,3}g?[0-9a-f]{15}", prefix) or re.fullmatch(
            r"(?:[0-9a-v]{60}\.){0,2}[0-9a-v]{1,60}\.g[0-9a-f]{15}", prefix) or re.fullmatch(
            r"z[0-9a-v]{1,25}\.g?[0-9a-f]{15}", prefix)
        rcode = 0 if host == self.zone or parent or report or probe else 3
        # Resolvers may remember for five minutes that a parent exists and is empty: one
        # question less in front of every further report. Nothing else is remembered.
        ttl = 300 if parent else 0
        data = soa(ttl)
        authority = name(self.zone) + struct.pack("!HHIH", 6, 1, ttl, len(data)) + data
        return struct.pack("!6H", ident, 0x8400 | (flags & 0x100) | rcode, 1, 0, 1, 0) + query + authority
