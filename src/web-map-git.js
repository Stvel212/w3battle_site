import { ApiError } from './web-common.js';
import { FIELDS } from './web-map-fields.js';
import { raceEmoji } from './web-map-emoji.js';

// The technical changelog: what the map's source (its private GitHub repository) says
// changed between two commits an admin picks. The site reads it with a read-only
// token (the secret GITHUB_MAP_TOKEN): the branches, a branch's latest commits, and
// the comparison of two, written as patch notes in Markdown (see techMarkdown).
const REPO = /^[\w.-]{1,100}\/[\w.-]{1,100}$/, SHA = /^[0-9a-f]{7,40}$/i, BRANCH = /^[\w./-]{1,100}$/;
const MAX_TEXT = 55000;

export function repoOf(env) {
  const repo = String(env.MAP_REPO || 'Stvel212/SurvivalChaosReborn');
  return REPO.test(repo) ? repo : null;
}

async function github(env, path) {
  const token = String(env.GITHUB_MAP_TOKEN || '').trim(), repo = repoOf(env);
  if (!token || !repo) throw new ApiError(503, 'no_github');
  const response = await fetch(`https://api.github.com/repos/${repo}${path}`, { headers: {
    Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'w3battle-site' } });
  if (response.status === 404) throw new ApiError(404, 'git_not_found');
  if (response.status === 401 || response.status === 403) throw new ApiError(502, 'github_denied');
  if (!response.ok) throw new ApiError(502, 'github_failed');
  return response.json();
}

const commitView = c => ({ sha: c.sha, date: String(c.commit?.committer?.date || c.commit?.author?.date || '').slice(0, 10),
  message: String(c.commit?.message || '').split('\n')[0].slice(0, 200), author: c.author?.login || c.commit?.author?.name || '',
  merge: (c.parents || []).length > 1 });

export async function gitCommits(env, branch) {
  if (branch && !BRANCH.test(branch)) throw new ApiError(400, 'bad_branch');
  const [info, branches] = await Promise.all([github(env, ''), github(env, '/branches?per_page=100')]);
  const name = branch || info.default_branch;
  const commits = await github(env, `/commits?sha=${encodeURIComponent(name)}&per_page=100`);
  return { branch: name, branches: branches.map(b => b.name), commits: commits.map(commitView) };
}

// The digest reads like patch notes, not like a diff: by race, the numbers that changed
// in the objects' data ("**Footman**: HP 400 -> 450"), the objects whose descriptions
// changed and those added or removed; other code is left out, and so are commit
// messages that say nothing ("fix", "123"). Patch notes the repository keeps
// (PATCHNOTES_*.md) that changed in the range come back whole, to import.
const SETTER = { HitPoints: 'HP', HitPointsMaximumBase: 'HP', ManaMaximum: 'mana', ManaMaximumBase: 'mana', Armor: 'armor', ArmorBase: 'armor', DefenseBase: 'armor',
  AttackDamageBase: 'damage', AttackBaseDamage: 'damage', AttackCooldown: 'attack cooldown', AttackRange: 'attack range', GoldCost: 'gold cost', LumberCost: 'lumber cost',
  Cooldown: 'cooldown', ManaCost: 'mana cost', CastRange: 'cast range', AreaofEffect: 'area', AreaOfEffect: 'area', DurationNormal: 'duration', DurationHero: 'hero duration',
  MovementSpeedBase: 'move speed', MoveSpeed: 'move speed', HitPointsRegenerationRate: 'HP regen', ManaRegeneration: 'mana regen', BuildTime: 'build time' };
const FIELD = { acdn: 'cooldown', amcs: 'mana cost', adur: 'duration', ahdu: 'hero duration', aran: 'cast range', aare: 'area',
  ua1b: 'damage', ua1d: 'damage dice', ua1s: 'dice sides', ua1c: 'attack cooldown', ua2c: 'attack 2 cooldown', ua1r: 'attack range', uhpm: 'HP', uhpr: 'HP regen',
  umpm: 'mana', umpr: 'mana regen', udef: 'armor', ugol: 'gold cost', ulum: 'lumber cost', ubld: 'build time', umvs: 'move speed',
  gcst: 'gold cost', gtim: 'research time', glvl: 'levels' };
