// What changed in the map's source between two git refs, as Markdown to write its
// changelog from: the commits, then by race (Global, Items, Ultimates for the rest)
// every changed file with what changed in it: numbers and tooltip texts old -> new,
// each under the object it belongs to (its rawcode and name), lines added and removed,
// new and deleted files, and how many imported models and textures changed.
// It reads the repository only (git log, diff, show) and changes nothing.
// Usage: node tools/map-changelog-draft.mjs <map repo> <from ref> [<to ref>=HEAD] [--out file.md] [--max 60]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const args = process.argv.slice(2), opt = (k, d) => {
  const i = args.indexOf(k);
  return i < 0 ? d : args.splice(i, 2)[1];
};
const out = opt('--out'), MAX = Number(opt('--max', 60));
const [repo, from, to = 'HEAD'] = args;
if (!repo || !from) throw new Error('usage: node tools/map-changelog-draft.mjs <map repo> <from ref> [<to ref>] [--out file.md] [--max 60]');
const git = (...a) => execFileSync('git', ['-C', repo, ...a], { encoding: 'utf8', maxBuffer: 1 << 28 });

// Object-data field codes that show up in raw definitions.
const FIELD = { acdn: 'cooldown', amcs: 'mana cost', adur: 'duration', ahdu: 'hero duration', aran: 'cast range', aare: 'area',
  ua1b: 'base damage', ua1d: 'damage dice', ua1s: 'dice sides', ua1c: 'attack cooldown', ua1r: 'attack range', uhpm: 'HP', uhpr: 'HP regen',
  umpm: 'mana', umpr: 'mana regen', udef: 'armor', ugol: 'gold cost', ulum: 'lumber cost', ubld: 'build time', umvs: 'move speed',
  ubdg: 'bounty dice', ubba: 'bounty base', ucs1: 'targets', gcst: 'gold cost', gtim: 'research time', glvl: 'levels' };
