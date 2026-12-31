import { ApiError, digest, isBattleTag, json, security } from "./http.js";
import { historyOf, listed, w3cRating } from "./match-history.js";
import { exportContract, exportRoot } from "./export-contract.js";
import { statisticsView } from "./match-statistics.js";
import { standIn, withScreborn } from "./screborn.js";
import { timelineRows, timelineView } from "./match-timeline.js";
import { keepDay, keepSiteDay, keptDay, keptSiteDay, olderDay, refreshKeptDay } from "./export-store.js";
import { siteView } from "./export-site-view.js";
import { refreshDayCounts } from "./day-counts.js";
import { homeFactsCount } from "./home-facts.js";
import { favouriteRacesCount } from "./favourite-races.js";
import { raceNumbersCount } from "./race-numbers.js";
import { racePagesCount } from "./race-pages.js";
import { statisticsCount } from "./statistics.js";
import { buildNumbersCount, publishedBuilds } from "./build-numbers.js";
import { shared } from "./edge-cache.js";

// One day's games, or those asked for by a list of [lobby, match].
const exported = (picked) => `${historyOf(picked)}, export_history AS (
  SELECT h.*,date(COALESCE(h.started_at,h.created_at)) AS day
  FROM history h WHERE h.match_id IS NULL OR EXISTS(
    SELECT 1 FROM matches m WHERE m.id=h.match_id AND m.ranked=1)
)`;
const gamesOfDay = `${exported("SELECT game_id,match_id FROM history_games WHERE day=?1")}, selected AS (
    SELECT * FROM export_history WHERE day=?1 ORDER BY id
  )`;
const gamesListed = `${exported("SELECT json_extract(value,'$[0]') AS game_id,json_extract(value,'$[1]') AS match_id FROM json_each(?1)")}, selected AS (
    SELECT * FROM export_history ORDER BY id
  )`;

function validDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value ?? "") &&
    Number.isFinite(Date.parse(value + "T00:00:00Z")) &&
    new Date(value + "T00:00:00Z").toISOString().slice(0, 10) === value;
}

// SQLite's CURRENT_TIMESTAMP is UTC but omits its timezone suffix.
const iso = (value) => value == null ? null :
  new Date(value.endsWith("Z") ? value : value.replace(" ", "T") + "Z").toISOString();
const decode = (value) => JSON.parse(value);

async function index(db) {
  const state = await db.prepare(`WITH days AS (
    SELECT day,SUM(games) AS matches FROM history_days WHERE ${listed()}
    GROUP BY day HAVING SUM(games)>0 ORDER BY day DESC
  ) SELECT revision,(SELECT json_group_array(json_object('day',day,'matches',matches))
      FROM (SELECT * FROM days ORDER BY day DESC)) AS days_json
    FROM export_revision WHERE id=1`)
    .first();
  const results = decode(state.days_json);
  return { schema_version: 1, timezone: "UTC", revision: state.revision,
    documentation: exportRoot,
    days: results.map((r) => ({ date: r.day, matches: r.matches, url: exportRoot + r.day + ".json" })) };
}

async function daily(db, day) {
  if (!validDate(day)) throw new ApiError(400, "invalid_export_date");
  const matches = await documents(db, gamesOfDay, day);
  return { schema_version: 1, date: day, timezone: "UTC", total_matches: matches.length, matches };
}

// All the games of one player, each as its day's document has it. They are found by the player's own rows, and read by some
// hundred at a time: no statement grows with the years somebody has played.
const gamesAtOnce = 200;
const listOfPlayer = async (db, tag) => (await db.prepare(`SELECT l.*,m.status,m.finalized_at FROM (
    SELECT h.game_id,h.match_id FROM players p CROSS JOIN match_players mp ON mp.player_id=p.id
      CROSS JOIN history_games h ON h.match_id=mp.match_id WHERE p.battletag=?1
    UNION SELECT h.game_id,h.match_id FROM players p CROSS JOIN bot_game_players gp ON gp.player_id=p.id AND gp.role='player'
      CROSS JOIN history_games h ON h.game_id=gp.game_id WHERE p.battletag=?1) l LEFT JOIN matches m ON m.id=l.match_id
  ORDER BY l.game_id,l.match_id`).bind(tag).all()).results;
async function gamesOfPlayer(db, tag, results) {
  const matches = [];
  for (let i = 0; i < results.length; i += gamesAtOnce)
    matches.push(...await documents(db, gamesListed, JSON.stringify(results.slice(i, i + gamesAtOnce).map((r) => [r.game_id, r.match_id]))));
  // A lobby and its match may name different players, and a game shows those of its lobby.
  const own = matches.filter((m) => m.players.some((p) => p.battletag.toLowerCase() === tag.toLowerCase()));
  return { schema_version: 1, player: tag, timezone: "UTC", total_matches: own.length, matches: own };
}

