// The site's icon, out of web/img/w3battle_favicon.ico (86 KB), into public/assets:
//   tab-icon-v1.ico     its pictures of 16 to 32 px, which browsers draw in a tab on screens of 100 to 200 %: the same
//                       pixels, packed without loss, 4 KB. Left out are the copies for screens of 16 and 256 colours.
//   site-icon-v1.webp   the one of 256 px at 192, the size that Android phones ask for and that a computer takes where
//                       it draws the icon larger: 5 KB
// Browsers keep everything under /assets/ for a year: a changed icon needs a new number in its name, here and in
// web/index.html.
// Usage: node tools/tab-icon.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const icon = await fs.readFile(path.join(root, 'web/img/w3battle_favicon.ico'));

// The file's list: a line of 16 bytes for each picture, with its width (0 stands for 256), colours, size and place.
const pictures = Array.from({ length: icon.readUInt16LE(4) }, (_, i) => 6 + 16 * i)
  .map(at => ({ width: icon[at] || 256, bits: icon.readUInt16LE(at + 6), size: icon.readUInt32LE(at + 8), from: icon.readUInt32LE(at + 12) }))
  .filter(({ bits }) => bits === 32).sort((a, b) => a.width - b.width);

for (const picture of pictures) {
  const { width, from, size } = picture, data = icon.subarray(from, from + size), channels = 4;
  let pixels;
  if (data.toString('latin1', 1, 4) === 'PNG') pixels = await sharp(data).ensureAlpha().raw().toBuffer();
  else {
    // A bitmap: after its header the lines stand from the last to the first, the colours blue, green, red.
    const head = data.readUInt32LE(0), line = width * channels;
    pixels = Buffer.concat(Array.from({ length: width }, (_, y) => data.subarray(head + (width - 1 - y) * line, head + (width - y) * line)));
    for (let i = 0; i < pixels.length; i += channels) [pixels[i], pixels[i + 2]] = [pixels[i + 2], pixels[i]];
  }
  picture.png = await sharp(pixels, { raw: { width, height: width, channels } }).png({ compressionLevel: 9, adaptiveFiltering: true }).toBuffer();
  if (!(await sharp(picture.png).ensureAlpha().raw().toBuffer()).equals(pixels)) throw new Error(`${width} px: the packed picture is another one`);
}

const small = pictures.filter(({ width }) => width <= 32);
const large = await sharp(pictures.at(-1).png).resize(192, 192, { kernel: 'lanczos3' })
  .webp({ quality: 90, effort: 6, smartSubsample: true }).toBuffer();
const head = Buffer.alloc(6 + 16 * small.length);
head.writeUInt16LE(1, 2);
head.writeUInt16LE(small.length, 4);
let from = head.length;
small.forEach(({ width, png }, i) => {
  const at = 6 + 16 * i;
  head[at] = head[at + 1] = width;
  head.writeUInt16LE(1, at + 4);
  head.writeUInt16LE(32, at + 6);
  head.writeUInt32LE(png.length, at + 8);
  head.writeUInt32LE(from, at + 12);
  from += png.length;
});
for (const [name, file] of [['tab-icon-v1.ico', Buffer.concat([head, ...small.map(({ png }) => png)])], ['site-icon-v1.webp', large]]) {
  await fs.writeFile(path.join(root, 'public/assets', name), file);
  console.log(`${name}: ${file.length} bytes`);
}
