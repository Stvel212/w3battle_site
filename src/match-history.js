import { pageRequest, pageWindow, pageOffset } from "./pagination.js";
import { countryColumns } from "./player-country.js";

// A prepared ticket is not a started game. Old games remain visible only when
// the map supplied start/results evidence; their exact lobby metadata may be unknown.
export const visibleMatches = `WITH history AS (
  SELECT COALESCE(m.id,g.id) AS id,g.id AS game_id,m.id AS match_id,
    g.game_name,g.game_number,g.map_name,g.map_version,g.started_at,
    'bot' AS time_source,COALESCE(m.status,'untracked') AS status,
    m.created_at,m.finalized_at
  FROM bot_games g LEFT JOIN matches m ON m.id=g.ladder_match_id
  WHERE g.is_test=0 AND g.map_name IN ('Survival Chaos Reforged Rank','Survival Chaos Reborn','Survival Chaos Reforged 1.59a Ranked')
  UNION ALL
  SELECT m.id,NULL,m.id,NULL,NULL,m.map_name,m.map_version,
    (SELECT MIN(r.received_at) FROM ladder_receipts r JOIN ladder_sessions s
      ON s.ticket=r.ticket WHERE s.match_id=m.id AND r.event='s'),
    'map',m.status,m.created_at,m.finalized_at
  FROM matches m WHERE m.ranked=1
    AND NOT EXISTS(SELECT 1 FROM bot_games g WHERE g.ladder_match_id=m.id)
    AND (m.status='validated' OR EXISTS(SELECT 1 FROM reports WHERE match_id=m.id)
      OR EXISTS(SELECT 1 FROM ladder_receipts r JOIN ladder_sessions s ON s.ticket=r.ticket
        WHERE s.match_id=m.id AND r.event='s'))
)`;

export async function recentMatches(db, url) {
  const requested = pageRequest(url);
  const { total } = await db.prepare(`${visibleMatches} SELECT COUNT(*) AS total FROM history`).first();
  const pagination = pageWindow(requested, total);
  const { results } = await db.prepare(`${visibleMatches}
    SELECT h.*,
      (SELECT method FROM historical_result_recoveries WHERE match_id=h.match_id) AS recovery_method,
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
          'country_code',country_code,'country_source',country_source,'country_observed_at',country_observed_at))
        FROM (SELECT mp.slot,p.battletag,r.result,${countryColumns("p.id")} FROM match_players mp
          JOIN players p ON p.id=mp.player_id
          LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id
          WHERE mp.match_id=h.match_id ORDER BY mp.slot)
      ) END AS players_json
    FROM history h ORDER BY julianday(COALESCE(h.started_at,h.created_at)) DESC,h.id DESC LIMIT ? OFFSET ?`)
    .bind(pagination.limit, pageOffset(pagination)).all();
  return { matches: results.map(({ players_json, ...match }) => ({
    ...match, players: JSON.parse(players_json), drawn: !!match.drawn,
  })), pagination };
}
