import {ApiError,textField} from './web-common.js';
import {digest} from './http.js';

export const storeLanguages=['ru','en','ko','zh','de','pl','uk','pt-BR','fr','sr'];
export function storeLanguage(value){if(!storeLanguages.includes(value))throw new ApiError(400,'invalid_store_language');return value;}
export function validateTranslations(value={}){
 if(!value||typeof value!=='object'||Array.isArray(value))throw new ApiError(400,'invalid_store_translations');
 const result={};
 for(const [locale,entry] of Object.entries(value)){
  storeLanguage(locale);if(!entry||typeof entry!=='object'||Array.isArray(entry))throw new ApiError(400,'invalid_store_translations');
  const out={};for(const [field,limit] of [['title',240],['category',120],['description',6000]])if(entry[field]!==undefined)out[field]=textField(entry[field],limit,'invalid_store_translations',0);
  if(entry.features!==undefined){if(!Array.isArray(entry.features)||entry.features.length>12)throw new ApiError(400,'invalid_store_translations');out.features=entry.features.map(v=>textField(v,480,'invalid_store_translations',0));}
  result[locale]=out;
 }
 return result;
}
export function localizedStore(row,locale,admin=false){
 const translations=JSON.parse(row.translations||'{}'),features=typeof row.features==='string'?JSON.parse(row.features):row.features;
 const {translations:ignored,...base}=row;
 const out={...base,features,published:row.published===undefined?undefined:!!row.published};
 if(admin)return {...out,translations};
 const chosen=locale!==row.source_lang?translations[locale]:null;
 if(chosen){for(const field of ['title','category','description'])if(chosen[field])out[field]=chosen[field];if(chosen.features?.length===features.length)out.features=features.map((v,i)=>chosen.features[i]||v);}
 return out;
}
function pieces(text){
 // Keep individual requests short enough for the translation model; preserve whitespace.
 return (text.match(/\s+|\S+(?:[^\S\n]+\S+){0,35}/gu)||[]).flatMap(part=>{
  const points=Array.from(part),chunks=[];for(let i=0;i<points.length;i+=400)chunks.push(points.slice(i,i+400).join(''));return chunks;
 });
}
export async function translateStore(env,db,source,previous=null,overrides={}){
 if(!env.AI?.run)throw new ApiError(503,'store_translation_unavailable');
 const locale=storeLanguage(source.source_lang),prior=previous?JSON.parse(previous.translations||'{}'):{};
 const unchanged=previous&&previous.source_lang===locale&&['title','category','description','features'].every(key=>JSON.stringify(source[key])===JSON.stringify(key==='features'?JSON.parse(previous.features):previous[key]));
 const result={},pending=[],memo=new Map();
 async function translate(text,target){
  if(!text.trim())return text;
  const cacheKey=await digest('m2m100-v1\0'+locale+'\0'+target+'\0'+text);
  if(memo.has(cacheKey))return memo.get(cacheKey);
  const job=(async()=>{
   const cached=await db.prepare('SELECT translated FROM web_store_translation_cache WHERE id=?').bind(cacheKey).first();if(cached)return cached.translated;
   let output='';
   for(const part of pieces(text)){
    if(!part.trim()){output+=part;continue;}
    const response=await env.AI.run('@cf/meta/m2m100-1.2b',{text:part,source_lang:locale==='pt-BR'?'pt':locale,target_lang:target==='pt-BR'?'pt':target});
    const translated=response?.translated_text;
    if(typeof translated!=='string'||!translated.trim())throw new ApiError(503,'store_translation_unavailable');
    output+=translated.trim();
   }
   if(output.length>6000)throw new ApiError(503,'store_translation_unavailable');
   await db.batch([db.prepare('INSERT OR IGNORE INTO web_store_translation_cache(id,translated,created_at) VALUES(?,?,?)').bind(cacheKey,output,Date.now())]);return output;
  })();memo.set(cacheKey,job);return job;
 }
 for(const target of storeLanguages.filter(code=>code!==locale)){
  const entry=result[target]={};
  for(const field of ['title','category','description','features']){
   const override=overrides[target]?.[field];
   const manuallyChanged=override!==undefined&&JSON.stringify(override)!==JSON.stringify(prior[target]?.[field]);
   if(manuallyChanged&&(Array.isArray(override)?override.length===source.features.length&&override.every(Boolean):!!override)){entry[field]=override;continue;}
   const saved=unchanged?prior[target]?.[field]:undefined;
   if(saved!==undefined&&(Array.isArray(saved)?saved.length===source.features.length:saved||!source[field])){entry[field]=saved;continue;}
   if(field==='features'){entry.features=new Array(source.features.length);source.features.forEach((text,i)=>pending.push(async()=>{entry.features[i]=await translate(text,target);}));}
   else pending.push(async()=>{entry[field]=await translate(source[field],target);});
  }
 }
 let index=0,failed;
 await Promise.all(Array.from({length:3},async()=>{while(index<pending.length&&!failed){const job=pending[index++];try{await job();}catch(error){failed=error;}}}));
 if(failed)throw new ApiError(503,'store_translation_unavailable');
 return validateTranslations(result);
}

// Upgrade existing catalog entries as well. A failed provider call backs off for one hour.
export async function backfillStoreTranslations(db,env){
 if(!env.AI?.run)return;
 const row=await db.prepare("SELECT * FROM web_store_services WHERE translations='{}' AND translation_retry_at<=? ORDER BY published DESC,created_at LIMIT 1").bind(Date.now()).first();if(!row)return;
 const claim=await db.batch([db.prepare('UPDATE web_store_services SET translation_retry_at=? WHERE id=? AND revision=? AND translation_retry_at<=?').bind(Date.now()+3600000,row.id,row.revision,Date.now())]);
 if(!claim[0].meta.changes)return;
 try{
  const translations=JSON.stringify(await translateStore(env,db,{...row,features:JSON.parse(row.features)},row));
  await db.batch([db.prepare("UPDATE web_store_services SET translations=?,revision=revision+1,translation_retry_at=0 WHERE id=? AND revision=? AND translations='{}'").bind(translations,row.id,row.revision),
   db.prepare("UPDATE web_store_grants SET translations=? WHERE service_id=? AND title=? AND category=? AND description=? AND features=? AND source_lang=? AND translations='{}'").bind(translations,row.id,row.title,row.category,row.description,row.features,row.source_lang)]);
 }catch{console.error('store_translation_backfill_failed',row.id);}
}
