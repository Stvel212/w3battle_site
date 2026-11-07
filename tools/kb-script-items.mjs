// The skills the script teaches each unit type (SelectHeroSkill under a branch on
// its type) and the items it gives by hero level (UnitAddItemById under `if level>=N`),
// from a map's war3map.j split in trimmed lines. Shared by tools/kb-bonus-heroes.mjs
// and tools/kb-draconid-aspects.mjs.
const fcc = (n) => String.fromCharCode(n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255);
export function scriptHeroLists(j, map) {
  // The integer globals the script sets once (an item or unit type kept in a variable:
  // Iskar's branch compares with one).
  const globals = new Set(), value = {};
  for (const l of j) {
    const g = /^integer (\w+)(?:=\d+)?$/.exec(l);
    g && globals.add(g[1]);
  }
  // An id as the script writes it: decimal, hex ($49303259, 1.58 to 1.58c) or 'I02Y'.
  const ID = String.raw`\d{9,10}|\$[0-9a-fA-F]{8}|'[\w!]{4}'`;
  const literal = (w) => /^\d{9,10}$/.test(w) ? fcc(+w) : /^\$/.test(w) ? fcc(parseInt(w.slice(1), 16)) : /^'.{4}'$/.test(w) ? w.slice(1, 5) : null;
  for (const l of j) {
    const s = new RegExp(`^set (\\w+)=(${ID})$`).exec(l);
    s && globals.has(s[1]) && !(s[1] in value) && (value[s[1]] = literal(s[2]));
  }
  const idOf = (w) => literal(w) ?? value[w] ?? null;
  // UnitAddItemById and the functions that only call it (a Wurst build's wrapper).
  const adds = ['UnitAddItemById'];
  for (let i = 0; i + 1 < j.length; i++) {
    const f = /^function (\w+) takes unit \w+,integer \w+ returns item$/.exec(j[i]);
    f && /^return UnitAddItemById\(\w+,\w+\)$/.test(j[i + 1]) && adds.push(f[1]);
  }
  // A branch on a unit type: `if x==<unit> then`, the type written out or in a global.
  const branch = (l) => {
    const b = /^(?:if|elseif) \w+==([\w$']+) then$/.exec(l), id = b && idOf(b[1]);
    return id && map.unit[id] ? id : null;
  };
  // Per unit type: the skills taught under its branch and the items given by level.
  const taught = {}, given = {};
  for (let i = 0; i < j.length; i++) {
    const unit = branch(j[i]);
    if (!unit) continue;
    const skills = [], items = [];
    let level = 0;
    const local = {};
    for (let k = i + 1; k < j.length; k++) {
      const l = j[k];
      if (l === 'endfunction' || branch(l)) break;
      // A skill or an item kept in a variable first (`set Ugu=ML`).
      const set = /^set (\w+)=([\w$']+)$/.exec(l);
      if (set) { local[set[1]] = set[2]; continue; }
      const ref = (w) => idOf(w) ?? (local[w] && idOf(local[w]));
      const s = /^call SelectHeroSkill\(\w+,([\w$']+)\)$/.exec(l), skill = s && ref(s[1]);
      if (skill) { skills.push(skill); continue; }
      if (skills.length) break;
      // `if lvl>=8 then`, or in one line with the check that it lacks the item (1.58c:
      // `elseif lvl>=8 and has(u,I)==false then`).
      const lv = /^(?:if|elseif) \w+>=(\d+)(?: and .*)? then$/.exec(l);
      if (lv) { level = +lv[1]; continue; }
      const it = new RegExp(`^call (?:${adds.join('|')})\\(\\w+,([\\w$']+)\\)$`).exec(l);
      const item = it && ref(it[1]);
      if (item && level && map.item?.[item] && !items.some((x) => x.id === item)) items.push({ id: item, level });
    }
    // The longest list: another branch may teach a computer's hero only its first skill.
    if (skills.length > (taught[unit] || []).length) taught[unit] = skills;
    if (items.length >= 2 && !given[unit]) given[unit] = items;
  }
  return { taught, given };
}
