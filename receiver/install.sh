#!/bin/sh
# Run as root on the receiver VPS after copying this directory.
# Supply the same collector key to Ghost and /etc/w3ladder-receiver.env (mode 600).
# Register only its SHA-256 in ingestion_keys with relays_receipts=1 (a migration).
# DNS delegation: results.w3battle.net NS ns1.w3battle.net;
# ns1.w3battle.net A <VPS IPv4>, DNS-only. Allow inbound UDP/TCP 53.
# systemd-resolved holds 127.0.0.53:53, so a wildcard bind fails: listen on the
# public address with a drop-in, /etc/systemd/system/w3ladder-dns.service.d/listen.conf:
#   [Service]
#   ExecStart=
#   ExecStart=/usr/bin/python3 /opt/w3ladder-receiver/serve.py --listen <VPS IPv4>
# An update is this script again, then: systemctl restart w3ladder-dns
set -eu
test "$(id -u)" = 0
cd "$(dirname "$0")"
/usr/bin/python3 -c 'import sys; assert sys.version_info >= (3,12)'
test -s /etc/w3ladder-receiver.env
chmod 600 /etc/w3ladder-receiver.env
install -d -m 755 /opt/w3ladder-receiver
install -m 644 serve.py dnswire.py outbox.py ecs.py country.py country_refresh.py /opt/w3ladder-receiver/
install -m 644 w3ladder-dns.service /etc/systemd/system/
systemctl daemon-reload
systemctl enable --now w3ladder-dns.service
systemctl is-active --quiet w3ladder-dns.service
