import { ApiError, textField } from './web-common.js';

// A linked match is evidence, never an instruction to mutate the ranking ledger.
export async function tournamentMatch(ctx, t, lobby, reference, places) {
  const game = textField(reference ?? '', 80, 'bad_game', 0);
  if (!game) return { game: '', matchId: null };
  const numeric = /^#?\d+$/.test(game);
  const { results: matches } = await ctx.db.prepare(numeric
    ? `SELECT m.id,m.status,g.game_number FROM bot_games g JOIN matches m ON m.id=g.ladder_match_id
        WHERE g.game_number=? AND g.is_test=0
          AND m.map_name IN ('Survival Chaos Reforged Rank','Survival Chaos Reborn','Survival Chaos Reforged 1.59a Ranked') LIMIT 2`
    : `SELECT m.id,m.status,g.game_number FROM matches m LEFT JOIN bot_games g ON g.ladder_match_id=m.id
        WHERE m.id=? AND (g.id IS NULL OR g.is_test=0)
          AND m.map_name IN ('Survival Chaos Reforged Rank','Survival Chaos Reborn','Survival Chaos Reforged 1.59a Ranked')`)
    .bind(numeric ? Number(game.replace('#', '')) : game).all();
  if (matches.length !== 1) throw new ApiError(400, matches.length ? 'ambiguous_game' : 'game_not_found');
  const match = matches[0];
  if (match.status !== 'validated') throw new ApiError(400, 'game_not_validated');
  const { results } = await ctx.db.prepare(`SELECT p.battletag,r.result FROM match_players mp
    JOIN players p ON p.id=mp.player_id
    LEFT JOIN reports r ON r.match_id=mp.match_id AND r.player_id=mp.player_id WHERE mp.match_id=?`)
    .bind(match.id).all();
  if (results.length !== lobby.players.length || results.some(p =>
    !lobby.players.some(bt => bt.toLowerCase() === p.battletag.toLowerCase())))
    throw new ApiError(400, 'game_roster_mismatch');
  const winner = results.filter(p => p.result === 'WIN');
  if (winner.length !== 1 || results.some(p => !['WIN', 'LOSS'].includes(p.result)))
    throw new ApiError(400, 'game_result_unavailable');
  const winningTag = lobby.players.find(bt => bt.toLowerCase() === winner[0].battletag.toLowerCase());
  if (places[winningTag] !== 1) throw new ApiError(400, 'game_result_mismatch');
  if (t.rounds.some(r => r.lobbies.some(l => l.id !== lobby.id && l.matchId === match.id)))
    throw new ApiError(409, 'game_already_used');
  return { game: match.game_number == null ? match.id : `#${match.game_number}`, matchId: match.id };
}
