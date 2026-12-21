import {ApiError,digest} from './http.js';
import {assertMutation,DEFAULT_GAME,requirePosting,requireStaff,textField} from './web-common.js';
import {authority,moderatedWrite} from './web-admin-mutations.js';
import {ownerIds,requireOutrank,requirePlatform,webIdentity} from './web-auth-identity.js';
import {activeBans} from './game-bans.js';

const TAG=/^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u;
// The bot's games are Battle.net's: a W3Champions moderator has no say in them.
export async function gameBanList(ctx) {
  requireStaff(ctx);requirePlatform(ctx.user,'bnet');
  const {results:history}=await ctx.db.prepare(`SELECT e.id,e.target,e.action,e.until,e.reason,e.source,e.bot_id,e.lobby,e.created_at,u.battletag AS by_tag
    FROM web_game_ban_events e JOIN web_users u ON u.id=e.actor_id WHERE e.game_id=? ORDER BY e.rowid DESC LIMIT 100`).bind(ctx.game).all();
  const {results}=await ctx.db.prepare("SELECT id,moderation_seen_at AS seen FROM host_bots WHERE id IN ('bot1','bot2') AND game_id=? ORDER BY id").bind(ctx.game).all();
  const bots=results.map(({id,seen})=>({id,seen,online:!!seen&&ctx.now-seen>=-5000&&ctx.now-seen<45000}));
  const {online=false,seen=null}=bots.find(bot=>bot.id==='bot1')??{};
  return {now:ctx.now,bans:await activeBans(ctx.db,ctx.now,ctx.game),history,bots,bot:{online,seen}};
}

// SQL checks both identities at the instant of the write, including concurrent role changes.
function targetGuard(ctx,tag) {
  return {sql:`NOT EXISTS(SELECT 1 FROM web_users t WHERE t.battletag=? AND
    (t.id=? OR t.id IN (SELECT value FROM json_each(?)) OR
    (?=0 AND COALESCE((SELECT role FROM web_users WHERE id=?),'')<>'admin' AND t.role IS NOT NULL)))`,
    values:[tag,ctx.user.id,JSON.stringify(ownerIds(ctx.env)),ownerIds(ctx.env).includes(ctx.user.id)?1:0,ctx.user.id]};
}

