#!/bin/sh
# Installs the uptime check on the Hetzner server (run as root from this folder).
# The webhook file /etc/w3battle-uptime.env is written by the user, not by this script.
set -eu
install -d -m 755 /opt/w3battle-uptime
install -m 755 w3battle-uptime.py /opt/w3battle-uptime/w3battle-uptime.py
install -m 644 w3battle-uptime.service w3battle-uptime.timer /etc/systemd/system/
systemctl daemon-reload
if [ -f /etc/w3battle-uptime.env ]; then
  systemctl enable --now w3battle-uptime.timer
  echo "timer enabled"
else
  echo "write /etc/w3battle-uptime.env first, then: systemctl enable --now w3battle-uptime.timer"
fi
