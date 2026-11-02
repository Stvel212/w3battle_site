import { w3cCountry } from "./w3champions.js";

// Players of any game we know no country for (Custom and bot games carry none) take the
// one W3Champions shows: the flag of their profile, else its own estimate, as for
// imported games. A few each hour, each at most once a week; a player
// W3Champions does not know is asked again a week later.
const endpoint = "https://website-backend.w3champions.com/api/personal-settings/";
const perSweep = 20;
const retryAfter = 7 * 86400;

export async function fillW3cCountries(db, fetcher = fetch, now = Date.now()) {
  try {
    const at = Math.floor(now / 1000);
    const { results } = await db.prepare(`SELECT p.id,p.battletag FROM players p
      WHERE NOT EXISTS(SELECT 1 FROM player_countries c WHERE c.player_id=p.id)
        AND NOT EXISTS(SELECT 1 FROM w3c_country_lookups l WHERE l.player_id=p.id AND l.looked_up_at>?)
        AND (EXISTS(SELECT 1 FROM match_players mp WHERE mp.player_id=p.id)
          OR EXISTS(SELECT 1 FROM bot_game_players gp WHERE gp.player_id=p.id AND gp.role='player'))
      ORDER BY p.rowid DESC LIMIT ?`).bind(at - retryAfter, perSweep).all();
    for (const player of results) {
      const response = await fetcher(endpoint + encodeURIComponent(player.battletag), {
        headers: { Accept: "application/json", "User-Agent": "Survival Chaos Reborn (w3battle.net; +https://w3battle.net)" } });
      // A refusal or an outage leaves the rest for the next hour.
      if (!response.ok && response.status !== 404) break;
      const code = response.ok ? w3cCountry(await response.json().catch(() => null)) : null;
      await db.batch([
        db.prepare(`INSERT INTO w3c_country_lookups(player_id,looked_up_at) VALUES(?,?)
          ON CONFLICT(player_id) DO UPDATE SET looked_up_at=excluded.looked_up_at`).bind(player.id, at),
        ...(code ? [db.prepare(`INSERT INTO player_countries(player_id,country_code,country_source,country_observed_at)
          VALUES(?,?,'w3champions',?) ON CONFLICT(player_id) DO NOTHING`).bind(player.id, code, at)] : []),
      ]);
    }
  } catch {
    console.error("w3ladder_w3c_countries_failed");
  }
}
