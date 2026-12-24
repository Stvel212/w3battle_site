// An optimized map's abilities (1.59b and later releases): the optimizer moves most of
// war3map.w3a into Units\AbilityData.slk (numbers by level) and Units\*Ability*.txt
// (names, tooltips, art). Read back as war3map.w3a's own objects, { id, base, mods },
// with the fields the knowledge-base tools read under their object-data ids. Only the
// map's own abilities (alias other than code); the game's stock rows stay out.

import { readFileSync } from 'node:fs';

// The game's own abilities (alias column of its abilitydata.slk files): the optimizer writes
// their full rows too, but only the map's own abilities belong to it.
const STOCK = new Set(JSON.parse(readFileSync(new URL('./w3-stock-abilities.json', import.meta.url), 'utf8')));

// SYLK cells: C;Y<row>;X<col>;K<value>, a row number carried over from the cell before.
function sylk(text) {
  const rows = {};
  let y = 0;
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('C;')) continue;
    let x = 0, k;
    for (const p of line.slice(2).split(';')) {
      if (p[0] === 'Y') y = +p.slice(1);
      else if (p[0] === 'X') x = +p.slice(1);
      else if (p[0] === 'K') k = p.slice(1);
    }
    if (k !== undefined) (rows[y] ||= {})[x] = k;
  }
  const head = rows[1] || {};
  delete rows[1];
  return Object.values(rows).map((r) => Object.fromEntries(Object.entries(r).map(([x, k]) => [String(head[x] ?? '').replace(/^"|"$/g, ''), k])));
}
// A cell's value: text without its quotes, a number as a number, "-" and "_" as none.
const cell = (k) => {
  if (k == null) return null;
  if (k[0] === '"') { const s = k.slice(1, -1); return /^\s*[-_]?\s*$/.test(s) ? null : s; }
  const n = Number(k);
  return Number.isFinite(n) ? n : k;
};
// A whole table by its first column, { AHtc: { alias: 'AHtc', DataA1: 175, … }, … }: the game's
// own tables and an optimized map's alike.
export function slkTable(text) {
  const out = {};
  for (const r of sylk(text)) {
    const row = Object.fromEntries(Object.entries(r).map(([k, v]) => [k, cell(v)])), id = Object.values(row)[0];
    if (id != null) out[id] = row;
  }
  return out;
}
// [id] sections of key=value lines.
function sections(text) {
  const out = {};
  let sec = null;
  for (const line of text.split(/\r?\n/)) {
    const h = /^\[([^\]]+)\]/.exec(line);
    if (h) { sec = out[h[1]] ||= {}; continue; }
    const kv = sec && /^([A-Za-z]\w*)=(.*)$/.exec(line);
    if (kv && !(kv[1] in sec)) sec[kv[1]] = kv[2];
  }
  return out;
}
// A text field by level, comma separated: a level's text in quotes when it holds a comma.
function levels(v) {
  if (v == null) return null;
  const out = [];
  for (let i = 0; i <= v.length;) {
    if (v[i] === '"') { const end = v.indexOf('"', i + 1), e = end < 0 ? v.length : end; out.push(v.slice(i + 1, e)); i = e + 2; }
    else { const end = v.indexOf(',', i), e = end < 0 ? v.length : end; out.push(v.slice(i, e)); i = e + 1; }
  }
  return out;
}

// Per-level SLK columns and the object-data field each becomes.
const LEVELED = { Area: 'aare', Rng: 'aran', Cool: 'acdn', Cost: 'amcs', Dur: 'adur', HeroDur: 'ahdu', targs: 'atar', Cast: 'acas' };
// A spell book's spells sit in its DataA.
const DATA_A = { Aspb: 'spb1' };

export function slkAbilities(get, strings = {}) {
  const data = get('Units\\AbilityData.slk');
  if (!data) return {};
  const str = (s) => typeof s === 'string' && /^TRIGSTR_\d+$/.test(s) ? strings[+s.slice(8)] ?? '' : s;
  const txt = {};
  for (const name of ['CampaignAbilityFunc', 'CampaignAbilityStrings', 'CommonAbilityFunc', 'CommonAbilityStrings', 'HumanAbilityFunc', 'HumanAbilityStrings',
    'OrcAbilityFunc', 'OrcAbilityStrings', 'UndeadAbilityFunc', 'UndeadAbilityStrings', 'NightElfAbilityFunc', 'NightElfAbilityStrings',
    'NeutralAbilityFunc', 'NeutralAbilityStrings', 'ItemAbilityFunc', 'ItemAbilityStrings']) {
    const b = get(`Units\\${name}.txt`);
    if (b) for (const [id, s] of Object.entries(sections(b.toString('utf8')))) txt[id] = { ...s, ...txt[id] };
  }
  const out = {};
  for (const r of sylk(data.toString('utf8'))) {
    const id = cell(r.alias), base = cell(r.code);
    if (!id || !base || id === base || STOCK.has(id)) continue;
    const n = Math.max(1, cell(r.levels) || 1), mods = {}, t = txt[id] || {};
    const put = (f, v) => { if (v != null && v !== '') mods[f] = v; };
    put('anam', str(cell(r.comments)));
    put('alev', n);
    put('aher', cell(r.hero));
    put('aite', cell(r.item));
    put('arac', cell(r.race));
    for (const [col, f] of Object.entries(LEVELED)) {
      const v = Array.from({ length: n }, (_, i) => cell(r[col + (i + 1)]));
      // The table has six levels' columns, and a level the optimizer leaves empty (the
      // seventh, or one with "-") has the level before it's value.
      for (let i = 1; i < n; i++) if (v[i] == null) v[i] = v[i - 1];
      if (v.some((x) => x != null)) mods[f] = v;
    }
    if (DATA_A[base]) put(DATA_A[base], cell(r.DataA1));
    for (const [key, f] of [['Tip', 'atp1'], ['Ubertip', 'aub1'], ['Untip', 'aut1'], ['Unubertip', 'auu1']]) {
      const v = levels(t[key]);
      if (v && v.some(Boolean)) mods[f] = v.map(str);
    }
    put('ahky', str(t.Hotkey));
    put('aart', str(t.Art));
    put('areq', str(t.Requires));
    put('arqa', str(t.Requiresamount));
    put('abpx', t.Buttonpos ? +t.Buttonpos.split(',')[0] : null);
    put('abpy', t.Buttonpos ? +t.Buttonpos.split(',')[1] : null);
    out[id] = { id, base, mods };
  }
  return out;
}