const KINDS = { Bonuses: 'Bonus', Heroes: 'Hero', HeroAbilities: 'Hero', Spells: 'Spell', Ultimates: 'Ultimate', Items: 'Item', Castles: 'Fortress' };
const STOP = new Set(['to', 'of', 'the', 'for', 'per', 'a', 'an', 'and', 'by', 'in', 'on', 'with', 'at']);
// A sign only where it starts a number; "400-800" a range, one number.
const NUM = /(?:(?<![\w)%])[+-])?\d+(?:\.\d+)?(?:-\d+(?:\.\d+)?)?%?(?:\/[+-]?\d+(?:\.\d+)?(?:-\d+(?:\.\d+)?)?%?)*/g;
const isData = l => /^\s*\.\.|setLvlData|createObjectDefinition|new \w*Definition|create\w*Def[ei]nition|"[^"]*\s[^"]*"/.test(l);
const short = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;
const words = s => s.replace(/([a-z\d])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2').replace(/[_-]+/g, ' ').trim();
// A line's text: Warcraft colour codes, Wurst's string joins and quotes gone.
const clean = s => s.replace(/\|c[0-9a-f]{8}/gi, '').replace(/\|r/gi, '').replace(/\|n/gi, ' ').replace(/\\\\/g, '\\')
  .replace(/"\s*\+\s*"/g, '').replace(/^\s*\.\./, '').replace(/^[\w.]+\(\s*(?=")/, '').replace(/"/g, '').replace(/\)\s*$/, '')
  .replace(/^[\s+/]+|[\s+/;,]+$/g, '').replace(/\s+/g, ' ').trim();
const shape = s => s.replace(NUM, '#');

export function areaOf(file) {
  const m = /^wurst\/(?:Races|Heroes|Bonuses|Spells|Objects\/HeroAbilities|Objects\/Heroes|Objects\/Castles)\/([^/]+)\//.exec(file);
  if (m && !/\.wurst$/.test(m[1])) return words(m[1]);
  const c = /MainCastle([A-Z][A-Za-z]+)\.wurst$/.exec(file);
  if (c) return words(c[1]);
  if (/^wurst\/Items\//.test(file)) return 'Items';
  if (/^wurst\/Ultimates\//.test(file)) return 'Ultimates';
  return '';
}
// The object a file defines: its name from the file's, its kind from the folder.
export function objectOf(file) {
  const parts = file.replace(/^wurst\//, '').replace(/\.(wurst|j)$/, '').split('/');
  const kind = KINDS[[...parts].reverse().find(p => KINDS[p])] || '';
  const base = parts.at(-1);
  return { kind: /^MainCastle/.test(base) ? 'Fortress' : kind, name: /^MainCastle/.test(base) ? '' : words(base.replace(/Bonus$/, '')) };
}

const TOOLTIP = 'tooltip';
// A number as people write it: 3.0 -> 3, 0.77000004 -> 0.77.
const num = s => s.replace(/\d+\.\d+/g, m => String(Math.round(+m * 100) / 100));
// What a field is: the names above, else the Wurst standard library's (FIELDS), else
// the setter's. Fields of how an object looks or sounds, not how it plays, are left out.
const COSMETIC = /\b(art|arts|sound|sounds|soundset|button|tinting|model|models|icon|scale|scaling|shadow|tooltip|hotkey|name|names|description|animation|animations|selection|colou?r|portrait|attachment|attachments|lightning|order|suffix|editor|minimap|click|elevation|occlusion|fog|blend|text|arc|offset|height|launch|impact|death type|category|classification|model file|projectile art)\b/i;
const fieldOf = (setter, code) => {
  const f = FIELD[code] || (code && FIELDS[code]) || SETTER[setter]
    || (/^(LvlData|Real|Unreal|Int|Integer|Float|String|Boolean)/.test(setter) ? code || '' : words(setter).toLowerCase());
  return f.replace(/([a-z])(\d)\b/gi, '$1 $2').replace(/ (base|normal)$/, '');
};

// The new version of a file, by line number: the whole file when it was read, else the
// lines its patch shows.
function docOf(patch, text) {
  if (text != null) return String(text).split('\n');
  const doc = [];
  let n = 0;
  for (const l of String(patch || '').split('\n')) {
    const h = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l);
    if (h) n = +h[1] - 1;
    else if (l[0] === ' ' || l[0] === '+' && !l.startsWith('+++')) doc[n++] = l.slice(1);
  }
  return doc;
}
const STR = '"(?:[^"\\\\]|\\\\.)*"';
const DEF = /new\s+\w*Definition\w*\(\s*([\w']+)|createObjectDefinition\(\s*"w3\w"\s*,\s*'(\w{4})'/;
const NAMED = new RegExp(`\\.\\.(?:setName\\(|presetName\\(\\s*\\w+\\s*->|setString\\(\\s*"[abgiu]nam"\\s*,)\\s*(${STR}|[A-Z][A-Z0-9_]*)`);
const tidyName = s => s.replace(/\|c[0-9a-f]{8}|\|r/gi, '').replace(/\|n/gi, ' ').replace(/\s*\[[^\]]*\]|\s*\(Level \w+\)/gi, '').replace(/\s+/g, ' ')
  .replace(/^[\s:;,.-]+|[\s:;,.-]+$/g, '');
// An object's name in the file: its definition's name setter, the string constant it
// names, else the constant its id is kept in ("DRACONID_HIDE_ABIL": Draconid Hide).
function namer(doc) {
  const consts = new Map(), at = new Map();
  doc.forEach(l => {
    const c = l && new RegExp(`^\\s*(?:public\\s+)?(?:let|constant|var)\\s+(?:\\w+\\s+)?([A-Z][A-Z0-9_]*)\\s*=\\s*(${STR})`).exec(l);
    c && consts.set(c[1], c[2].slice(1, -1));
  });
  const value = v => tidyName(v[0] === '"' ? v.slice(1, -1) : consts.get(v) || '');
  // The definition a line belongs to: up through its cascade ("..setX") to "new …Definition".
  const def = i => {
    for (let k = i; k >= 0 && k > i - 400; k--) {
      const l = doc[k];
      if (l == null) return -1;
      if (DEF.test(l)) return k;
      const t = l.trim();
      if (k !== i && t && !t.startsWith('..') && !t.startsWith('"') && !t.startsWith('//') && !/\+\s*$/.test(doc[k - 1] || '')) return -1;
    }
    return -1;
  };
  const nameAt = k => {
    if (at.has(k)) return at.get(k);
    let name = '';
    for (let j = k; j < doc.length && j < k + 400 && doc[j] != null; j++) {
      if (j > k && (DEF.test(doc[j]) || doc[j].trim() && !/^\s*(\.\.|"|\/\/)/.test(doc[j]) && !/\+\s*$/.test(doc[j - 1]))) break;
      const m = NAMED.exec(doc[j]);
      if (m && (name = value(m[1]))) break;
    }
    const id = DEF.exec(doc[k]);
    name ||= id[1] && /^[A-Z][A-Z0-9_]+$/.test(id[1]) ? id[1].replace(/_(ABIL(ITY)?|ID|SPELL|BUFF|UNIT|DUMMY)$/g, '').toLowerCase().replace(/(^|_)(\w)/g, (_, s, c) => (s ? ' ' : '') + c.toUpperCase()) : '';
    return at.set(k, name), name;
  };
  // The ids the file defines, by rawcode and by constant.
  const ids = new Map();
  doc.forEach((l, k) => {
    const m = l && DEF.exec(l), id = m && (m[2] || m[1].replace(/'/g, ''));
    id && !ids.has(id) && ids.set(id, k);
  });
  return {
    object: i => {
      const k = def(i);
      return k < 0 ? '' : nameAt(k);
    },
    // A code line: the ability it handles (the last one the function names above it), else the function.
    code: i => {
      let fn = '', abil = '';
      for (let k = i; k >= 0 && k > i - 300 && doc[k] != null; k--) {
        if (!abil) for (const m of doc[k].matchAll(/'(\w{4})'|\b([A-Z][A-Z0-9_]{3,})\b/g)) {
          const id = m[1] || m[2];
          ids.has(id) && (abil = nameAt(ids.get(id)));
        }
        const f = /^\s*(?:@\w+\s+)*(?:public\s+|private\s+)?(?:static\s+)?function\s+(\w+)/.exec(doc[k]);
        if (f) {
          fn = words(f[1]).toLowerCase();
          break;
        }
      }
      return abil || fn;
    },
  };
}
// What a changed code line's number is: the call it is an argument of, else what it
// is given to or compared with ("forUnitsInRange(…, 600)": for units in range).
function callLabel(line, at) {
  const s = line.slice(0, at);
  for (let k = s.length - 1, depth = 0; k >= 0; k--) {
    if (s[k] === ')') depth++;
    else if (s[k] === '(' && depth-- === 0) {
      const id = /(\w+)\s*$/.exec(s.slice(0, k));
      if (id && !/^(if|while|for|and|or|not|return)$/.test(id[1])) return words(id[1]).toLowerCase();
      break;
    }
  }
  const v = /(\w+)\s*(?:[-+*/]?=|<=|>=|<|>|==|!=)\s*[^=<>]*$/.exec(s);
  // A loop's counter or a level says nothing of the number.
  return v && !/^(lvl|level|i|j|k|n|x|y|u|t|p|c|count|index)$/i.test(v[1]) ? words(v[1]).toLowerCase() : '';
}

// What one changed data line says: "HP 400 -> 450", "every 3 -> 2 minutes".
function change(a, b, raw) {
  const x = a.match(NUM) || [], y = b.match(NUM) || [];
  if (x.length !== y.length) return null;
  // Numbers only in strings that are numbers of their own ("5", "1.5") or a list's
  // (asList("10", "+1 main stat")): a tooltip's table, listed only when nothing else
  // in the file changed (see patchChanges).
  const strings = /"(?:[^"\\]|\\.)*"/g, outside = raw.replace(strings, '').replace(/\w*\d\w*/g, m => /^\d/.test(m) ? m : '');
  const table = !outside.match(NUM) && (/asList\(/.test(raw) || (raw.match(strings) || []).some(s => /^"[+-]?\d+(?:\.\d+)?%?"$/.test(s)));
  const setter = /\.?\.?(?:set|add|preset)(\w+)\(\s*(?:"(\w{4})"\s*,)?/.exec(raw);
  // Text setters (tooltips, descriptions) read by the words around the number; level
  // data by its field.
  if (!table && setter && !/Tooltip|Description|Name|Text|Suffix|Hotkey|List/.test(setter[1]) && COSMETIC.test(fieldOf(setter[1], setter[2]) || words(setter[1]))) return [];
  const label = table ? TOOLTIP : !setter || /Tooltip|Description|Name|Text|Suffix|Hotkey|List/.test(setter[1]) ? '' : fieldOf(setter[1], setter[2]) || 'value';
  const out = [];
  let from = 0;
  for (let i = 0; i < x.length; i++) {
    const at = b.indexOf(y[i], from);
    from = at + y[i].length;
    // Equal numbers, a float's rounding included (0.77000004 -> 0.77).
    const p = num(x[i]), q = num(y[i]);
    if (p === q) continue;
    if (label) {
      out.push({ label, a: p, b: q });
      continue;
    }
    const before = b.slice(0, at).split(/\s+/).filter(Boolean).slice(-2).join(' ').replace(/[()[\]]/g, '').replace(/^\W+/, '').trim();
    const after = b.slice(from).split(/[.,;:!?)]/)[0].trim().split(/\s+/).slice(0, 3);
    for (; after.length && STOP.has(after.at(-1).toLowerCase()); ) after.pop();
    out.push(`${before ? before + ' ' : ''}${p} -> ${q}${after.length ? ' ' + after.join(' ') : ''}`.trim());
  }
  return out;
}
// A changed code line's numbers, each named by its call.
function codeChange(a, b) {
  const x = a.match(NUM) || [], y = b.match(NUM) || [], out = [];
  if (x.length !== y.length) return out;
  let from = 0;
  for (let i = 0; i < x.length; i++) {
    const at = b.indexOf(y[i], from), p = num(x[i]), q = num(y[i]);
    from = at + y[i].length;
    p !== q && out.push({ label: callLabel(b, at), a: p, b: q });
  }
  return out;
}

const isCode = l => l.trim() && !isData(l) && !/^\s*(\/\/|\/\*|\*|import |package |@)/.test(l);
// One file's patch (and the file as it is now, when read): the numbers that changed,
// each with the ability or object it belongs to when that is not the file's own
// (`own`), whether only its texts changed (`text`), how many lines of its code changed
// (`code`), and what that code handles where no number changed (`logic`).
export function patchChanges(patch, full, own = '') {
  const doc = docOf(patch, full), names = namer(doc), same = s => s.toLowerCase().replace(/\W/g, '') === own.toLowerCase().replace(/\W/g, '');
  const changes = [], logic = [];
  let text = 0, code = 0, minus = [], plus = [], n = 0;
  // A change of another ability or object than the file's own goes under its name ("\u0001" parts them till the end).
  const ctxOf = (name, label) => (name && /[a-z]/i.test(name) && !same(name) ? `${name}\u0001${label}` : label || 'value');
  const flush = () => {
    const left = [...minus];
    for (const p of plus) {
      if (isCode(p.l)) {
        // A code line changed: its numbers, else what it handles.
        const k = left.findIndex(m => isCode(m.l) && shape(m.l.trim()) === shape(p.l.trim()));
        const c = k >= 0 ? codeChange(left.splice(k, 1)[0].l, p.l) : [];
        c.length ? changes.push(...c.map(x => ({ ...x, label: ctxOf(names.code(p.at), x.label) }))) : logic.push(names.code(p.at));
        continue;
      }
      if (!isData(p.l)) continue;
      const b = clean(p.l), k = left.findIndex(m => shape(clean(m.l)) === shape(b));
      if (k >= 0) {
        const [m] = left.splice(k, 1), c = change(clean(m.l), b, p.l), name = names.object(p.at);
        c && changes.push(...c.map(x => typeof x === 'string' ? ctxOf(name, x) : x.label === TOOLTIP ? x : { ...x, label: ctxOf(name, x.label) }));
        continue;
      }
      // A line reworded: a text change, numbers or not.
      const r = left.findIndex(m => isData(m.l) && /"/.test(m.l) && /"/.test(p.l));
      r >= 0 ? (left.splice(r, 1), text++) : /"/.test(p.l) && text++;
    }
    left.forEach(m => isCode(m.l) && logic.push(names.code(m.at)));
    minus = [], plus = [];
  };
  for (const l of String(patch || '').split('\n')) {
    const h = /^@@ -\d+(?:,\d+)? \+(\d+)/.exec(l);
    if (h) flush(), n = +h[1] - 1;
    else if (l.startsWith('-') && !l.startsWith('---')) minus.push({ l: l.slice(1), at: n });
    else if (l.startsWith('+') && !l.startsWith('+++')) plus.push({ l: l.slice(1), at: n++ });
    else flush(), l[0] === ' ' && n++;
    /^[-+](?![-+]{2})/.test(l) && isCode(l.slice(1)) && code++;
  }
  flush();
  // A tooltip's table repeats the data when the data changed too: a text then.
  if (changes.some(c => c.label !== TOOLTIP) && changes.some(c => c.label === TOOLTIP)) {
    for (let i = changes.length; i--; ) changes[i].label === TOOLTIP && changes.splice(i, 1);
    text++;
  }
  // A field's levels in one line, "mana cost 46/42/38 -> 50"; texts written alike once.
  const out = [], fields = new Map();
  for (const c of changes) {
    if (typeof c === 'string') {
      out.includes(c) || out.push(c);
      continue;
    }
    const f = fields.get(c.label);
    f ? (f.a.push(c.a), f.b.push(c.b)) : (fields.set(c.label, { a: [c.a], b: [c.b] }), out.push(fields.get(c.label)), fields.get(c.label).label = c.label);
  }
  const join = (v) => (new Set(v).size === 1 ? v[0] : v.join('/'));
  // One ability's or object's changes together: "Core Hound (HP 1300 -> 1100, damage 80 -> 50)".
  const groups = new Map();
  for (const c of out) {
    const s = typeof c === 'string' ? c : `${c.label} ${join(c.a)} -> ${join(c.b)}`, at = s.indexOf('\u0001');
    const key = at < 0 ? '' : s.slice(0, at), rest = (at < 0 ? s : s.slice(at + 1)).trim();
    (groups.get(key) || groups.set(key, []).get(key)).push(rest);
  }
  const listed = [...groups].flatMap(([k, v]) => k ? [`${k} (${v.join(', ')})`] : v);
  // What the changed code handles: abilities and objects by name, functions only when
  // their name says something ("dominion tick", not "cast").
  const named = [...new Set(logic.filter(l => l && /[a-z]/i.test(l) && !/dummy/i.test(l) && !same(l)))];
  const objects = named.filter(l => /[A-Z]/.test(l)), fns = named.filter(l => !/[A-Z]/.test(l) && l.split(' ').length >= 2);
  return { changes: listed, text, code, logic: objects.length ? objects : fns };
}

const LABEL = {
  ru: { general: 'Общее', fixes: 'Исправления багов', balance: 'Изменения баланса', heroes: 'Герои', added: 'Новое', reworked: 'Переработано', raceRework: 'Реворк расы {r}', removed: 'Удалено', tooltip: 'в описании',
    mechanics: 'изменена логика', logicOf: 'изменена логика: {x}', graphics: 'Графика и звуки', gfx: 'файлов: {a} добавлено, {c} изменено, {d} удалено', fortress: 'Крепость',
    kind: { Bonus: 'Бонус', Hero: 'Герой', Spell: 'Способность', Ultimate: 'Ульта', Item: 'Предмет', Fortress: 'Крепость' },
    head: 'Черновик из git: {a} → {b}, коммитов: {n}. Проверьте и перепишите своими словами.', more: '… и ещё {n}', notes: 'В репозитории изменились патчноуты: {f}.' },
  en: { general: 'General', fixes: 'Bug Fixes', balance: 'Balance Changes', heroes: 'Heroes', added: 'New', reworked: 'Reworked', raceRework: '{r} rework', removed: 'Removed', tooltip: 'in the tooltip',
    mechanics: 'logic changed', logicOf: 'logic changed: {x}', graphics: 'Graphics and sounds', gfx: 'files: {a} added, {c} changed, {d} removed', fortress: 'Fortress',
    kind: { Bonus: 'Bonus', Hero: 'Hero', Spell: 'Spell', Ultimate: 'Ultimate', Item: 'Item', Fortress: 'Fortress' },
    head: 'Draft from git: {a} → {b}, {n} commits. Check it and put it in your own words.', more: '… and {n} more', notes: 'Patch notes changed in the repository: {f}.' } };

// What a new or reworked object does, as its tooltip says: the longest text among the
// lines the patch adds, a string joined over lines ("…" +\n"…") read as one, a value
// worked out in code written X.
const COLOUR = /\|c[0-9a-f]{8}|\|r/gi;
export function describe(patch) {
  const texts = [];
  let cur = '', hint = !1;
  const end = () => (cur.trim() && texts.push({ text: cur, hint }), cur = '', hint = !1);
  for (const raw of String(patch || '').split('\n')) {
    if (raw[0] !== '+' || raw.startsWith('+++')) continue;
    const l = raw.slice(1), ms = [...l.matchAll(/"((?:[^"\\]|\\.)*)"/g)];
    if (!ms.length) {
      end();
      continue;
    }
    // Strings joined by "+" are one text (a value between them X); a call's arguments
    // ("Name", "X", "…") are texts of their own.
    ms.forEach((m, i) => {
      const gap = i ? l.slice(ms[i - 1].index + ms[i - 1][0].length, m.index) : '';
      i && !gap.includes('+') ? (end(), cur = m[1]) : cur += (gap.replace(/[\s+]/g, '') ? 'X' : '') + m[1];
    });
    hint ||= /Tooltip|Descr|_TIP|Extended|Description\(/i.test(l);
    /\+\s*$/.test(l) || end();
  }
  end();
  const tidy = s => s.replace(COLOUR, '').replace(/\|n/gi, ' ').replace(/\\n/g, ' ').replace(/\{\d+\}/g, 'X').replace(/\\"/g, '"')
    .replace(/\s+/g, ' ').replace(/\s+([.,;:!?%])/g, '$1').trim();
  const found = texts.map(t => ({ ...t, text: tidy(t.text) }))
    // A buff's tooltip ("This unit is under the effects of …") says nothing of the object.
    .filter(t => t.text.split(' ').length >= 4 && !/\.(blp|mdx|mdl|wav|mp3)\b|ReplaceableTextures|Abilities\\|\\\\|^This unit (is|has)/i.test(t.text))
    .sort((a, b) => b.hint - a.hint || b.text.length - a.text.length)[0];
  if (!found) return '';
  const t = num(found.text);
  if (t.length <= 260) return t;
  const cut = t.lastIndexOf('. ', 260);
  return cut > 120 ? t.slice(0, cut + 1) : t.slice(0, t.lastIndexOf(' ', 259)) + '…';
}
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
// Files of the map's machinery, not of the game: left out.
const TECHNICAL = /^wurst\/(Main|Triggers|Helpers|Native|Constants|DefaultObjects|Import)\/|Debug|Cheat|Icons|SelectSkill|AllPick|PickBonus|GlobalsImport|Exported|Loading|HUD|Camera|Multiboard|Leaderboard|Timer|Preload|Dummy|Test(\.wurst|\/)|Sounds?\.wurst|\/Init[A-Z]|HeroesType|AddItem/i;
const REWORK = 80;
export const NOTES = /(^|\/)PATCHNOTES[^/]*\.md$/i;

export function techMarkdown(compare, lang = 'ru') {
  const L = LABEL[lang] || LABEL.ru, commits = (compare.commits || []).map(commitView).filter(c => !c.merge), files = compare.files || [];
  const areas = new Map(), gfx = { a: 0, c: 0, d: 0 };
// A race spelt two ways in the repository's folders ("Fel Orc", "Fell Orc", "Gnolls") is one.
  const keys = new Map(), keyOf = a => a.toLowerCase().replace(/\s+/g, '').replace(/(.)\1+/g, '$1').replace(/s$/, '');
  const area = a => {
    const k = keyOf(a);
    keys.has(k) || keys.set(k, a);
    a = keys.get(k);
    return areas.get(a) || areas.set(a, new Map()).get(a);
  };
  for (const f of files) {
    const name = f.filename, kind = f.status;
    if (/^imports\//.test(name) || /\.(blp|mdx|mdl|tga|dds|mp3|wav|flac|ogg)$/i.test(name)) {
      gfx[kind === 'added' ? 'a' : kind === 'removed' ? 'd' : 'c']++;
      continue;
    }
    if (!/^wurst\/.*\.wurst$/.test(name) || TECHNICAL.test(name)) continue;
    const o = objectOf(name), A = area(areaOf(name));
    // A hero's abilities file goes with the hero.
    / Abilities$/.test(o.name) && (o.name = o.name.replace(/ Abilities$/, ''), o.kind = 'Hero');
    const title = `${o.kind ? `[${L.kind[o.kind] || o.kind}] ` : ''}${o.name ? `**${o.name}**` : `**${L.fortress}**`}`;
    // One object's files (a hero and its abilities) make one entry.
    const e = A.get(title) || A.set(title, { hero: o.kind === 'Hero', state: '', changes: [], code: 0, logic: [], desc: '' }).get(title);
    if (kind === 'removed') {
      o.name && !e.state && (e.state = 'removed');
      continue;
    }
    // New, or most of it written anew: what it does now, its numbers not listed one by one.
    if (kind === 'added' || (f.additions || 0) + (f.deletions || 0) >= REWORK && (f.deletions || 0) >= REWORK / 4) {
      e.state = kind === 'added' || e.state === 'added' ? 'added' : 'reworked', e.desc ||= describe(f.patch);
      continue;
    }
    const { changes, code, logic } = patchChanges(f.patch, f.text, o.name);
    for (const l of logic) e.logic.includes(l) || e.logic.push(l);
    for (const c of changes) e.changes.includes(c) || e.changes.push(c);
    e.code += code;
  }
  const notes = files.filter(f => NOTES.test(f.filename) && f.status !== 'removed').map(f => f.filename);
  const info = [fill(L.head, { a: compare.base_commit?.sha?.slice(0, 7) || '', b: commits.at(-1)?.sha.slice(0, 7) || '', n: commits.length }),
    ...(gfx.a || gfx.c || gfx.d ? [`${L.graphics}: ${fill(L.gfx, gfx)}.`] : []), ...(notes.length ? [fill(L.notes, { f: notes.join(', ') })] : [])];
  // By race: what was fixed (code changed, no numbers), the numbers of bonuses,
  // upgrades and units, then heroes and super units; what belongs to no race first.
  const out = [];
  const order = [...areas.keys()].sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));
  for (const a of order) {
    const cats = { fixes: [], balance: [], heroes: [] };
    let fresh = 0;
    for (const [title, e] of areas.get(a)) {
      const to = cats[e.hero ? 'heroes' : 'balance'];
      if (e.state === 'added' || e.state === 'reworked') {
        fresh++, to.push(`- **${L[e.state]}:** ${title}${e.desc ? ` — ${e.desc}` : ''}`);
        continue;
      }
      if (e.state === 'removed') {
        to.push(`- **${L.removed}:** ${title}`);
        continue;
      }
      if (e.changes.length) {
        to.push(`- ${title}: ${e.changes.slice(0, 5).map(c => short(c.replace(/^tooltip /, L.tooltip + ' '), 200)).join('; ')}${e.changes.length > 5 ? ` ${fill(L.more, { n: e.changes.length - 5 })}` : ''}`);
        continue;
      }
      e.code >= 2 && cats.fixes.push(`- ${title}: ${e.logic.length ? fill(L.logicOf, { x: e.logic.slice(0, 6).join(', ') }) : L.mechanics}`);
    }
    const body = [];
    // Many objects of a race new or written anew: the race's rework.
    fresh >= 4 && a && body.push(`**${fill(L.raceRework, { r: a })}**`, '');
    for (const k of ['fixes', 'balance', 'heroes']) cats[k].length && body.push(`### ${L[k]}`, '', ...cats[k].slice(0, 60), '');
    body.length && out.push('', `## ${a ? raceEmoji({}, a) : ''}**${a || L.general}**`, '', ...body);
  }
  let text = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  text.length > MAX_TEXT && (text = text.slice(0, text.lastIndexOf('\n', MAX_TEXT)) + '\n…');
  return { markdown: text, notes, info: info.join(' '), general: L.general };
}

// A line diff written as a patch without hunk headers: what patchChanges reads. The
// common start and end are cut first; a middle too long to compare reads as all
// removed and all added (a rework, by its counts).
export function lineDiff(a, b) {
  const x = a.split('\n'), y = b.split('\n');
  let s = 0, e = 0;
  for (; s < x.length && s < y.length && x[s] === y[s]; s++);
  for (; e < x.length - s && e < y.length - s && x[x.length - 1 - e] === y[y.length - 1 - e]; e++);
  const xm = x.slice(s, x.length - e), ym = y.slice(s, y.length - e), n = xm.length, m = ym.length, out = [];
  if (n * m > 4e6) return { patch: '', additions: m, deletions: n };
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = xm[i] === ym[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  let i = 0, j = 0, minus = [], plus = [];
  const flush = () => (out.push(...minus.map(l => '-' + l), ...plus.map(l => '+' + l)), minus = [], plus = []);
  while (i < n || j < m) {
    if (i < n && j < m && xm[i] === ym[j]) flush(), out.push(' ' + xm[i]), i++, j++;
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) plus.push(ym[j++]);
    else minus.push(xm[i++]);
  }
  flush();
  // A hunk header: where the new version's lines start, for patchChanges to find them in the file.
  out.length && out.unshift(`@@ -${s + 1} +${s + 1} @@`);
  return { patch: out.join('\n'), additions: out.filter(l => l[0] === '+').length, deletions: out.filter(l => l[0] === '-').length };
}

const decode = f => new TextDecoder().decode(Uint8Array.from(atob(String(f?.content || '').replace(/\s/g, '')), c => c.charCodeAt(0)));
const MAX_BLOB_FILES = 600;

// Blobs' texts by their ids, in one GraphQL query.
async function blobs(env, oids) {
  const [owner, name] = repoOf(env).split('/');
  const query = `query($o:String!,$n:String!){repository(owner:$o,name:$n){${oids.map((s, i) => `b${i}:object(oid:"${s}"){...on Blob{text}}`).join(' ')}}}`;
  const response = await fetch('https://api.github.com/graphql', { method: 'POST', headers: {
    Authorization: `Bearer ${String(env.GITHUB_MAP_TOKEN || '').trim()}`, 'Content-Type': 'application/json', 'User-Agent': 'w3battle-site' },
    body: JSON.stringify({ query, variables: { o: owner, n: name } }) });
  const j = response.ok ? await response.json() : null, repo = j?.data?.repository;
  if (!repo) throw new Error(`graphql ${response.status} ${JSON.stringify(j?.errors || '').slice(0, 300)}`);
  return oids.map((_, i) => repo[`b${i}`]?.text ?? '');
}

// GitHub's comparison lists 300 files at most, the map's graphics first: past that,
// the files come from the two commits' trees, and the source files the comparison
// left out are compared here from their contents.
async function allFiles(env, compare) {
  const files = compare.files || [];
  const baseTree = (compare.merge_base_commit || compare.base_commit)?.commit?.tree?.sha, headTree = compare.commits?.at(-1)?.commit?.tree?.sha;
  if (files.length < 300 || !baseTree || !headTree) return files;
  const [before, after] = await Promise.all([baseTree, headTree].map(t => github(env, `/git/trees/${t}?recursive=1`)));
  const map = t => new Map((t.tree || []).filter(e => e.type === 'blob').map(e => [e.path, e.sha]));
  const a = map(before), b = map(after), given = new Map(files.map(f => [f.filename, f])), out = [];
  for (const path of new Set([...a.keys(), ...b.keys()])) {
    if (a.get(path) === b.get(path)) continue;
    const status = !a.has(path) ? 'added' : !b.has(path) ? 'removed' : 'modified';
    out.push(given.get(path) || { filename: path, status, base: a.get(path), head: b.get(path) });
  }
  // The source files without a patch: their two versions read 40 to a GraphQL query
  // (one REST call each when GraphQL fails), then compared.
  // Batches run four at a time within a time budget; GraphQL failing, a batch falls
  // back to REST only while few files are left, so a range never takes minutes.
  const missing = out.filter(f => /^wurst\/.*\.wurst$/.test(f.filename) && !TECHNICAL.test(f.filename) && (f.status === 'modified' && f.base || f.status === 'added') && !f.patch && f.head).slice(0, MAX_BLOB_FILES);
  const batches = [], start = Date.now();
  for (let k = 0; k < missing.length; k += 20) batches.push(missing.slice(k, k + 20));
  let failed = 0;
  const run = async batch => {
    if (Date.now() - start > 25000) return;
    const oids = batch.flatMap(f => f.base ? [f.base, f.head] : [f.head]), at = [];
    batch.reduce((i, f) => (at.push(i), i + (f.base ? 2 : 1)), 0);
    const texts = await blobs(env, oids).catch(error => {
      failed++, console.log('map git: graphql failed', String(error?.message || error));
      return failed <= 2 ? Promise.all(oids.map(s => github(env, `/git/blobs/${s}`).then(decode))) : null;
    });
    texts && batch.forEach((f, i) => Object.assign(f, f.base ? lineDiff(texts[at[i]] ?? '', texts[at[i] + 1] ?? '') : lineDiff('', texts[at[i]] ?? ''),
      { text: texts[f.base ? at[i] + 1 : at[i]] ?? null }));
  };
  for (let k = 0; k < batches.length; k += 4) await Promise.all(batches.slice(k, k + 4).map(run));
  console.log('map git: files', out.length, 'compared', missing.filter(f => f.patch != null).length, 'of', missing.length, 'ms', Date.now() - start);
  return out;
}

// The changed source files as they are now, 40 to a GraphQL query, four queries at a
// time within a time budget: a change is named by the ability or object it belongs to,
// which its patch's few lines around it seldom show. A file not read keeps its patch only.
async function headTexts(env, files) {
  const want = files.filter(f => /^wurst\/.*\.wurst$/.test(f.filename) && !TECHNICAL.test(f.filename) && f.status === 'modified' && f.patch && f.text == null && f.sha)
    .slice(0, MAX_BLOB_FILES), start = Date.now();
  const batches = [];
  for (let k = 0; k < want.length; k += 40) batches.push(want.slice(k, k + 40));
  const run = async batch => {
    if (Date.now() - start > 15000) return;
    const texts = await blobs(env, batch.map(f => f.sha)).catch(error => (console.log('map git: texts failed', String(error?.message || error)), null));
    texts && batch.forEach((f, i) => texts[i] && (f.text = texts[i]));
  };
  for (let k = 0; k < batches.length; k += 4) await Promise.all(batches.slice(k, k + 4).map(run));
  want.length && console.log('map git: texts', want.filter(f => f.text != null).length, 'of', want.length, 'ms', Date.now() - start);
  return files;
}

export async function gitCompare(env, from, to, lang) {
  if (!SHA.test(from || '') || !SHA.test(to || '')) throw new ApiError(400, 'bad_commit');
  const compare = await github(env, `/compare/${from}...${to}`);
  const { markdown, notes, info, general } = techMarkdown({ ...compare, files: await headTexts(env, await allFiles(env, compare)) }, lang);
  // The patch notes as they stand at "to", for the editor to import.
  const patchnotes = [];
  for (const path of notes.slice(0, 3)) {
    const f = await github(env, `/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${to}`).catch(() => null);
    f?.content && f.encoding === 'base64' && patchnotes.push({ name: path, text: decode(f).slice(0, 60000) });
  }
  return { from: compare.base_commit?.sha || from, to, markdown, info, general, patchnotes };
}

// The patch notes the repository keeps (PATCHNOTES_<version>.md), from every branch, for
// the version data diff to look its changes up in: each file once by its content, a file
// whose text differs between branches once per text. Version "1.59a_fix1" → "1.59a fix1".
export async function gitPatchnotes(env) {
  const branches = (await github(env, '/branches?per_page=100')).map(b => b.name).slice(0, 30);
  const seen = new Map();
  await Promise.all(branches.map(async b => {
    const list = await github(env, `/contents?ref=${encodeURIComponent(b)}`).catch(() => []);
    for (const f of Array.isArray(list) ? list : []) {
      if (f.type === 'file' && /^PATCHNOTES_[\w.-]{1,40}\.md$/i.test(f.name) && !seen.has(f.sha)) seen.set(f.sha, f.name);
    }
  }));
  const notes = await Promise.all([...seen].slice(0, 40).map(async ([sha, name]) => {
    const blob = await github(env, `/git/blobs/${sha}`).catch(() => null);
    return blob?.content && blob.encoding === 'base64' ? { version: name.replace(/^PATCHNOTES_|\.md$/gi, '').replace(/_/g, ' '), name, text: decode(blob).slice(0, 60000) } : null;
  }));
  return { notes: notes.filter(Boolean) };
}
