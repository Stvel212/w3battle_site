// Knowledge-base nodes (the Survival Chaos wiki's format) built from a map's object
// data: each field from the object-data fields it is read from. tools/kb-map-versions.mjs
// keeps a later wiki version's field wherever those source fields did not change.

// Map text to the wiki's markup: |cAARRGGBB..|r spans and |n line breaks.
export function fmt(s) {
  if (s == null) return '';
  let out = '', open = 0;
  const str = String(s);
  for (let i = 0; i < str.length; i++) {
    if (str[i] === '|' && /^[cC][0-9a-fA-F]{8}/.test(str.slice(i + 1, i + 10))) {
      const hex = str.slice(i + 2, i + 10);
      out += `<span class="w3-colored" style="color: #${hex.slice(2)}${hex.slice(0, 2)}">`, open++, i += 9;
    } else if (str[i] === '|' && /[rR]/.test(str[i + 1])) open && (out += '</span>', open--), i++;
    else if (str[i] === '|' && /[nN]/.test(str[i + 1])) out += '<br/>', i++;
    else out += str[i];
  }
  return out + '</span>'.repeat(open);
}
export const plain = (s) => String(s ?? '').replace(/\|[cC][0-9a-fA-F]{8}/g, '').replace(/\|[rR]/g, '').replace(/\|[nN]/g, ' ');
const list = (s) => typeof s === 'string' && s ? s.split(',').map((x) => x.trim()).filter(Boolean) : [];
const lv = (v, i = 0) => Array.isArray(v) ? v[i] : v;
const levels = (v) => Array.isArray(v) ? v.map((x) => x ?? null) : v == null ? [] : [v];
const num = (v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v;

// Each node field: the object-data fields it is read from, and how.
export const FIELDS = {
  unit: {
    name: [['unam'], (m) => plain(m.unam)],
    hotkey: [['uhot'], (m) => m.uhot ?? ''],
    description: [['utub'], (m) => fmt(m.utub)],
    cost: [['ugol'], (m) => m.ugol],
    hp: [['uhpm'], (m) => m.uhpm],
    hpReg: [['uhpr'], (m) => num(m.uhpr)],
    mp: [['umpm'], (m) => m.umpm || ' - '],
    mpReg: [['umpr', 'umpm'], (m) => m.umpm ? num(m.umpr) : ' - '],
    def: [['udef'], (m) => num(m.udef)],
    defType: [['udty'], (m) => m.udty],
    atk: [['ua1b', 'ua1d', 'ua1s'], (m) => `${m.ua1b + m.ua1d}-${m.ua1b + m.ua1d * m.ua1s}`],
    atkType: [['ua1t'], (m) => m.ua1t],
    atkRange: [['ua1r'], (m) => m.ua1r],
    atkSpeed: [['ua1c'], (m) => num(m.ua1c)],
    weaponType: [['ua1w'], (m) => m.ua1w],
    upgrades: [['upgr'], (m) => list(m.upgr)],
    bounty: [['upoi'], (m) => m.upoi],
    fullName: [['upro'], (m) => list(m.upro)[0] ?? ''],
    stat: [['upra'], (m) => m.upra],
    agi: [['uagi'], (m) => m.uagi], str: [['ustr'], (m) => m.ustr], int: [['uint'], (m) => m.uint],
    agiLvl: [['uagp'], (m) => num(m.uagp)], strLvl: [['ustp'], (m) => num(m.ustp)], intLvl: [['uinp'], (m) => num(m.uinp)],
  },
  ability: {
    name: [['atp1'], (m, i) => fmt(lv(m.atp1, i))],
    hotkey: [['ahky'], (m) => m.ahky ?? ''],
    description: [['aub1'], (m, i) => fmt(lv(m.aub1, i))],
    area: [['aare'], (m) => levels(m.aare).map(num)],
    range: [['aran'], (m) => levels(m.aran).map(num)],
    cooldown: [['acdn'], (m) => levels(m.acdn).map(num)],
    cost: [['amcs'], (m) => levels(m.amcs)],
    duration: [['adur'], (m) => levels(m.adur).map(num)],
    targets: [['atar'], (m) => list(lv(m.atar))],
  },
  upgrade: {
    name: [['gtp1'], (m, i) => fmt(lv(m.gtp1, i))],
    hotkey: [['ghk1'], (m, i) => lv(m.ghk1, i) ?? ''],
    description: [['gub1'], (m, i) => fmt(lv(m.gub1, i))],
    cost: [['gglb', 'gglm', 'glvl'], (m) => Array.from({ length: m.glvl }, (_, i) => m.gglb + m.gglm * i)],
    timers: [['gtib', 'gtim', 'glvl'], (m) => Array.from({ length: m.glvl }, (_, i) => m.gtib + m.gtim * i)],
  },
  item: {
    name: [['unam'], (m) => plain(m.unam)],
    description: [['utub'], (m) => fmt(m.utub)],
  },
};
