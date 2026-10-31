// Refreshes the names and descriptions of the knowledge base (web/kb/*.json) from
// the map's own object data: the object editing output WurstScript writes when it
// builds the map (<map repo>/_build/cache/objectEditingOutput). Icons and numbers
// stay as they are; only texts of objects the map defines are replaced.
// Usage: node tools/kb-map-texts.mjs <map repo> [--dry]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const kbDir = path.join(root, 'web/kb');

// Every object of every w3? export: typed setters by name, raw fields by code,
// each keyed by level (0 when the field has none).
export function readMapObjects(dir) {
  const objs = new Map();
  for (const file of fs.readdirSync(dir)) {
    const kind = /_(w3\w)\.wurst\.txt$/.exec(file)?.[1];
    if (!kind) continue;
    const text = fs.readFileSync(path.join(dir, file), 'utf8');
    for (const block of text.split(/\n@compiletime function /).slice(1)) {
      const id = /^create_\w+?_(\S{4})\(\)/.exec(block)?.[1];
      if (!id) continue;
      const fields = {};
      const put = (key, level, value) => ((fields[key] ||= {})[level] = value);
      const str = (s) => JSON.parse(s.replace(/\t/g, '\\t'));
      for (const m of block.matchAll(/\.\.(set(?!LvlData|String|Int|Real|Unreal|Boolean)\w+)\((?:(\d+), )?("(?:[^"\\]|\\.)*")\)/g))
        put(m[1], +(m[2] || 0), str(m[3]));
      for (const m of block.matchAll(/\.\.(setButtonPosition\w+)\((-?\d+)\)/g)) put(m[1], 0, +m[2]);
      for (const m of block.matchAll(/\.\.setLvlDataString\("(\w{4})", (\d+), \d+, ("(?:[^"\\]|\\.)*")\)/g)) put('raw_' + m[1], +m[2], str(m[3]));
      for (const m of block.matchAll(/\.\.setString\("(\w{4})", ("(?:[^"\\]|\\.)*")\)/g)) put('raw_' + m[1], 0, str(m[2]));
      // What the object derives from: a base rawcode, or a stdlib class naming one.
      const head = /^create_\S+\(\)\s*\n\s*(.*)/.exec(block)?.[1] || '';
      const derived = /'[^']{4}', '([^']{4})'\)/.exec(head)?.[1] || null, cls = /new (AbilityDefinition\w+)\(/.exec(head)?.[1] || null;
      objs.set(id, { id, kind, fields, base: derived, cls });
    }
  }
  return objs;
}

// WC3 tooltip markup to the knowledge base's: colour codes become spans, |n line breaks.
export function w3ToHtml(s) {
  let out = '', open = 0;
  for (const part of String(s).split(/(\|c[0-9a-fA-F]{8}|\|r|\|n)/)) {
    if (/^\|c/.test(part)) out += `<span class="w3-colored" style="color: #${part.slice(4).toLowerCase()}${part.slice(2, 4).toLowerCase()}">`, open++;
    else if (part === '|r') open > 0 && (out += '</span>', open--);
    else if (part === '|n') out += '<br/>';
    else out += part.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  return out + '</span>'.repeat(open);
}
const plain = (s) => String(s ?? '').replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
  .replace(/\|c[0-9a-fA-F]{8}|\|r/g, '').replace(/\|n/g, ' ').replace(/\s+/g, ' ').trim();

// Share of words two texts have in common (0..1).
export function likeness(a, b) {
  const A = new Set(plain(a).toLowerCase().split(/\W+/).filter(Boolean)), B = new Set(plain(b).toLowerCase().split(/\W+/).filter(Boolean));
  if (!A.size || !B.size) return 0;
  let n = 0;
  A.forEach((w) => B.has(w) && n++);
  return n / Math.max(A.size, B.size);
}
// The level asked for, else the first level a field has, or the field without a level.
export const value = (o, key, level) => {
  const f = o.fields[key];
  if (!f) return null;
  if (level != null && f[level] != null) return f[level];
  const levels = Object.keys(f).map(Number).sort((a, b) => a - b);
  return f[levels.find((l) => l >= 1) ?? levels[0]];
};
// The level a knowledge base entry stands for: "(Lv2)" or "[Level 2]" in its name.
const levelOf = (o) => +(/\(Lv(\d+)\)|\[Level (\d+)\]/.exec(plain(o.name))?.slice(1).find(Boolean) || 0) || null;
// Candidate fields per object kind, as the wiki generator named them.
const NAME = { w3u: ['setTooltipBasic', 'raw_utip', 'setName', 'raw_unam'], w3t: ['setTooltipBasic', 'raw_utip', 'setName', 'raw_unam'],
  w3a: ['setTooltipNormal', 'raw_atp1', 'setTooltipLearn', 'raw_aret', 'setName', 'raw_anam'], w3q: ['raw_gtp1', 'raw_gnam'], w3h: ['setTooltipNormal', 'raw_ftip'] };
const DESC = { w3u: ['setTooltipExtended', 'raw_utub'], w3t: ['setTooltipExtended', 'raw_utub', 'setDescription', 'raw_ides'],
  w3a: ['setTooltipNormalExtended', 'raw_aub1', 'setTooltipLearnExtended', 'raw_arut'], w3q: ['raw_gub1'], w3h: ['setTooltipNormalExtended', 'raw_fube'] };

function kbObjects(each) {
  for (const file of fs.readdirSync(kbDir).filter((f) => f.endsWith('.json') && f !== 'index.json')) {
    const pack = JSON.parse(fs.readFileSync(path.join(kbDir, file), 'utf8'));
    let changed = false;
    const walk = (o) => {
      if (Array.isArray(o)) return o.forEach(walk);
      if (!o || typeof o !== 'object') return;
      // The race itself (the pack's root) joins two map texts into one: left alone.
      if (o !== pack.data && typeof o.id === 'string' && (o.name || o.description)) changed = each(o, file) || changed;
      Object.values(o).forEach(walk);
    };
    // The race picker (races.json) keeps its short names: the map's carry faction and hotkey.
    if (file !== 'races.json') walk(pack.data);
    if (changed) fs.writeFileSync(path.join(kbDir, file), JSON.stringify(pack));
  }
}

// Which field the wiki took a text from: the candidate that most often equals it.
// Unchanged objects agree exactly, so the vote settles the field per kind and slot.
function chooseFields(objs) {
  const votes = {};
  kbObjects((o) => {
    const ob = objs.get(o.id);
    if (!ob) return false;
    for (const [slot, table] of [['name', NAME], ['description', DESC]]) {
      if (!o[slot]) continue;
      const style = slot === 'name' && /\[/.test(plain(o.name)) ? 'bracket' : 'plain';
      for (const key of table[ob.kind] || []) {
        const v = value(ob, key);
        if (v != null && plain(v) === plain(o[slot])) {
          const k = `${ob.kind}.${slot}.${style}`;
          (votes[k] ||= {})[key] = (votes[k][key] || 0) + 1;
        }
      }
    }
    return false;
  });
  return Object.fromEntries(Object.entries(votes).map(([k, v]) => [k, Object.entries(v).sort((a, b) => b[1] - a[1])[0][0]]));
}

export function refreshTexts(mapRepo, { dry = false } = {}) {
  const objs = readMapObjects(path.join(mapRepo, '_build/cache/objectEditingOutput'));
  const fields = chooseFields(objs);
  const stats = { objects: objs.size, fields, checked: 0, names: 0, descriptions: 0, skipped: 0, samples: [], conflicts: [] };
  kbObjects((o, file) => {
    const ob = objs.get(o.id);
    if (!ob) return false;
    stats.checked++;
    let changed = false;
    const pick = (slot) => {
      const style = slot === 'name' && /\[/.test(plain(o.name)) ? 'bracket' : 'plain', key = fields[`${ob.kind}.${slot}.${style}`];
      return key ? value(ob, key, levelOf(o)) : null;
    };
    // The map reuses ids between versions, so the same id must still be the same object:
    // its name mostly agrees, or (a renamed ability, never a unit) its text nearly does.
    const newName = pick('name'), newDesc = pick('description');
    const nameLike = !o.name || newName == null ? 1 : likeness(o.name, newName);
    const textLike = o.description && newDesc != null ? likeness(o.description, newDesc) : nameLike;
    const same = (nameLike >= 0.5 && textLike >= 0.5) || (ob.kind !== 'w3u' && textLike >= 0.8);
    if (!same) {
      stats.skipped++, stats.conflicts.length < 40 && stats.conflicts.push(`${file} ${o.id}: "${plain(o.name)}" vs map "${plain(newName)}"`);
      return false;
    }
    for (const slot of ['name', 'description']) {
      if (!o[slot]) continue;
      const v = slot === 'name' ? newName : newDesc;
      if (v == null || plain(v) === plain(o[slot])) continue;
      // A variant the map tells apart, "Profit (Max)", stays under the wiki's one name.
      if (slot === 'name' && plain(v).startsWith(plain(o.name) + ' (')) continue;
      // The wiki joined every level's text into one; the map's first level alone is less.
      if (slot === 'description' && plain(o.description).replace(/\s/g, '').includes(plain(v).replace(/\s/g, ''))) continue;
      stats[slot === 'name' ? 'names' : 'descriptions']++;
      stats.samples.length < 15 && stats.samples.push(`${file} ${o.id} ${slot}: "${plain(o[slot]).slice(0, 70)}" -> "${plain(v).slice(0, 70)}"`);
      if (!dry) o[slot] = w3ToHtml(v), changed = true;
    }
    return changed;
  });
  return stats;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!process.argv[2]) throw new Error('usage: node tools/kb-map-texts.mjs <map repo> [--dry]');
  console.log(JSON.stringify(refreshTexts(process.argv[2], { dry: process.argv.includes('--dry') }), null, 1));
}
