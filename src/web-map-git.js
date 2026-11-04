import { ApiError } from './web-common.js';

// The technical changelog: what the map's source (its private GitHub repository) says
// changed between two commits an admin picks. The site reads it with a read-only
// token (the secret GITHUB_MAP_TOKEN): the branches, a branch's latest commits, and
// the comparison of two, written as Markdown: the commits, then by race (Global,
// Items, Ultimates for the rest) each changed file with its numbers and tooltip texts
// old -> new under the object they belong to, other code only counted.
// tools/map-changelog-draft.mjs does the same from a local checkout.
const REPO = /^[\w.-]{1,100}\/[\w.-]{1,100}$/, SHA = /^[0-9a-f]{7,40}$/i, BRANCH = /^[\w./-]{1,100}$/;
const MAX_TEXT = 19000, MAX_FILE_LINES = 25;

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

// Object-data field codes that show up in raw definitions.
const FIELD = { acdn: 'cooldown', amcs: 'mana cost', adur: 'duration', ahdu: 'hero duration', aran: 'cast range', aare: 'area',
  ua1b: 'base damage', ua1d: 'damage dice', ua1s: 'dice sides', ua1c: 'attack cooldown', ua1r: 'attack range', uhpm: 'HP', uhpr: 'HP regen',
  umpm: 'mana', umpr: 'mana regen', udef: 'armor', ugol: 'gold cost', ulum: 'lumber cost', ubld: 'build time', umvs: 'move speed',
  gcst: 'gold cost', gtim: 'research time', glvl: 'levels' };
const plain = s => s.replace(/\|c[0-9a-f]{8}/gi, '').replace(/\|r/gi, '').replace(/\|n/gi, ' / ').replace(/\\\\/g, '\\').replace(/`/g, "'");
const noise = l => !l.trim() || /^\s*(import|package|\/\/|\/\*|\*|@compiletime\s*$|init\b|endpackage)/.test(l);
const isData = l => /^\s*\.\.|setLvlData|createObjectDefinition|new \w*Definition|create\w*Def[ei]nition|"[^"]*\s[^"]*"/.test(l);
const DEF = /(?:create\w*|new \w*Definition\w*|createObjectDefinition)\s*\((?:"\w+",\s*)?'([A-Za-z0-9]{4})'/;
const short = (s, n) => s.length > n ? s.slice(0, n - 1) + '…' : s;

export function areaOf(file) {
  const m = /^wurst\/(?:Races|Heroes|Bonuses|Spells|Objects\/HeroAbilities|Objects\/Heroes|Objects\/Castles)\/([^/]+)\//.exec(file);
  if (m && !/\.wurst$/.test(m[1])) return m[1];
  const c = /MainCastle([A-Z][A-Za-z]+)\.wurst$/.exec(file);
  if (c) return c[1];
  if (/^wurst\/Items\//.test(file)) return 'Items';
  if (/^wurst\/Ultimates\//.test(file)) return 'Ultimates';
  return 'Global';
}

// The changed runs of words of two lines, a word of context on each side.
export function wordDiff(a, b) {
  const x = a.match(/\S+/g) || [], y = b.match(/\S+/g) || [], n = x.length, m = y.length;
  if (n * m > 40000) return [`**${short(a, 80)}** -> **${short(b, 80)}**`];
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const runs = [];
  let i = 0, j = 0, run = null;
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) run && (runs.push(run), run = null), i++, j++;
    else {
      run ||= { i, a: [], b: [] };
      if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) run.b.push(y[j++]);
      else run.a.push(x[i++]);
    }
  }
  run && runs.push(run);
  return runs.map(r => {
    const before = x.slice(Math.max(0, r.i - 2), r.i).join(' '), after = x.slice(r.i + r.a.length, r.i + r.a.length + 2).join(' ');
    return `${before ? '…' + before + ' ' : ''}**${r.a.join(' ') || '∅'}** -> **${r.b.join(' ') || '∅'}**${after ? ' ' + after + '…' : ''}`;
  });
}
const similar = (a, b) => {
  const x = new Set(a.match(/[A-Za-z_]{3,}/g) || []), y = new Set(b.match(/[A-Za-z_]{3,}/g) || []);
  return [...x].filter(w => y.has(w)).length / Math.max(1, Math.min(x.size, y.size)) >= 0.6;
};

// One file's patch: lines of what changed in it.
export function patchLines(patch) {
  const lines = [];
  let owner = '', minus = [], plus = [], code = 0;
  const who = o => o ? `\`${o}\`: ` : '';
  const flush = () => {
    const restA = [...minus], restB = [];
    for (const p of plus) {
      const k = restA.findIndex(m => similar(m.text, p.text));
      if (k < 0) {
        restB.push(p);
        continue;
      }
      const [m] = restA.splice(k, 1), x = plain(m.text.trim()), y = plain(p.text.trim());
      if (x === y) continue;
      const changes = wordDiff(x, y);
      if (!isData(p.text) && !/\d/.test(changes.join(''))) {
        code++;
        continue;
      }
      const fc = /"([a-z0-9]{4})"/.exec(y), field = fc && FIELD[fc[1]] ? ` (${FIELD[fc[1]]})` : '';
      lines.push(`* ${who(p.owner)}${changes.map(s => short(s, 200)).join('; ')}${field}`);
    }
    for (const m of restA) noise(m.text) || (isData(m.text) ? lines.push(`* − ${who(m.owner)}\`${short(plain(m.text.trim()), 150)}\``) : code++);
    for (const p of restB) noise(p.text) || (isData(p.text) ? lines.push(`* + ${who(p.owner)}\`${short(plain(p.text.trim()), 150)}\``) : code++);
    minus = [], plus = [];
  };
  for (const l of String(patch || '').split('\n')) {
    const h = /^@@[^@]*@@\s?(.*)$/.exec(l);
    if (h) {
      flush();
      const def = DEF.exec(h[1]);
      owner = def ? def[1] : '';
      continue;
    }
    const def = DEF.exec(l);
    if (l.startsWith('-')) minus.push({ text: l.slice(1), owner: def ? def[1] : owner });
    else if (l.startsWith('+')) plus.push({ text: l.slice(1), owner: def ? def[1] : owner });
    else flush();
    def && (owner = def[1]);
  }
  flush();
  // Levels written alike (setX(1, …) and setX(2, …)) show once.
  const seen = new Map();
  for (const l of lines) {
    const k = l.replace(/\((\d+),/g, '(N,'), was = seen.get(k);
    seen.set(k, was ? { line: was.line, n: was.n + 1 } : { line: l, n: 1 });
  }
  const out = [...seen.values()].map(({ line, n }) => n > 1 ? `${line} ×${n}` : line);
  return { lines: out, code };
}

const LABEL = { ru: { commits: 'Коммиты', nCommits: 'коммитов', files: 'файлов', code: 'строк другого кода', graphics: 'Графика и звуки',
  gfx: 'файлов: {a} добавлено, {c} изменено, {d} удалено', added: 'новый', removed: 'удалён', renamed: 'переименован из',
  more: '… и ещё {n}', cut: '… дальше не поместилось: {n} файлов', truncated: 'GitHub отдал не все файлы сравнения' },
  en: { commits: 'Commits', nCommits: 'commits', files: 'files', code: 'lines of other code', graphics: 'Graphics and sounds',
    gfx: 'files: {a} added, {c} changed, {d} removed', added: 'new', removed: 'deleted', renamed: 'renamed from',
    more: '… and {n} more', cut: '… the rest did not fit: {n} files', truncated: 'GitHub did not return every file of the comparison' } };
const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);

