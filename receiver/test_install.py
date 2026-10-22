"""Check actual installer copy lists in an isolated import directory."""
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import unittest


class InstallTest(unittest.TestCase):
    def test_both_installers_ship_all_imports(self):
        source = Path(__file__).parent
        linux = (source / "install.sh").read_text()
        windows = (source / "install-windows.ps1").read_text()
        linux_line = next(line for line in linux.splitlines() if line.startswith("install -m 644 serve.py"))
        windows_list = windows.split("foreach ($file in @(", 1)[1].split("))", 1)[0]
        for manifest in (linux_line, windows_list):
            with self.subTest(manifest=manifest), tempfile.TemporaryDirectory() as tmp:
                for filename in re.findall(r"[\w-]+\.py\b", manifest):
                    Path(tmp, filename).write_bytes((source / filename).read_bytes())
                code = "import sys;sys.path.insert(0,sys.argv[1]);import serve,ecs,country,country_refresh;print('imports-ok')"
                result = subprocess.run([sys.executable, "-I", "-c", code, tmp], capture_output=True, text=True)
                self.assertEqual(result.returncode, 0, result.stderr)
                self.assertIn("imports-ok", result.stdout)
