// BLP1 textures (Warcraft III icons) to raw RGBA: JPEG-compressed (BGRA in a
// 4-component JPEG, read as raw CMYK channels without a colour transform) or a
// 256-colour palette.
import sharp from 'sharp';

export async function decodeBlp(buf) {
  if (buf.toString('latin1', 0, 4) !== 'BLP1') throw new Error('not a BLP1 texture');
  const compression = buf.readUInt32LE(4), alphaBits = buf.readUInt32LE(8);
  const width = buf.readUInt32LE(12), height = buf.readUInt32LE(16);
  const offset = buf.readUInt32LE(28), size = buf.readUInt32LE(92);
  const data = Buffer.alloc(width * height * 4);
  if (compression === 0) {
    const headerSize = buf.readUInt32LE(156);
    const { data: raw, info } = await sharp(Buffer.concat([buf.subarray(160, 160 + headerSize), buf.subarray(offset, offset + size)]))
      .pipelineColourspace('cmyk').toColourspace('cmyk').raw().toBuffer({ resolveWithObject: true });
    const comps = info.channels;
    for (let i = 0, n = width * height; i < n; i++) {
      const s = raw.subarray(i * comps, i * comps + comps);
      // libvips reads the channels inverted, as Adobe CMYK.
      data[i * 4] = 255 - s[2], data[i * 4 + 1] = 255 - s[1], data[i * 4 + 2] = 255 - s[0];
      data[i * 4 + 3] = comps === 4 && alphaBits ? 255 - s[3] : 255;
    }
  } else {
    const pal = buf.subarray(156, 156 + 1024), n = width * height, idx = buf.subarray(offset, offset + n), alpha = buf.subarray(offset + n);
    for (let i = 0; i < n; i++) {
      const c = idx[i] * 4;
      data[i * 4] = pal[c + 2], data[i * 4 + 1] = pal[c + 1], data[i * 4 + 2] = pal[c];
      data[i * 4 + 3] = alphaBits === 8 ? alpha[i] : alphaBits === 1 ? ((alpha[i >> 3] >> (i & 7)) & 1) * 255 : 255;
    }
  }
  return { width, height, data };
}
