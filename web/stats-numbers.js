import { countRaces } from "./race-numbers.js";

// The numbers of the page "Statistics". The rule is written here once, for both who count: the server over the whole match
// history, day by day (src/statistics.js), and the page over the games of a period or a rating, which it counts itself
// (web/modules/33-pages-stats-01.js). countStats() reduces games to a part, sumStats() puts parts together.

const DAY = 864e5, MOSCOW = 3 * 36e5;
const more = (counts, key, n = 1) => { counts[key] = (counts[key] || 0) + n; };
// The picks, the wins, the sum of the places and the games that know the place.
function pick(counts, key, p) {
  const n = counts[key] ||= [0, 0, 0, 0];
  n[0]++;
  if (p.place === 1) n[1]++;
  if (p.place) n[2] += p.place, n[3]++;
}
export function countItems(games, kind) {
  const items = {};
  for (const m of games) if (m.hasStats) for (const p of m.players)
    for (const code of kind === "bonus" ? p.bonus : [p[kind]]) if (code) pick(items, code, p);
  return items;
}
// Every unordered pair of bonuses one player took in a game.
export function countPairs(games) {
  const pairs = {};
  for (const m of games) if (m.hasStats) for (const p of m.players) {
    const b = [...new Set((p.bonus || []).filter(Boolean))].sort();
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) pick(pairs, b[i] + "|" + b[j], p);
  }
  return pairs;
}
// Of each race against each other one: the games in which both are known to have ended somewhere, and those it ended higher in.
export function countMatchups(games) {
  const met = {};
  for (const m of games) if (m.hasStats) {
    const ended = m.players.filter((p) => p.race && p.place);
    for (const a of ended) for (const b of ended) if (a.race !== b.race) {
      const n = met[a.race + "|" + b.race] ||= [0, 0];
      n[0]++, a.place < b.place && n[1]++;
    }
  }
  return met;
}

const moscow = (seconds) => new Date(seconds * 1000 + MOSCOW);
const dayOf = (seconds) => moscow(seconds).toISOString().slice(0, 10);
// The days and the hours are Moscow's. `times`: when the games began, in seconds, for the activity of the last thirty days. `tags`: the players, each with the start of the last of their games.
export function countStats(games) {
  const part = { games: games.length, reported: 0, short: 0, status: {}, days: {}, hours: Array(24).fill(0), times: [], tags: {}, dur: [0, 0], buckets: {}, rerolled: [0, 0], kept: [0, 0],
    races: countRaces(games), vs: countMatchups(games), bonus: countItems(games, "bonus"), aura: countItems(games, "aura"), ult: countItems(games, "ult"), pairs: countPairs(games) };
  for (const m of games) {
    const at = Math.floor(m.t / 1000);
    more(part.status, m.status);
    if (!isNaN(at)) part.times.push(at), more(part.days, dayOf(at)), part.hours[moscow(at).getUTCHours()]++;
    for (const p of m.players) part.tags[p.tag] = Math.max(part.tags[p.tag] || 0, at || 0);
    if (!m.hasStats) continue;
    part.reported++;
    if (m.dur) {
      part.dur[0] += m.dur, part.dur[1]++;
      more(part.buckets, Math.min(90, Math.floor(m.dur / 3e5) * 5));
      if (m.dur < 3e5) part.short++;
    }
    for (const p of m.players) if (p.race) {
      const n = p.rerolls > 0 ? part.rerolled : part.kept;
      n[0]++, p.place === 1 && n[1]++;
    }
  }
  return part;
}

const NUMBERS = ["games", "reported", "short"], LISTS = ["dur", "rerolled", "kept", "hours"], COUNTS = ["status", "buckets", "days"], TABLES = ["races", "vs", "bonus", "aura", "ult", "pairs"];
const addList = (sum, list) => list.forEach((n, i) => { sum[i] = (sum[i] || 0) + n; });
// Several parts as one.
export function mergeStats(parts) {
  const sum = { times: [], tags: {} };
  for (const key of NUMBERS) sum[key] = 0;
  for (const key of LISTS) sum[key] = key === "hours" ? Array(24).fill(0) : [0, 0];
  for (const key of [...COUNTS, ...TABLES]) sum[key] = {};
  for (const part of parts) {
    for (const key of NUMBERS) sum[key] += part[key];
    for (const key of LISTS) addList(sum[key], part[key]);
    for (const key of COUNTS) for (const [name, n] of Object.entries(part[key])) more(sum[key], name, n);
    for (const key of TABLES) for (const [name, list] of Object.entries(part[key])) addList(sum[key][name] ||= [], list);
    for (const [tag, last] of Object.entries(part.tags)) sum.tags[tag] = Math.max(sum.tags[tag] || 0, last);
    for (const at of part.times) sum.times.push(at);
  }
  return sum;
}
// What the page shows of the parts.
export function sumStats(parts) {
  const { times, tags, ...sum } = mergeStats(parts);
  return { ...sum, players: Object.keys(tags).length };
}

// The block on top of the page, for the parts of one source: the games of today, of the last 7 and 30 days (each 24 hours, back
// from now), the players of the last 30, and the games of each day.
export function sumActivity(parts, now) {
  const days = {}, players = new Set(), after = (n) => (now - n * DAY) / 1000, activity = { today: 0, d7: 0, d30: 0, players: 0, days };
  for (const part of parts) {
    for (const [day, n] of Object.entries(part.days)) more(days, day, n);
    for (const at of part.times) at > after(7) && activity.d7++, at > after(30) && activity.d30++;
    for (const [tag, last] of Object.entries(part.tags)) last > after(30) && players.add(tag);
  }
  activity.today = days[dayOf(now / 1000)] || 0, activity.players = players.size;
  return activity;
}
