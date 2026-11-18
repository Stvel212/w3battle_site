import {ApiError,json,readJson,requireUser,requirePosting,assertMutation,rateLimit,textField,integer} from './web-common.js';
import {webIdentity} from './web-auth-identity.js';

export async function profileSocialRoute(ctx){
 const {url,request,db,user,now}=ctx;
 if(!url.pathname.startsWith('/profile-social/'))return null;
 const action=url.pathname.slice('/profile-social/'.length);
 const writing=request.method==='POST';
 if(!writing&&request.method!=='GET')throw new ApiError(405,'method_not_allowed');
 if(writing){assertMutation(request);requireUser(ctx);}
 const tag=textField(url.searchParams.get('tag'),80,'invalid_tag');
 const owner=await db.prepare('SELECT id,battletag,role,created_at FROM web_users WHERE battletag=? COLLATE NOCASE').bind(tag).first();
 if(!owner){if(!writing&&action==='summary')return json({registered:false});throw new ApiError(404,'profile_not_found');}
 const mine=user?.id===owner.id;
 const rows=async(sql,...args)=>(await db.prepare(sql).bind(...args).all()).results;
 const run=async(sql,...args)=>db.batch([db.prepare(sql).bind(...args)]);
 const pair=user?[user.id,owner.id].sort():[];
 if(!writing&&action==='summary'){
  const [counts,relation,thanked]=await Promise.all([
   db.prepare(`SELECT (SELECT count(*) FROM web_profile_friends WHERE accepted=1 AND (low_id=? OR high_id=?)) AS friends,
    (SELECT count(*) FROM web_profile_thanks WHERE owner_id=?) AS thanks,
    (SELECT count(*) FROM web_forum_posts WHERE user_id=? AND game_id=?) AS posts`).bind(owner.id,owner.id,owner.id,owner.id,ctx.game).first(),
   user&&!mine?db.prepare('SELECT sender_id,accepted FROM web_profile_friends WHERE low_id=? AND high_id=?').bind(...pair).first():null,
   user&&!mine?db.prepare('SELECT 1 AS yes FROM web_profile_thanks WHERE owner_id=? AND author_id=?').bind(owner.id,user.id).first():null
  ]);
  return json({registered:true,tag:owner.battletag,role:webIdentity(owner,ctx.env).role,joined:owner.created_at,...counts,
   relation:relation?(relation.accepted?'friends':relation.sender_id===user.id?'outgoing':'incoming'):'none',thanked:!!thanked,mine});
 }
 if(!writing&&action==='friends'){
  const friends=await rows(`SELECT u.battletag AS tag,f.created_at AS at FROM web_profile_friends f JOIN web_users u
   ON u.id=CASE WHEN f.low_id=? THEN f.high_id ELSE f.low_id END
   WHERE (f.low_id=? OR f.high_id=?) AND f.accepted=1 ORDER BY u.battletag LIMIT 100`,owner.id,owner.id,owner.id);
  const requests=mine?await rows(`SELECT u.battletag AS tag,f.created_at AS at,f.sender_id=? AS outgoing FROM web_profile_friends f JOIN web_users u
   ON u.id=CASE WHEN f.low_id=? THEN f.high_id ELSE f.low_id END
   WHERE (f.low_id=? OR f.high_id=?) AND f.accepted=0 ORDER BY f.created_at DESC LIMIT 100`,owner.id,owner.id,owner.id,owner.id):[];
  return json({friends,requests});
 }
 if(!writing&&action==='wall'){
  const before=url.searchParams.has('before')?integer(Number(url.searchParams.get('before')),1,Number.MAX_SAFE_INTEGER):Number.MAX_SAFE_INTEGER;
  const list=await rows(`SELECT w.id,w.text,w.created_at AS at,u.battletag AS tag,w.author_id FROM web_profile_wall w
   JOIN web_users u ON u.id=w.author_id WHERE w.owner_id=? AND w.deleted_at IS NULL AND w.id<? ORDER BY w.id DESC LIMIT 21`,owner.id,before);
  return json({items:list.slice(0,20).map(({author_id,...r})=>({...r,canDelete:!!user&&(mine||user.id===author_id||['owner','admin','moderator'].includes(user.role))})),next:list.length>20?list[19].id:null});
 }
 if(!writing&&action==='visits'){
  if(!mine)throw new ApiError(403,'forbidden');
  return json({items:await rows(`SELECT u.battletag AS tag,v.seen_at AS at FROM web_profile_visits v JOIN web_users u ON u.id=v.visitor_id
   WHERE v.owner_id=? AND v.seen_at>? ORDER BY v.seen_at DESC LIMIT 50`,owner.id,now-86400000)});
 }
 if(!writing&&action==='activity'){
  const forum=await rows(`SELECT p.id,p.topic_id AS topic,p.text,p.created_at AS at,t.title FROM web_forum_posts p
   JOIN web_forum_topics t ON t.id=p.topic_id WHERE p.user_id=? AND p.game_id=? ORDER BY p.created_at DESC,p.id DESC LIMIT 20`,owner.id,ctx.game);
  const chat=await rows(`SELECT id,text,created_at AS at,media FROM web_chat WHERE user_id=? AND game_id=? AND deleted_at IS NULL ORDER BY created_at DESC,id DESC LIMIT 20`,owner.id,ctx.game);
  return json({items:[...forum.map(x=>({...x,kind:'forum'})),...chat.map(({media,...x})=>{let sticker=null;try{const m=JSON.parse(media);if(m?.t==='sticker')sticker=m.id;}catch{}return {...x,kind:'chat',sticker};})].sort((a,b)=>b.at-a.at||b.id-a.id).slice(0,20)});
 }
 if(!writing)throw new ApiError(404,'not_found');
 if(action==='visit'){
  if(!mine){await rateLimit(ctx,'profile-visit',60);await run(`INSERT INTO web_profile_visits(owner_id,visitor_id,seen_at) VALUES(?,?,?)
   ON CONFLICT(owner_id,visitor_id) DO UPDATE SET seen_at=excluded.seen_at`,owner.id,user.id,now);}
  return json({ok:true});
 }
 const body=await readJson(request);
 if(action==='friend'){
  requirePosting(ctx);if(mine)throw new ApiError(400,'self_action');await rateLimit(ctx,'profile-friend',20);
  if(body.action==='request')await run('INSERT OR IGNORE INTO web_profile_friends(low_id,high_id,sender_id,created_at) VALUES(?,?,?,?)',...pair,user.id,now);
  else if(body.action==='accept'){
   const changed=await db.prepare('UPDATE web_profile_friends SET accepted=1 WHERE low_id=? AND high_id=? AND sender_id<>? AND accepted=0 RETURNING low_id').bind(...pair,user.id).first();
   if(!changed)throw new ApiError(409,'no_incoming_request');
  }else if(body.action==='remove')await run('DELETE FROM web_profile_friends WHERE low_id=? AND high_id=?',...pair);
  else throw new ApiError(400,'invalid_action');
  return json({ok:true});
 }
 if(action==='thanks'){
  requirePosting(ctx);if(mine)throw new ApiError(400,'self_action');await rateLimit(ctx,'profile-thanks',20);
  if(typeof body.enabled!=='boolean')throw new ApiError(400,'invalid_action');
  if(body.enabled)await run('INSERT OR IGNORE INTO web_profile_thanks(owner_id,author_id,created_at) VALUES(?,?,?)',owner.id,user.id,now);
  else await run('DELETE FROM web_profile_thanks WHERE owner_id=? AND author_id=?',owner.id,user.id);
  return json({ok:true});
 }
 if(action==='wall'){
  requirePosting(ctx);await rateLimit(ctx,'profile-wall',6);
  const text=textField(body.text,1000);
  const row=await db.prepare('INSERT INTO web_profile_wall(owner_id,author_id,text,created_at) VALUES(?,?,?,?) RETURNING id').bind(owner.id,user.id,text,now).first();
  return json({id:row.id},201);
 }
 if(action==='wall-delete'){
  const id=integer(body.id,1,Number.MAX_SAFE_INTEGER);
  const row=await db.prepare('SELECT author_id FROM web_profile_wall WHERE id=? AND owner_id=? AND deleted_at IS NULL').bind(id,owner.id).first();
  if(!row)throw new ApiError(404,'post_not_found');
  if(!mine&&row.author_id!==user.id&&!['owner','admin','moderator'].includes(user.role))throw new ApiError(403,'forbidden');
  await rateLimit(ctx,'profile-wall-delete',30);await run('UPDATE web_profile_wall SET deleted_at=? WHERE id=? AND owner_id=?',now,id,owner.id);
  return json({ok:true});
 }
 throw new ApiError(404,'not_found');
}
