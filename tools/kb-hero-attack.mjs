// A hero's base attack cooldown (the map's ua1c) next to the one its card shows at
// level 1, which agility shortens by 1% a point. The wiki wrote the level-1 value
// from 1.55b on and the base value before: a version is told by which of the two
// comes out as the map's round numbers, and both fields are set either way.
//   addBaseAttack(heroes) sets hero.atkBase (and hero.atkSpeed for a base-value version)
// Usage: node tools/kb-hero-attack.mjs   (every version in web/kb and public/assets/kb-v1)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AGI_ATTACK_SPEED = 0.01;
const round = (v) => Math.round(v * 100) / 100;
const nice = (v) => Math.abs(v - round(v)) < 0.002;
const factor = (h) => 1 + (+h.agi || 0) * AGI_ATTACK_SPEED;

// Is a version's attack the base value? Decided over all of its heroes.
export function writesBase(heroes) {
  const list = heroes.filter((h) => +h.atkSpeed && +h.agi);
  return list.filter((h) => nice(+h.atkSpeed)).length > list.filter((h) => nice(h.atkSpeed * factor(h))).length;
}
export function addBaseAttack(heroes, base = writesBase(heroes)) {
  for (const h of heroes) {
    if (!+h.atkSpeed || h.atkBase != null) continue;
    if (base) h.atkBase = +h.atkSpeed, h.atkSpeed = h.atkBase / factor(h);
    else h.atkBase = round(h.atkSpeed * factor(h));
  }
  return heroes;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), kb = path.join(root, 'public/assets/kb-v1');
  const dirs = [path.join(root, 'web/kb'), ...(await fs.readdir(kb)).filter((v) => v !== 'changelog').map((v) => path.join(kb, v))];
  for (const dir of dirs) {
    const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.json') && !['index.json', 'versions.json'].includes(f));
    const packs = await Promise.all(files.map(async (f) => [f, JSON.parse(await fs.readFile(path.join(dir, f), 'utf8'))]));
    const withHeroes = packs.filter(([, p]) => p.data?.heroes?.length);
    const base = writesBase(withHeroes.flatMap(([, p]) => p.data.heroes));
    for (const [f, p] of withHeroes) addBaseAttack(p.data.heroes, base), await fs.writeFile(path.join(dir, f), JSON.stringify(p));
    console.log(`${path.relative(root, dir)}: ${withHeroes.length} races, ${base ? 'base' : 'level 1'} values`);
  }
}
