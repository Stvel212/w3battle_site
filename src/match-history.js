import { pageRequest, pageWindow, pageOffset } from "./pagination.js";
import { countryColumns } from "./player-country.js";
import { replayUrl } from "./replays.js";
import { rankedMapsSql } from "./ranked-maps.js";

// W3Champions serves an imported game's replay itself; it may take a while
// after the game before the file exists there.
export const w3cReplayUrl = (m) => `(SELECT 'https://website-backend.w3champions.com/api/replays/'||w.w3c_id
  FROM w3c_imports w WHERE w.match_id=${m})`;

// W3Champions' own rating of a player in an imported game; null for other sources.
export const w3cRating = (m, battletag) => ["before", "after"].map((k) => `(SELECT r.mmr_${k}
  FROM w3c_import_ratings r JOIN w3c_imports w ON w.w3c_id=r.w3c_id
  WHERE w.match_id=${m} AND r.battletag=${battletag}) AS w3c_mmr_${k}`).join(",");

// Bot lobby names stay verbatim; W3Champion and Custom games are numbered per source.
export const customTitle = (c) => `CASE ${c}.source WHEN 'w3c' THEN 'W3Champion game #'||${c}.number
  WHEN 'custom' THEN 'Custom Game #'||${c}.number END`;

// The same title for a single match: a linked bot game wins over its custom admission.
export const gameColumns = (m) => `COALESCE((SELECT g.game_name FROM bot_games g WHERE g.ladder_match_id=${m}.id),
    (SELECT ${customTitle("c")} FROM custom_games c WHERE c.id=${m}.id AND c.status='admitted'),
    (SELECT 'W3Champion game #'||w.number FROM w3c_imports w WHERE w.match_id=${m}.id)) AS game_name,
  COALESCE((SELECT g.game_number FROM bot_games g WHERE g.ladder_match_id=${m}.id),
    (SELECT c.number FROM custom_games c WHERE c.id=${m}.id AND c.status='admitted'),
    (SELECT w.number FROM w3c_imports w WHERE w.match_id=${m}.id)) AS game_number,
  CASE WHEN EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=${m}.id) THEN 'bot'
    WHEN EXISTS(SELECT 1 FROM w3c_imports w WHERE w.match_id=${m}.id) THEN 'w3c'
    ELSE COALESCE((SELECT c.source FROM custom_games c WHERE c.id=${m}.id AND c.status='admitted'
      AND c.number IS NOT NULL),'bot') END AS source`;

// A prepared ticket is not a started game. Old games remain visible only when
// the map supplied start/results evidence; their exact lobby metadata may be unknown.
// Admitted custom games were declared from inside the running game: they are
// visible at once and start at their first valid declaration, not at the
// later replay of their staged start receipts.
// The hosting bot (Deadnoobs) took up the 1.59b map at about 02:10 UTC on 16.11 but
// still names it 1.59a (#2236 is the last game on 1.59a, #2239 the first on 1.59b).
// Its own record stays as it reported it (bot-match-link compares it with the match);
// the history shows the map that was played. It took up 1.59c at 18:47 UTC+2 on 24.11
// (16:47 UTC; #4315 is the first game on it), still under its 1.59a name.
export const botMapSwitches = [{ from: "1.59a", to: "1.59b", since: "2026-11-16T02:10:00Z" },
  { from: "1.59b", to: "1.59c", since: "2026-11-24T16:47:00Z" }];
// Each switch reads the version the earlier ones show: a bot that never renamed its
// 1.59a map shows 1.59b from 16.11 and 1.59c from 24.11.
const shownBot = (field) => botMapSwitches.reduce(({ version, shown }, s) => {
  const on = `${version}='${s.from}' AND g.started_at>='${s.since}'`;
  return { version: `CASE WHEN ${on} THEN '${s.to}' ELSE ${version} END`,
    shown: `CASE WHEN ${on} THEN replace(${shown},'${s.from}','${s.to}') ELSE ${shown} END` };
}, { version: "g.map_version", shown: `g.${field}` }).shown;

