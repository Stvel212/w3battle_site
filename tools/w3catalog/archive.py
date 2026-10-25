"""Read-only Warcraft MPQ and object-data readers used by the catalogue importer."""
import ctypes as C
import struct


class Archive:
    def __init__(self, path, library):
        self.lib = C.WinDLL(str(library), use_last_error=True)
        self.lib.SFileOpenArchive.argtypes = [C.c_wchar_p, C.c_uint32, C.c_uint32, C.POINTER(C.c_void_p)]
        self.lib.SFileOpenArchive.restype = C.c_bool
        self.lib.SFileOpenFileEx.argtypes = [C.c_void_p, C.c_char_p, C.c_uint32, C.POINTER(C.c_void_p)]
        self.lib.SFileOpenFileEx.restype = C.c_bool
        self.lib.SFileGetFileSize.argtypes = [C.c_void_p, C.POINTER(C.c_uint32)]
        self.lib.SFileGetFileSize.restype = C.c_uint32
        self.lib.SFileReadFile.argtypes = [C.c_void_p, C.c_void_p, C.c_uint32, C.POINTER(C.c_uint32), C.c_void_p]
        self.lib.SFileReadFile.restype = C.c_bool
        self.lib.SFileCloseFile.argtypes = [C.c_void_p]
        self.lib.SFileCloseArchive.argtypes = [C.c_void_p]
        self.handle = C.c_void_p()
        if not self.lib.SFileOpenArchive(str(path), 0, 0x100, C.byref(self.handle)):
            raise OSError(C.get_last_error(), f'Cannot read archive {path}')

    def read(self, name):
        handle = C.c_void_p()
        if not self.lib.SFileOpenFileEx(self.handle, name.replace('/', '\\').encode(), 0, C.byref(handle)):
            raise KeyError(name)
        try:
            high = C.c_uint32()
            size = self.lib.SFileGetFileSize(handle, C.byref(high))
            if high.value or size == 0xffffffff:
                raise ValueError(f'Unsupported file size: {name}')
            buffer, count = C.create_string_buffer(size), C.c_uint32()
            if not self.lib.SFileReadFile(handle, buffer, size, C.byref(count), None) or count.value != size:
                raise OSError(C.get_last_error(), f'Cannot read {name}')
            return buffer.raw
        finally:
            self.lib.SFileCloseFile(handle)

    def close(self):
        self.lib.SFileCloseArchive(self.handle)


def object_records(data, levelled=False):
    """Parse stock modifications and custom objects; preserve levels and inheritance."""
    pos = 0
    def take(fmt):
        nonlocal pos
        value = struct.unpack_from(fmt, data, pos)[0]
        pos += struct.calcsize(fmt)
        return value
    version = take('<i')
    if version not in (1, 2, 3):
        raise ValueError(f'Unsupported object version {version}')
    records = {}
    for _ in range(2):
        for _ in range(take('<i')):
            base, new = take('4s').decode('latin1'), take('4s').decode('latin1')
            code = new if new != '\0' * 4 else base
            record = {'base': base, 'fields': {}, 'levels': {}}
            for _ in range(take('<i') if version >= 3 else 1):
                if version >= 3:
                    take('<i')
                for _ in range(take('<i')):
                    field, kind = take('4s').decode('latin1'), take('<i')
                    level, column = (take('<i'), take('<i')) if levelled else (0, 0)
                    if kind in (0, 1, 2):
                        value = take('<i' if kind == 0 else '<f')
                    elif kind == 3:
                        end = data.index(b'\0', pos)
                        value = data[pos:end].decode('utf-8')
                        pos = end + 1
                    else:
                        raise ValueError(f'Unsupported value kind {kind}')
                    take('4s')
                    record['levels'].setdefault(field, {})[level] = value
                    # Display names/descriptions use the first level, never the final upgrade.
                    if level == min(record['levels'][field]):
                        record['fields'][field] = value
            records[code] = record
    if pos != len(data):
        raise ValueError(f'Object data ended at {pos}, expected {len(data)}')
    return records
