"""Native Windows coverage for service credentials and bounded logs."""
import ctypes
from ctypes import wintypes
import importlib.util
import os
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("windows_runner", Path(__file__).with_name("run-windows.py"))
runner = importlib.util.module_from_spec(spec)
spec.loader.exec_module(runner)


@unittest.skipUnless(os.name == "nt", "DPAPI requires Windows")
class WindowsReceiverTest(unittest.TestCase):
    def protect(self, data):
        class Blob(ctypes.Structure):
            _fields_ = [("size", wintypes.DWORD), ("data", ctypes.POINTER(ctypes.c_ubyte))]
        buffer = (ctypes.c_ubyte * len(data)).from_buffer_copy(data)
        source, result = Blob(len(data), buffer), Blob()
        crypt = ctypes.WinDLL("crypt32", use_last_error=True)
        kernel = ctypes.WinDLL("kernel32", use_last_error=True)
        crypt.CryptProtectData.argtypes = [ctypes.POINTER(Blob), wintypes.LPCWSTR,
            ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, wintypes.DWORD, ctypes.POINTER(Blob)]
        crypt.CryptProtectData.restype = wintypes.BOOL
        kernel.LocalFree.argtypes = [ctypes.c_void_p]
        kernel.LocalFree.restype = ctypes.c_void_p
        self.assertTrue(crypt.CryptProtectData(ctypes.byref(source), None, None, None, None,
                                              5, ctypes.byref(result)))
        try:
            return ctypes.string_at(result.data, result.size)
        finally:
            kernel.LocalFree(result.data)

    def test_machine_protected_key_is_read_without_an_environment_secret(self):
        key = "synthetic_not_a_production_key_" + "x"*24
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "collector.dpapi"
            path.write_bytes(self.protect(key.encode()))
            self.assertNotIn(key.encode(), path.read_bytes())
            self.assertEqual(runner.read_key(path), key)

    def test_damaged_or_invalid_credentials_fail_closed(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "collector.dpapi"
            path.write_bytes(b"not encrypted")
            with self.assertRaisesRegex(OSError, "Cannot decrypt"):
                runner.read_key(path)
            path.write_bytes(self.protect(b"too-short"))
            with self.assertRaisesRegex(ValueError, "Invalid collector"):
                runner.read_key(path)

    def test_service_logs_rotate_without_unbounded_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "stdout.log"
            stream = runner.LogStream(path)
            stream.handler.maxBytes = 80
            try:
                for _ in range(50):
                    stream.write('{"delivery_status":201,"attempt":1}\n')
                stream.flush()
                files = list(Path(tmp).iterdir())
                self.assertEqual(len(files), 3)
                self.assertTrue(all(p.stat().st_size < 80 for p in files))
            finally:
                stream.handler.close()


if __name__ == "__main__":
    unittest.main()
