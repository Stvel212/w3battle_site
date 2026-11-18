import {ApiError,json,readJson,requirePosting,requireStaff,assertMutation,rateLimit,textField,integer} from './web-common.js';
import {webIdentity} from './web-auth-identity.js';

export function treeSeason(now) {
  const date=new Date(now+3*3600000);
  const year=date.getUTCFullYear()-(date.getUTCMonth()===0?1:0);
  const closes=Date.UTC(year+1,0,1)-3*3600000;
  return {year,closes,open:now<closes};
}

export async function communityRoute(ctx) {
  const {url,request,db,user,now}=ctx;
  if(!url.pathname.startsWith('/community/'))return null;
  const action=url.pathname.slice('/community/'.length);
  const rows=async(sql,...args)=>(await db.prepare(sql).bind(...args).all()).results;
  if(action==='members'&&request.method==='GET') {
    const q=textField(url.searchParams.get('q')||'',80,'invalid_search',0);
    const after=textField(url.searchParams.get('after')||'',80,'invalid_cursor',0);
    const pattern='%'+q.replace(/[\\%_]/g,'\\$&')+'%';
    const [list,count]=await Promise.all([
      rows(`SELECT u.battletag AS tag,u.role,u.id,u.created_at AS joined,
        f.accepted,f.sender_id FROM web_users u LEFT JOIN web_profile_friends f
        ON f.low_id=min(u.id,?) AND f.high_id=max(u.id,?)
        WHERE u.battletag LIKE ? ESCAPE '\\' AND u.battletag>? COLLATE NOCASE
        ORDER BY u.battletag COLLATE NOCASE LIMIT 31`,user?.id||'',user?.id||'',pattern,after),
      db.prepare("SELECT count(*) AS total FROM web_users WHERE battletag LIKE ? ESCAPE '\\'").bind(pattern).first()
    ]);
    return json({total:count.total,items:list.slice(0,30).map(u=>({tag:u.tag,joined:u.joined,
      role:webIdentity({id:u.id,battletag:u.tag,role:u.role},ctx.env).role,
      relation:u.id===user?.id?'self':u.accepted===1?'friends':u.sender_id?(u.sender_id===user?.id?'outgoing':'incoming'):'none'})),
      next:list.length>30?list[29].tag:null});
  }
  if(action!=='tree'&&action!=='tree-delete')throw new ApiError(404,'not_found');
  const season=treeSeason(now);
  if(action==='tree'&&request.method==='GET') {
    const before=url.searchParams.has('before')?integer(Number(url.searchParams.get('before')),1,Number.MAX_SAFE_INTEGER):Number.MAX_SAFE_INTEGER;
    const fields='t.id,t.shape,t.color,t.wish,t.created_at AS at,u.battletag AS tag';
    const [count,items,ornaments,mine]=await Promise.all([
      db.prepare('SELECT count(*) AS total FROM web_tree_ornaments WHERE season=?').bind(season.year).first(),
      rows(`SELECT ${fields} FROM web_tree_ornaments t JOIN web_users u ON u.id=t.user_id WHERE t.season=? AND t.id<? ORDER BY t.id DESC LIMIT 31`,season.year,before),
      rows(`SELECT ${fields} FROM web_tree_ornaments t JOIN web_users u ON u.id=t.user_id WHERE t.season=? ORDER BY t.id DESC LIMIT 120`,season.year),
      user?db.prepare('SELECT id,shape,color,wish FROM web_tree_ornaments WHERE season=? AND user_id=?').bind(season.year,user.id).first():null
    ]);
    return json({...season,total:count.total,items:items.slice(0,30),next:items.length>30?items[29].id:null,ornaments,mine});
  }
  assertMutation(request);requirePosting(ctx);
  const body=await readJson(request);
  if(action==='tree-delete') {
    const id=integer(body.id,1,Number.MAX_SAFE_INTEGER);
    const item=await db.prepare('SELECT user_id FROM web_tree_ornaments WHERE id=? AND season=?').bind(id,season.year).first();
    if(!item)throw new ApiError(404,'not_found');
    if(item.user_id!==user.id)requireStaff(ctx);
    await rateLimit(ctx,'tree-delete',10);
    await db.batch([db.prepare('DELETE FROM web_tree_ornaments WHERE id=?').bind(id)]);
    return json({ok:true});
  }
  if(!season.open)throw new ApiError(409,'tree_closed');
  const wish=textField(body.wish,240);
  if(!['ball','star','heart','diamond'].includes(body.shape)||!['red','gold','blue','green','purple','pink'].includes(body.color))throw new ApiError(400,'invalid_ornament');
  await rateLimit(ctx,'tree-save',6);
  await db.batch([db.prepare(`INSERT INTO web_tree_ornaments(season,user_id,shape,color,wish,created_at) VALUES(?,?,?,?,?,?)
    ON CONFLICT(season,user_id) DO UPDATE SET shape=excluded.shape,color=excluded.color,wish=excluded.wish`).bind(season.year,user.id,body.shape,body.color,wish,now)]);
  return json({ok:true});
}
