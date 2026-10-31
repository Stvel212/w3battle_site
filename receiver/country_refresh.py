"""Refresh public country ranges in the background, never sending query/client data."""
from datetime import datetime, timezone
import gzip
import hashlib
import os
from pathlib import Path
import re
import urllib.request
import csv
import zlib

from country import Countries, load_countries


def download(url):
    request = urllib.request.Request(url, headers={
        "User-Agent": "W3Ladder country-database updater (+https://w3battle.net)"})
    return urllib.request.urlopen(request, timeout=15)


def fetch_database(path, month):
    """Verify the vendor's uncompressed SHA-1 even when using its public mirror."""
    with download("https://db-ip.com/db/download/ip-to-country-lite") as response:
        page = response.read(512 * 1024).decode("utf-8")
    # Tie the digest to the CSV block for this release, never the MMDB block.
    marker = "dbip-country-lite-" + month + ".csv.gz"
    before = page.split(marker, 1)
    if len(before) != 2:
        raise ValueError("country release unavailable")
    hashes = re.findall(r"\b[0-9a-f]{40}\b", before[0])
    if not hashes:
        raise ValueError("country checksum unavailable")
    expected = hashes[-1]
    pending = path.with_suffix(path.suffix + ".pending")
    for base in ("https://download.db-ip.com/free/", "https://dbip.mirror.framasoft.org/files/"):
        try:
            with download(base + marker) as response, pending.open("wb") as out:
                total = 0
                while block := response.read(65536):
                    total += len(block)
                    if total > 32 * 1024 * 1024:
                        raise ValueError("country download too large")
                    out.write(block)
            digest = hashlib.sha1()
            with gzip.open(pending, "rb") as source:
                total = 0
                while block := source.read(65536):
                    total += len(block)
                    if total > 100 * 1024 * 1024:
                        raise ValueError("country database too large")
                    digest.update(block)
            if digest.hexdigest() != expected:
                raise ValueError("country checksum mismatch")
            countries = Countries(pending)
            os.replace(pending, path)
            return countries
        except (OSError, ValueError, EOFError, csv.Error, zlib.error):
            pending.unlink(missing_ok=True)
    raise OSError("country update unavailable")


def watch_countries(path, authority, stop):
    if not path:
        return
    path = Path(path)
    authority.countries = load_countries(path)
    if authority.countries is not None:
        print('{"country_database":"ready"}', flush=True)
    while not stop.is_set():
        now = datetime.now(timezone.utc)
        try:
            modified = datetime.fromtimestamp(path.stat().st_mtime, timezone.utc)
        except OSError:
            modified = None
        if authority.countries is None or modified is None or (modified.year, modified.month) != (now.year, now.month):
            try:
                authority.countries = fetch_database(path, now.strftime("%Y-%m"))
                print('{"country_database":"updated"}', flush=True)
            except (OSError, ValueError, EOFError, csv.Error, zlib.error):
                print('{"country_database":"refresh_unavailable"}', flush=True)
        # Existing DNS collection remains available during slow downloads/reloads.
        stop.wait(86400)
