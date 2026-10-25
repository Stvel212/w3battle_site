import { ApiError, digest } from "./http.js";
import { botGameInput } from "./bot-input.js";
import { validateMatchLink } from "./bot-match-link.js";
import { linkBotGame } from "./custom-games.js";

export async function recordBotGame(db, collector, data) {
  const game = botGameInput(data);
  await validateMatchLink(db, collector, game);
  const hash = await digest(JSON.stringify(game));
  const batch = [
    db
      .prepare(
        `INSERT INTO bots(id,name,collector_id) SELECT ?,?,?
      WHERE NOT EXISTS(SELECT 1 FROM bot_games WHERE id=?) ON CONFLICT(id) DO NOTHING`,
      )
      .bind(game.bot_id, game.bot_name, collector, game.id),
    db
      .prepare(
        `INSERT INTO bot_games(id,bot_id,game_name,map_name,map_version,started_at,is_test,payload_hash,ladder_match_id,game_number)
      SELECT ?,id,?,?,?,?,?,?,?,? FROM bots WHERE id=? AND collector_id=? AND name=?
      AND NOT EXISTS(SELECT 1 FROM bot_games WHERE ladder_match_id=? AND id<>?)
      ON CONFLICT(id) DO NOTHING`,
      )
      .bind(
        game.id,
        game.game_name,
        game.map_name,
        game.map_version,
        game.started_at,
        game.is_test,
        hash,
        game.ladder_match_id ?? null,
        game.game_number ?? null,
        game.bot_id,
        collector,
        game.bot_name,
        game.ladder_match_id ?? null,
        game.id,
      ),
  ];
  // Every dependent insert uses the winning immutable registration, including its owner.
  const guard = `EXISTS(SELECT 1 FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.id=? AND g.payload_hash=? AND b.collector_id=?)`;
  for (const p of game.players) {
    batch.push(
      db
        .prepare(
          `INSERT INTO players(id,battletag) SELECT ?,? WHERE ${guard}
      ON CONFLICT(battletag) DO NOTHING`,
        )
        .bind(crypto.randomUUID(), p.battletag, game.id, hash, collector),
    );
    batch.push(
      db
        .prepare(
          `INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role,battle_net_region)
      SELECT ?,id,?,?,?,? FROM players WHERE battletag=? COLLATE NOCASE AND ${guard}
      ON CONFLICT(game_id,player_id) DO NOTHING`,
        )
        .bind(
          game.id,
          p.slot,
          p.display_name,
          p.role,
          p.battle_net_region,
          p.battletag,
          game.id,
          hash,
          collector,
        ),
    );
  }
  const results = await db.batch(batch);
  const saved = await db
    .prepare(
      `SELECT g.payload_hash,b.collector_id FROM bot_games g JOIN bots b ON b.id=g.bot_id WHERE g.id=?`,
    )
    .bind(game.id)
    .first();
  if (!saved || saved.collector_id !== collector || saved.payload_hash !== hash)
    throw new ApiError(409, "bot_game_registration_conflict");
  // An unseeded lobby can reach the worker after the custom game it hosted was admitted.
  if (!game.ladder_match_id && !game.is_test) await linkBotGame(db, game.id);
  return {
    game_id: game.id,
    duplicate: results[1].meta.changes === 0,
    participants: game.players.filter((p) => p.role === "player").length,
    mode: game.is_test ? "test" : "live",
    counted: !game.is_test,
  };
}
