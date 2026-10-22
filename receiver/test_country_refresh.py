import gzip
import hashlib
import io
from pathlib import Path
import tempfile
import unittest
import contextlib
from unittest.mock import patch, Mock

from country_refresh import fetch_database, watch_countries


class RefreshTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.path = Path(self.tmp.name) / "country.csv.gz"
        self.old = gzip.compress(b"1.2.3.0,1.2.3.255,DE\n2001:4860::,2001:4860:ffff:ffff:ffff:ffff:ffff:ffff,US\n")
        self.path.write_bytes(self.old)

    def download(self, digest, body, primary_fails=False):
        seen = []
        def fetch(url):
            seen.append(url)
            if "db/download/" in url:
                return io.BytesIO(("SHA1 " + digest + " <a href='https://download.db-ip.com/free/"
                                  "dbip-country-lite-2026-10.csv.gz'>CSV</a>").encode())
            if primary_fails and "download.db-ip.com" in url:
                raise OSError("unavailable")
            return io.BytesIO(body)
        return fetch, seen

    def test_verified_fallback_loads_atomically_without_client_data(self):
        raw = gzip.decompress(self.old).replace(b",DE", b",FR")
        packed = gzip.compress(raw)
        fetch, seen = self.download(hashlib.sha1(raw).hexdigest(), packed, primary_fails=True)
        with patch("country_refresh.download", side_effect=fetch):
            result = fetch_database(self.path, "2026-10")
        self.assertEqual(self.path.read_bytes(), packed)
        self.assertIn("FR", result.ranges[4][2])
        self.assertEqual(len(seen), 3)
        self.assertFalse(self.path.with_suffix(".gz.pending").exists())

    def test_mismatched_checksum_or_invalid_database_preserves_previous_snapshot(self):
        for body, digest in [(self.old, "0"*40), (gzip.compress(b"bad"), hashlib.sha1(b"bad").hexdigest())]:
            fetch, _ = self.download(digest, body)
            with patch("country_refresh.download", side_effect=fetch):
                with self.assertRaises(OSError):
                    fetch_database(self.path, "2026-10")
            self.assertEqual(self.path.read_bytes(), self.old)
            self.assertFalse(self.path.with_suffix(".gz.pending").exists())

    def test_current_database_load_needs_no_external_lookup(self):
        authority = Mock(countries=None)
        stop = Mock()
        stop.is_set.side_effect = [False, True]
        with patch("country_refresh.download", side_effect=AssertionError("unexpected network")):
            watch_countries(self.path, authority, stop)
        self.assertIsNotNone(authority.countries)
        stop.wait.assert_called_once_with(86400)

    def test_corrupt_deflate_is_retried_and_does_not_kill_watcher(self):
        damaged = self.old[:10] + b"\x07" + self.old[11:]
        self.path.write_bytes(damaged)
        authority, stop = Mock(countries=None), Mock()
        stop.is_set.side_effect = [False, False, True]
        with contextlib.redirect_stdout(io.StringIO()) as log, \
                patch("country_refresh.fetch_database", side_effect=OSError("unavailable")) as fetch:
            watch_countries(self.path, authority, stop)
        self.assertIsNone(authority.countries)
        self.assertEqual(fetch.call_count, 2)
        self.assertNotIn(str(self.path), log.getvalue())
        # The download path must also catch zlib.error and retain the previous file.
        self.path.write_bytes(self.old)
        fetch, _ = self.download("0" * 40, damaged)
        with patch("country_refresh.download", side_effect=fetch):
            with self.assertRaises(OSError):
                fetch_database(self.path, "2026-10")
        self.assertEqual(self.path.read_bytes(), self.old)