export async function changeGameBan(ctx,body,source='site') {
  if(source==='site')assertMutation(ctx.request);
  requireStaff(ctx);requirePosting(ctx);requirePlatform(ctx.user,'bnet');
  if(!body || !['ban','unban'].includes(body.action)) throw new ApiError(400,'bad_action');
  if(typeof body.id!=='string' || !/^[a-f0-9-]{32,36}$/.test(body.id)) throw new ApiError(400,'bad_request_id');
  let tag=textField(body.battletag,64,'bad_battletag');
  if(!TAG.test(tag)) throw new ApiError(400,'bad_battletag');
  const known=await ctx.db.prepare('SELECT battletag FROM web_users WHERE battletag=? UNION ALL SELECT battletag FROM players WHERE battletag=? LIMIT 1').bind(tag,tag).first();
  tag=known?.battletag||tag;
  const reason=textField(body.reason|| (source==='lobby'?'Команда модератора в лобби':''),500,'bad_reason');
  const lobby=source==='lobby'?textField(body.lobby,200,'bad_lobby'):'';
  // Use only the authenticated agent identity. Web commands never acquire a lobby origin.
  const botId=source==='lobby'?ctx.agent.id:null;
  // The chat shorthand always means 24 hours; the website accepts a precise future expiry.
  const requested=source==='lobby'?86400000:body.until;
  if(source==='site' && body.action==='ban' && (!Number.isSafeInteger(requested)||requested<0||requested>8640000000000000)) throw new ApiError(400,'bad_expiry');
  const hash=await digest(JSON.stringify([ctx.game,ctx.user.id,body.action,tag.toLowerCase(),body.action==='ban'?requested:null,reason,source,lobby]));
  const previous=await ctx.db.prepare('SELECT * FROM web_game_ban_events WHERE id=?').bind(body.id).first();
  if(previous){if(previous.request_hash!==hash||previous.bot_id!==botId) throw new ApiError(409,'request_changed');return {ok:true,battletag:previous.target,until:previous.until};}
  if(source==='site' && body.action==='ban' && requested<=ctx.now)throw new ApiError(400,'bad_expiry');
  // A ban that runs is lifted or set again only by one of its giver's rank or higher.
  const running=await ctx.db.prepare("SELECT action,actor_id,until FROM web_game_ban_events WHERE game_id=? AND target=? ORDER BY created_at DESC,rowid DESC LIMIT 1").bind(ctx.game,tag).first();
  if(running?.action==='ban'&&(running.until==null||running.until>ctx.now))await requireOutrank(ctx,running.actor_id);
  const target=targetGuard(ctx,tag),guard=authority(ctx),until=body.action==='ban'?(source==='lobby'?ctx.now+86400000:requested):null;
  const permanent={sql:`(?='ban' OR ?=1 OR COALESCE((SELECT role FROM web_users WHERE id=?),'')='admin' OR
    NOT EXISTS(SELECT 1 FROM web_mod_punishments p WHERE p.game_id=? AND p.target=? AND p.platform='bnet' AND p.days=-1
      AND p.cancelled_at IS NULL AND p.created_at>COALESCE((SELECT MAX(created_at) FROM web_game_ban_events e
        WHERE e.game_id=p.game_id AND e.target=p.target AND e.action='unban'),-1)))`,
    values:[body.action,ownerIds(ctx.env).includes(ctx.user.id)?1:0,ctx.user.id,ctx.game,tag]};
  try {
    const agent=botId?{sql:'EXISTS(SELECT 1 FROM host_bots WHERE id=? AND token_hash=?)',values:[botId,ctx.agent.token_hash]}:{sql:'1',values:[]};
    await moderatedWrite(ctx,ctx.db.prepare(`INSERT INTO web_game_ban_events(id,game_id,target,action,until,reason,actor_id,source,lobby,request_hash,created_at,bot_id)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE ${guard.sql} AND ${target.sql} AND ${permanent.sql} AND ${agent.sql}`)
      .bind(body.id,ctx.game,tag,body.action,until,reason,ctx.user.id,source,lobby,hash,ctx.now,botId,...guard.values,...target.values,...permanent.values,...agent.values),
      'game_ban.'+body.action,tag,`${source}${botId?' '+botId:''}: ${reason}${until?' until '+new Date(until).toISOString():''}`);
  } catch(error) {
    // A retry can race the original response; it may acknowledge only the same command.
    const existing=await ctx.db.prepare('SELECT * FROM web_game_ban_events WHERE id=?').bind(body.id).first();
    if(existing){
      if(existing.request_hash!==hash||existing.bot_id!==botId)throw new ApiError(409,'request_changed');
      return {ok:true,battletag:existing.target,until:existing.until};
    }
    if(error instanceof ApiError && error.message==='moderation_conflict') throw new ApiError(403,'forbidden');
    throw error;
  }
  return {ok:true,battletag:tag,until};
}

// Called only after authenticating the paired agent key. The actor is a native Warcraft sender,
// forwarded by our controller; a lobby-admin flag alone does not authorize persistent punishment.
export async function lobbyGameBan(request,env,db,agent,body,now=Date.now()) {
  if(typeof body?.actor!=='string'||!TAG.test(body.actor))throw new ApiError(400,'bad_actor');
  const user=webIdentity(await db.prepare('SELECT * FROM web_users WHERE battletag=?').bind(body.actor).first(),env);
  return changeGameBan({request,env,db,user,now,agent,game:DEFAULT_GAME},body,'lobby');
}

export async function botGameBanState(env,db,agent,now=Date.now()) {
  const {results}=await db.prepare(`SELECT battletag FROM web_users WHERE battletag IS NOT NULL AND mute_until<=?
    AND (role IN ('moderator','admin') OR id IN (SELECT value FROM json_each(?))) ORDER BY battletag LIMIT 1000`).bind(now,JSON.stringify(ownerIds(env))).all();
  const bans=await activeBans(db,now);
  const [updated]=await db.batch([db.prepare("UPDATE host_bots SET moderation_seen_at=? WHERE id=? AND token_hash=?").bind(now,agent.id,agent.token_hash)]);
  if(!updated.meta.changes)throw new ApiError(401,'invalid_agent_key');
  return {now,bans,moderators:results.map(r=>r.battletag)};
}
