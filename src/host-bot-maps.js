import { ApiError, digest, json, readJson, security } from './http.js';
import { assertMutation, integer, requirePosting, requireStaff } from './web-common.js';
import { refreshIdentity } from './web-auth-identity.js';
import { authority } from './web-admin-mutations.js';
import { bot2Title, pinHostMap } from './host-bot-files.js';
import {botGameBanState,lobbyGameBan} from './game-ban-moderation.js';
import { validPublicRoster, liveRoster } from './bot-status.js';

const GAME = 'survival-chaos';
const ACTIVE = ['queued','downloading','waiting','applying','verifying','rolling_back'];
const TERMINAL = ['succeeded','failed','rolled_back','cancelled'];
const NEXT = {
  queued: ['downloading','failed'], downloading: ['waiting','applying','failed'],
  waiting: ['waiting','applying','failed'], applying: ['verifying','rolling_back','succeeded','rolled_back','failed'],
  verifying: ['verifying','succeeded','rolling_back','rolled_back'], rolling_back: ['rolling_back','rolled_back','failed'],
};
const random = () => [...crypto.getRandomValues(new Uint8Array(32))].map(n=>n.toString(16).padStart(2,'0')).join('');
const view = r => r && ({ id:r.id, revision:r.revision, file_id:r.file_id, name:r.name, version:r.version,
  size:r.size, sha256:r.sha256, restore_local:r.r2_key==='', mode:r.mode, state:r.state, message:r.message, created:r.created_at, updated:r.updated_at });
const bot = (db,botId) => db.prepare('SELECT * FROM host_bots WHERE id=? AND game_id=?').bind(botId,GAME).first();
const job = (db,botId,id) => db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? AND id=?').bind(botId,id).first();
const latest = (db,botId) => db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? ORDER BY revision DESC LIMIT 1').bind(botId).first();
const bot2File = file => /\.w3x$/i.test(file.name);
const bot2Previous = previous => bot2File(previous)&&bot2Title(previous.title);
const online = (b,now) => !!b.seen_at && now-b.seen_at>=-5000 && now-b.seen_at<120000;

// The path is the only selector. A misspelled BOT2 parameter must never mutate BOT1.
function rejectSelector(keys) {
  for(const key of keys)if(/^(?:host[_-]?)?bot(?:[_-]?id)?$/i.test(key))throw new ApiError(400,'wrong_host');
}
async function hostBody(request) {
  const body=await readJson(request);
  rejectSelector(Object.keys(body));
  return body;
}
function message(value) {
  if (typeof value !== 'string' || value.length>300 || /[\x00-\x1f\x7f]/.test(value)) throw new ApiError(400,'bad_agent_report');
  return value;
}
function cleanReport(value,botId) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ApiError(400,'bad_agent_report');
  const out={};
  for (const key of ['map','map_title','build','status']) if (value[key]!=null) out[key]=message(value[key]);
  if (value.humans!=null) out.humans=integer(value.humans,0,24,'bad_agent_report');
  if (botId==='bot2'&&value.lobby_number!=null) out.lobby_number=integer(value.lobby_number,1000000,4294967295,'bad_agent_report');
  if (validPublicRoster(botId, value)) {
    out.public_lobby=value.public_lobby;
    out.public_names=value.public_names;
  }
  if (value.sha256!=null) {
    if (!/^[a-f0-9]{64}$/.test(value.sha256)) throw new ApiError(400,'bad_agent_report');
    out.sha256=value.sha256;
  }
  if (value.previous!=null) {
    const p=value.previous;
    if (!p || !/^[a-f0-9]{64}$/.test(p.sha256)) throw new ApiError(400,'bad_agent_report');
    out.previous={name:message(p.name),title:message(p.title),sha256:p.sha256,size:integer(p.size,1,536870912,'bad_agent_report')};
  }
  return out;
}