const plain = (s) => s.replace(/\|c[0-9a-f]{8}/gi, '').replace(/\|r/gi, '').replace(/\|n/gi, ' / ').replace(/\\\\/g, '\\');
const noise = (l) => !l.trim() || /^\s*(import|package|\/\/|\/\*|\*|@compiletime|init\b|endpackage)/.test(l);
// Object data and texts are listed line by line; other code is only counted.
const isData = (l) => /^\s*\.\.|setLvlData|createObjectDefinition|new \w*Definition|create\w*Def[ei]nition|"[^"]*\s[^"]*"/.test(l);
const short = (s, n = 160) => s.length > n ? s.slice(0, n - 1) + '…' : s;

// The race (or area) a file belongs to, by its folder or a race name in its file name.
function area(file) {
  const m = /^wurst\/(?:Races|Heroes|Bonuses|Spells|Objects\/HeroAbilities|Objects\/Heroes|Objects\/Castles)\/([^/]+)\//.exec(file);
  if (m && !/\.wurst$/.test(m[1])) return m[1];
  const c = /MainCastle([A-Z][A-Za-z]+)\.wurst$/.exec(file);
  if (c) return c[1];
  if (/^wurst\/Items\//.test(file)) return 'Items';
  if (/^wurst\/Ultimates\//.test(file)) return 'Ultimates';
  return 'Global';
}

// Word-level difference of two lines: the changed runs with a word of context on
// each side, "old -> new".
function wordDiff(a, b) {
  const x = a.match(/\S+/g) || [], y = b.match(/\S+/g) || [], n = x.length, m = y.length;
  const L = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = x[i] === y[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const runs = [];
  let i = 0, j = 0, run = null;
  const close = () => run && (runs.push(run), run = null);
  while (i < n || j < m) {
    if (i < n && j < m && x[i] === y[j]) close(), i++, j++;
    else {
      run || (run = { i, j, a: [], b: [] });
      if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) run.b.push(y[j++]);
      else run.a.push(x[i++]);
    }
  }
  close();
  return runs.map((r) => {
    const before = x.slice(Math.max(0, r.i - 2), r.i).join(' '), after = x.slice(r.i + r.a.length, r.i + r.a.length + 2).join(' ');
    return `${before ? '…' + before + ' ' : ''}**${r.a.join(' ') || '∅'}** -> **${r.b.join(' ') || '∅'}**${after ? ' ' + after + '…' : ''}`;
  });
}
const similar = (a, b) => {
  const x = new Set(a.match(/[A-Za-z_]{3,}/g) || []), y = new Set(b.match(/[A-Za-z_]{3,}/g) || []);
  const both = [...x].filter((w) => y.has(w)).length;
  return both / Math.max(1, Math.min(x.size, y.size)) >= 0.6;
};

// For each line of a file, the object it belongs to: the last definition above it
// (a rawcode in create…/new …Definition/createObjectDefinition) and the first name
// given after that.
function owners(text) {
  const lines = text.split('\n'), own = [];
  let cur = '';
  for (let k = 0; k < lines.length; k++) {
    const l = lines[k], def = /(?:create\w*|new \w*Definition\w*|createObjectDefinition)\s*\((?:"\w+",\s*)?'([A-Za-z0-9]{4})'/.exec(l);
    if (def) {
      let name = '';
      for (let q = k; q < Math.min(lines.length, k + 40) && !name; q++) {
        const nm = /(?:setName|presetName|setTooltipNormal|presetTooltipNormal|setString\("(?:unam|anam|gnam)")\s*\((?:[^"]*?)"([^"]+)"/.exec(lines[q]) ||
          /\.\.(?:setName|presetName)\((?:lvl -> )?"([^"]+)"/.exec(lines[q]);
        nm && (name = plain(nm[1]).replace(/\s*\[[^\]]*\]\s*$/, '').trim());
      }
      cur = `\`${def[1]}\`${name ? ' ' + name : ''}`;
    } else if (/^(?:public |@compiletime )?(?:let|constant|trigger|function|class)/.test(l)) {
      const v = /^(?:public )?(?:let|constant)\s+(\w+)/.exec(l);
      v && (cur = `\`${v[1]}\``);
      /^(?:@compiletime\s+)?(?:public\s+)?(?:function|class)\s/.test(l) && (cur = '');
    }
    own.push(cur);
  }
  return own;
}

const log = git('log', '--no-merges', '--date=short', '--format=%h\t%ad\t%an\t%s', `${from}..${to}`).trim().split('\n').filter(Boolean);
const files = git('diff', '--find-renames', '--name-status', from, to).trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
const md = [`# Map source changes ${from} -> ${to}`, '',
  `${log.length} commits, ${files.length} files. Numbers and texts are shown old -> new; **∅** is nothing. Check every line before it goes into the changelog: the source does not say whether a change is a buff or a nerf.`, ''];
md.push('## Commits', '', ...log.map((l) => {
  const [h, d, , s] = l.split('\t');
  return `* ${d} \`${h}\` ${s}`;
}), '');

const groups = new Map(), imports = { added: 0, changed: 0, removed: 0 }, notes = [];
for (const [status, a, b] of files) {
  const file = b || a, kind = status[0];
  if (/^PATCHNOTES.*\.md$/i.test(path.basename(file))) {
    notes.push(file);
    continue;
  }
  if (/^imports\//.test(file) || /\.(blp|mdx|mdl|tga|dds|mp3|wav|flac)$/i.test(file)) {
    imports[kind === 'A' ? 'added' : kind === 'D' ? 'removed' : 'changed']++;
    continue;
  }
  if (!/^wurst\/.*\.(wurst|j)$/.test(file) || /war3mapOld\.j$/.test(file)) continue;
  const g = area(file), list = groups.get(g) || [];
  groups.set(g, list);
  if (kind === 'D') {
    list.push({ file, head: `### \`${file}\` (deleted)`, lines: [] });
    continue;
  }
  const own = owners(git('show', `${to}:${file}`));
  const diff = git('diff', '--unified=0', '--no-color', from, to, '--', ...(a && b ? [a, b] : [file]));
  const lines = [], defs = new Set();
  let newLine = 0, minus = [], plus = [];
  let added = 0, removed = 0, code = 0;
  const fns = new Set();
  const flush = () => {
    const pairs = [], restA = [...minus], restB = [...plus];
    // Lines removed and added at one place pair up when they say much the same.
    for (const p of [...restB]) {
      const k = restA.findIndex((m) => similar(m.text, p.text));
      k >= 0 && (pairs.push([restA[k], p]), restA.splice(k, 1), restB.splice(restB.indexOf(p), 1));
    }
    for (const [m, p] of pairs) {
      const x = plain(m.text.trim()), y = plain(p.text.trim());
      if (x === y) continue;
      const fc = /"([a-z0-9]{4})"/.exec(y), field = fc && FIELD[fc[1]] ? ` (${FIELD[fc[1]]})` : '';
      const who = own[p.line - 1] || '', changes = wordDiff(x, y);
      if (!isData(p.text) && !/\d/.test(changes.join(''))) {
        code++;
        continue;
      }
      lines.push(`* ${who ? who + ': ' : ''}${wordDiff(x, y).map((s) => short(s, 220)).join('; ')}${field}`);
    }
    for (const m of restA) {
      if (noise(m.text)) continue;
      if (!isData(m.text)) {
        code++;
        continue;
      }
      lines.push(`* − ${own[m.line] ? own[m.line] + ': ' : ''}\`${short(plain(m.text.trim()))}\``);
    }
    for (const p of restB) {
      if (noise(p.text)) continue;
      const fn = /^\s*(?:@compiletime\s+)?(?:public\s+)?(?:function|class)\s+(\w+)/.exec(p.text);
      fn && fns.add(fn[1]);
      if (!isData(p.text)) {
        code++;
        continue;
      }
      const def = /'([A-Za-z0-9]{4})'/.exec(p.text);
      if (def && defs.has(def[1])) continue;
      def && /create|new \w*Definition/.test(p.text) && defs.add(def[1]);
      lines.push(`* + ${own[p.line - 1] ? own[p.line - 1] + ': ' : ''}\`${short(plain(p.text.trim()))}\``);
    }
    minus = [], plus = [];
  };
  for (const l of diff.split('\n')) {
    const h = /^@@ -\d+(?:,\d+)? \+(\d+)(?:,\d+)? @@/.exec(l);
    if (h) {
      flush(), newLine = Number(h[1]);
      continue;
    }
    if (/^(diff|index|---|\+\+\+)/.test(l)) continue;
    if (l.startsWith('-')) removed++, minus.push({ text: l.slice(1), line: newLine });
    else if (l.startsWith('+')) added++, plus.push({ text: l.slice(1), line: newLine++ });
  }
  flush();
  // Levels written alike (setX(1, …) and setX(2, …)) show once.
  const seen = new Map();
  for (const l of lines) {
    const k = l.replace(/\((\d+),/g, '(N,'), was = seen.get(k);
    seen.set(k, was ? { line: was.line, n: was.n + 1 } : { line: l, n: 1 });
  }
  lines.length = 0;
  for (const { line, n } of seen.values()) lines.push(n > 1 ? `${line} ×${n}` : line);
  code && lines.push(`* (${code} lines of other code${fns.size ? '; new: ' + [...fns].map((x) => '`' + x + '`').join(', ') : ''})`);
  const head = `### \`${file}\`${kind === 'A' ? ' (new)' : kind === 'R' ? ` (renamed from \`${a}\`)` : ''} +${added} −${removed}`;
  list.push({ file, head, lines: lines.length > MAX ? [...lines.slice(0, MAX), `* … ${lines.length - MAX} more lines`] : lines });
}
const order = [...groups.keys()].sort((x, y) => (x === 'Global' ? -1 : y === 'Global' ? 1 : 0) || x.localeCompare(y));
for (const g of order) {
  md.push(`## ${g}`, '');
  for (const f of groups.get(g)) md.push(f.head, ...(f.lines.length ? f.lines : ['* (no text or number changes)']), '');
}
(imports.added || imports.changed || imports.removed) && md.push('## Graphics and sounds', '',
  `Imported files: ${imports.added} added, ${imports.changed} changed, ${imports.removed} removed.`, '');
notes.length && md.push('## Patch notes in the repository', '', ...notes.map((n) => `* \`${n}\``), '');
const text = md.join('\n');
if (out) fs.writeFileSync(out, text), console.log(`${out}: ${text.length} characters, ${log.length} commits, ${files.length} files`);
else process.stdout.write(text);
