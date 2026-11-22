import {STORE_MODELS} from '../public/assets/store/models-v2.js';
import {localizedStore,storeLanguage,validateTranslations,translateStore} from './web-store-translations.js';
import {storeImage} from './web-store-images.js';
import {ApiError,json,readJson,requireUser,requireStaff,requirePosting,assertMutation,textField,integer,rateLimit} from './web-common.js';
import {refreshIdentity} from './web-auth-identity.js';

const identifier=value=>{
  if(typeof value!=='string'||!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(value))throw new ApiError(400,'invalid_id');
  return value.toLowerCase();
};
const option=(value,allowed)=>{if(!allowed.includes(value))throw new ApiError(400,'invalid_option');return value;};
const view=(row,locale,admin=false)=>localizedStore(row,locale,admin);
const state=(row,now)=>row.revoked_at!==null?'revoked':row.expires_at!==null&&row.expires_at<=now?'expired':'active';
const pageOf=url=>integer(Number(url.searchParams.get('page')||1),1,100000,'invalid_page');
const searchPattern=q=>'%'+q.replace(/[\\%_]/g,'\\$&')+'%';
function auditStatement(ctx,action,target,details){
  return ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
    SELECT ?,?,?,?,?,? WHERE changes()=1`).bind(ctx.user.id,ctx.game,action,target,details.slice(0,500),ctx.now);
}
async function write(ctx,statement,action,target,details){
  const [result]=await ctx.db.batch([statement,auditStatement(ctx,action,target,details)]);
  if(!result.meta.changes)throw new ApiError(409,'store_conflict');
  return result.results?.[0];
}
async function catalog(ctx,admin){
  const {url,db}=ctx,page=pageOf(url),size=24,locale=storeLanguage(url.searchParams.get('lang')||'ru');
  const translationPath='$.'+JSON.stringify(locale);
  const q=textField(url.searchParams.get('q')||'',80,'invalid_search',0),category=textField(url.searchParams.get('category')||'',40,'invalid_category',0);
  const where=`${admin?'1':'published=1'} AND (title LIKE ? ESCAPE '\\' OR description LIKE ? ESCAPE '\\' OR json_extract(translations,?) LIKE ? ESCAPE '\\') AND (?='' OR category=?)`;
  const args=[searchPattern(q),searchPattern(q),translationPath,searchPattern(q),category,category];
  const [items,total,categories]=await Promise.all([
    db.prepare(`SELECT model_key,source_lang,translations,image_id,id,title,category,description,features,icon,color,days,published,sort_order,revision FROM web_store_services WHERE ${where} ORDER BY sort_order,title COLLATE NOCASE,id LIMIT ? OFFSET ?`).bind(...args,size,(page-1)*size).all(),
    db.prepare(`SELECT count(*) AS total FROM web_store_services WHERE ${where}`).bind(...args).first(),
    db.prepare(`SELECT category,COALESCE(NULLIF(MAX(json_extract(translations,?)),''),category) AS label,count(*) AS total FROM web_store_services WHERE ${admin?'1':'published=1'} GROUP BY category ORDER BY category COLLATE NOCASE`).bind(translationPath+'.category').all()
  ]);
  return json({items:items.results.map(row=>view(row,locale,admin)),total:total.total,categories:categories.results.map(row=>row.label===row.category?{category:row.category,total:row.total}:row),page,pages:Math.max(1,Math.ceil(total.total/size))});
}
async function grants(ctx,admin){
  requireUser(ctx);
  const page=pageOf(ctx.url),size=24,q=admin?textField(ctx.url.searchParams.get('q')||'',80,'invalid_search',0):'';
  const where=admin?`u.battletag LIKE ? ESCAPE '\\'`:'g.user_id=?',arg=admin?searchPattern(q):ctx.user.id;
  const base=`FROM web_store_grants g JOIN web_users u ON u.id=g.user_id WHERE ${where}`;
  const [items,total]=await Promise.all([
    ctx.db.prepare(`SELECT g.*,u.battletag AS tag ${base} ORDER BY g.granted_at DESC,g.id DESC LIMIT ? OFFSET ?`).bind(arg,size,(page-1)*size).all(),
    ctx.db.prepare(`SELECT count(*) AS total ${base}`).bind(arg).first()
  ]);
  return json({items:items.results.map(row=>{
    const {user_id,granted_by,revoked_by,note,revoke_reason,...publicRow}=row;
    return {...view(publicRow,storeLanguage(ctx.url.searchParams.get('lang')||'ru'),admin),status:state(row,ctx.now),...(admin?{note,revoke_reason}:{})};
  }),total:total.total,page,pages:Math.max(1,Math.ceil(total.total/size)),now:ctx.now});
}
export async function storeRoute(ctx){
  const {request,url,db}=ctx,path=url.pathname;
  if(!['/store/image','/admin/store/image','/store/catalog','/store/item','/store/mine','/admin/store/catalog','/admin/store/save','/admin/store/grants','/admin/store/grant','/admin/store/revoke'].includes(path))return null;
  const admin=path.startsWith('/admin/');
  // The store is under construction: its catalog is for admins only until it opens.
  if(admin||path==='/store/catalog'||path==='/store/item'){await refreshIdentity(ctx);requireStaff(ctx,'admin');}
  if(path==='/store/image'||path==='/admin/store/image')return storeImage(ctx,identifier);
  if(request.method==='GET'){
    if(path.endsWith('/catalog'))return catalog(ctx,admin);
    if(path==='/store/mine'||path==='/admin/store/grants')return grants(ctx,admin);
    if(path==='/store/item'){
      const row=await db.prepare('SELECT model_key,source_lang,translations,image_id,id,title,category,description,features,icon,color,days,published FROM web_store_services WHERE id=? AND published=1').bind(identifier(url.searchParams.get('id'))).first();
      if(!row)throw new ApiError(404,'service_not_found');return json(view(row,storeLanguage(url.searchParams.get('lang')||'ru')));
    }
    throw new ApiError(405,'method_not_allowed');
  }
  assertMutation(request);requireStaff(ctx,'admin');requirePosting(ctx);
  await rateLimit(ctx,'store-write',60);
  const body=await readJson(request,262144);
  if(!body||typeof body!=='object'||Array.isArray(body))throw new ApiError(400,'invalid_body');
  const id=identifier(body.id);
  if(path==='/admin/store/save'){
    const title=textField(body.title,80),category=textField(body.category,40),description=textField(body.description,3000,'invalid_description',0);
    if(!Array.isArray(body.features)||body.features.length>12)throw new ApiError(400,'invalid_features');
    const features=JSON.stringify(body.features.map(v=>textField(v,160)));
    const icon=option(body.icon,['crown','palette','shield','gift','star']),color=option(body.color,['gold','green','blue','purple','red']);
    const days=integer(body.days,0,3650,'invalid_duration'),sort=integer(body.sort_order,0,9999),revision=integer(body.revision,0,1000000);
    if(typeof body.published!=='boolean')throw new ApiError(400,'invalid_published');
    const imageId=body.image_id?identifier(body.image_id):'';
    if(imageId&&!await db.prepare('SELECT 1 FROM web_store_images WHERE id=?').bind(imageId).first())throw new ApiError(400,'invalid_store_image');
    const sourceLang=storeLanguage(body.source_lang||'ru');
    if(body.auto_translate!==undefined&&typeof body.auto_translate!=='boolean')throw new ApiError(400,'invalid_store_translations');
    const previous=revision?await db.prepare('SELECT * FROM web_store_services WHERE id=?').bind(id).first():null;
    if(revision&&previous?.revision!==revision)throw new ApiError(409,'store_conflict');
    // Preserve the model when an older admin tab saves a service; only installed models are accepted.
    const modelKey=option(body.model_key===undefined?(previous?.model_key||''):body.model_key,['',...Object.keys(STORE_MODELS)]);
    let translations=validateTranslations(body.translations||{});
    if(body.auto_translate){await rateLimit(ctx,'store-translate',10);translations=await translateStore(ctx.env,db,{source_lang:sourceLang,title,category,description,features:JSON.parse(features)},previous,translations);}
    const values=[modelKey,sourceLang,JSON.stringify(translations),imageId,title,category,description,features,icon,color,days,Number(body.published),sort];
    if(revision===0){
      await write(ctx,db.prepare(`INSERT INTO web_store_services(id,model_key,source_lang,translations,image_id,title,category,description,features,icon,color,days,published,sort_order,created_by,created_at,updated_at)
        VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING`).bind(id,...values,ctx.user.id,ctx.now,ctx.now),'store.create',id,title);
    }else{
      await write(ctx,db.prepare(`UPDATE web_store_services SET model_key=?,source_lang=?,translations=?,image_id=?,title=?,category=?,description=?,features=?,icon=?,color=?,days=?,published=?,sort_order=?,revision=revision+1,updated_at=? WHERE id=? AND revision=?`).bind(...values,ctx.now,id,revision),'store.edit',id,title);
    }
    return json({ok:true,id,revision:revision+1});
  }
  if(path==='/admin/store/grant'){
    const serviceId=identifier(body.service_id),tag=textField(body.battletag,80),days=integer(body.days,0,3650,'invalid_duration'),note=textField(body.note||'',300,'invalid_note',0);
    const target=await db.prepare('SELECT id,battletag FROM web_users WHERE battletag=? COLLATE NOCASE').bind(tag).first();
    if(!target)throw new ApiError(404,'store_user_not_found');
    const previous=await db.prepare('SELECT * FROM web_store_grants WHERE id=?').bind(id).first();
    if(previous){
      if(previous.user_id!==target.id||previous.service_id!==serviceId||previous.granted_by!==ctx.user.id||previous.days!==days||previous.note!==note)throw new ApiError(409,'store_conflict');
      return json({ok:true,id,replayed:true});
    }
    const service=await db.prepare('SELECT title FROM web_store_services WHERE id=? AND published=1').bind(serviceId).first();
    if(!service)throw new ApiError(404,'service_not_found');
    const expires=days?ctx.now+days*86400000:null;
    await write(ctx,db.prepare(`INSERT INTO web_store_grants(id,service_id,user_id,model_key,source_lang,translations,image_id,title,category,description,features,icon,color,days,granted_by,granted_at,expires_at,note)
      SELECT ?,s.id,?,s.model_key,s.source_lang,s.translations,s.image_id,s.title,s.category,s.description,s.features,s.icon,s.color,?,?,?,?,? FROM web_store_services s
      WHERE s.id=? AND s.published=1 AND NOT EXISTS (SELECT 1 FROM web_store_grants g WHERE g.service_id=s.id AND g.user_id=? AND g.revoked_at IS NULL AND (g.expires_at IS NULL OR g.expires_at>?))`)
      .bind(id,target.id,days,ctx.user.id,ctx.now,expires,note,serviceId,target.id,ctx.now),'store.grant',target.battletag,service.title+' · '+(days?days+' days':'permanent'));
    return json({ok:true,id});
  }
  if(path==='/admin/store/revoke'){
    const reason=textField(body.reason,300,'reason_required');
    const grant=await db.prepare('SELECT g.title,u.battletag FROM web_store_grants g JOIN web_users u ON u.id=g.user_id WHERE g.id=?').bind(id).first();
    if(!grant)throw new ApiError(404,'service_not_found');
    await write(ctx,db.prepare('UPDATE web_store_grants SET revoked_at=?,revoked_by=?,revoke_reason=? WHERE id=? AND revoked_at IS NULL AND (expires_at IS NULL OR expires_at>?)')
      .bind(ctx.now,ctx.user.id,reason,id,ctx.now),'store.revoke',grant.battletag,grant.title+' · '+reason);
    return json({ok:true});
  }
  throw new ApiError(405,'method_not_allowed');
}