async function documents(db, selected, asked) {
  // A single SQL statement exports the entire day from one consistent snapshot.
  const { results } = await db.prepare(`${selected} SELECT h.*,
    COALESCE((SELECT method FROM historical_result_recoveries WHERE match_id=h.match_id),
      (SELECT method FROM corroborated_result_recoveries WHERE match_id=h.match_id)) AS recovery_method,
    (SELECT json_object('reason',reason,'detail',json(detail),'closed_at',closed_at)
      FROM stale_match_closures WHERE match_id=h.match_id) AS closure_json,
    (SELECT json_group_array(json_object('sender_slot',sender_slot,'part',part,'header',header,'payload',payload,'conflicted',conflicted,'version',version))
      FROM (${timelineRows.replace('f.match_id=?', 'f.match_id=h.match_id')})) AS timeline_json,
    (SELECT json_group_array(json_object('sender_slot',sender_slot,'payload',json(payload),'received_at',received_at))
      FROM (SELECT st.sender_slot,st.payload,st.received_at FROM match_statistics st
        JOIN ladder_sessions s ON s.match_id=st.match_id WHERE st.match_id=h.match_id
        AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event='s')
        AND EXISTS(SELECT 1 FROM ladder_receipts r WHERE r.ticket=s.ticket AND r.slot=st.sender_slot AND r.event IN ('l','w0','w1','w2','w3'))
        ORDER BY st.sender_slot)) AS statistics_json,
    ${standIn("h.match_id")},
    CASE WHEN h.game_id IS NOT NULL THEN (
      SELECT json_group_array(json_object('slot',slot,'battletag',battletag,
        'game_name',display_name,'battle_net_region',battle_net_region,'result',result))
      FROM (SELECT gp.slot,p.battletag,gp.display_name,gp.battle_net_region,r.result
        FROM bot_game_players gp JOIN players p ON p.id=gp.player_id
        LEFT JOIN reports r ON r.match_id=h.match_id AND r.player_id=gp.player_id
        WHERE gp.game_id=h.game_id AND gp.role='player' ORDER BY gp.slot)
    ) ELSE (
      SELECT json_group_array(json_object('slot',slot,'battletag',battletag,
        'game_name',game_name,'battle_net_region',NULL,'result',result,
        'w3c_mmr_before',w3c_mmr_before,'w3c_mmr_after',w3c_mmr_after))
      FROM (SELECT mp.slot,p.battletag,mp.game_name,r.result,${w3cRating("mp.match_id","p.battletag")} FROM match_players mp
        JOIN players p ON p.id=mp.player_id
        LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
        WHERE mp.match_id=h.match_id ORDER BY mp.slot)
    ) END AS players_json,
    (SELECT json_group_array(json_object('sender_slot',sender_slot,'outcome',outcome,
      'observations',json(observations),'void_reason',void_reason,'received_at',received_at,
      'source',source,'messages',json(messages)))
      FROM (SELECT * FROM mmd_ballots WHERE match_id=h.match_id ORDER BY sender_slot)) AS ballots_json,
    (SELECT json_group_array(json_object('slot',slot,'event',event,'received_at',received_at))
      FROM (SELECT r.slot,r.event,r.received_at FROM ladder_receipts r
        JOIN ladder_sessions s ON s.ticket=r.ticket WHERE s.match_id=h.match_id
        ORDER BY r.received_at,r.slot,r.event)) AS receipts_json,
    (SELECT json_group_array(json_object('sender_slot',sender_slot,'leaver_slot',leaver_slot,
      'received_at',received_at)) FROM (SELECT d.sender_slot,d.leaver_slot,d.received_at
        FROM ladder_departures d JOIN ladder_sessions s ON s.ticket=d.ticket
        WHERE s.match_id=h.match_id ORDER BY d.received_at,d.sender_slot,d.leaver_slot)) AS departures_json
    FROM selected h ORDER BY h.id`).bind(asked).all();
  return results.map(({ players_json, ballots_json, receipts_json, departures_json, statistics_json, screborn_json, stand_in_source, timeline_json,
      closure_json, day: ignoredDay, ...match }) => {
      const closure = closure_json ? JSON.parse(closure_json) : null;
      if (closure) closure.closed_at = iso(closure.closed_at);
      const ballots = decode(ballots_json).map((b) => ({ ...b, received_at: iso(b.received_at) }));
      const receipts = decode(receipts_json).map((r) => ({ ...r, received_at: iso(r.received_at) }));
      const reports = decode(statistics_json), players = decode(players_json), statistics = withScreborn(statisticsView(reports, players), screborn_json, players, stand_in_source);
      const timeline = timelineView(decode(timeline_json), statistics);
      const complete = ["reported", "corroborated"].includes(statistics.status);
      const terminal = receipts.find((r) => r.event === "w" + statistics.winner_slot);
      const card = complete ? {
        id: match.id, platform: "W3Ladder", platformId: match.id,
        type: "oz", version: match.map_version, duration: statistics.duration_ms,
        endAt: terminal?.received_at ?? iso(reports.map((r) => r.received_at).sort()[0] ?? match.finalized_at), quantile: null,
        players: players.map((p) => {
          const s = statistics.players.find((row) => row.slot === p.slot);
          return { id: p.battletag, name: p.battletag, place: s?.place ?? null, quantile: null,
            race: s?.race ?? null, bonus: s?.bonus ?? [], aura: s?.aura ?? null,
            ultimate: s?.ultimate ?? null, timeAlive: s?.time_alive_ms ?? null,
            rerolls: s?.rerolls ?? null, initialRace: s?.initial_race ?? null,
            rerollRaces: s?.reroll_races ?? [],
            ...(timeline.complete ? { events: timeline.events.filter((e) => e.slot === p.slot)
              .map(({ id, type, time }) => ({ id, type, time })) } : {}) };
        }),
      } : null;
      return { ...match, started_at: iso(match.started_at), created_at: iso(match.created_at),
        finalized_at: iso(match.finalized_at), date_source: match.started_at ? match.time_source : "registration",
        players, statistics, timeline, survivalchaos: card, closure,
        drawn: receipts.some((r) => r.event === "v") || ballots.some((b) => b.void_reason === "draw"),
        mmd: { format: "w3mmd", version: 1, reports: ballots },
        receipts, departures: decode(departures_json).map((r) => ({ ...r, received_at: iso(r.received_at) })) };
    });
}