// history_games names every game of the history with its start and its day, kept by triggers under these same rules
// (migrations/0120_rows_read.sql). A statement that needs some of the games picks them there, as rows of game_id and
// match_id, and only those are read. The whole history costs as many reads as there have been games, several times over.
// A lobby shows while its map is a ranked one, and a match without a lobby (map_name '') always.
export const listed = (map = "map_name") => `(${map}='' OR ${map} IN ${rankedMapsSql})`;
export const historyOf = (picked) => `WITH ${picked ? `picked AS MATERIALIZED (${picked}), ` : ""}history AS (
  SELECT COALESCE(m.id,g.id) AS id,g.id AS game_id,m.id AS match_id,
    g.game_name,g.game_number,${shownBot("map_name")} AS map_name,${shownBot("map_version")} AS map_version,g.started_at,
    'bot' AS time_source,COALESCE(m.status,'untracked') AS status,
    m.created_at,m.finalized_at,'bot' AS source,${replayUrl("g.id")} AS replay_url
  FROM ${picked ? "picked CROSS JOIN bot_games g ON g.id=picked.game_id" : "bot_games g"} LEFT JOIN matches m ON m.id=g.ladder_match_id
  WHERE g.is_test=0 AND g.map_name IN ${rankedMapsSql}
  UNION ALL
  SELECT m.id,NULL,m.id,COALESCE(${customTitle("c")},'W3Champion game #'||w.number),COALESCE(c.number,w.number),
    m.map_name,m.map_version,
    COALESCE(strftime('%Y-%m-%dT%H:%M:%fZ',c.first_valid_at/1000.0,'unixepoch'),w.started_at,
      (SELECT MIN(r.received_at) FROM ladder_receipts r JOIN ladder_sessions s
      ON s.ticket=r.ticket WHERE s.match_id=m.id AND r.event='s')),
    CASE WHEN w.match_id IS NULL THEN 'map' ELSE 'w3c' END,m.status,m.created_at,m.finalized_at,
    COALESCE(c.source,CASE WHEN w.match_id IS NOT NULL THEN 'w3c' END,'bot'),${w3cReplayUrl("m.id")}
  FROM ${picked ? "picked CROSS JOIN matches m ON m.id=picked.match_id AND picked.game_id IS NULL" : "matches m"} LEFT JOIN custom_games c ON c.id=m.id AND c.status='admitted'
    LEFT JOIN w3c_imports w ON w.match_id=m.id WHERE m.ranked=1
    AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id)
    AND (c.id IS NOT NULL OR w.match_id IS NOT NULL OR m.status='validated' OR EXISTS(SELECT 1 FROM reports WHERE match_id=m.id)
      OR EXISTS(SELECT 1 FROM ladder_receipts r JOIN ladder_sessions s ON s.ticket=r.ticket
        WHERE s.match_id=m.id AND r.event='s'))
)`;
export const visibleMatches = historyOf();

export async function recentMatches(db, url) {
  const requested = pageRequest(url);
  const { total } = await db.prepare(`SELECT COALESCE(SUM(games),0) AS total FROM history_days WHERE ${listed()}`).first();
  const pagination = pageWindow(requested, total);
  const { results } = await db.prepare(`${historyOf(`SELECT game_id,match_id FROM history_games
    WHERE ${listed()} ORDER BY at DESC,id DESC LIMIT ? OFFSET ?`)}
    SELECT h.*,
      COALESCE((SELECT method FROM historical_result_recoveries WHERE match_id=h.match_id),
        (SELECT method FROM corroborated_result_recoveries WHERE match_id=h.match_id)) AS recovery_method,
      (SELECT reason FROM stale_match_closures WHERE match_id=h.match_id) AS closure_reason,
      (SELECT COUNT(*) FROM mmd_ballots b WHERE b.match_id=h.match_id) AS reports_received,
      (SELECT p.battletag FROM reports r JOIN players p ON p.id=r.player_id
        WHERE r.match_id=h.match_id AND r.result='WIN') AS winner,
      EXISTS(SELECT 1 FROM ladder_receipts r JOIN ladder_sessions s ON s.ticket=r.ticket
        WHERE s.match_id=h.match_id AND r.event='v') AS drawn,
      CASE WHEN h.game_id IS NOT NULL THEN (
        SELECT json_group_array(json_object('slot',slot,'battletag',battletag,'result',result,
          'country_code',country_code,'country_source',country_source,'country_observed_at',country_observed_at))
        FROM (SELECT gp.slot,p.battletag,r.result,${countryColumns("p.id")} FROM bot_game_players gp
          JOIN players p ON p.id=gp.player_id
          LEFT JOIN reports r ON r.match_id=h.match_id AND r.player_id=gp.player_id
          WHERE gp.game_id=h.game_id AND gp.role='player' ORDER BY gp.slot)
      ) ELSE (
        SELECT json_group_array(json_object('slot',slot,'battletag',battletag,'result',result,
          'country_code',country_code,'country_source',country_source,'country_observed_at',country_observed_at,
          'w3c_mmr_before',w3c_mmr_before,'w3c_mmr_after',w3c_mmr_after))
        FROM (SELECT mp.slot,p.battletag,r.result,${countryColumns("p.id")},${w3cRating("mp.match_id","p.battletag")} FROM match_players mp
          JOIN players p ON p.id=mp.player_id
          LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
          WHERE mp.match_id=h.match_id ORDER BY mp.slot)
      ) END AS players_json
    FROM history h ORDER BY julianday(COALESCE(h.started_at,h.created_at)) DESC,h.id DESC`)
    .bind(pagination.limit, pageOffset(pagination)).all();
  return { matches: results.map(({ players_json, ...match }) => ({
    ...match, players: JSON.parse(players_json), drawn: !!match.drawn,
  })), pagination };
}
