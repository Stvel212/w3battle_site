import { shared } from './edge-cache.js';
import { readJson } from './http.js';

// The map agents report a local state. A separate public listing confirms a
// room. Never forward a BattleTag, the raw agent report or a directory entry.
const hosts = [
  { id: 'bot1', tag: 'tigercubtw#2620', mmr: 1000 },
  { id: 'bot2', tag: 'jojoramar58#2534', mmr: 1550 },
];
const directoryUrl = 'https://api.wc3stats.com/gamelist';

function roomNumber(host, name) {
  if (!host || typeof name !== 'string' || !name.startsWith('[MMR>' + host.mmr + ']SurvChaos #') ||
      !/^\[MMR>(?:1000|1550)\]SurvChaos #[1-9]\d{0,9}$/.test(name)) return null;
  const n = Number(name.split('#')[1]);
  return n <= (host.id === 'bot2' ? 4293967295 : 4294967295) ? n : null;
}

// Only short display names. Validate on both receipt and publication, without
// deduplicating players whose BattleTags have the same visible part.
export function validPublicRoster(id, report) {
  const names = report.public_names;
  if (report.status !== 'Lobby open' || !Array.isArray(names) ||
      names.length !== report.humans || names.length < 1 || names.length > 4) return false;
  const n = roomNumber(hosts.find(h => h.id === id), report.public_lobby);
  return n !== null && (id !== 'bot2' || report.lobby_number === n + 1000000) &&
    names.every(nick => typeof nick === 'string' && /^[\p{L}\p{Nd}_.-]{1,24}$/u.test(nick));
}

// A snapshot is either complete (including an empty room) or a tombstone.
// The server owns the clock. Do not copy unknown fields or accept full tags.
export function liveRoster(id, body, at) {
  if (!body || !Number.isSafeInteger(at) || at <= 0) return null;
  if (body.status === 'Transition') return { status: 'Transition', at };
  const { status, public_names, public_lobby, humans, lobby_number } = body;
  if (typeof status !== 'string' || (status !== 'Lobby open' && !/^Starting in (?:[1-9]|1[0-5]) s$/.test(status))) return null;
  const number = roomNumber(hosts.find(h => h.id === id), public_lobby);
  if (!number || (id === 'bot2' && lobby_number !== number + 1000000) ||
      !Array.isArray(public_names) || public_names.length !== humans ||
      (humans === 0 ? status !== 'Lobby open' : !validPublicRoster(id, { ...body, status: 'Lobby open' }))) return null;
  return { status, at, public_lobby, humans, public_names, ...(id === 'bot2' ? { lobby_number } : {}) };
}

function rosterDeadline(row) {
  return row.at + (phase(row.status) === 'countdown'
    ? Math.max(0, Number(row.status.split(' ')[2]) * 1000 - 1500) : 25000);
}

function currentRoster(host, agent, room, now, phaseName) {
  const stored = agent.live;
  if (!stored) return null;
  const value = typeof stored === 'string' ? JSON.parse(stored) : null;
  const row = liveRoster(host.id, value, value?.at);
  if (!row || row.at > now) return { clear: true };
  // Never bring a pre-departure roster back after a clear or an expired update.
  // A subsequent full heartbeat can take over if the fast sender is stopped.
  const later = agent.seen_at > row.at;
  const countdown = phase(row.status) === 'countdown';
  const until = rosterDeadline(row);
  if (row.status === 'Transition' || now >= until || row.public_lobby !== room.name)
    return later ? null : { clear: true };
  if (later && (phaseName !== (countdown ? 'countdown' : 'lobby') ||
      agent.humans !== row.humans || (host.id === 'bot2' && agent.lobby_number !== row.lobby_number) ||
      (!countdown && row.humans && (agent.public_lobby !== row.public_lobby ||
       agent.public_names !== JSON.stringify(row.public_names))))) return null;
  return { row, until, countdown };
}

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
  const rooms = games.rows.filter(g => g?.server === 'eu' && g.host === host.tag && roomNumber(host, g.name) !== null);
  if (!rooms.length) return { listed: false };
  const g = rooms[0], number = roomNumber(host, g.name);
  if (rooms.length !== 1 || !Number.isSafeInteger(g.id) || g.id < 1 ||
      !Number.isSafeInteger(g.created) || g.created <= 0 || g.created * 1000 > now + 5000 ||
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
  const live = room.listed && fresh && now >= seen ? currentRoster(host, agent, room, now, state) : null;
  const superseded = room.listed && fresh && (
    (host.id === 'bot2' && agent.lobby_number > room.number + 1000000) ||
    (!live?.row && seen >= room.observed && ['game', 'transition', 'stopped', 'error'].includes(state))
  );
  if ((agent?.started || agent?.bot1_started) && (state === 'lobby' || state === 'countdown')) state = 'transition';
  const listed = agent?.published_started || agent?.bot1_started ? false : superseded ? null : room.listed;
  const sameRoom = host.id === 'bot1' || agent?.lobby_number === room.number + 1000000;
  if (listed && (state !== 'countdown' || !sameRoom)) state = 'lobby';
  const waiting = state === 'lobby' || state === 'countdown';
  let players = listed ? room.players : waiting && Number.isInteger(agent.humans) &&
    agent.humans >= 0 && agent.humans <= 4 ? agent.humans : null;
  let nicknames = null, rosterUntil;
  if (listed && fresh && now >= seen && !agent.bot1_started && !agent.published_started) {
    if (live?.row) {
      // The directory confirms the exact host and room. Slot count and names
      // come from one local snapshot, never from two asynchronous polls.
      state = live.countdown ? 'countdown' : 'lobby';
      players = live.row.humans;
      if (players) {
        nicknames = live.row.public_names;
        rosterUntil = new Date(live.until).toISOString();
      }
    } else if (!live && !agent.started && state === 'lobby' && agent.public_lobby === room.name &&
        now - seen < (host.id === 'bot1' ? 70000 : 45000) && agent.public_names) {
      const names = JSON.parse(agent.public_names);
      // Legacy senders still refresh at 60/25 seconds. Only prefer their
      // count if the directory predates that report beyond clock rounding.
      if ((agent.humans === room.players || seen > room.observed + 2000) &&
          validPublicRoster(host.id, { ...agent, public_names: names })) {
        nicknames = names;
        players = names.length;
      }
    }
  }
  return {
    id: host.id, nickname: host.tag.split('#')[0], mmr: host.mmr, region: 'EU',
    seen_at: valid ? new Date(seen).toISOString() : null, state,
    map_title: fresh && typeof agent.title === 'string' ? agent.title.slice(0, 300) : null,
    players, lobby_name: listed ? room.name : null, listed,
    nicknames, ...(rosterUntil ? { roster_until: rosterUntil } : {}),
  };
}


// The panel reads the authenticated host reports directly. Do not feed this
// result back to the host as independent proof that its room is listed in EU.
function hostReport(host, agent, now) {
  const seen = agent?.seen_at;
  const live = agent?.live ? JSON.parse(agent.live) : null;
  const row = liveRoster(host.id, live, live?.at);
  const recent = Number.isSafeInteger(seen) && seen > 0 && seen <= now && now - seen < 120000;
  const status = recent ? phase(agent.status) : 'unknown';
  const base = {
    id: host.id, nickname: host.tag.split('#')[0], mmr: host.mmr, region: 'EU',
    seen_at: recent ? new Date(seen).toISOString() : null, state: status,
    map_title: recent && typeof agent.title === 'string' ? agent.title.slice(0, 300) : null,
    listed: null, lobby_name: null, host_lobby: null, players: null, nicknames: null,
  };
  if (!agent) return base;
  const cleared = { ...base, state: ['lobby','countdown'].includes(status) ? 'transition' : status };
  // Prefer one complete snapshot. A newer heartbeat with the same state and
  // room may coexist with it. A transition or changed count invalidates it.
  if (live && (!row || row.at > now)) return cleared;
  const later = !row || seen > row.at;
  const show = (report, until) => ({
    ...base, state: phase(report.status), seen_at: new Date(Math.max(seen || 0, report.at)).toISOString(),
    host_lobby: report.public_lobby, players: report.humans,
    nicknames: report.humans ? report.public_names : null, roster_until: new Date(until).toISOString(),
  });
  if (row && row.status !== 'Transition') {
    const until = rosterDeadline(row);
    const same = status === phase(row.status) && agent.humans === row.humans &&
      (host.id !== 'bot2' || agent.lobby_number === row.lobby_number) &&
      (!agent.public_lobby || agent.public_lobby === row.public_lobby) &&
      (!agent.public_names || agent.public_names === JSON.stringify(row.public_names));
    if (!later || same) {
      if (agent.live_started) return cleared;
      if (now < until) return show(row, until);
    }
  }
  if (!later || !recent || now - seen >= 25000 || agent.heartbeat_started) return cleared;
  if (status !== 'lobby') return base;
  // A full, strictly newer map heartbeat can take over if the fast sender
  // stopped. Never revive a pre-departure list, or extend a countdown.
  if (agent.public_names) {
    const report = liveRoster(host.id, { ...agent, public_names: JSON.parse(agent.public_names) }, seen);
    if (!report) return cleared;
    return show(report, rosterDeadline(report));
  }
  return { ...base, players: Number.isInteger(agent.humans) && agent.humans >= 0 &&
    agent.humans <= 4 ? agent.humans : null };
}

export async function hostStatusAnswer(db) {
  // A fast report can be one room ahead of the map agent. Check the two
  // exact names/counters independently, using the existing match indexes.
  const started = (name, number) => `CASE WHEN id='bot1' THEN ${name} IS NOT NULL AND EXISTS (
    SELECT 1 FROM bot_games g INDEXED BY bot_games_recent
    WHERE g.is_test=0 AND g.started_at>=? AND g.game_name=${name}
      AND g.game_number=CAST(substr(${name},instr(${name},'#')+1) AS INTEGER)
  ) ELSE ${number} IS NOT NULL AND EXISTS (
    SELECT 1 FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.is_test=0 AND g.game_number>=1000000 AND b.collector_id='bot2-hsvds'
      AND g.game_number=${number}
  ) END`;
  const since = new Date(Date.now() - 3 * 3600000).toISOString();
  const { results } = await db.prepare(`WITH reports AS (
    SELECT id, seen_at, json_extract(report,'$.status') AS status,
      json_extract(report,'$.map_title') AS title, json_extract(report,'$.humans') AS humans,
      json_extract(report,'$.lobby_number') AS lobby_number, json_extract(report,'$.public_lobby') AS public_lobby,
      CASE WHEN json_type(report,'$.public_names')='array' THEN json_extract(report,'$.public_names') END AS public_names,
      CASE WHEN json_type(report,'$.roster')='object' THEN json_extract(report,'$.roster') END AS live,
      json_extract(report,'$.roster.public_lobby') AS live_name, json_extract(report,'$.roster.lobby_number') AS live_number
    FROM host_bots WHERE id IN ('bot1','bot2') AND game_id='survival-chaos' AND token_hash IS NOT NULL
  ) SELECT reports.*, ${started('reports.live_name','reports.live_number')} AS live_started,
    ${started('reports.public_lobby','reports.lobby_number')} AS heartbeat_started FROM reports`).bind(since, since).all();
  const now = Date.now();
  return JSON.stringify({ source: 'host', directory: 'unknown', updated_at: new Date(now).toISOString(),
    bots: hosts.map(host => hostReport(host, results.find(a => a.id === host.id), now)) });
}

async function publicRooms() {
  const games = await directory(), now = Date.now();
  const rooms = hosts.map(h => lookup(games, h, now));
  return { updated_at: new Date(now).toISOString(), directory: games ? 'ok' : 'unknown', rooms };
}

// A match can start between agent reports. Check both snapshots separately:
// a newly published lobby can already have replaced the one seen by BOT2.
async function fromRooms(db, { updated_at, directory, rooms }) {
  const now = Date.now();
  const published = rooms[1].listed ? rooms[1].number + 1000000 : null;
  const { results } = await db.prepare(`WITH reports AS (
    SELECT id, seen_at, json_extract(report,'$.status') AS status,
      json_extract(report,'$.map_title') AS title, json_extract(report,'$.humans') AS humans,
      json_extract(report,'$.lobby_number') AS lobby_number, json_extract(report,'$.public_lobby') AS public_lobby,
      CASE WHEN json_type(report,'$.public_names')='array' THEN json_extract(report,'$.public_names') END AS public_names,
      CASE WHEN json_type(report,'$.roster')='object' THEN json_extract(report,'$.roster') END AS live
    FROM host_bots WHERE id IN ('bot1','bot2') AND game_id='survival-chaos'
  ), started AS MATERIALIZED (
    SELECT g.game_number FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.is_test=0 AND g.game_number>=1000000 AND b.collector_id='bot2-hsvds'
      AND g.game_number IN (?, (SELECT lobby_number FROM reports WHERE id='bot2'))
  ) SELECT reports.*,
    CASE WHEN id='bot1' AND (public_lobby=? OR json_extract(live,'$.public_lobby')=?) THEN EXISTS (
      SELECT 1 FROM bot_games g INDEXED BY bot_games_recent
      WHERE g.is_test=0 AND g.started_at>=? AND g.game_number=? AND g.game_name=?
    ) END AS bot1_started,
    id='bot2' AND lobby_number IN (SELECT game_number FROM started) AS started,
    id='bot2' AND ? IN (SELECT game_number FROM started) AS published_started
    FROM reports`).bind(published, rooms[0].name ?? null, rooms[0].name ?? null, new Date(now - 3 * 3600000).toISOString(),
      rooms[0].number ?? null, rooms[0].name ?? null, published).all();
  return {
    updated_at, directory,
    bots: hosts.map((h, i) => publicStatus(h, results.find(a => a.id === h.id), rooms[i], now)),
  };
}

export const botStatus = async db => fromRooms(db, await publicRooms());

// Cache the two directory entries only. Never reuse a previous agent roster
// after its report has expired, changed, or a match has started.
export async function botStatusAnswer(db, ctx) {
  const feed = await shared('/v1/bots-rooms-v2', 20, async () => JSON.stringify(await publicRooms()), ctx);
  return JSON.stringify(await fromRooms(db, JSON.parse(feed)));
}
