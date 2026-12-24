// Cuts the site's main font out of IBM Plex Sans: one file a weight and a set of letters, at the narrow width. Each comes
// twice: with the hints by which Windows fits letters to its pixels and, for phones, which do not use them, without: a
// quarter lighter (-phone).
//   npm install --prefix <folder> harfbuzzjs@1.6.4 wawoff2@2.0.1      (a folder of its own: the site does not need them)
//   node tools/build-fonts.mjs <folder> <IBMPlexSans[wdth,wght].ttf> <OFL.txt>
// The sources are in github.com/google/fonts, ofl/ibmplexsans: version 3.201, sha256 of the font 3b031aa4216174205bd84
// 71f88a49b91f093169e9e87bd5262242bc5967fe2e3. The licence, put beside the files, keeps the name "Plex" for the
// original: a cut font may not carry it, so the files are named W3Battle Sans.
// Browsers keep these files for a year. Another cut goes into a folder with the next number, never over this one,
// and into the @font-face rules of web/styles/style-d2-0.css.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const FAMILY = 'W3Battle Sans', WIDTH = 75, WEIGHTS = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
const OUT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/fonts/w3battle-sans-v1');
// What Google Fonts sent the site before, without the letters no language of the site uses (Greek, Vietnamese, rare
// Cyrillic) and without separate accents, of which the site's texts have none: the accented letters are here, and a
// browser puts them together itself. The capital delta is a sign of the statistics page.
export const SETS = {
  latin: 'U+20-7E, U+A0-FF, U+131, U+152-153, U+2BB-2BC, U+2C6, U+2DA, U+2DC, U+394, U+2002, U+2009, U+200B, U+2013-2014, U+2018-201A, U+201C-201E, U+2022, U+2026, U+2032-2033, U+2039-203A, U+2044, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
  'latin-ext': 'U+100-130, U+132-151, U+154-17F, U+18F, U+192, U+1A0-1A1, U+1AF-1B0, U+1CD-1DC, U+1FA-1FF, U+218-21B, U+237, U+259, U+2C7, U+2DD, U+1E80-1E85, U+1E9E, U+1EF2-1EF9, U+2020, U+20A1, U+20A4, U+20A6, U+20A8-20AB, U+20AD-20AE, U+20B1-20B2, U+20B4-20B5, U+20B8-20BA, U+20BD, U+20BF, U+2113',
  cyrillic: 'U+301, U+400-45F, U+490-491, U+4B0-4B1, U+2116',
};
// Kerning, the stress mark over Russian vowels, the letters' national forms and the signs drawn otherwise in the bold
// weights (rvrn): what browsers turn on by themselves.
const FEATURES = ['ccmp', 'kern', 'liga', 'locl', 'mark', 'mkmk', 'rvrn'];

const points = set => set.split(',').flatMap(part => {
  const [from, to = from] = part.trim().slice(2).split('-').map(hex => parseInt(hex, 16));
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
});
const tag = text => text.split('').reduce((sum, ch) => sum * 256 + ch.charCodeAt(0), 0);

// HarfBuzz is a C library: everything goes through its own memory, by address.
async function cutter(wasm, source) {
  const { instance: { exports: hb } } = await WebAssembly.instantiate(wasm);
  hb._initialize();
  const at = hb.malloc(source.length);
  new Uint8Array(hb.memory.buffer).set(source, at);
  const face = hb.hb_face_create(hb.hb_blob_create(at, source.length, 2, 0, 0), 0);
  return (letters, weight, hints) => {
    const input = hb.hb_subset_input_create_or_fail();
    if (!hints) hb.hb_subset_input_set_flags(input, 1); // HB_SUBSET_FLAGS_NO_HINTING
    const wanted = hb.hb_subset_input_unicode_set(input), features = hb.hb_subset_input_set(input, 6);
    for (const letter of letters) hb.hb_set_add(wanted, letter);
    hb.hb_set_clear(features);
    for (const name of FEATURES) hb.hb_set_add(features, tag(name));
    for (const [axis, value] of [['wdth', WIDTH], ['wght', weight]])
      if (!hb.hb_subset_input_pin_axis_location(input, face, tag(axis), value)) throw new Error('no axis ' + axis);
    const cut = hb.hb_subset_or_fail(face, input);
    if (!cut) throw new Error('the font was not cut');
    const blob = hb.hb_face_reference_blob(cut), from = hb.hb_blob_get_data(blob, 0);
    const font = Buffer.from(new Uint8Array(hb.memory.buffer, from, hb.hb_blob_get_length(blob)));
    hb.hb_blob_destroy(blob); hb.hb_face_destroy(cut); hb.hb_subset_input_destroy(input);
    return font;
  };
}

