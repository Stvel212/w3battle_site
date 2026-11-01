// Builds web/kb/archive.json, the Statistics (beta) archive of screborn's W3Champions
// games, from the tables of its 2026-10-17 dump extracted to TSV. Reborn ("oz") map
// versions only; the original Survival Chaos (4.3x) games are left out. Games of the
// versions after the dump (1.59a and its fixes) come from screborn's public match list,
// which has no MMR, rerolls or fix number.
// Usage: node tools/screborn-archive.mjs <dir with Match.tsv, Player.tsv, ...>
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const dir = process.argv[2];
if (!dir) throw new Error('usage: node tools/screborn-archive.mjs <dump tsv dir>');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rows = (name) => fs.readFileSync(path.join(dir, name + '.tsv'), 'utf8').split('\n').filter((l) => l && l !== '\\.').map((l) => l.split('\t'));
const num = (v) => v === '\\N' || v === '' ? null : Number(v);

// Map version id -> name taken from the map file, e.g. "1.58c_fix8".
const versions = new Map();
for (const [id, file, kind] of rows('MapVersion')) {
  const v = kind === 'oz' && /v?(1\.\d+[a-z]?(?:_fix\d*)?)(?:_w3p)?\.w3x$/.exec(file);
  v && versions.set(id, v[1]);
}
const codes = [], codeIx = new Map(), code = (c) => {
  if (!c) return -1;
  codeIx.has(c) || (codeIx.set(c, codes.length), codes.push(c));
  return codeIx.get(c);
};
const vers = [...new Set(versions.values())].sort(), matches = new Map();
for (const [id, dur, endAt, avgMmr, , , mapId] of rows('Match')) {
  if (!versions.has(mapId)) continue;
  const t = Date.parse(endAt.replace(' ', 'T') + 'Z');
  matches.set(id, { v: vers.indexOf(versions.get(mapId)), t: Math.round(t / 1000), dur: Math.round(Number(dur) / 1000), mmr: num(avgMmr), players: [] });
}
const players = new Map();
for (const [id, matchId, , place, alive, race, mmr, , rerolls] of rows('Player')) {
  const m = matches.get(matchId);
  if (!m) continue;
  const p = { race, place: num(place), alive: Math.round((num(alive) || 0) / 1000), mmr: num(mmr), rerolls: num(rerolls) || 0, bonus: [], aura: null, ult: null, init: null, repicks: [], picks: [] };
  players.set(id, p), m.players.push(p);
}
for (const [id, type, value] of rows('PlayerData')) {
  const p = players.get(id);
  if (!p) continue;
  type === 'BONUS' ? p.bonus.push(value) : type === 'AURA' ? p.aura = value : type === 'ULTIMATE' && (p.ult = value);
}
// Starting race, rerolled races and bonus picks in order come from the event log.
const events = readline.createInterface({ input: fs.createReadStream(path.join(dir, '_PlayerEvent_Other.tsv')) });
for await (const line of events) {
  const [id, type, value, time] = line.split('\t');
  if (type !== 'INITIAL_RACE' && type !== 'REPICK_RACE' && type !== 'PICK_BONUS') continue;
  const p = players.get(id);
  if (!p) continue;
  type === 'INITIAL_RACE' ? p.init = value : (type === 'REPICK_RACE' ? p.repicks : p.picks).push([Number(time), value]);
}
const byTime = (a) => a.sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const games = [];
for (const m of [...matches.values()].sort((a, b) => b.t - a.t)) {
  if (m.players.length !== 4) continue;
  const ps = m.players.map((p) => {
    // The first bonus is the random one at the start, the second the one picked later.
    const bonus = p.picks.length ? byTime(p.picks) : p.bonus;
    return [code(p.race), p.place ?? 0, p.alive, p.mmr ?? 0, p.rerolls, code(bonus[0]), code(bonus[1]), code(p.aura), code(p.ult), code(p.init), ...byTime(p.repicks).map(code)];
  });
  games.push([m.v, m.t, m.dur, m.mmr ?? 0, ...ps]);
}
// Public match list of screborn, 25 games a page, leavers included like in the dump.
const API = 'https://api.screborn.uk/match/filter', LATER = ['1.59a'];
for (const version of LATER) {
  const v = vers.push(version) - 1, later = [];
  for (let page = 1, total = 1; (page - 1) * 25 < total; page++) {
    const res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: 'oz', version, filters: [{}], page, perPage: 25, withLeavers: true }) });
    if (!res.ok) throw new Error(`${API} page ${page}: ${res.status}`);
    const body = await res.json();
    total = body.total;
    for (const m of body.data) {
      if (m.players.length !== 4) continue;
      later.push([v, Math.round(Date.parse(m.endAt) / 1000), Math.round(m.duration / 1000), 0, ...m.players.map((p) => {
        const picked = p.bonus.find((b) => b !== p.bonusRandom) ?? p.bonus[1];
        return [code(p.race), p.place ?? 0, Math.round((p.timeAlive || 0) / 1000), 0, 0, code(p.bonusRandom), code(picked), code(p.aura), code(p.ultimate), -1];
      })]);
    }
  }
  games.unshift(...later.sort((a, b) => b[1] - a[1]));
  console.log(`${version}: ${later.length} games from ${API}`);
}
const out = path.join(root, 'web/kb/archive.json');
fs.writeFileSync(out, JSON.stringify({ source: 'screborn W3Champions statistics: dump of 2026-10-17 and api.screborn.uk', versions: vers, codes, games }));
console.log(`${games.length} games, ${codes.length} codes, ${vers.length} versions, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