// The day a game stands under, by the id its document gives it. A match is looked for first, then a bot's game that has
// none: asked for by either id at once, the database goes through the whole history.
async function dayOf(db, id) {
  for (const named of ["match_id=?", "game_id=? AND match_id IS NULL"]) {
    const found = await db.prepare(`SELECT day FROM history_games WHERE ${named} AND ${listed()}`).bind(id).first();
    if (found) return found.day;
  }
  throw new ApiError(404, "match_not_found");
}
function playerNamed(url) {
  const named = /^\/exports\/daily\/player\/([^/]{1,300})\.json$/.exec(url.pathname)?.[1] ?? "";
  let tag = null;
  // As the database compares names: it knows no small letter for one outside of A-Z, and looked for in small letters
  // a name written in Cyrillic is not found.
  try { tag = decodeURIComponent(named).replace(/[A-Z]+/g, (letters) => letters.toLowerCase()); } catch {}
  if (!isBattleTag(tag)) throw new ApiError(400, "full_battletag_required");
  return tag;
}
// The document of a day, or its view, with that one game in it.
function oneGame(body, id) {
  const { matches, ...document } = JSON.parse(body), found = matches.filter((m) => m.id === id);
  if (!found.length) throw new ApiError(404, "match_not_found");
  return JSON.stringify({ ...document, total_matches: found.length, matches: found });
}

// Every write to the exported tables bumps export_revision, so a document is kept
// at the edge under the revision it was read at: visitors between two writes share
// one database read, and a write is never served stale. A change no trigger counts
// (an admin's ranked map list) shows within cacheSeconds.
const cacheSeconds = 600;
const revisionNow = async (db) => (await db.prepare("SELECT revision FROM export_revision WHERE id=1").first()).revision;
async function cached(db, url, read, { view = "", ctx } = {}) {
  if (!globalThis.caches?.default) return read(async () => {});
  return shared(`${url.pathname}?revision=${await revisionNow(db)}${view && "&view=" + view}`, cacheSeconds, read, ctx);
}

// The background refresh of the older days' kept documents (src/export-store.js): one day a call.
export const refreshExports = (db, bucket) => refreshKeptDay(db, bucket,
  { index: () => index(db), day: async (day) => JSON.stringify(await daily(db, day)) });

// The counts over all the games (src/day-counts.js), from the kept documents and the two newest days': the numbers at the
// top of the home page, each player's favourite races, the numbers of the races and the
// statistics on their pages, the page "Statistics", and those of the published builds. The last
// is the one that may have to read all the days again, so it comes after the others.
export const refreshFacts = (db, bucket) => refreshDayCounts(bucket, { revision: () => revisionNow(db), index: () => index(db), builds: () => publishedBuilds(db),
  day: (day) => cached(db, new URL(exportRoot + day + ".json"), async () => JSON.stringify(await daily(db, day))) },
  [homeFactsCount, favouriteRacesCount, raceNumbersCount, racePagesCount, statisticsCount, buildNumbersCount]);

