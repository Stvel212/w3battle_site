#!/usr/bin/env python3
"""w3battle uptime check run by a systemd timer on the Hetzner server (stdlib only).

Probes the site and its API through Cloudflare, the ru.w3battle.net mirror and the DNS
result receiver on this server. A check that fails FAILS runs in a row is down; every
change of the set of down checks is posted to a Discord webhook, once, and posted again
on the next run until Discord accepts it. `--test` posts a test card (`--test-colors` also a down and a recovered sample);
`--check` probes once and prints the results, posting and storing nothing.
"""
import json
import os
import secrets
import socket
import struct
import sys
import time
import urllib.error
import urllib.request

UA = "w3battle-site"
SOURCE = "Hetzner"
FAILS = int(os.environ.get("W3BATTLE_UPTIME_FAILS", "3"))
STATE = os.path.join(os.environ.get("STATE_DIRECTORY", "/var/lib/w3battle-uptime"), "state.json")
DNS_SERVER = os.environ.get("W3BATTLE_UPTIME_DNS", "2.29.157.97")
ZONE = "results.w3battle.net"


def http(url, check):
    request = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return check(response.read(262144))
    except urllib.error.HTTPError as error:
        return f"HTTP {error.code}"
    except Exception as error:  # timeouts, TLS, DNS, refused
        return f"{type(error).__name__}: {str(error)[:120]}"


def page(body):
    return None if b"<html" in body[:2000].lower() else f"не та страница ({len(body)} байт)"


def matches(body):
    try:
        return None if isinstance(json.loads(body).get("matches"), list) else "в ответе нет matches"
    except ValueError:
        return f"не JSON ({len(body)} байт)"


def dns():
    # A random name in the zone: the receiver answers NXDOMAIN with its own SOA and stores nothing.
    ident = secrets.randbelow(65536)
    host = f"uptime-{secrets.token_hex(6)}.{ZONE}"
    query = struct.pack("!6H", ident, 0, 1, 0, 0, 0)
    query += b"".join(bytes([len(p)]) + p.encode() for p in host.split(".")) + b"\0" + struct.pack("!HH", 1, 1)
    error = "нет ответа"
    for _ in range(3):
        with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as sock:
            sock.settimeout(4)
            try:
                sock.sendto(query, (DNS_SERVER, 53))
                reply = sock.recv(2048)
            except OSError as failure:
                error = f"{type(failure).__name__}: {failure}"
                continue
        rid, flags, _, _, authority, _ = struct.unpack("!6H", reply[:12])
        if rid == ident and flags & 0x8000 and flags & 0xF == 3 and authority and b"hostmaster" in reply:
            return None
        error = f"странный ответ (rcode {flags & 0xF})"
    return error


CHECKS = [
    ("site", "Сайт", "w3battle.net", lambda: http("https://w3battle.net/", page)),
    ("api", "API", "w3battle.net/v1/matches", lambda: http("https://w3battle.net/v1/matches?limit=1", matches)),
    ("ru", "Зеркало", "ru.w3battle.net", lambda: http("https://ru.w3battle.net/", page)),
    ("dns", "DNS-приёмник", "results.w3battle.net, 2.29.157.97:53", dns),
]

TITLE = "🖥️ Hetzner"
RED, GREEN, ORANGE = 0xE74C3C, 0x2ECC71, 0xE67E22


def embed(heading, items, color, note=""):
    text = f"**{heading}**\n" + "\n".join(items) + (f"\n-# {note}" if note else "")
    return {"title": TITLE, "description": text[:4000], "color": color,
            "timestamp": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())}


def post(embeds, ping=False):
    # A red card mentions the Discord user whose numeric id is in W3BATTLE_UPTIME_PING.
    user = os.environ.get("W3BATTLE_UPTIME_PING", "").strip()
    user = user if user.isdigit() else ""
    hook = os.environ.get("W3BATTLE_UPTIME_WEBHOOK", "").strip()
    if not hook.startswith("https://discord.com/api/webhooks/"):
        print("W3BATTLE_UPTIME_WEBHOOK is not set", file=sys.stderr)
        return False
    payload = {"username": "w3battle uptime", "embeds": embeds, "allowed_mentions": {"parse": []}}
    if ping and user:
        payload["content"], payload["allowed_mentions"] = f"<@{user}>", {"users": [user]}
    data = json.dumps(payload).encode()
    request = urllib.request.Request(hook, data, {"User-Agent": UA, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return 200 <= response.status < 300
    except Exception as error:
        print(f"Discord: {type(error).__name__}: {str(error)[:120]}", file=sys.stderr)
        return False


def minutes(seconds):
    return f"{max(1, round(seconds / 60))} мин"


def main():
    if "--test" in sys.argv:
        # --test sends the test card; --test-colors also a sample of the down and recovered cards.
        cards = [embed("Тест мониторинга", [f"- **{name}**: `{where}`" for _, name, where, _ in CHECKS], ORANGE,
                       "Проверка раз в минуту; сообщение после 3 неудач подряд.")]
        if "--test-colors" in sys.argv:
            cards += [embed("Не отвечает (пример)", ["- **Сайт** `w3battle.net`: HTTP 522, 3 мин"], RED),
                      embed("Снова работает (пример)", ["- **Сайт** `w3battle.net`: лежал ~5 мин"], GREEN)]
        ok = post(cards, ping="--test-colors" in sys.argv)
        print("sent" if ok else "not sent")
        return 0 if ok else 1
    if "--check" in sys.argv:  # probe once and print; no state, no Discord
        results = [(f"{name} {where}", run()) for _, name, where, run in CHECKS]
        for label, error in results:
            print(("FAIL " if error else "ok   ") + label + (f": {error}" if error else ""))
        return 1 if any(error for _, error in results) else 0
    try:
        with open(STATE) as handle:
            state = json.load(handle)
    except (OSError, ValueError):
        state = {}
    fails, since, errors = state.get("fails", {}), state.get("since", {}), state.get("errors", {})
    told = set(state.get("told", []))
    now = time.time()
    for key, _, _, run in CHECKS:
        error = run()
        if error:
            fails[key] = fails.get(key, 0) + 1
            since.setdefault(key, now)
            errors[key] = error
        else:
            fails.pop(key, None)
            if key not in told:
                since.pop(key, None)
    down = {key for key, n in fails.items() if n >= FAILS}
    fell, rose = [], []
    for key, name, where, _ in CHECKS:
        if key in down and key not in told:
            fell.append(f"- **{name}** `{where}`: {errors.get(key, '')}, {minutes(now - since[key])}")
        elif key in told and key not in down:
            rose.append(f"- **{name}** `{where}`: лежал ~{minutes(now - since.get(key, now))}")
    cards = []
    if fell:
        note = "Зеркало ru проксирует сайт, так что падает вместе с ним." if {"site", "api"} & down and "ru" in down else ""
        cards.append(embed("Не отвечает", fell, RED, note))
    if rose:
        cards.append(embed("Снова работает", rose, GREEN))
    if cards and post(cards, ping=bool(fell)):
        told = down
        for key in list(since):
            if key not in fails:
                since.pop(key)
    state = {"fails": fails, "since": since, "errors": {k: v for k, v in errors.items() if k in fails},
             "told": sorted(told)}
    tmp = STATE + ".tmp"
    with open(tmp, "w") as handle:
        json.dump(state, handle)
    os.replace(tmp, STATE)
    return 0


if __name__ == "__main__":
    sys.exit(main())