export async function hostBotAdmin(ctx) {
  const route=/^\/admin\/host-bot(?:\/(bot2))?(\/(?:pairing|apply|rollback|cancel))?$/.exec(ctx.url.pathname);
  if (!route) return null;
  const [,BOT='bot1',action='']=route;
  await refreshIdentity(ctx);
  requireStaff(ctx,'admin');
  rejectSelector(ctx.url.searchParams.keys());
  const b=await bot(ctx.db,BOT);
  if (!b) throw new ApiError(404,'host_not_found');
  if (ctx.request.method==='GET' && !action) {
    const {results:files}=await ctx.db.prepare(`SELECT f.id,f.name,f.size,c.version FROM web_map_files f
      JOIN web_map_changelogs c ON c.id=f.changelog_id WHERE c.game_id=? AND f.platform='bot'
      AND f.done_at IS NOT NULL AND f.deleted_at IS NULL AND c.deleted_at IS NULL ORDER BY c.released_at DESC,f.id DESC LIMIT 200`).bind(GAME).all();
    const {results:history}=await ctx.db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? ORDER BY revision DESC LIMIT 15').bind(BOT).all();
    const report=JSON.parse(b.report);
    delete report.lobby_number;
    delete report.public_lobby;
    delete report.public_names;
    delete report.roster;
    if(BOT==='bot2'&&report.previous)report.previous.compatible=bot2Previous(report.previous);
    return json({bot:BOT, paired:!!b.token_hash, revision:b.revision, seen:b.seen_at,
      online:online(b,ctx.now), report, files:BOT==='bot2'?files.filter(bot2File):files,
      job:view(history[0]), history:history.map(view), canPair:ctx.user.role==='owner'});
  }
  assertMutation(ctx.request); requirePosting(ctx);
  if (action==='/pairing') {
    requireStaff(ctx,'owner');
    if(ctx.request.body)await hostBody(ctx.request);
    if (await ctx.db.prepare(`SELECT id FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')})`).bind(BOT,...ACTIVE).first()) throw new ApiError(409,'bot_busy');
    const code=random(), guard=authority(ctx,3);
    const [r]=await ctx.db.batch([
      ctx.db.prepare(`UPDATE host_bots SET pairing_hash=?,pairing_until=? WHERE id=? AND ${guard.sql}
        AND NOT EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')}))`)
        .bind(await digest(code),ctx.now+600000,BOT,...guard.values,BOT,...ACTIVE),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,'host_bot.pairing',?,'',? WHERE changes()>0`).bind(ctx.user.id,GAME,BOT,ctx.now),
    ]);
    if (!r.meta.changes) throw new ApiError(403,'forbidden');
    return json({bot:BOT,code,expires:ctx.now+600000});
  }
  const body=await hostBody(ctx.request);
  if (body.revision!==b.revision) throw new ApiError(409,'bot_changed');
  if (action==='/cancel') {
    const current=await latest(ctx.db,BOT);
    if (!current || current.revision!==b.revision || !['queued','downloading','waiting'].includes(current.state)) throw new ApiError(409,'bot_busy');
    const guard=authority(ctx,2);
    const [r]=await ctx.db.batch([
      ctx.db.prepare(`UPDATE host_bot_map_jobs SET state='cancelled',message='',updated_at=? WHERE bot_id=? AND id=? AND state IN ('queued','downloading','waiting') AND EXISTS(SELECT 1 FROM host_bots WHERE id=? AND revision=?) AND ${guard.sql}`).bind(ctx.now,BOT,current.id,BOT,b.revision,...guard.values),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,'host_bot.cancel',?,?,? WHERE changes()>0`).bind(ctx.user.id,GAME,BOT,current.id,ctx.now),
    ]);
    if (!r.meta.changes) throw new ApiError(409,'bot_changed');
    return json({ok:true,bot:BOT});
  }
  if (!['/apply','/rollback'].includes(action)) throw new ApiError(405,'method_not_allowed');
  if (!b.token_hash || !online(b,ctx.now)) throw new ApiError(409,'bot_offline');
  if (!['empty','immediate'].includes(body.mode) || body.confirm!==true) throw new ApiError(400,'confirm_required');
  if (await ctx.db.prepare(`SELECT id FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')})`).bind(BOT,...ACTIVE).first()) throw new ApiError(409,'bot_busy');
  const id=crypto.randomUUID(), revision=b.revision+1;
  let file,key,sha,created=false;
  if (action==='/rollback') {
    const previous=cleanReport(JSON.parse(b.report)).previous;
    if (!previous) throw new ApiError(409,'no_previous_map');
    if (BOT==='bot2'&&!bot2Previous(previous)) throw new ApiError(409,'incompatible_previous_map');
    file={name:previous.name,version:previous.title,size:previous.size,file_id:null};
    key=''; sha=previous.sha256; // Only the paired agent resolves its local saved path.
  } else {
    file=await ctx.db.prepare(`SELECT f.id,f.name,f.size,f.r2_key,c.version FROM web_map_files f JOIN web_map_changelogs c ON c.id=f.changelog_id
      WHERE f.id=? AND c.game_id=? AND f.platform='bot' AND f.done_at IS NOT NULL AND f.deleted_at IS NULL AND c.deleted_at IS NULL`).bind(integer(body.file_id,1,Number.MAX_SAFE_INTEGER),GAME).first();
    if (!file) throw new ApiError(404,'map_file_not_found');
    if (BOT==='bot2'&&!bot2File(file)) throw new ApiError(409,'incompatible_map');
    key=`host-bot-maps/${BOT}/${id}.w3x`;
    sha=await pinHostMap(ctx.env.REPLAYS,file.r2_key,key,file.size,BOT);created=true;
  }
  const guard=authority(ctx,2);
  try {
    const [insert]=await ctx.db.batch([
      ctx.db.prepare(`INSERT INTO host_bot_map_jobs(id,bot_id,revision,file_id,name,version,size,sha256,r2_key,mode,state,actor_id,created_at,updated_at)
        SELECT ?,?,?,?,?,?,?,?,?,?,'queued',?,?,? WHERE EXISTS(SELECT 1 FROM host_bots WHERE id=? AND revision=? AND token_hash=?) AND ${guard.sql}`)
        .bind(id,BOT,revision,action==='/apply'?file.id:file.file_id,file.name,file.version,file.size,sha,key,body.mode,ctx.user.id,ctx.now,ctx.now,BOT,b.revision,b.token_hash,...guard.values),
      ctx.db.prepare(`UPDATE host_bots SET revision=? WHERE id=? AND revision=? AND EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE bot_id=? AND id=?)`).bind(revision,BOT,b.revision,BOT,id),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE bot_id=? AND id=?)`).bind(ctx.user.id,GAME,action==='/apply'?'host_bot.apply':'host_bot.rollback',BOT,`${file.name} ${body.mode}`,ctx.now,BOT,id),
    ]);
    if (!insert.meta.changes) throw new ApiError(409,'bot_changed');
  } catch(error) {
    if (created) await ctx.env.REPLAYS.delete(key).catch(()=>{});
    if (/UNIQUE/.test(String(error))) throw new ApiError(409,'bot_busy');
    throw error;
  }
  return json({ok:true,bot:BOT,job:view(await job(ctx.db,BOT,id))});
}

export async function hostBotAgent(request,env,db,url) {
  const route=/^\/v1\/host-bots\/(bot1|bot2)(\/.+)$/.exec(url.pathname);
  if (!route) return null;
  const [,BOT,action]=route, now=Date.now();
  rejectSelector(url.searchParams.keys());
  const header=request.headers.get('Authorization')||'';
  if (action==='/pair' && request.method==='POST') {
    const body=await hostBody(request);
    if (![body.code,body.token].every(x=>typeof x==='string'&&/^[a-f0-9]{64}$/.test(x))||body.code===body.token) throw new ApiError(400,'bad_pairing');
    if (header&&header!=='Bearer '+body.token) throw new ApiError(403,'pairing_expired');
    const tokenHash=await digest(body.token),codeHash=await digest(body.code);
    const [r]=await db.batch([db.prepare(`UPDATE host_bots SET token_hash=?,paired_code_hash=pairing_hash,pairing_hash=NULL,pairing_until=NULL,
      seen_at=NULL,moderation_seen_at=NULL,report='{}'
      WHERE id=? AND game_id=? AND pairing_hash=? AND pairing_until>?
      AND NOT EXISTS(SELECT 1 FROM host_bots WHERE token_hash=?)
      AND NOT EXISTS(SELECT 1 FROM ingestion_keys WHERE token_hash=?)
      AND NOT EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')}))`)
      .bind(tokenHash,BOT,GAME,codeHash,now,tokenHash,tokenHash,BOT,...ACTIVE)]);
    if (!r.meta.changes) {
      const current=await bot(db,BOT);
      if (current?.token_hash!==tokenHash||current.paired_code_hash!==codeHash) throw new ApiError(403,'pairing_expired');
    }
    return json({ok:true,bot:BOT});
  }
  if (!/^Bearer [a-f0-9]{64}$/.test(header)) throw new ApiError(401,'agent_authentication_required');
  const b=await bot(db,BOT);
  if (!b?.token_hash || await digest(header.slice(7))!==b.token_hash) throw new ApiError(401,'invalid_agent_key');
  if(action==='/moderation' && request.method==='GET')return json(await botGameBanState(env,db,b,now));
  if(action==='/moderation' && request.method==='POST')return json(await lobbyGameBan(request,env,db,b,await hostBody(request),now));
  if (action==='/roster' && request.method==='POST') {
    const snapshot=liveRoster(BOT,await hostBody(request),now);
    if (!snapshot) throw new ApiError(400,'bad_lobby_roster');
    // Keep the map agent's independent status, timestamp and rollback metadata.
    // Do not let a delayed write overwrite a more recent snapshot.
    const [updated]=await db.batch([db.prepare(`UPDATE host_bots
      SET report=json_set(report,'$.roster',json(?))
      WHERE id=? AND token_hash=? AND coalesce(json_extract(report,'$.roster.at'),0)<=?`)
      .bind(JSON.stringify(snapshot),BOT,b.token_hash,now)]);
    if (!updated.meta.changes) throw new ApiError(409,'agent_changed');
    return json({ok:true});
  }
  if (action==='/heartbeat' && request.method==='POST') {
    const body=await hostBody(request),report=cleanReport(body,BOT);
    const from=BOT==='bot2'&&body.verify_from!=null?integer(body.verify_from,1000000,4294967295,'bad_agent_report'):null;
    // Merge under the write lock, including any concurrent /roster update.
    const encoded=JSON.stringify(report);
    const [updated]=await db.batch([db.prepare(`UPDATE host_bots SET seen_at=?,
      report=CASE WHEN json_extract(report,'$.roster.at')>?
        THEN json_set(?,'$.roster',json_extract(report,'$.roster')) ELSE ? END
      WHERE id=? AND token_hash=?`).bind(now,now-120000,encoded,encoded,BOT,b.token_hash)]);
    if (!updated.meta.changes) throw new ApiError(401,'invalid_agent_key');
    if (from!==null) {
      // The ranked collector reports its canonical map name. It need not match the map file title.
      const registered=await db.prepare(`SELECT 1 FROM bot_games g INDEXED BY bot_games_bot2_number JOIN bots b ON b.id=g.bot_id
        JOIN matches m ON m.id=g.ladder_match_id WHERE g.is_test=0 AND g.game_number>=1000000
        AND g.game_number>=? AND b.collector_id='bot2-hsvds' AND m.ranked=1 LIMIT 1`).bind(from).first();
      return json({ok:true,registered:!!registered});
    }
    return json({ok:true});
  }
  if (action==='/next' && request.method==='GET') return json({job:view(await latest(db,BOT))});
  const match=/^\/jobs\/([a-f0-9-]{36})\/(file|report)$/.exec(action);
  if (!match) throw new ApiError(404,'not_found');
  const current=await job(db,BOT,match[1]);
  if (!current) throw new ApiError(404,'job_not_found');
  if (match[2]==='file' && request.method==='GET') {
    if (!current.r2_key || !['downloading','waiting'].includes(current.state)) throw new ApiError(409,'job_changed');
    const object=await env.REPLAYS?.get(current.r2_key);
    if (!object) throw new ApiError(404,'map_file_not_found');
    return new Response(object.body,{headers:{...security,'Content-Type':'application/octet-stream','Content-Length':String(current.size),'Cache-Control':'private, no-store'}});
  }
  if (match[2]==='report' && request.method==='POST') {
    const body=await hostBody(request), state=body.state, detail=message(body.message??'');
    if (TERMINAL.includes(current.state)) {
      // An agent that discovers cancellation reports its untouched operation as failed.
      // Acknowledge that cleanup even if another job has already been queued.
      if (state!==current.state && !(current.state==='cancelled' && state==='failed')) throw new ApiError(409,'job_changed');
      return json({ok:true,state:current.state}); // Retry a locally persisted result after a network failure.
    }
    if (!(NEXT[current.state]||[]).includes(state)) throw new ApiError(409,'job_changed');
    const [r]=await db.batch([db.prepare('UPDATE host_bot_map_jobs SET state=?,message=?,updated_at=? WHERE bot_id=? AND id=? AND state=?').bind(state,detail,now,BOT,current.id,current.state)]);
    if (!r.meta.changes) throw new ApiError(409,'job_changed');
    return json({ok:true});
  }
  throw new ApiError(405,'method_not_allowed');
}