// Today's and yesterday's documents are read at the current revision. An older day's comes from the
// bucket as the refresh last left it, with no database read; a request that names a revision
// (?revision=, any value) is answered at the current revision as before, which the site does for
// moderators and admins, who correct old games, and its answer becomes the kept document at once.
// ?view=site asks for the site's view of the day (src/export-site-view.js), made from the document
// and kept like it: at the edge by revision for the two newest days, in the bucket for the older.
// settle brings ratings up to date before a read of the database; a kept document needs neither.
// One game (/exports/daily/match/<id>.json) is cut out of the same document of its day, for the page that shows it alone:
// without it the page read the history from the newest day back until the game's own had come.
export async function exportRoute(request, db, url, settle = async () => {}, bucket, ctx) {
  if (!url.pathname.startsWith("/exports/daily")) return null;
  const headers = { ...security, "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "If-None-Match",
    "Access-Control-Expose-Headers": "ETag",
    "Cache-Control": "public, max-age=60, must-revalidate" };
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (!["GET", "HEAD"].includes(request.method))
    return json({ error: "method_not_allowed" }, 405, { ...headers, Allow: "GET, HEAD, OPTIONS" });
  try {
    if (["limit", "after", "before", "page", "offset"].some((key) => url.searchParams.has(key)))
      throw new ApiError(400, "exports_are_not_paginated");
    let body, etag;
    if (["/exports/daily", "/exports/daily/"].includes(url.pathname)) body = JSON.stringify(exportContract);
    else if (url.pathname === "/exports/daily/index.json") {
      // On every request, before the revision names the answer: a custom game whose minute is over
      // moves the revision only when somebody decides it.
      await settle();
      body = await cached(db, url, async (alone) => {
        await alone();
        return JSON.stringify(await index(db));
      }, { ctx });
    }
    else if (url.pathname.startsWith("/exports/daily/player/")) {
      const tag = playerNamed(url);
      await settle();
      // In the site's view alone: with everything about every game the answer would be several times as long. It is kept
      // under the player's own games and how they stand, not under the revision, which every game of anybody's changes: the
      // list is some rows, the games themselves up to a second of the database for the busiest players.
      const list = await listOfPlayer(db, tag);
      body = await shared("/exports/daily/player/" + encodeURIComponent(tag) + ".json?games=" + (await digest(JSON.stringify(list))).slice(0, 32), 300, async (alone) => {
        await alone();
        return siteView(JSON.stringify(await gamesOfPlayer(db, tag, list)));
      }, ctx);
    }
    else {
      const view = url.searchParams.get("view");
      if (view !== null && view !== "site") throw new ApiError(400, "invalid_export_view");
      const id = /^\/exports\/daily\/match\/([\w-]{1,80})\.json$/.exec(url.pathname)?.[1];
      const day = id ? await dayOf(db, id) : /^\/exports\/daily\/([^/]+)\.json$/.exec(url.pathname)?.[1];
      if (!day) throw new ApiError(404, "not_found");
      if (!validDate(day)) throw new ApiError(400, "invalid_export_date");
      // What is kept at the edge goes by the day's own address, whoever asks for it.
      const at = new URL(exportRoot + day + ".json");
      // The whole document at the current revision.
      const current = async (alone) => {
        await settle();
        await alone?.();
        return cached(db, at, async () => JSON.stringify(await daily(db, day)), { ctx });
      };
      const stored = bucket && olderDay(day);
      const kept = stored && !url.searchParams.has("revision") && await (view ? keptSiteDay(bucket, day, siteView) : keptDay(bucket, day));
      if (kept) ({ body, etag } = kept);
      else if (stored) {
        const revision = await revisionNow(db), document = await current(), of = await keepDay(bucket, day, document, revision);
        if (!view) body = document, etag = of;
        else if (of) ({ body, etag } = await keepSiteDay(bucket, day, siteView(document), of));
        else body = siteView(document);
      }
      else body = view ? await cached(db, at, async (alone) => siteView(await current(alone)), { view, ctx }) : await current();
      if (id) body = oneGame(body, id), etag = undefined;
    }
    etag ||= '"' + await digest(body) + '"';
    headers.ETag = etag;
    const validators = request.headers.get("If-None-Match")?.split(",").map((s) => s.trim().replace(/^W\//, "")) ?? [];
    if (validators.includes("*") || validators.includes(etag))
      return new Response(null, { status: 304, headers });
    return new Response(body, { headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return json({ error: error.message }, error.status, { ...headers, "Cache-Control": "no-store" });
  }
}
