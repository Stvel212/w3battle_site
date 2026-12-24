import {ApiError,json,readJson,requirePosting,requireStaff,assertMutation,rateLimit,textField,integer} from './web-common.js';
import {webIdentity,ownerIds} from './web-auth-identity.js';
import {shared,forget} from './edge-cache.js';

export function treeSeason(now) {
  const date=new Date(now+3*3600000);
  const year=date.getUTCFullYear()-(date.getUTCMonth()<10?1:0);
  const closes=Date.UTC(year+1,0,1)-3*3600000;
  return {year,closes,open:now<closes};
}

// What is kept of the tree for everybody (src/edge-cache.js), by the season's year. A change of the tree takes both away.
const keptTree=year=>'/community/tree?season='+year,keptSummary=year=>'/community/tree-summary?season='+year;
const treeChanged=year=>Promise.all([forget(keptTree(year)),forget(keptSummary(year))]);

// What the home page shows of the tree: how many ornaments, until when, and who came last. Every open home page asks for
// it on a timer, so it is read once a minute for all of them, and answered before the visitor is looked up
// (src/web-public.js): their session is a read of the database too.
export async function treeSummary(db,execution) {
  const season=treeSeason(Date.now());
  const last=JSON.parse(await shared(keptSummary(season.year),60,async()=>JSON.stringify((await db.prepare(`SELECT u.battletag AS tag,
    (SELECT count(*) FROM web_tree_ornaments WHERE season=?1) AS total
    FROM web_tree_ornaments t JOIN web_users u ON u.id=t.user_id WHERE t.season=?1 ORDER BY t.id DESC LIMIT 3`).bind(season.year).all()).results),execution));
  return {...season,total:last[0]?.total??0,items:last.map(({tag})=>({tag}))};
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
    const role=url.searchParams.get('role')||'all';
    if(!['all','staff','owner','admin','moderator','member'].includes(role))throw new ApiError(400,'invalid_role');
    const page=url.searchParams.has('page')?integer(Number(url.searchParams.get('page')),1,100000,'invalid_page'):null;
    let size=page?12:30;
    const owners=ownerIds(ctx.env);
    const ownerSql=owners.length?`u.id IN (${owners.map(()=>'?').join(',')})`:'0';
    const privileged=`(${ownerSql}) OR u.role IN ('admin','moderator') OR u.balance_role IN ('developer','helper') OR u.lobby_admin=1`;
    const filter=role==='all'?'1':role==='staff'?privileged:role==='member'?`NOT (coalesce((${privileged}),0))`:role==='owner'?ownerSql:`NOT (${ownerSql}) AND coalesce(u.role,'member')=?`;
    const filterArgs=role==='all'?[]:['owner','staff','member'].includes(role)?owners:[...owners,role];
    const order=page?`CASE WHEN ${ownerSql} THEN 6 WHEN u.role='admin' THEN 5 WHEN u.role='moderator' THEN 4 WHEN u.balance_role='developer' THEN 3 WHEN u.lobby_admin=1 THEN 2 WHEN u.balance_role='helper' THEN 1 ELSE 0 END DESC, CASE WHEN u.battletag='Stvel#2381' COLLATE NOCASE THEN 0 ELSE 1 END,`:'';
    if(page){
      const staff=await db.prepare(`SELECT count(*) AS total FROM web_users u WHERE u.battletag LIKE ? ESCAPE '\\' AND (${filter}) AND (${privileged})`).bind(pattern,...filterArgs,...owners).first();
      size=Math.max(12,Math.ceil(staff.total/4)*4);
    }
    const [list,count]=await Promise.all([
      rows(`SELECT u.battletag AS tag,u.role,u.id,u.balance_role,u.lobby_admin,u.created_at AS joined,
        f.accepted,f.sender_id FROM web_users u LEFT JOIN web_profile_friends f
        ON f.low_id=min(u.id,?) AND f.high_id=max(u.id,?)
        WHERE u.battletag LIKE ? ESCAPE '\\' AND (${filter}) AND u.battletag>? COLLATE NOCASE
        ORDER BY ${order} u.battletag COLLATE NOCASE LIMIT ? OFFSET ?`,user?.id||'',user?.id||'',pattern,...filterArgs,page?'':after,...(page?owners:[]),size+1,page?(page-1)*size:0),
      db.prepare(`SELECT count(*) AS total FROM web_users u WHERE u.battletag LIKE ? ESCAPE '\\' AND (${filter})`).bind(pattern,...filterArgs).first()
    ]);
    return json({total:count.total,...(page?{page,pages:Math.max(1,Math.ceil(count.total/size))}:{}),items:list.slice(0,size).map(u=>({tag:u.tag,joined:u.joined,
      role:webIdentity({id:u.id,battletag:u.tag,role:u.role},ctx.env).role,
      ...(page?{badge:webIdentity(u,ctx.env).role||(u.balance_role==='developer'?'developer':u.lobby_admin?'lobby':u.balance_role||'member')}:{}),
      relation:u.id===user?.id?'self':u.accepted===1?'friends':u.sender_id?(u.sender_id===user?.id?'outgoing':'incoming'):'none'})),
      next:list.length>size?list[size-1].tag:null});
  }
  if(action!=='tree'&&action!=='tree-delete')throw new ApiError(404,'not_found');
  const season=treeSeason(now);
  if(action==='tree'&&request.method==='GET') {
    const before=url.searchParams.has('before')?integer(Number(url.searchParams.get('before')),1,Number.MAX_SAFE_INTEGER):Number.MAX_SAFE_INTEGER;
    const fields='t.id,coalesce(t.ornament_character,t.ornament_type,t.shape) AS shape,coalesce(t.ornament_color,t.color) AS color,t.pos_x AS x,t.pos_y AS y,coalesce(t.ornament_wish,t.wish) AS wish,t.created_at AS at,u.battletag AS tag';
    const chosen=`SELECT ${fields} FROM web_tree_ornaments t JOIN web_users u ON u.id=t.user_id WHERE t.season=?`;
    // The ornaments are alike for everybody, and every open tree asks for them each three seconds: one read in ten seconds
    // does for all. The visitor's own is read for them each time and takes the place of the kept one, so what they have just
    // hung, moved or taken down is right at once, whatever was kept before it and in whichever data centre.
    const [kept,mine]=await Promise.all([
      shared(keptTree(season.year),10,async()=>JSON.stringify(await rows(chosen+' ORDER BY t.id DESC',season.year)),ctx.execution),
      user?db.prepare(chosen+' AND t.user_id=?').bind(season.year,user.id).first():null
    ]);
    let ornaments=JSON.parse(kept);
    if(user)ornaments=[...ornaments.filter(o=>o.tag!==user.bt),...mine?[mine]:[]].sort((a,b)=>b.id-a.id);
    const items=ornaments.filter(o=>o.id<before);
    return json({...season,total:ornaments.length,items:items.slice(0,30),next:items.length>30?items[29].id:null,ornaments,mine});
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
    await treeChanged(season.year);
    return json({ok:true});
  }
  if(!season.open)throw new ApiError(409,'tree_closed');
  const wish=textField(body.wish??'',60,'invalid_text',0);
  if(!['ball','star','heart','diamond','bell','icicle','candy','gift','pikachu'].includes(body.shape)||!['red','gold','blue','green','purple','pink','silver'].includes(body.color))throw new ApiError(400,'invalid_ornament');
  const placed=body.x!==undefined||body.y!==undefined;
  if(placed&&(!Number.isFinite(body.x)||!Number.isFinite(body.y)||body.y<20||body.y>86||Math.abs(body.x-50)>(body.y-12)*.46))throw new ApiError(400,'invalid_position');
  await rateLimit(ctx,'tree-save',6);
  await db.batch([db.prepare(`INSERT INTO web_tree_ornaments(season,user_id,shape,color,wish,created_at,ornament_type,ornament_color,pos_x,pos_y,ornament_wish,ornament_character) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(season,user_id) DO UPDATE SET shape=excluded.shape,color=excluded.color,wish=excluded.wish,ornament_type=excluded.ornament_type,ornament_color=excluded.ornament_color,pos_x=coalesce(excluded.pos_x,web_tree_ornaments.pos_x),pos_y=coalesce(excluded.pos_y,web_tree_ornaments.pos_y),ornament_wish=excluded.ornament_wish,ornament_character=excluded.ornament_character`).bind(season.year,user.id,['ball','star','heart','diamond'].includes(body.shape)?body.shape:'ball',body.color==='silver'?'gold':body.color,wish||' ',now,body.shape==='pikachu'?'ball':body.shape,body.color,placed?body.x:null,placed?body.y:null,wish,body.shape==='pikachu'?'pikachu':null)]);
  await treeChanged(season.year);
  return json({ok:true});
}
