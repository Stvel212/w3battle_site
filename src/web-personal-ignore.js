import {ApiError,json,readJson,requireUser,assertMutation,rateLimit,textField} from './web-common.js';
import {isBattleTag} from './http.js';

const LIMIT=200;
export async function personalIgnoreRoute(ctx){
  if(ctx.url.pathname!=='/profile-social/ignore')return null;
  const user=requireUser(ctx),{db,request,now}=ctx;
  if(!['GET','POST'].includes(request.method))throw new ApiError(405,'method_not_allowed');
  const list=async()=>(await db.prepare(`SELECT battletag,created_at FROM web_personal_warcraft_ignore
    WHERE user_id=? ORDER BY created_at DESC,target_key`).bind(user.id).all()).results;
  if(request.method==='GET')return json({items:await list(),limit:LIMIT});
  assertMutation(request);
  const body=await readJson(request);
  if(!['add','remove'].includes(body?.action))throw new ApiError(400,'invalid_action');
  const tag=textField(body.battletag,64,'invalid_battletag').trim();
  if(!isBattleTag(tag))throw new ApiError(400,'invalid_battletag');
  const key=tag.toLowerCase();
  if(body.action==='add'&&key===user.battletag.toLowerCase())throw new ApiError(400,'self_ignore');
  await rateLimit(ctx,'personal-warcraft-ignore',30);
  if(body.action==='add'){
    // The limit is checked inside the insert, so concurrent adds cannot exceed it.
    const [result]=await db.batch([db.prepare(`INSERT INTO web_personal_warcraft_ignore(user_id,target_key,battletag,created_at)
      SELECT ?,?,?,? WHERE (SELECT COUNT(*) FROM web_personal_warcraft_ignore WHERE user_id=?)<?
      ON CONFLICT(user_id,target_key) DO NOTHING`).bind(user.id,key,tag,now,user.id,LIMIT)]);
    if(!result.meta.changes&&!await db.prepare('SELECT 1 FROM web_personal_warcraft_ignore WHERE user_id=? AND target_key=?').bind(user.id,key).first())
      throw new ApiError(409,'ignore_list_full');
  }else await db.batch([db.prepare('DELETE FROM web_personal_warcraft_ignore WHERE user_id=? AND target_key=?').bind(user.id,key)]);
  return json({items:await list(),limit:LIMIT});
}
