// Both status routes use the authenticated host reports. A host cannot
// independently attest to its own public listing, even when the room is open.
const hosts = [
  { id: 'bot1', nickname: 'tigercubtw', mmr: 1000 },
  { id: 'bot2', nickname: 'jojoramar58', mmr: 1550 },
];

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

function hostReport(host, agent, now) {
  const seen = agent?.seen_at;
  const live = agent?.live ? JSON.parse(agent.live) : null;
  const row = liveRoster(host.id, live, live?.at);
  const recent = Number.isSafeInteger(seen) && seen > 0 && seen <= now && now - seen < 120000;
  const status = recent ? phase(agent.status) : 'unknown';
  const base = {
    id: host.id, nickname: host.nickname, mmr: host.mmr, region: 'EU',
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
  // Older hosts require directory='ok' to count a missing room. Keep it unknown.
  return JSON.stringify({ source: 'host', directory: 'unknown', updated_at: new Date(now).toISOString(),
    bots: hosts.map(host => hostReport(host, results.find(a => a.id === host.id), now)) });
}
