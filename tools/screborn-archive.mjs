// Builds web/kb/archive.json, the Statistics archive of screborn's W3Champions games,
// from the tables of its databases extracted to TSV: the dump of 2026-10-17, then an
// export of the database its parser kept filling after that. Reborn ("oz") map
// versions only; the original Survival Chaos (4.3x) games are left out. A game in more
// than one export (the days they share) counts once. The later database has no
// rerolls; an export may hold replays.mmd.jsonl, the W3MMD values of the replays its
// parser kept (one line per W3Champions match), and those give them.
// Usage: node tools/screborn-archive.mjs <dump tsv dir> [<later export tsv dir> ...]
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const dirs = process.argv.slice(2);
if (!dirs.length) throw new Error('usage: node tools/screborn-archive.mjs <tsv dir> [<tsv dir> ...]');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const num = (v) => v === '\\N' || v === '' || v === undefined ? null : Number(v);
const codes = [], codeIx = new Map(), code = (c) => {
  if (!c) return -1;
  codeIx.has(c) || (codeIx.set(c, codes.length), codes.push(c));
  return codeIx.get(c);
};
const byTime = (a) => a.sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const vers = [], seen = new Set(), games = [];
// Race by the name the map's W3MMD gives it ("Kultiras" for Kul'Tiras).
const norm = (s) => String(s).toLowerCase().replace(/[^a-z]/g, ''), raceByName = new Map();
for (const file of fs.readdirSync(path.join(root, 'web/kb')).filter((f) => f.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(root, 'web/kb', file), 'utf8')).data;
  d && /^A19/.test(d.id || '') && d.name && raceByName.set(norm(d.name), d.id);
}

async function readExport(dir) {
  const rows = (name) => fs.readFileSync(path.join(dir, name + '.tsv'), 'utf8').split('\n').filter((l) => l && l !== '\\.').map((l) => l.split('\t'));
  // Map version id -> name taken from the map file, e.g. "1.58c_fix8".
  const versions = new Map();
  for (const [id, file, kind] of rows('MapVersion')) {
    const v = kind === 'oz' && /v?(1\.\d+[a-z]?(?:_fix\d*)?)(?:_w3p)?\.w3x$/.exec(file);
    v && versions.set(id, v[1]);
  }
  // Replay players by the W3Champions match their game was read from: mapProcessId,
  // then the match's names by place, then the replay's BattleTags.
  const mmdFile = path.join(dir, 'replays.mmd.jsonl'), replays = new Map(), w3c = new Map();
  if (fs.existsSync(mmdFile)) {
    for (const line of fs.readFileSync(mmdFile, 'utf8').split('\n').filter(Boolean)) {
      const r = JSON.parse(line);
      replays.set(r.id, new Map(r.players.map((p) => [p.tag.toLowerCase(), p])));
    }
    for (const [id, , , names, mp] of rows('W3ChampionsMatch')) replays.has(id) && w3c.set(mp, { replay: replays.get(id), names: JSON.parse(names) });
  }
  const matches = new Map();
  for (const [id, dur, endAt, avgMmr, , , mapId, mp] of rows('Match')) {
    if (!versions.has(mapId)) continue;
    const t = Math.round(Date.parse(endAt.replace(' ', 'T') + 'Z') / 1000), d = Math.round(Number(dur) / 1000);
    if (seen.has(t + '/' + d)) continue;
    seen.add(t + '/' + d), vers.includes(versions.get(mapId)) || vers.push(versions.get(mapId));
    matches.set(id, { ver: versions.get(mapId), t, dur: d, mmr: num(avgMmr), w3c: w3c.get(mp), players: [] });
  }
  // The dump's Player rows end with the rerolls; the later database has no such
  // column, and its rerolls are the player's race repicks.
  const players = new Map();
  for (const [id, matchId, , place, alive, race, mmr, , rerolls] of rows('Player')) {
    const m = matches.get(matchId);
    if (!m) continue;
    const p = { race, place: num(place), alive: Math.round((num(alive) || 0) / 1000), mmr: num(mmr), rerolls: num(rerolls), bonus: [], random: null, aura: null, ult: null, init: null, repicks: [], picks: [] };
    players.set(id, p), m.players.push(p);
  }
  for (const [id, type, value] of rows('PlayerData')) {
    const p = players.get(id);
    if (!p) continue;
    type === 'BONUS' ? p.bonus.push(value) : type === 'BONUS_RANDOM' ? p.random = value : type === 'AURA' ? p.aura = value : type === 'ULTIMATE' && (p.ult = value);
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
  // The later database names the random bonus apart: a player without one has only
  // the bonus they picked.
  const named = [...players.values()].some((p) => p.random);
  let n = 0;
  for (const m of matches.values()) {
    if (m.players.length !== 4) continue;
    for (const p of m.players) {
      const name = p.rerolls === null && !p.repicks.length && m.w3c?.names.find((x) => x.place === p.place)?.name, rp = name && m.w3c.replay.get(name.toLowerCase());
      if (!rp) continue;
      // Each reroll names the race given up and the one offered: the offers are the
      // starting race, then every race offered.
      const races = (rp.rerollRaces || []).map(([from, to]) => [raceByName.get(norm(from)), raceByName.get(norm(to))]);
      p.rerolls = Number(rp.rerolls) || 0;
      races.length && races.every(([a, b]) => a && b) && (p.init = races[0][0], p.offered = races.map(([, to]) => to));
    }
    const ps = m.players.map((p) => {
      // The first bonus is the random one at the start, the second the one picked later.
      const bonus = p.picks.length ? byTime(p.picks) : !named ? p.bonus
        : p.random ? [p.random, p.bonus.find((b) => b !== p.random) ?? p.bonus[1]] : p.bonus.length === 1 ? [null, p.bonus[0]] : p.bonus;
      // A repick event names the race given up, the starting one first: the races
      // offered after it are the next ones given up, then the race played.
      const offered = p.offered || (p.repicks.length ? [...byTime(p.repicks).slice(1), p.race] : []);
      return [code(p.race), p.place ?? 0, p.alive, p.mmr ?? 0, p.rerolls ?? p.repicks.length, code(bonus[0]), code(bonus[1]), code(p.aura), code(p.ult), code(p.init), ...offered.map(code)];
    });
    games.push([m.ver, m.t, m.dur, m.mmr ?? 0, ...ps]), n++;
  }
  console.log(`${dir}: ${n} games`);
}
for (const dir of dirs) await readExport(dir);
vers.sort();
games.forEach((g) => g[0] = vers.indexOf(g[0]));
games.sort((a, b) => b[1] - a[1]);
const out = path.join(root, 'web/kb/archive.json');
fs.writeFileSync(out, JSON.stringify({ source: 'screborn W3Champions statistics: dump of 2026-10-17 and its later database', versions: vers, codes, games }));
console.log(`${games.length} games, ${codes.length} codes, ${vers.length} versions, ${(fs.statSync(out).size / 1e6).toFixed(1)} MB`);
