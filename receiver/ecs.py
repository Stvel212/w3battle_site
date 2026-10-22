"""EDNS Client Subnet parsing. Prefixes exist only for the lifetime of a query."""
import ipaddress
import struct


def _skip_name(packet, cursor):
    for _ in range(128):
        if cursor >= len(packet):
            raise ValueError("truncated DNS name")
        size = packet[cursor]
        cursor += 1
        if size == 0:
            return cursor
        if size & 0xc0 == 0xc0:
            if cursor >= len(packet):
                raise ValueError("truncated DNS pointer")
            return cursor + 1
        if size > 63 or cursor + size > len(packet):
            raise ValueError("invalid DNS name")
        cursor += size
    raise ValueError("DNS name too long")


def read_ecs(packet, question_end):
    """Return (network, response OPT) or None; malformed metadata never loses a WIN."""
    try:
        cursor, opt_seen, ecs, payload_size = question_end, False, None, 512
        count = struct.unpack_from("!H", packet, 10)[0]
        if count > 16:
            return None
        for _ in range(count):
            owner = cursor
            cursor = _skip_name(packet, cursor)
            kind, size, ttl, length = struct.unpack_from("!HHIH", packet, cursor)
            cursor += 10
            end = cursor + length
            if end > len(packet):
                return None
            if kind == 41:
                if opt_seen or packet[owner] != 0 or (ttl >> 16) & 255:
                    return None
                opt_seen, payload_size = True, max(512, min(size, 1232))
                while cursor < end:
                    if end - cursor < 4:
                        return None
                    code, length = struct.unpack_from("!HH", packet, cursor)
                    cursor += 4
                    if cursor + length > end:
                        return None
                    if code == 8:
                        if ecs is not None or length < 4:
                            return None
                        ecs = packet[cursor:cursor + length]
                    cursor += length
            cursor = end
        if cursor != len(packet) or ecs is None:
            return None
        family, source, scope = struct.unpack("!HBB", ecs[:4])
        bits = {1: 32, 2: 128}.get(family)
        if bits is None or source > bits or scope or len(ecs) != 4 + (source + 7) // 8:
            return None
        address = ecs[4:].ljust(bits // 8, b"\0")
        network = ipaddress.ip_network((ipaddress.ip_address(address), source), strict=True)
        # Answers do not depend on country. Echo the source prefix with global scope,
        # including negative answers, SOA/NS, REFUSED and SERVFAIL (RFC 7871).
        option = struct.pack("!HH", 8, len(ecs)) + ecs
        opt = b"\0" + struct.pack("!HHIH", 41, payload_size, 0, len(option)) + option
        return network, opt
    except (ValueError, struct.error, IndexError):
        return None


def with_ecs(answer, ecs):
    if ecs is None:
        return answer
    return answer[:10] + struct.pack("!H", 1) + answer[12:] + ecs[1]
