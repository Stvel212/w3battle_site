#!/usr/bin/env node
// Compares a version built from a map with the wiki's structure (web/kb), place by
// place: each race's units, magic, upgrades, bonuses, heroes, auras and buildings by
// name. A map that renumbers its objects (1.59b) shows here as a wrong object in a
// place (a "Dark Spirit" where the Foundation is). Names the map really changed are
// listed in kb-wiki-check-accepted.json under the version, and are not reported again.
//   node tools/kb-wiki-check.mjs 1.59b
// kb-new-version.mjs runs it after every build.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const P = (s) => String(s || '').replace(/<[^>]+>/g, '').replace(/\|c[0-9a-f]{8}|\|r/gi, '').replace(/\s*\[[^\]]*\]\s*/g, '')
  .replace(/\(Lv\s*\d+\)/gi, '').replace(/\s+/g, ' ').trim().toLowerCase();
const read = (file) => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const lists = (d) => ({ units: Object.values(d.units || {}), magic: d.magic || [], baseUp: Object.values(d.baseUpgrades || {}),
  towerUp: d.towerUpgrades || [], bonuses: d.bonuses || [], heroes: d.heroes || [], auras: d.auras || [],
  fort: d.buildings?.fort || [], tower: [d.buildings?.tower], barrack: d.buildings?.barrack || [], t1: [d.t1spell], t2: [d.t2spell] });

export function wikiCheck(version) {
  const dir = `public/assets/kb-v1/${version.replace(/\s+/g, '-')}`, accepted = read('tools/kb-wiki-check-accepted.json')[version] || {};
  const out = [];
  let places = 0;
  for (const key of Object.values(read('web/kb/index.json').races)) {
    if (!fs.existsSync(path.join(root, dir, key + '.json'))) { out.push(`${key}: missing in ${dir}`); continue; }
    const w = lists(read(`web/kb/${key}.json`).data), b = lists(read(`${dir}/${key}.json`).data);
    for (const k of Object.keys(w)) for (let i = 0; i < Math.max(w[k].length, b[k].length); i++) {
      const x = w[k][i], y = b[k][i];
      if (!x && !y) continue;
      places++;
      const place = `${key}/${k}[${i}]`;
      if (P(x?.name) === P(y?.name) || P(accepted[place]) === P(y?.name)) continue;
      out.push(`${place}: wiki ${x?.id}:"${P(x?.name)}", ${version} ${y?.id}:"${P(y?.name)}"`);
    }
  }
  return { places, differ: out };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const version = process.argv[2];
  if (!version) throw new Error('usage: node tools/kb-wiki-check.mjs <version>');
  const { places, differ } = wikiCheck(version);
  console.log(differ.length ? differ.join('\n') : 'no differences');
  console.log(`${version} against the wiki: ${places} places, ${differ.length} differ (not in kb-wiki-check-accepted.json)`);
  process.exitCode = differ.length ? 1 : 0;
}
