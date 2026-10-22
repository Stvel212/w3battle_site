"""Windows service entry point: protected credential and bounded persistent logs."""
import argparse
import ctypes
from ctypes import wintypes
import logging
from logging.handlers import RotatingFileHandler
import os
from pathlib import Path
import re
import runpy
import sys


def read_key(path):
    class Blob(ctypes.Structure):
        _fields_ = [("size", wintypes.DWORD), ("data", ctypes.POINTER(ctypes.c_ubyte))]

    encrypted = path.read_bytes()
    buffer = (ctypes.c_ubyte * len(encrypted)).from_buffer_copy(encrypted)
    source, result = Blob(len(encrypted), buffer), Blob()
    crypt = ctypes.WinDLL("crypt32", use_last_error=True)
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    crypt.CryptUnprotectData.argtypes = [ctypes.POINTER(Blob), ctypes.c_void_p,
        ctypes.c_void_p, ctypes.c_void_p, ctypes.c_void_p, wintypes.DWORD, ctypes.POINTER(Blob)]
    crypt.CryptUnprotectData.restype = wintypes.BOOL
    kernel.LocalFree.argtypes = [ctypes.c_void_p]
    kernel.LocalFree.restype = ctypes.c_void_p
    # UI_FORBIDDEN: service startup must never prompt on an interactive desktop.
    if not crypt.CryptUnprotectData(ctypes.byref(source), None, None, None, None, 1,
                                  ctypes.byref(result)):
        raise OSError("Cannot decrypt the collector credential")
    try:
        key = ctypes.string_at(result.data, result.size).decode("utf-8")
        if not re.fullmatch(r"[A-Za-z0-9_-]{43,128}", key):
            raise ValueError("Invalid collector credential")
        return key
    finally:
        ctypes.memset(result.data, 0, result.size)
        kernel.LocalFree(result.data)


class LogStream:
    def __init__(self, path):
        self.handler = RotatingFileHandler(path, maxBytes=5*1024*1024, backupCount=2,
                                          encoding="utf-8")

    def write(self, text):
        if text.strip():
            self.handler.emit(logging.LogRecord("receiver", logging.INFO, "", 0,
                                                text.rstrip(), (), None))
        return len(text)

    def flush(self):
        self.handler.flush()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(r"C:\ProgramData\W3Ladder"))
    args = parser.parse_args()
    sys.stdout = LogStream(args.root / "data/stdout.log")
    sys.stderr = LogStream(args.root / "data/stderr.log")
    os.environ["W3LADDER_COLLECTOR_KEY"] = read_key(args.root / "collector.dpapi")
    os.environ["W3LADDER_OUTBOX"] = str(args.root / "data/outbox.sqlite")
    os.environ["W3LADDER_COUNTRY_DB"] = str(args.root / "data/country.csv.gz")
    sys.dont_write_bytecode = True
    sys.argv = [str(Path(__file__).with_name("serve.py"))]
    runpy.run_path(sys.argv[0], run_name="__main__")
