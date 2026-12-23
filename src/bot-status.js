import { shared } from './edge-cache.js';
import { readJson } from './http.js';

// The map agents report a local state. A separate public listing confirms a
// room. Never forward a BattleTag, the raw agent report or a directory entry.
const hosts = [
  { id: 'bot1', tag: 'tigercubtw#2620', mmr: 1000 },
  { id: 'bot2', tag: 'jojoramar58#2534', mmr: 1550 },
];
const directoryUrl = 'https://api.wc3stats.com/gamelist';

async function readDirectory(signal) {
  const res = await fetch(directoryUrl, { signal, redirect: 'manual', headers: { Accept: 'application/json' } });
  const date = Date.parse(res.headers.get('date')), age = Number(res.headers.get('age'));
  const received = Date.now(), elapsed = received - date;
  if (res.status !== 200 || !Number.isFinite(date) || elapsed < -5000 || elapsed > 60000 ||
      !Number.isFinite(age) || age < 0 || age > 60) return null;
  const data = await readJson(res, 1024 * 1024);
  // A missing region or a broken feed isn't evidence that a room disappeared.
  if (data.status !== 'OK' || data.code !== 200 || !Array.isArray(data.body) ||
      !data.body.some(g => g?.server === 'eu' && typeof g.name === 'string' &&
        typeof g.host === 'string' && Number.isSafeInteger(g.id))) return null;
  // Date and Age describe the same possible cache delay. Do not add them.
  return { rows: data.body, observed: Math.min(date, received - age * 1000) };
}

async function directory() {
  const controller = new AbortController();
  let timer;
  try {
    const timeout = new Promise(resolve => {
      timer = setTimeout(() => { controller.abort(); resolve(null); }, 2400);
    });
    return await Promise.race([readDirectory(controller.signal), timeout]);
  } catch { return null; }
  finally { clearTimeout(timer); }
}

function lookup(games, host, now) {
  if (!games) return { listed: null };
  const rooms = games.rows.filter(g => g?.server === 'eu' && g.host === host.tag &&
    typeof g.name === 'string' && g.name.startsWith('[MMR>' + host.mmr + ']SurvChaos #') &&
    /^\[MMR>(?:1000|1550)\]SurvChaos #[1-9]\d{0,9}$/.test(g.name));
  if (!rooms.length) return { listed: false };
  const g = rooms[0], number = Number(g.name.split('#')[1]);
  if (rooms.length !== 1 || !Number.isSafeInteger(g.id) || g.id < 1 ||
      !Number.isSafeInteger(g.created) || g.created <= 0 || g.created * 1000 > now + 5000 ||
      number > (host.id === 'bot2' ? 4293967295 : 4294967295) ||
      g.slotsTotal !== 17 || !Number.isInteger(g.slotsTaken) || g.slotsTaken < 1 || g.slotsTaken > 5)
    return { listed: null };
  return { listed: true, number, name: g.name, players: g.slotsTaken - 1, observed: games.observed };
}

function phase(status) {
  if (status === 'Lobby open') return 'lobby';
  if (/^Starting in \d+ s$/.test(status) || status === 'Game countdown…') return 'countdown';
  if (status === 'Game in progress' || status === 'Waiting for the current game to finish…') return 'game';
  if (status === 'Stopped') return 'stopped';
  if (status === 'Error') return 'error';
  if (status === 'Transition' || /^Next lobby in \d+ s$/.test(status) ||
      ['Creating lobby…', 'Restarting Warcraft III…', 'Recovering the lobby…',
       'Closing empty lobby…', 'Leaving started game…'].includes(status)) return 'transition';
  return 'unknown';
}

function publicStatus(host, agent, room, now) {
  const seen = agent?.seen_at;
  const valid = Number.isSafeInteger(seen) && seen > 0 && seen <= now + 5000;
  const fresh = valid && now - seen < 120000;
  let state = fresh ? phase(agent.status) : 'unknown';
  // A fresh local report can contradict an older positive listing. The BOT2
  // counter also identifies a previous lobby even if the feed clock is newer.
  const superseded = room.listed && fresh && (
    (host.id === 'bot2' && agent.number > room.number + 1000000) ||
    (seen >= room.observed && ['game', 'transition', 'stopped', 'error'].includes(state))
  );
  if (agent?.started && (state === 'lobby' || state === 'countdown')) state = 'transition';
  const listed = agent?.published_started ? false : superseded ? null : room.listed;
  const sameRoom = host.id === 'bot1' || agent?.number === room.number + 1000000;
  if (listed && (state !== 'countdown' || !sameRoom)) state = 'lobby';
  const waiting = state === 'lobby' || state === 'countdown';
  const players = listed ? room.players : waiting && Number.isInteger(agent.humans) &&
    agent.humans >= 0 && agent.humans <= 4 ? agent.humans : null;
  return {
    id: host.id, nickname: host.tag.split('#')[0], mmr: host.mmr, region: 'EU',
    seen_at: valid ? new Date(seen).toISOString() : null, state,
    map_title: fresh && typeof agent.title === 'string' ? agent.title.slice(0, 300) : null,
    players, lobby_name: listed ? room.name : null, listed,
  };
}

// A match can start between agent reports. Check both snapshots separately:
// a newly published lobby can already have replaced the one seen by BOT2.
export async function botStatus(db) {
  const games = await directory(), now = Date.now();
  const rooms = hosts.map(h => lookup(games, h, now));
  const published = rooms[1].listed ? rooms[1].number + 1000000 : null;
  const { results } = await db.prepare(`WITH reports AS (
    SELECT id, seen_at, json_extract(report,'$.status') AS status,
      json_extract(report,'$.map_title') AS title, json_extract(report,'$.humans') AS humans,
      json_extract(report,'$.lobby_number') AS number
    FROM host_bots WHERE id IN ('bot1','bot2') AND game_id='survival-chaos'
  ), started AS MATERIALIZED (
    SELECT g.game_number FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.is_test=0 AND g.game_number>=1000000 AND b.collector_id='bot2-hsvds'
      AND g.game_number IN (?, (SELECT number FROM reports WHERE id='bot2'))
  ) SELECT reports.*,
    id='bot2' AND number IN (SELECT game_number FROM started) AS started,
    id='bot2' AND ? IN (SELECT game_number FROM started) AS published_started
    FROM reports`).bind(published, published).all();
  return {
    updated_at: new Date(now).toISOString(), directory: games ? 'ok' : 'unknown',
    bots: hosts.map((h, i) => publicStatus(h, results.find(a => a.id === h.id), rooms[i], now)),
  };
}

export const botStatusAnswer = db => shared('/v1/bots-v1', 20, async () => JSON.stringify(await botStatus(db)));
