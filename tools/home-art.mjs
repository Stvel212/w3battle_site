// The two pictures at the top of the new design's home page, cut and scaled to what is shown of them. The
// originals, PNG of 2.9 and 1.6 MB, stay in public/assets/chaos; the page is sent what this writes into
// public/assets/home:
//   chaos-keyart-<wide|tablet|phone>-v1.webp  the landscape behind the text (--home-art, web/styles/integration.css)
//   newyear-archer-<width>-v1.webp            the archer (web/modules/39-design2-03.js)
// Browsers keep everything under /assets/ for a year: a changed picture needs a new number in its name, here and
// where it is used.
// Usage: node tools/home-art.mjs
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const original = (name) => sharp(path.join(root, 'public/assets/chaos', name));
async function write(name, picture, options) {
  const { width, height, size } = await picture.webp({ smartSubsample: true, ...options }).toFile(path.join(root, 'public/assets/home', name));
  console.log(`${name}: ${width}x${height}, ${Math.round(size / 1024)} KB`);
}

// The page shows the landscape's left part alone, so the files end where it does. They keep the original's own scale,
// for a dense screen as well: a wide one already draws it larger than it is. Behind the dark veil of the block
// (61-96%) quality 70 cannot be told from the PNG.
for (const [part, width] of [['wide', 1100], ['tablet', 1300], ['phone', 800]])
  await write(`chaos-keyart-${part}-v1.webp`, original('chaos-keyart.png').extract({ left: 0, top: 0, width, height: 941 }), { quality: 70, effort: 6 });

// The archer is drawn up to 447 px wide on a computer and 324 px on a phone: one file for a plain screen, one for a
// phone of density 2 and a computer of 1.25-1.5, one for a computer of density 2 and a phone of 3. Nothing covers it,
// and below quality 85 the grain of the skin is smoothed away. The edges are kept exact (alphaQuality); with them a
// greater effort than 4 takes half a minute a file, for 2% of its size.
for (const width of [450, 648, 972])
  await write(`newyear-archer-${width}-v1.webp`, original('newyear-archer-v1.png').resize({ width }), { quality: 85, alphaQuality: 100, effort: 4 });
