import { ApiError } from './web-common.js';

// The technical changelog: what the map's source (its private GitHub repository) says
// changed between two commits an admin picks. The site reads it with a read-only
// token (the secret GITHUB_MAP_TOKEN): the branches, a branch's latest commits, and
// the comparison of two, written as patch notes in Markdown (see techMarkdown).
const REPO = /^[\w.-]{1,100}\/[\w.-]{1,100}$/, SHA = /^[0-9a-f]{7,40}$/i, BRANCH = /^[\w./-]{1,100}$/;
const MAX_TEXT = 19000;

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
const NUM = /[+-]?\d+(?:\.\d+)?%?(?:\/[+-]?\d+(?:\.\d+)?%?)*/g;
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
// What one changed data line says: "HP 400 -> 450", "every 3 -> 2 minutes".
function change(a, b, raw) {
  const x = a.match(NUM) || [], y = b.match(NUM) || [];
  if (x.length !== y.length) return null;
  // Numbers only in strings that are numbers of their own ("5", "1.5") or a list's
  // (asList("10", "+1 main stat")): a tooltip's table, listed only when nothing else
  // in the file changed (see patchChanges).
  const strings = /"(?:[^"\\]|\\.)*"/g, outside = raw.replace(strings, '').replace(/\w*\d\w*/g, m => /^\d/.test(m) ? m : '');
  const table = !outside.match(NUM) && (/asList\(/.test(raw) || (raw.match(strings) || []).some(s => /^"[+-]?\d+(?:\.\d+)?%?"$/.test(s)));
  const setter = /\.?\.?(?:set|add)(\w+)\(\s*(?:"(\w{4})"\s*,)?/.exec(raw);
  // Text setters (tooltips, descriptions) read by the words around the number; level
  // data by its field, else as a value.
  const label = table ? TOOLTIP : !setter || /Tooltip|Description|Name|Text|Suffix|Hotkey|List/.test(setter[1]) ? ''
    : FIELD[setter[2]] || SETTER[setter[1]] || (/^(LvlData|Real|Unreal|Int|Integer|Float|String)/.test(setter[1]) ? 'value' : words(setter[1]).toLowerCase());
  const out = [];
  let from = 0;
  for (let i = 0; i < x.length; i++) {
    const at = b.indexOf(y[i], from);
    from = at + y[i].length;
    // Equal numbers, a float's rounding included (0.77000004 -> 0.77).
    if (x[i] === y[i] || Math.abs(parseFloat(x[i]) - parseFloat(y[i])) < 1e-4 && x[i].replace(/[\d.]/g, '') === y[i].replace(/[\d.]/g, '')) continue;
    if (label) {
      out.push({ label, a: x[i], b: y[i] });
      continue;
    }
    const before = b.slice(0, at).split(/\s+/).filter(Boolean).slice(-2).join(' ').replace(/[()[\]]/g, '').replace(/^\W+/, '').trim();
    const after = b.slice(from).split(/[.,;:!?)]/)[0].trim().split(/\s+/).slice(0, 3);
    for (; after.length && STOP.has(after.at(-1).toLowerCase()); ) after.pop();
    out.push(`${before ? before + ' ' : ''}${x[i]} -> ${y[i]}${after.length ? ' ' + after.join(' ') : ''}`.trim());
  }
  return out;
}

