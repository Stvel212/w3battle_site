// A minimal MPQ (v1) reader for Warcraft III maps: hash and block tables, encrypted
// and sector-compressed files (zlib). Protectors fake the header size and hide the
// listfile, so files are found by name only.
import fs from 'node:fs';
import zlib from 'node:zlib';

const crypt = new Uint32Array(0x500);
{
  let seed = 0x00100001;
  for (let i = 0; i < 0x100; i++)
    for (let j = i, k = 0; k < 5; k++, j += 0x100) {
      seed = (seed * 125 + 3) % 0x2AAAAB; const hi = (seed & 0xFFFF) << 16;
      seed = (seed * 125 + 3) % 0x2AAAAB; crypt[j] = hi | (seed & 0xFFFF);
    }
}
export function hash(name, type) {
  let s1 = 0x7FED7FED, s2 = 0xEEEEEEEE;
  for (const ch of name.toUpperCase().replace(/\//g, '\\')) {
    const c = ch.charCodeAt(0);
    s1 = (crypt[type * 0x100 + c] ^ (s1 + s2)) >>> 0;
    s2 = (c + s1 + s2 + (s2 << 5) + 3) >>> 0;
  }
  return s1;
}
function decrypt(buf, key) {
  const out = Buffer.from(buf);
  let seed = 0xEEEEEEEE;
  for (let i = 0; i + 4 <= out.length; i += 4) {
    seed = (seed + crypt[0x400 + (key & 0xFF)]) >>> 0;
    const v = (out.readUInt32LE(i) ^ (key + seed)) >>> 0;
    out.writeUInt32LE(v, i);
    key = ((((~key) << 0x15) + 0x11111111) | (key >>> 0x0B)) >>> 0;
    seed = (v + seed + (seed << 5) + 3) >>> 0;
  }
  return out;
}
function inflate(buf) {
  const mask = buf[0], data = buf.subarray(1);
  if (mask === 0x02) return zlib.inflateSync(data);
  throw new Error('unsupported compression 0x' + mask.toString(16));
}

export function openMpq(file) {
  const fd = fs.openSync(file, 'r');
  const read = (pos, len) => { const b = Buffer.alloc(len); fs.readSync(fd, b, 0, len, pos); return b; };
  let base = -1;
  for (let o = 0; o < 1 << 20; o += 512) if (read(o, 4).toString('latin1') === 'MPQ\x1a') { base = o; break; }
  if (base < 0) throw new Error('no MPQ header');
  const h = read(base, 32);
  const sector = 512 << h.readUInt16LE(14), htPos = h.readUInt32LE(16), btPos = h.readUInt32LE(20);
  const htn = h.readUInt32LE(24), btn = h.readUInt32LE(28);
  const ht = decrypt(read(base + htPos, htn * 16), hash('(hash table)', 3));
  const bt = decrypt(read(base + btPos, btn * 16), hash('(block table)', 3));
  function find(name) {
    const a = hash(name, 1), b = hash(name, 2);
    for (let i = hash(name, 0) % htn, n = 0; n < htn; i = (i + 1) % htn, n++) {
      const block = ht.readUInt32LE(i * 16 + 12);
      if (block === 0xFFFFFFFF) return null;
      if (ht.readUInt32LE(i * 16) === a && ht.readUInt32LE(i * 16 + 4) === b && block < btn) return block;
    }
    return null;
  }
  function get(name) {
    const block = find(name);
    if (block == null) return null;
    const pos = bt.readUInt32LE(block * 16) + base, csize = bt.readUInt32LE(block * 16 + 4);
    const size = bt.readUInt32LE(block * 16 + 8), flags = bt.readUInt32LE(block * 16 + 12);
    if (!(flags & 0x80000000) || !size) return Buffer.alloc(0);
    let key = 0;
    if (flags & 0x10000) {
      key = hash(name.split(/[\\/]/).pop(), 3);
      if (flags & 0x20000) key = ((key + (pos - base)) ^ size) >>> 0;
    }
    const raw = read(pos, csize);
    if (flags & 0x1000000) { // single unit
      const d = key ? decrypt(raw, key) : raw;
      return flags & 0x200 && csize < size ? inflate(d) : d;
    }
    if (!(flags & 0x200 || flags & 0x100)) return key ? Buffer.concat(sectors(raw, key, size, null)) : raw.subarray(0, size);
    const count = Math.ceil(size / sector);
    let table = raw.subarray(0, (count + 1) * 4);
    if (key) table = decrypt(table, (key - 1) >>> 0);
    const offs = Array.from({ length: count + 1 }, (_, i) => table.readUInt32LE(i * 4));
    const out = [];
    for (let i = 0; i < count; i++) {
      let s = raw.subarray(offs[i], offs[i + 1]);
      if (key) s = decrypt(s, (key + i) >>> 0);
      const want = Math.min(sector, size - i * sector);
      out.push(s.length < want ? inflate(s) : s);
    }
    return Buffer.concat(out);
  }
  function sectors(raw, key, size) {
    const out = [];
    for (let i = 0; i * sector < size; i++) out.push(decrypt(raw.subarray(i * sector, Math.min(size, (i + 1) * sector)), (key + i) >>> 0));
    return out;
  }
  return { get, has: (name) => find(name) != null, close: () => fs.closeSync(fd) };
}
