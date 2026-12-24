// Warcraft III object-data files (war3map.w3u/w3t/w3b/w3h without levels,
// w3a/w3d/w3q with levels), versions 1 to 3: every object's modifications as
// { id, base, mods: { field: value | [values by level] } }. An ability's own numbers carry the
// column of the game's table they stand in beside a field id that differs by kind of ability
// (Htc1, Wrs1): `data` has them by column too, { A: [values by level] }, as a tooltip names
// them (<AHtc,DataA1>).
export function parseObjects(buf, leveled, strings = {}) {
  if (!buf || !buf.length) return {};
  let at = 0;
  const int = () => (at += 4, buf.readInt32LE(at - 4));
  const id = () => (at += 4, buf.toString('latin1', at - 4, at));
  const str = () => { const end = buf.indexOf(0, at); const s = buf.toString('utf8', at, end); at = end + 1; return s; };
  const version = int(), out = {};
  for (const custom of [false, true]) {
    const n = int();
    for (let i = 0; i < n; i++) {
      const base = id(), nid = id(), key = custom ? nid : base;
      const o = out[key] || (out[key] = { id: key, base: custom ? base : null, mods: {} });
      const sets = version >= 3 ? int() : 1;
      for (let s = 0; s < sets; s++) {
        if (version >= 3) int();
        const count = int();
        for (let m = 0; m < count; m++) {
          const field = id(), type = int();
          let level = 0, column = 0;
          if (leveled) level = int(), column = int();
          const v = type === 0 ? int() : type === 1 || type === 2 ? (at += 4, buf.readFloatLE(at - 4)) : str();
          at += 4;
          const val = typeof v === 'string' && /^TRIGSTR_\d+$/.test(v) ? strings[+v.slice(8)] ?? '' : v;
          if (column) ((o.data ||= {})['ABCDEFGHI'[column - 1]] ||= [])[Math.max(level, 1) - 1] = val;
          if (leveled && level > 0) (o.mods[field] = Array.isArray(o.mods[field]) ? o.mods[field] : [])[level - 1] = val;
          else o.mods[field] = val;
        }
      }
    }
  }
  return out;
}
// war3map.wts: STRING <n> { text }
export function parseStrings(buf) {
  const out = {};
  if (!buf) return out;
  for (const m of buf.toString('utf8').matchAll(/STRING (\d+)[^{]*\{\r?\n([\s\S]*?)\r?\n\}/g)) out[+m[1]] = m[2];
  return out;
}
