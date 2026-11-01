// Fetches the earlier Reborn versions the Survival Chaos wiki (screborn.uk) keeps,
// each one in the knowledge-base layout of tools/kb-import.mjs:
//   public/assets/kb-v1/<version>/<key>.json, .../img/<key>.webp and index.json,
// served as they are: a version never changes, so it keeps one address outside the
// artwork revision every build renews,
// and lists them in web/kb/versions.json for the version picker. The latest version
// stays the one in web/kb, which is checked against the map itself.
// Usage: node tools/kb-versions.mjs [--changelogs]   (--changelogs: the changelogs alone)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { webpSize } from './kb-import.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://screborn.uk', NUXT = SITE + '/_nuxt/';
// The wiki's own latest version is older than the map our web/kb follows.
const SKIP = new Set(['1.59a']);
const CURRENT = '1.59a fix5';

const text = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.text();
};
const bytes = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
};
// A data chunk is read as text, never run: `const e=<data>,t=<icons>,a={data:e,icons:t};`
// where <data> is JSON.parse(`<json>`) or a minified object literal. This reads
// literals only (objects, arrays, strings, numbers, true/false/null, !0/!1, void 0).
function literal(js, at) {
  const ws = () => { while (/\s/.test(js[at])) at++; };
  const str = (q) => {
    let out = '';
    for (at++; js[at] !== q; at++) {
      if (js[at] === '\\') {
        const c = js[++at];
        if (c === 'u') out += String.fromCharCode(parseInt(js.slice(at + 1, at + 5), 16)), at += 4;
        else if (c === 'x') out += String.fromCharCode(parseInt(js.slice(at + 1, at + 3), 16)), at += 2;
        else out += { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' }[c] ?? c;
      } else if (q === '`' && js[at] === '$' && js[at + 1] === '{') throw new Error('template expression');
      else out += js[at];
    }
    at++;
    return out;
  };
  const value = () => {
    ws();
    const c = js[at];
    if (c === '{') {
      const o = {};
      for (at++; ws(), js[at] !== '}';) {
        const key = /["'`]/.test(js[at]) ? str(js[at]) : /^[\w$]+/.exec(js.slice(at))[0];
        /["'`]/.test(js[at - 1]) || (at += key.length);
        ws(); if (js[at++] !== ':') throw new Error('expected : at ' + at);
        o[key] = value(), ws(), js[at] === ',' && at++;
      }
      return at++, o;
    }
    if (c === '[') {
      const a = [];
      for (at++; ws(), js[at] !== ']';) a.push(value()), ws(), js[at] === ',' && at++;
      return at++, a;
    }
    if (/["'`]/.test(c)) return str(c);
    if (js.startsWith('JSON.parse(', at)) {
      at += 11, ws();
      const s = str(js[at]);
      return ws(), at++, JSON.parse(s);
    }
    for (const [w, v] of [['true', true], ['false', false], ['null', null], ['!0', true], ['!1', false], ['void 0', undefined]])
      if (js.startsWith(w, at)) return at += w.length, v;
    const n = /^-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i.exec(js.slice(at));
    if (n) return at += n[0].length, +n[0];
    throw new Error(`unexpected ${js.slice(at, at + 20)}`);
  };
  const v = value();
  return [v, at];
}
async function load(chunk) {
  const js = await text(NUXT + chunk);
  const m = /const (\w+)=/.exec(js);
  if (!m) throw new Error(`${chunk}: no data`);
  const [data, end] = literal(js, m.index + m[0].length);
  // The icons follow as `,t={...}` or `,t=JSON.parse(...)` unless the chunk has none.
  const i = /^\s*,\s*(\w+)=(?=\{|JSON\.parse\()/.exec(js.slice(end));
  const icons = i && !js.slice(end + i[0].length).startsWith('{data:') ? literal(js, end + i[0].length)[0] : {};
  return { data, icons };
}

const html = await text(SITE + '/oz/races');
const entry = [...html.matchAll(/\/_nuxt\/([A-Za-z0-9_-]+\.js)/g)].map((m) => m[1]);
let registry = null;
for (const chunk of new Set(entry)) {
  const js = await text(NUXT + chunk);
  if (js.includes('"./oz/')) { registry = js; break; }
}
if (!registry) throw new Error('no version registry found');
const versions = [...registry.matchAll(/"\.\/oz\/([^/"]+)\/index\.ts":\(\)=>\w+\(\(\)=>import\("\.\/([^"]+)"\)/g)].map((m) => [m[1], m[2]]);
// Changelogs between neighbouring Reborn versions: changes and an icon sprite each,
// written to public/assets/kb-v1/changelog/<from>-<to>.json and img/<from>-<to>.webp.
const urls = {};
for (const m of registry.matchAll(/(\w+)=""\+new URL\("([^"]+\.webp)",import\.meta\.url\)\.href/g)) urls[m[1]] = NUXT + m[2];
// A small sprite is inlined as a data URI.
for (const m of registry.matchAll(/(\w+)="data:image\/webp;base64,([A-Za-z0-9+/=]+)"/g)) urls[m[1]] = Buffer.from(m[2], 'base64');
const changelogs = [];
await fs.mkdir(path.join(root, 'public/assets/kb-v1/changelog/img'), { recursive: true });
for (const m of registry.matchAll(/"\.\/(1\.[\w.]+-1\.[\w.]+)\.json":\(\)=>\w+\(\(\)=>import\("\.\/([^"]+)"\)/g)) {
  const [, name, chunk] = m, sprite = (new RegExp(`"\\./${name.replace(/\./g, '\\.')}\\.webp":(\\w+)`).exec(registry) || [])[1];
  const { data, icons } = await load(chunk), img = Buffer.isBuffer(urls[sprite]) ? urls[sprite] : await bytes(urls[sprite]);
  await fs.writeFile(path.join(root, 'public/assets/kb-v1/changelog/img', name + '.webp'), img);
  await fs.writeFile(path.join(root, 'public/assets/kb-v1/changelog', name + '.json'), JSON.stringify({ ...data, sprite: webpSize(img), icons }));
  changelogs.push(name);
  console.log(`changelog ${name}`);
}
const done = [];
for (const [version, chunk] of process.argv.includes('--changelogs') ? [] : versions) {
  if (SKIP.has(version)) continue;
  const index = await text(NUXT + chunk);
  const sprites = {}, vars = {};
  for (const m of index.matchAll(/(\w+)=""\+new URL\("([^"]+\.webp)",import\.meta\.url\)\.href/g)) vars[m[1]] = m[2];
  for (const m of index.matchAll(/"\.\/([a-z_]+)\.webp":(\w+)/g)) sprites[m[1]] = vars[m[2]];
  // The races sprite comes from a module of its own.
  const racesMod = /import (\w+) from"\.\/([^"]+)"/.exec(index);
  if (racesMod) for (const m of index.matchAll(/"\.\/([a-z_]+)\.webp":(\w+)/g)) if (m[2] === racesMod[1]) sprites[m[1]] = (/new URL\("([^"]+\.webp)"/.exec(await text(NUXT + racesMod[2])) || [])[1];
  const dir = path.join(root, 'public/assets/kb-v1', version);
  await fs.mkdir(path.join(dir, 'img'), { recursive: true });
  const races = {};
  for (const m of index.matchAll(/"\.\/([a-z_]+)\.json":\(\)=>\w+\(\(\)=>import\("\.\/([^"]+)"\)/g)) {
    const [, key, dataChunk] = m, mod = await load(dataChunk);
    if (!sprites[key]) { console.warn(`${version} ${key}: no sprite`); continue; }
    const img = await bytes(NUXT + sprites[key]);
    await fs.writeFile(path.join(dir, 'img', key + '.webp'), img);
    await fs.writeFile(path.join(dir, key + '.json'), JSON.stringify({ key, version, sprite: webpSize(img), icons: mod.icons || {}, data: mod.data }));
    if (mod.data && mod.data.key === key && mod.data.id) races[mod.data.id] = key;
  }
  await fs.writeFile(path.join(dir, 'index.json'), JSON.stringify({ version, races }, null, 1) + '\n');
  done.push(version);
  console.log(`${version}: ${Object.keys(races).length} races`);
}
const history = done.length ? done.reverse() : JSON.parse(await fs.readFile(path.join(root, 'web/kb/versions.json'), 'utf8')).history;
await fs.writeFile(path.join(root, 'web/kb/versions.json'), JSON.stringify({ current: CURRENT, history, changelogs: changelogs.reverse() }, null, 1) + '\n');