// One file's patch: the numbers that changed, and whether only its texts did.
export function patchChanges(patch) {
  const changes = [];
  let text = 0, minus = [], plus = [];
  const flush = () => {
    const left = [...minus];
    for (const p of plus) {
      if (!isData(p)) continue;
      const b = clean(p), k = left.findIndex(m => shape(clean(m)) === shape(b));
      if (k >= 0) {
        const [m] = left.splice(k, 1), c = change(clean(m), b, p);
        c && changes.push(...c);
        continue;
      }
      // A line reworded: a text change, numbers or not.
      const r = left.findIndex(m => isData(m) && /"/.test(m) && /"/.test(p));
      r >= 0 ? (left.splice(r, 1), text++) : /"/.test(p) && text++;
    }
    minus = [], plus = [];
  };
  for (const l of String(patch || '').split('\n')) {
    if (l.startsWith('-') && !l.startsWith('---')) minus.push(l.slice(1));
    else if (l.startsWith('+') && !l.startsWith('+++')) plus.push(l.slice(1));
    else flush();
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
  return { changes: out.map(c => typeof c === 'string' ? c : `${c.label} ${join(c.a)} -> ${join(c.b)}`), text };
}

const LABEL = {
  ru: { general: 'Общее', balance: 'Изменения баланса', other: 'Прочие изменения', texts: 'Изменены описания', added: 'Новое', reworked: 'Переработано', raceRework: 'Реворк расы {r}', removed: 'Удалено', tooltip: 'в описании',
    commits: 'Коммиты', graphics: 'Графика и звуки', gfx: 'файлов: {a} добавлено, {c} изменено, {d} удалено', fortress: 'Крепость',
    kind: { Bonus: 'Бонус', Hero: 'Герой', Spell: 'Способность', Ultimate: 'Ульта', Item: 'Предмет', Fortress: 'Крепость' },
    head: 'Черновик из git: {a} → {b}, коммитов: {n}. Проверьте и перепишите своими словами.', more: '… и ещё {n}', notes: 'В репозитории изменились патчноуты: {f}.' },
  en: { general: 'General', balance: 'Balance Changes', other: 'Other Changes', texts: 'Descriptions changed', added: 'New', reworked: 'Reworked', raceRework: '{r} rework', removed: 'Removed', tooltip: 'in the tooltip',
    commits: 'Commits', graphics: 'Graphics and sounds', gfx: 'files: {a} added, {c} changed, {d} removed', fortress: 'Fortress',
    kind: { Bonus: 'Bonus', Hero: 'Hero', Spell: 'Spell', Ultimate: 'Ultimate', Item: 'Item', Fortress: 'Fortress' },
    head: 'Draft from git: {a} → {b}, {n} commits. Check it and put it in your own words.', more: '… and {n} more', notes: 'Patch notes changed in the repository: {f}.' } };
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
// Files of the map's machinery, not of the game: left out.
const TECHNICAL = /^wurst\/(Main|Triggers|Helpers|Native|Constants|DefaultObjects|Import)\/|Debug|Cheat|Icons|SelectSkill|AllPick|PickBonus|GlobalsImport|Exported|Loading|HUD|Camera|Multiboard|Leaderboard|Timer|Preload|Dummy/i;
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
    return areas.get(a) || areas.set(a, { added: [], reworked: [], balance: [], texts: [], removed: [] }).get(a);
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
    if (kind === 'added' || kind === 'removed') {
      (o.name || kind === 'added') && !A[kind].includes(title) && A[kind].push(title);
      continue;
    }
    // Most of an object written anew: a rework, its numbers not listed one by one.
    if ((f.additions || 0) + (f.deletions || 0) >= REWORK && (f.deletions || 0) >= REWORK / 4) {
      A.reworked.includes(title) || A.added.includes(title) || A.reworked.push(title);
      continue;
    }
    const { changes, text } = patchChanges(f.patch);
    changes.length && A.balance.push(`* ${title}: ${changes.slice(0, 5).map(c => short(c.replace(/^tooltip /, L.tooltip + ' '), 120)).join('; ')}${changes.length > 5 ? ` ${fill(L.more, { n: changes.length - 5 })}` : ''}`);
    text && !changes.length && o.name && !A.texts.includes(`**${o.name}**`) && A.texts.push(`**${o.name}**`);
  }
  const notes = files.filter(f => NOTES.test(f.filename) && f.status !== 'removed').map(f => f.filename);
  const out = [`-# ${fill(L.head, { a: compare.base_commit?.sha?.slice(0, 7) || '', b: commits.at(-1)?.sha.slice(0, 7) || '', n: commits.length })}`];
  notes.length && out.push('', `> ${fill(L.notes, { f: notes.map(n => `\`${n}\``).join(', ') })}`);
  const order = [...areas.keys()].sort((a, b) => (a === '' ? -1 : b === '' ? 1 : a.localeCompare(b)));
  for (const a of order) {
    const A = areas.get(a), body = [];
    // Many objects of a race new or written anew: the race's rework.
    A.added.length + A.reworked.length >= 4 && a && body.push(`* **${fill(L.raceRework, { r: a })}**`, '');
    A.added.length && body.push(`### ${L.added}`, ...A.added.map(x => `* ${x}`), '');
    A.reworked.length && body.push(`### ${L.reworked}`, ...A.reworked.map(x => `* ${x}`), '');
    A.balance.length && body.push(`### ${L.balance}`, ...A.balance.slice(0, 60), '');
    const other = [...(A.removed.length ? [`* ${L.removed}: ${A.removed.join(', ')}`] : []),
      ...(A.texts.length ? [`* ${L.texts}: ${A.texts.slice(0, 30).join(', ')}`] : [])];
    other.length && body.push(`### ${L.other}`, ...other, '');
    body.length && out.push('', `## **${a || L.general}**`, '', ...body);
  }
  (gfx.a || gfx.c || gfx.d) && out.push('', `-# ${L.graphics}: ${fill(L.gfx, gfx)}`);
  let text = out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
  text.length > MAX_TEXT && (text = text.slice(0, text.lastIndexOf('\n', MAX_TEXT)) + '\n…');
  return { markdown: text, notes };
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
  const missing = out.filter(f => /^wurst\/.*\.wurst$/.test(f.filename) && !TECHNICAL.test(f.filename) && f.status === 'modified' && !f.patch && f.base).slice(0, MAX_BLOB_FILES);
  const batches = [], start = Date.now();
  for (let k = 0; k < missing.length; k += 20) batches.push(missing.slice(k, k + 20));
  let failed = 0;
  const run = async batch => {
    if (Date.now() - start > 25000) return;
    const oids = batch.flatMap(f => [f.base, f.head]);
    const texts = await blobs(env, oids).catch(error => {
      failed++, console.log('map git: graphql failed', String(error?.message || error));
      return failed <= 2 ? Promise.all(oids.map(s => github(env, `/git/blobs/${s}`).then(decode))) : null;
    });
    texts && batch.forEach((f, i) => Object.assign(f, lineDiff(texts[2 * i] ?? '', texts[2 * i + 1] ?? '')));
  };
  for (let k = 0; k < batches.length; k += 4) await Promise.all(batches.slice(k, k + 4).map(run));
  console.log('map git: files', out.length, 'compared', missing.filter(f => f.patch != null).length, 'of', missing.length, 'ms', Date.now() - start);
  return out;
}

export async function gitCompare(env, from, to, lang) {
  if (!SHA.test(from || '') || !SHA.test(to || '')) throw new ApiError(400, 'bad_commit');
  const compare = await github(env, `/compare/${from}...${to}`);
  const { markdown, notes } = techMarkdown({ ...compare, files: await allFiles(env, compare) }, lang);
  // The patch notes as they stand at "to", for the editor to import.
  const patchnotes = [];
  for (const path of notes.slice(0, 3)) {
    const f = await github(env, `/contents/${path.split('/').map(encodeURIComponent).join('/')}?ref=${to}`).catch(() => null);
    f?.content && f.encoding === 'base64' && patchnotes.push({ name: path, text: decode(f).slice(0, 60000) });
  }
  return { from: compare.base_commit?.sha || from, to, markdown, patchnotes };
}
