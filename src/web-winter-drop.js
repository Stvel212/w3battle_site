import {ApiError,json,readJson,requireUser,rateLimit} from './web-common.js';
import {digest} from './http.js';
import {WinterDrop,dropRandom,dropRank,DROP_VERSION,DROP_MAX_FRAMES} from './winter-drop-engine.js';

const view=row=>row?{id:row.id,by:row.battletag,caught:row.caught,rank:dropRank(row.caught),at:row.finished_at}:null;
async function stats(ctx){
 const select='SELECT r.id,r.caught,r.finished_at,u.battletag FROM web_winter_drop_runs r JOIN web_users u ON u.id=r.user_id WHERE r.game_id=? AND r.finished_at IS NOT NULL';
 const [best,mine,recent]=await Promise.all([
  ctx.db.prepare(select+' ORDER BY r.caught DESC,r.finished_at,r.id LIMIT 1').bind(ctx.game).first(),
  ctx.db.prepare(select+' AND r.user_id=? ORDER BY r.caught DESC,r.finished_at,r.id LIMIT 1').bind(ctx.game,ctx.user.id).first(),
  ctx.db.prepare(select+' ORDER BY r.finished_at DESC,r.id DESC LIMIT 8').bind(ctx.game).all()
 ]);
 return json({user:{bt:ctx.user.bt},record:view(best),personal:view(mine),recent:recent.results.map(view)});
}
export async function winterDropRoute(ctx){
 const path=ctx.url.pathname;if(!path.startsWith('/winter-drop/'))return null;
 requireUser(ctx);
 if(path==='/winter-drop/stats'&&ctx.request.method==='GET')return stats(ctx);
 if(ctx.request.method!=='POST')throw new ApiError(405,'method_not_allowed');
 if(path==='/winter-drop/start'){
  await rateLimit(ctx,'winter-start',12);
  const id=crypto.randomUUID(),seed=crypto.getRandomValues(new Uint32Array(1))[0];
  await ctx.db.batch([
   ctx.db.prepare('DELETE FROM web_winter_drop_runs WHERE user_id=? AND finished_at IS NULL AND expires_at<?').bind(ctx.user.id,ctx.now),
   ctx.db.prepare('INSERT INTO web_winter_drop_runs(id,game_id,user_id,version,seed,started_at,expires_at) VALUES(?,?,?,?,?,?,?)').bind(id,ctx.game,ctx.user.id,DROP_VERSION,seed,ctx.now,ctx.now+3600000)
  ]);
  return json({id,seed,version:DROP_VERSION,maxFrames:DROP_MAX_FRAMES});
 }
 if(path==='/winter-drop/finish'){
  await rateLimit(ctx,'winter-finish',20);
  const body=await readJson(ctx.request,80000);
  if(typeof body.id!=='string'||!Array.isArray(body.moves)||!body.moves.length||body.moves.length>DROP_MAX_FRAMES||body.moves.some(x=>!Number.isInteger(x)||x<0||x>960))throw new ApiError(400,'invalid_replay');
  const run=await ctx.db.prepare('SELECT * FROM web_winter_drop_runs WHERE id=? AND user_id=? AND game_id=?').bind(body.id,ctx.user.id,ctx.game).first();
  if(!run)throw new ApiError(404,'run_not_found');
  const hash=await digest(JSON.stringify(body.moves));
  if(run.finished_at!==null){if(run.replay_hash!==hash)throw new ApiError(409,'run_finished');return stats(ctx);}
  if(run.expires_at<ctx.now||run.version!==DROP_VERSION)throw new ApiError(410,'run_expired');
  if(body.moves.length/60*1000>ctx.now-run.started_at+1000)throw new ApiError(400,'replay_too_fast');
  const sim=new WinterDrop(960,420,dropRandom(run.seed));sim.start();
  for(let i=0;i<body.moves.length;i++){
   if(sim.mode!=='playing')throw new ApiError(400,'replay_after_end');
   sim.move(body.moves[i]);sim.step(1/60);
  }
  if(sim.mode!=='over'&&body.moves.length!==DROP_MAX_FRAMES)throw new ApiError(400,'unfinished_run');
  // Conditional commit makes duplicate/concurrent submissions a single result.
  const result=await ctx.db.prepare('UPDATE web_winter_drop_runs SET caught=?,frames=?,finished_at=?,replay_hash=? WHERE id=? AND user_id=? AND finished_at IS NULL RETURNING id').bind(sim.caught,body.moves.length,ctx.now,hash,run.id,ctx.user.id).first();
  if(!result){const saved=await ctx.db.prepare('SELECT replay_hash FROM web_winter_drop_runs WHERE id=?').bind(run.id).first();if(saved?.replay_hash!==hash)throw new ApiError(409,'run_finished');}
  return stats(ctx);
 }
 throw new ApiError(404,'not_found');
}