// A font file is a directory and its tables, each with a sum of its own.
const u16 = (data, at) => data.readUInt16BE(at), u32 = (data, at) => data.readUInt32BE(at);
const sum = data => { let total = 0; for (let i = 0; i < data.length; i += 4) total = (total + u32(data, i)) >>> 0; return total; };
const unpack = font => new Map(Array.from({ length: u16(font, 4) }, (_, i) => {
  const row = 12 + i * 16, from = u32(font, row + 8);
  return [font.toString('latin1', row, row + 4), Buffer.from(font.subarray(from, from + u32(font, row + 12)))];
}));
function pack(tables) {
  const names = [...tables.keys()].sort(), power = Math.floor(Math.log2(names.length)), head = Buffer.alloc(12 + names.length * 16);
  head.writeUInt32BE(0x00010000, 0);
  [names.length, 16 << power, power, (names.length - (1 << power)) * 16].forEach((value, i) => head.writeUInt16BE(value, 4 + i * 2));
  tables.get('head').writeUInt32BE(0, 8);
  const parts = [head], starts = {};
  let at = head.length;
  names.forEach((name, i) => {
    const data = tables.get(name), padded = Buffer.concat([data, Buffer.alloc(-data.length & 3)]);
    head.write(name, 12 + i * 16, 'latin1');
    [sum(padded), at, data.length].forEach((value, k) => head.writeUInt32BE(value, 16 + i * 16 + k * 4));
    starts[name] = at; at += padded.length; parts.push(padded);
  });
  const font = Buffer.concat(parts);
  font.writeUInt32BE((0xB1B0AFBA - sum(font)) >>> 0, starts.head + 8);
  return font;
}
// The letters a font has: format 4 of its letter table, enough for everything below U+10000.
function lettersOf(table) {
  const at = Array.from({ length: u16(table, 2) }, (_, i) => u32(table, 8 + i * 8)).find(from => u16(table, from) === 4);
  const n = u16(table, at + 6) / 2, letters = new Set();
  for (let i = 0; i < n; i++) {
    const [end, start, shift, range] = [0, n * 2 + 2, n * 4 + 2, n * 6 + 2].map(part => u16(table, at + 14 + part + i * 2));
    for (let letter = start; letter <= end && letter < 0xFFFF; letter++) {
      const own = range && u16(table, at + 16 + n * 6 + i * 2 + range + (letter - start) * 2);
      if (range ? own : (letter + shift) & 0xFFFF) letters.add(letter);
    }
  }
  return letters;
}
// The names a font carries inside: [number, text], Windows and Unicode, English.
function readNames(table) {
  const texts = u16(table, 4), names = new Map();
  for (let i = 0; i < u16(table, 2); i++) {
    const [platform, , , id, length, from] = Array.from({ length: 6 }, (_, k) => u16(table, 6 + i * 12 + k * 2));
    if (platform === 3) names.set(id, Buffer.from(table.subarray(texts + from, texts + from + length)).swap16().toString('utf16le'));
  }
  return names;
}
function writeNames(names) {
  const list = [...names].sort(([a], [b]) => a - b).map(([id, text]) => [id, Buffer.from(text, 'utf16le').swap16()]);
  const head = Buffer.alloc(6 + list.length * 12);
  [0, list.length, head.length].forEach((value, i) => head.writeUInt16BE(value, i * 2));
  let at = 0;
  list.forEach(([id, text], i) => {
    [3, 1, 0x409, id, text.length, at].forEach((value, k) => head.writeUInt16BE(value, 6 + i * 12 + k * 2));
    at += text.length;
  });
  return Buffer.concat([head, ...list.map(([, text]) => text)]);
}
// Its own names instead of the original's; the copyright line, the version and the licence stay.
function rename(font, old, weight) {
  const tables = unpack(font), style = WEIGHTS[weight], plain = weight === '400' || weight === '700';
  const names = new Map([0, 5, 13, 14].map(id => {
    if (!old.has(id)) throw new Error(`the source has no name ${id}`);
    return [id, old.get(id)];
  }));
  names.set(1, plain ? FAMILY : `${FAMILY} ${style}`).set(2, plain ? style : 'Regular').set(3, `${old.get(5)};${FAMILY} ${style}`)
    .set(4, `${FAMILY} ${style}`).set(6, `${FAMILY.replaceAll(' ', '')}-${style}`);
  if (!plain) names.set(16, FAMILY).set(17, style);
  for (const [id, text] of names) if (id !== 0 && /plex/i.test(text)) throw new Error(`name ${id} still says "${text}"`);
  tables.set('name', writeNames(names));
  // The list of a variable font's styles: nothing to list any more.
  tables.delete('STAT');
  return pack(tables);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [folder, file, licence] = process.argv.slice(2);
  if (!licence) throw new Error('usage: node tools/build-fonts.mjs <folder with harfbuzzjs and wawoff2> <IBMPlexSans[wdth,wght].ttf> <OFL.txt>');
  const library = createRequire(path.join(path.resolve(folder), 'index.js')), { compress } = library('wawoff2');
  const source = await fs.readFile(file), names = readNames(unpack(source).get('name'));
  const cut = await cutter(await fs.readFile(library.resolve('harfbuzzjs/dist/harfbuzz-subset.wasm')), source);
  await fs.mkdir(OUT, { recursive: true });
  await fs.copyFile(licence, path.join(OUT, 'OFL.txt'));
  for (const weight of Object.keys(WEIGHTS)) for (const [set, letters] of Object.entries(SETS)) for (const ending of ['', '-phone']) {
    const list = points(letters);
    const bare = cut(list, +weight, !ending), has = lettersOf(unpack(bare).get('cmap')), missing = list.filter(letter => !has.has(letter));
    if (missing.length) throw new Error(`${set}: the source has no ${missing.map(letter => 'U+' + letter.toString(16)).join(' ')}`);
    const font = Buffer.from(await compress(rename(bare, names, weight)));
    const name = `${weight}-${set}${ending}.woff2`;
    await fs.writeFile(path.join(OUT, name), font);
    console.log(name.padEnd(28), font.length);
  }
}