export function techMarkdown(compare, lang = 'ru') {
  const L = LABEL[lang] || LABEL.ru, commits = (compare.commits || []).map(commitView).filter(c => !c.merge);
  const files = compare.files || [];
  const out = [`**${compare.base_commit?.sha?.slice(0, 7) || ''} → ${commits.at(-1)?.sha.slice(0, 7) || ''}** · ${L.nCommits}: ${commits.length} · ${L.files}: ${files.length}`, '',
    `**${L.commits}**`, ...commits.slice(-60).reverse().map(c => `* ${c.date} \`${c.sha.slice(0, 7)}\` ${c.message.replace(/[<>]/g, '')}`), ''];
  const groups = new Map(), gfx = { a: 0, c: 0, d: 0 };
  for (const f of files) {
    const name = f.filename, kind = f.status;
    if (/^imports\//.test(name) || /\.(blp|mdx|mdl|tga|dds|mp3|wav|flac|ogg)$/i.test(name)) {
      gfx[kind === 'added' ? 'a' : kind === 'removed' ? 'd' : 'c']++;
      continue;
    }
    if (!/^wurst\/.*\.(wurst|j)$/.test(name) || /war3mapOld\.j$/.test(name)) continue;
    const g = groups.get(areaOf(name)) || groups.set(areaOf(name), []).get(areaOf(name));
    const { lines, code } = kind === 'removed' ? { lines: [], code: 0 } : patchLines(f.patch);
    const tag = kind === 'added' ? ` (${L.added})` : kind === 'removed' ? ` (${L.removed})` : kind === 'renamed' ? ` (${L.renamed} \`${f.previous_filename}\`)` : '';
    const shown = lines.slice(0, MAX_FILE_LINES);
    lines.length > MAX_FILE_LINES && shown.push(`* ${fill(L.more, { n: lines.length - MAX_FILE_LINES })}`);
    code && shown.push(`* (${code} ${L.code})`);
    g.push([`**\`${name.replace(/^wurst\//, '')}\`**${tag} +${f.additions} −${f.deletions}`, ...shown]);
  }
  const order = [...groups.keys()].sort((a, b) => (a === 'Global' ? -1 : b === 'Global' ? 1 : a.localeCompare(b)));
  let text = out.join('\n'), left = 0;
  for (const area of order) {
    let block = `\n### ${area}\n`;
    for (const f of groups.get(area)) {
      const piece = f.join('\n') + '\n';
      if (text.length + block.length + piece.length > MAX_TEXT) left++;
      else block += piece;
    }
    block.trim() !== `### ${area}` && (text += block);
  }
  (gfx.a || gfx.c || gfx.d) && (text += `\n**${L.graphics}**: ${fill(L.gfx, gfx)}\n`);
  left && (text += `\n${fill(L.cut, { n: left })}\n`);
  files.length >= 300 && (text += `\n_${L.truncated}_\n`);
  return text.trim();
}

export async function gitCompare(env, from, to, lang) {
  if (!SHA.test(from || '') || !SHA.test(to || '')) throw new ApiError(400, 'bad_commit');
  const compare = await github(env, `/compare/${from}...${to}`);
  return { from: compare.base_commit?.sha || from, to, markdown: techMarkdown(compare, lang) };
}
