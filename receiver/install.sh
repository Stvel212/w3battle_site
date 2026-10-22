#!/bin/sh
# Run as root on the receiver VPS after copying this directory.
# Supply the same collector key to Ghost and /etc/w3ladder-receiver.env (mode 600).
# DNS delegation: results.w3ladder.net NS ns1.w3ladder.net;
# ns1.w3ladder.net A <VPS IPv4>, DNS-only. Allow inbound UDP/TCP 53.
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
