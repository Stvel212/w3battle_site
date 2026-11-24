import { ApiError, digest, json, readJson, security } from './http.js';
import { assertMutation, integer, requirePosting, requireStaff } from './web-common.js';
import { refreshIdentity } from './web-auth-identity.js';
import { authority } from './web-admin-mutations.js';
import { pinHostMap } from './host-bot-files.js';
import {botGameBanState,lobbyGameBan} from './game-ban-moderation.js';

const BOT = 'bot1', GAME = 'survival-chaos';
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
const bot = db => db.prepare('SELECT * FROM host_bots WHERE id=?').bind(BOT).first();
const job = (db,id) => db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? AND id=?').bind(BOT,id).first();
const latest = db => db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? ORDER BY revision DESC LIMIT 1').bind(BOT).first();
function message(value) {
  if (typeof value !== 'string' || value.length>300 || /[\x00-\x1f\x7f]/.test(value)) throw new ApiError(400,'bad_agent_report');
  return value;
}
function cleanReport(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new ApiError(400,'bad_agent_report');
  const out={};
  for (const key of ['map','map_title','build','status']) if (value[key]!=null) out[key]=message(value[key]);
  if (value.humans!=null) out.humans=integer(value.humans,0,24,'bad_agent_report');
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
  const action=ctx.url.pathname.slice('/admin/host-bot'.length);
  if (!ctx.url.pathname.startsWith('/admin/host-bot') || !['','/pairing','/apply','/rollback','/cancel'].includes(action)) return null;
  await refreshIdentity(ctx);
  requireStaff(ctx,'admin');
  const b=await bot(ctx.db);
  if (ctx.request.method==='GET' && !action) {
    const {results:files}=await ctx.db.prepare(`SELECT f.id,f.name,f.size,c.version FROM web_map_files f
      JOIN web_map_changelogs c ON c.id=f.changelog_id WHERE c.game_id=? AND f.platform='bot'
      AND f.done_at IS NOT NULL AND f.deleted_at IS NULL AND c.deleted_at IS NULL ORDER BY c.released_at DESC,f.id DESC LIMIT 200`).bind(GAME).all();
    const {results:history}=await ctx.db.prepare('SELECT * FROM host_bot_map_jobs WHERE bot_id=? ORDER BY revision DESC LIMIT 15').bind(BOT).all();
    return json({bot:BOT, paired:!!b.token_hash, revision:b.revision, seen:b.seen_at,
      online:!!b.seen_at && ctx.now-b.seen_at<120000, report:JSON.parse(b.report), files,
      job:view(history[0]), history:history.map(view), canPair:ctx.user.role==='owner'});
  }
  assertMutation(ctx.request); requirePosting(ctx);
  if (action==='/pairing') {
    requireStaff(ctx,'owner');
    if (await ctx.db.prepare(`SELECT id FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')})`).bind(BOT,...ACTIVE).first()) throw new ApiError(409,'bot_busy');
    const code=random(), guard=authority(ctx,3);
    const [r]=await ctx.db.batch([
      ctx.db.prepare(`UPDATE host_bots SET pairing_hash=?,pairing_until=? WHERE id=? AND ${guard.sql}`).bind(await digest(code),ctx.now+600000,BOT,...guard.values),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,'host_bot.pairing',?,'',? WHERE changes()>0`).bind(ctx.user.id,GAME,BOT,ctx.now),
    ]);
    if (!r.meta.changes) throw new ApiError(403,'forbidden');
    return json({code,expires:ctx.now+600000});
  }
  const body=await readJson(ctx.request);
  if (body.revision!==b.revision) throw new ApiError(409,'bot_changed');
  if (action==='/cancel') {
    const current=await latest(ctx.db);
    if (!current || current.revision!==b.revision || !['queued','downloading','waiting'].includes(current.state)) throw new ApiError(409,'bot_busy');
    const guard=authority(ctx,2);
    const [r]=await ctx.db.batch([
      ctx.db.prepare(`UPDATE host_bot_map_jobs SET state='cancelled',message='',updated_at=? WHERE id=? AND state IN ('queued','downloading','waiting') AND EXISTS(SELECT 1 FROM host_bots WHERE id=? AND revision=?) AND ${guard.sql}`).bind(ctx.now,current.id,BOT,b.revision,...guard.values),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,'host_bot.cancel',?,?,? WHERE changes()>0`).bind(ctx.user.id,GAME,BOT,current.id,ctx.now),
    ]);
    if (!r.meta.changes) throw new ApiError(409,'bot_changed');
    return json({ok:true});
  }
  if (!['/apply','/rollback'].includes(action)) throw new ApiError(405,'method_not_allowed');
  if (!b.token_hash || !b.seen_at || ctx.now-b.seen_at>=120000) throw new ApiError(409,'bot_offline');
  if (!['empty','immediate'].includes(body.mode) || body.confirm!==true) throw new ApiError(400,'confirm_required');
  if (await ctx.db.prepare(`SELECT id FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')})`).bind(BOT,...ACTIVE).first()) throw new ApiError(409,'bot_busy');
  const id=crypto.randomUUID(), revision=b.revision+1;
  let file,key,sha,created=false;
  if (action==='/rollback') {
    const previous=cleanReport(JSON.parse(b.report)).previous;
    if (!previous) throw new ApiError(409,'no_previous_map');
    file={name:previous.name,version:previous.title,size:previous.size,file_id:null};
    key=''; sha=previous.sha256; // Only the paired agent resolves its local saved path.
  } else {
    file=await ctx.db.prepare(`SELECT f.id,f.name,f.size,f.r2_key,c.version FROM web_map_files f JOIN web_map_changelogs c ON c.id=f.changelog_id
      WHERE f.id=? AND c.game_id=? AND f.platform='bot' AND f.done_at IS NOT NULL AND f.deleted_at IS NULL AND c.deleted_at IS NULL`).bind(integer(body.file_id,1,Number.MAX_SAFE_INTEGER),GAME).first();
    if (!file) throw new ApiError(404,'map_file_not_found');
    key=`host-bot-maps/${BOT}/${id}.w3x`;
    sha=await pinHostMap(ctx.env.REPLAYS,file.r2_key,key,file.size);created=true;
  }
  const guard=authority(ctx,2);
  try {
    const [insert]=await ctx.db.batch([
      ctx.db.prepare(`INSERT INTO host_bot_map_jobs(id,bot_id,revision,file_id,name,version,size,sha256,r2_key,mode,state,actor_id,created_at,updated_at)
        SELECT ?,?,?,?,?,?,?,?,?,?,'queued',?,?,? WHERE EXISTS(SELECT 1 FROM host_bots WHERE id=? AND revision=? AND token_hash IS NOT NULL) AND ${guard.sql}`)
        .bind(id,BOT,revision,action==='/apply'?file.id:file.file_id,file.name,file.version,file.size,sha,key,body.mode,ctx.user.id,ctx.now,ctx.now,BOT,b.revision,...guard.values),
      ctx.db.prepare(`UPDATE host_bots SET revision=? WHERE id=? AND revision=? AND EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE id=?)`).bind(revision,BOT,b.revision,id),
      ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE id=?)`).bind(ctx.user.id,GAME,action==='/apply'?'host_bot.apply':'host_bot.rollback',BOT,`${file.name} ${body.mode}`,ctx.now,id),
    ]);
    if (!insert.meta.changes) throw new ApiError(409,'bot_changed');
  } catch(error) {
    if (created) await ctx.env.REPLAYS.delete(key).catch(()=>{});
    if (/UNIQUE/.test(String(error))) throw new ApiError(409,'bot_busy');
    throw error;
  }
  return json({ok:true,job:view(await job(ctx.db,id))});
}

export async function hostBotAgent(request,env,db,url) {
  const prefix='/v1/host-bots/bot1';
  if (!url.pathname.startsWith(prefix+'/')) return null;
  const action=url.pathname.slice(prefix.length), now=Date.now();
  if (action==='/pair' && request.method==='POST') {
    const body=await readJson(request);
    if (!/^[a-f0-9]{64}$/.test(body.code) || !/^[a-f0-9]{64}$/.test(body.token)) throw new ApiError(400,'bad_pairing');
    const tokenHash=await digest(body.token);
    if ((await bot(db)).token_hash===tokenHash) return json({ok:true}); // The original exchange response may have been lost.
    const [r]=await db.batch([db.prepare(`UPDATE host_bots SET token_hash=?,pairing_hash=NULL,pairing_until=NULL WHERE id=? AND pairing_hash=? AND pairing_until>?
      AND NOT EXISTS(SELECT 1 FROM host_bot_map_jobs WHERE bot_id=? AND state IN (${ACTIVE.map(()=>'?')}))`)
      .bind(tokenHash,BOT,await digest(body.code),now,BOT,...ACTIVE)]);
    if (!r.meta.changes) throw new ApiError(403,'pairing_expired');
    return json({ok:true});
  }
  const header=request.headers.get('Authorization')||'';
  if (!/^Bearer [a-f0-9]{64}$/.test(header)) throw new ApiError(401,'agent_authentication_required');
  const b=await bot(db);
  if (!b.token_hash || await digest(header.slice(7))!==b.token_hash) throw new ApiError(401,'invalid_agent_key');
  if(action==='/moderation' && request.method==='GET')return json(await botGameBanState(env,db,now));
  if(action==='/moderation' && request.method==='POST')return json(await lobbyGameBan(request,env,db,await readJson(request),now));
  if (action==='/heartbeat' && request.method==='POST') {
    const report=cleanReport(await readJson(request));
    await db.batch([db.prepare('UPDATE host_bots SET seen_at=?,report=? WHERE id=?').bind(now,JSON.stringify(report),BOT)]);
    return json({ok:true});
  }
  if (action==='/next' && request.method==='GET') return json({job:view(await latest(db))});
  const match=/^\/jobs\/([a-f0-9-]{36})\/(file|report)$/.exec(action);
  if (!match) throw new ApiError(404,'not_found');
  const current=await job(db,match[1]);
  if (!current) throw new ApiError(404,'job_not_found');
  if (match[2]==='file' && request.method==='GET') {
    if (!current.r2_key || !['downloading','waiting'].includes(current.state)) throw new ApiError(409,'job_changed');
    const object=await env.REPLAYS?.get(current.r2_key);
    if (!object) throw new ApiError(404,'map_file_not_found');
    return new Response(object.body,{headers:{...security,'Content-Type':'application/octet-stream','Content-Length':String(current.size),'Cache-Control':'private, no-store'}});
  }
  if (match[2]==='report' && request.method==='POST') {
    const body=await readJson(request), state=body.state, detail=message(body.message??'');
    if (TERMINAL.includes(current.state)) {
      // An agent that discovers cancellation reports its untouched operation as failed.
      // Acknowledge that cleanup even if another job has already been queued.
      if (state!==current.state && !(current.state==='cancelled' && state==='failed')) throw new ApiError(409,'job_changed');
      return json({ok:true,state:current.state}); // Retry a locally persisted result after a network failure.
    }
    if (!(NEXT[current.state]||[]).includes(state)) throw new ApiError(409,'job_changed');
    const [r]=await db.batch([db.prepare('UPDATE host_bot_map_jobs SET state=?,message=?,updated_at=? WHERE id=? AND state=?').bind(state,detail,now,current.id,current.state)]);
    if (!r.meta.changes) throw new ApiError(409,'job_changed');
    return json({ok:true});
  }
  throw new ApiError(405,'method_not_allowed');
}
