// Decodes the first mip level of a DDS texture (DXT1, DXT3, DXT5 or 32-bit RGBA),
// the format Warcraft III Reforged keeps its icons in: decodeDds(buf) → { width, height, data }
// with data as RGBA bytes.
const rgb565 = (c) => [((c >> 11) & 31) * 255 / 31, ((c >> 5) & 63) * 255 / 63, (c & 31) * 255 / 31];

export function decodeDds(buf) {
  if (buf.toString('latin1', 0, 4) !== 'DDS ') throw new Error('not DDS');
  const height = buf.readUInt32LE(12), width = buf.readUInt32LE(16), flags = buf.readUInt32LE(80);
  const four = buf.toString('latin1', 84, 88), data = Buffer.alloc(width * height * 4);
  let at = 128;
  if (!(flags & 4)) {
    // Uncompressed: 32 bits a pixel with the channel masks of the header.
    const masks = [92, 96, 100, 104].map((o) => buf.readUInt32LE(o));
    const low = (m) => 31 - Math.clz32(m & -m);
    for (let i = 0; i < width * height; i++, at += 4) {
      const v = buf.readUInt32LE(at);
      masks.forEach((m, k) => { data[i * 4 + k] = m ? ((v & m) >>> low(m)) * 255 / (m >>> low(m)) : 255; });
    }
    return { width, height, data };
  }
  const alphaBlock = four === 'DXT3' || four === 'DXT5';
  for (let by = 0; by < height; by += 4) for (let bx = 0; bx < width; bx += 4) {
    const alpha = new Array(16).fill(255);
    if (four === 'DXT3') {
      for (let i = 0; i < 16; i++) alpha[i] = ((buf[at + (i >> 1)] >> ((i & 1) * 4)) & 15) * 17;
    } else if (four === 'DXT5') {
      const a0 = buf[at], a1 = buf[at + 1], table = [a0, a1];
      if (a0 > a1) for (let i = 1; i < 7; i++) table.push(((7 - i) * a0 + i * a1) / 7);
      else { for (let i = 1; i < 5; i++) table.push(((5 - i) * a0 + i * a1) / 5); table.push(0, 255); }
      const bits = buf.readUIntLE(at + 2, 6);
      for (let i = 0; i < 16; i++) alpha[i] = table[Math.floor(bits / 2 ** (3 * i)) & 7];
    }
    if (alphaBlock) at += 8;
    const c0 = buf.readUInt16LE(at), c1 = buf.readUInt16LE(at + 2), p0 = rgb565(c0), p1 = rgb565(c1);
    const colors = [p0, p1];
    if (c0 > c1 || alphaBlock) colors.push(p0.map((v, k) => (2 * v + p1[k]) / 3), p0.map((v, k) => (v + 2 * p1[k]) / 3));
    else colors.push(p0.map((v, k) => (v + p1[k]) / 2), [0, 0, 0, 0]);
    const bits = buf.readUInt32LE(at + 4);
    at += 8;
    for (let i = 0; i < 16; i++) {
      const x = bx + (i & 3), y = by + (i >> 2);
      if (x >= width || y >= height) continue;
      const c = colors[(bits >>> (2 * i)) & 3], o = (y * width + x) * 4;
      data[o] = c[0], data[o + 1] = c[1], data[o + 2] = c[2];
      data[o + 3] = c.length === 4 ? 0 : alpha[i];
    }
  }
  return { width, height, data };
}
