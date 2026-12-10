import {ApiError} from './http.js';
import {settleMmr} from './mmr.js';

export async function manualMatchPreview(db, query) {
  const q=typeof query==='string'?query.trim().replace(/^#/, ''):'';
  if(!q||q.length>128) throw new ApiError(400,'invalid_match_id');
  const {results:matches}=await db.prepare(`SELECT m.id,m.status,m.ranked,m.mmr_pool,g.game_number,g.game_name,
    g.is_test,EXISTS(SELECT 1 FROM mmr_settlements WHERE match_id=m.id) AS settled,
    EXISTS(SELECT 1 FROM match_annulments WHERE match_id=m.id) AS annulled,
    EXISTS(SELECT 1 FROM w3c_imports WHERE match_id=m.id) AS w3c,
    EXISTS(SELECT 1 FROM manual_match_results WHERE match_id=m.id) AS recovered
    FROM matches m JOIN bot_games g ON g.ladder_match_id=m.id
    WHERE m.id=? OR (g.game_number=CAST(? AS INTEGER) AND ? GLOB '[0-9]*' AND ? NOT GLOB '*[^0-9]*') LIMIT 2`)
    .bind(q,q,q,q).all();
  if(!matches.length) throw new ApiError(404,'match_not_found');
  if(matches.length>1) throw new ApiError(409,'ambiguous_match_number');
  const match=matches[0];
  const {results:players}=await db.prepare(`SELECT p.slot,u.battletag,r.result,b.outcome AS reported_result,b.source AS report_source
    FROM match_players p JOIN players u ON u.id=p.player_id
    LEFT JOIN reports r ON r.match_id=p.match_id AND r.player_id=p.player_id
    LEFT JOIN mmd_ballots b ON b.match_id=p.match_id AND b.sender_slot=p.slot
    WHERE p.match_id=? ORDER BY p.slot`).bind(match.id).all();
  return {...match,players,eligible:players.length===4&&['void','disputed'].includes(match.status)
    &&match.ranked===1&&match.mmr_pool==='ladder'&&!match.is_test&&!match.settled&&!match.annulled&&!match.w3c&&!match.recovered};
}

export async function manualMatchResult(ctx, body) {
  if(body?.confirm!==true) throw new ApiError(400,'confirm_required');
  if(!Number.isInteger(body.winner_slot)||body.winner_slot<0||body.winner_slot>3) throw new ApiError(400,'invalid_winner');
  const reason=typeof body.reason==='string'?body.reason.trim():'';
  if(!reason||reason.length>300) throw new ApiError(400,'reason_required');
  const match=await manualMatchPreview(ctx.db,body.match_id);
  if(!match.eligible) throw new ApiError(409,'match_not_recoverable');
  try {
    // Eligibility is rechecked by the trigger inside the same atomic write.
    await ctx.db.batch([ctx.db.prepare(`INSERT INTO manual_match_results(match_id,winner_slot,actor_id,reason,previous_state)
      VALUES(?,?,?,?,?)`).bind(match.id,body.winner_slot,ctx.user.id,reason,JSON.stringify(match))]);
  } catch(error) {
    if(/match_not_recoverable|UNIQUE constraint failed: manual_match_results/.test(error.message)) throw new ApiError(409,'match_not_recoverable');
    throw error;
  }
  await settleMmr(ctx.db);
  return {ok:true,match_id:match.id,winner_slot:body.winner_slot};
}
