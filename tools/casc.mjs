// Reads files from a local Warcraft III (Reforged) installation's CASC storage, the
// game's own files on this computer: openCasc(dir) → { get(name), names() }, where a
// name is the root's path such as "war3.w3mod:units\humanabilityfunc.txt".
// Only what a retail install holds locally: plain and zlib BLTE blocks.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const hex = (b) => Buffer.from(b).toString('hex');

function blte(buf) {
  if (buf.toString('latin1', 0, 4) !== 'BLTE') throw new Error('not BLTE');
  const headerSize = buf.readUInt32BE(4);
  const chunks = [];
  if (!headerSize) chunks.push(buf.subarray(8));
  else {
    const count = buf.readUIntBE(9, 3);
    let at = headerSize;
    for (let i = 0; i < count; i++) {
      const size = buf.readUInt32BE(12 + i * 24);
      chunks.push(buf.subarray(at, at + size)), at += size;
    }
  }
  return Buffer.concat(chunks.map((c) => {
    const mode = String.fromCharCode(c[0]), body = c.subarray(1);
    if (mode === 'N') return body;
    if (mode === 'Z') return zlib.inflateSync(body);
    throw new Error(`BLTE mode ${mode}`);
  }));
}

export function openCasc(dir) {
  const data = path.join(dir, 'Data', 'data');
  const info = fs.readFileSync(path.join(dir, '.build.info'), 'utf8').trim().split(/\r?\n/);
  const cols = info[0].split('|').map((c) => c.split('!')[0]);
  const row = info.slice(1).map((l) => l.split('|')).find((r) => r[cols.indexOf('Active')] === '1') || info[1].split('|');
  const buildKey = row[cols.indexOf('Build Key')];
  const config = Object.fromEntries(fs.readFileSync(path.join(dir, 'Data', 'config', buildKey.slice(0, 2), buildKey.slice(2, 4), buildKey), 'utf8')
    .split(/\r?\n/).filter((l) => l.includes(' = ')).map((l) => l.split(' = ')));

  // The local index: the newest .idx of each bucket, 9-byte encoded key → archive, offset, size.
  const local = new Map(), newest = {};
  for (const f of fs.readdirSync(data).filter((f) => f.endsWith('.idx'))) {
    const bucket = f.slice(0, 2);
    if (!newest[bucket] || f > newest[bucket]) newest[bucket] = f;
  }
  for (const f of Object.values(newest)) {
    const b = fs.readFileSync(path.join(data, f));
    const headerSize = b.readUInt32LE(0);
    let at = (8 + headerSize + 15) & ~15;
    const size = b.readUInt32LE(at);
    at += 8;
    for (const end = at + size; at + 18 <= end; at += 18) {
      const key = hex(b.subarray(at, at + 9));
      if (local.has(key)) continue;
      const hi = b[at + 9], lo = b.readUInt32BE(at + 10);
      local.set(key, { archive: hi * 4 + (lo >>> 30), offset: lo & 0x3fffffff, size: b.readUInt32LE(at + 14) });
    }
  }
  const archives = new Map();
  const byEkey = (ekey) => {
    const e = local.get(ekey.slice(0, 18));
    if (!e) return null;
    let fd = archives.get(e.archive);
    if (fd == null) archives.set(e.archive, fd = fs.openSync(path.join(data, `data.${String(e.archive).padStart(3, '0')}`), 'r'));
    const buf = Buffer.alloc(e.size);
    fs.readSync(fd, buf, 0, e.size, e.offset);
    return blte(buf.subarray(30));
  };

  // Encoding: content key → encoded key.
  const enc = byEkey(config.encoding.split(' ')[1]);
  const ckeySize = enc[3], ekeySize = enc[4], pageSize = enc.readUInt16BE(5) * 1024;
  const pages = enc.readUInt32BE(9), especSize = enc.readUInt32BE(18);
  const ce = new Map();
  let at = 22 + especSize + pages * 32;
  for (let p = 0; p < pages; p++, at += pageSize) {
    for (let e = at; e < at + pageSize;) {
      const n = enc[e];
      if (!n) break;
      const ckey = hex(enc.subarray(e + 6, e + 6 + ckeySize));
      ce.set(ckey, hex(enc.subarray(e + 6 + ckeySize, e + 6 + ckeySize + ekeySize)));
      e += 6 + ckeySize + n * ekeySize;
    }
  }
  const byCkey = (ckey) => ce.has(ckey) ? byEkey(ce.get(ckey)) : null;

  // The root: one "name|content key|tags" line per file.
  const files = new Map();
  for (const line of byCkey(config.root).toString('utf8').split(/\r?\n/)) {
    const [name, ckey] = line.split('|');
    if (name && ckey) files.set(name.toLowerCase(), ckey.toLowerCase());
  }
  return {
    get: (name) => { const k = files.get(name.toLowerCase()); return k ? byCkey(k) : null; },
    names: () => [...files.keys()],
  };
}
