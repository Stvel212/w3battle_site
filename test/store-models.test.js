import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,statSync} from 'node:fs';
import {STORE_MODELS} from '../public/assets/store/models-v2.js';
import {prepareModel} from '../public/assets/store/model-compat-v2.js';
import {parseMDX} from '../public/assets/chaos/vendor/war3-model.js';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';

test('catalog models have complete textures, usable previews and valid Survival Chaos hero assignments',()=>{
 const data=new URL('../web/games/survival-chaos/',import.meta.url),codes={},heroes={};
 for(const f of readdirSync(data)){if(/^codes-/.test(f))Object.assign(codes,JSON.parse(readFileSync(new URL(f,data))));if(/^raceHeroes-/.test(f))Object.assign(heroes,JSON.parse(readFileSync(new URL(f,data))));}
 assert.equal(Object.keys(STORE_MODELS).length,10);
 for(const [key,config] of Object.entries(STORE_MODELS)){
  const base=new URL('../public/assets/store/'+key+'/',import.meta.url),bytes=readFileSync(new URL(config.file,base));
  const original=parseMDX(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
  const manifest=JSON.parse(readFileSync(new URL('textures.json',base)));
  for(const texture of original.Textures.filter(t=>t.Image)){assert.ok(manifest[texture.Image],`${key}: ${texture.Image}`);assert.ok(statSync(new URL(manifest[texture.Image],base)).size>0);}
  const preview=readFileSync(new URL('preview.webp',base));assert.equal(preview.toString('ascii',8,12),'WEBP');assert.ok(preview.length>1000,key);
  assert.ok(heroes[config.race].includes(config.unit),key);assert.equal(codes[config.unit].k,'hero');
  const prepared=prepareModel(original);
  for(const g of prepared.Geosets){
   const material=prepared.Materials[g.MaterialID];
   if(!material.Shader?.startsWith('Shader_HD')&&!material.Layers.some(l=>l.ShaderTypeId===1))continue;
   assert.equal(g.SkinWeights.length,g.Vertices.length/3*8,key);assert.equal(g.Tangents.length,g.Vertices.length/3*4,key);
   assert.ok(g.Tangents.every(Number.isFinite),key);
  }
 }
});

test('mixed HD/classic attachments preserve bone bindings and hide portrait backdrops',()=>{
 const g={Name:'armor',LevelOfDetail:-1,Vertices:new Float32Array([0,0,0,1,0,0,0,1,0]),Normals:new Float32Array([0,0,1,0,0,1,0,0,1]),Faces:new Uint16Array([0,1,2]),TVertices:[new Float32Array([0,0,1,0,0,1])],VertexGroup:new Uint8Array([0,1,0]),Groups:[[7],[8,9]],MaterialID:0};
 const model=prepareModel({Geosets:[g,{Name:'Portrait_Background',MaterialID:1}],GeosetAnims:[],Materials:[{Layers:[{ShaderTypeId:1}]},{Layers:[]}]});
 assert.equal(g.LevelOfDetail,0);assert.deepEqual([...g.SkinWeights.slice(0,8)],[7,0,0,0,255,0,0,0]);
 assert.deepEqual([...g.SkinWeights.slice(8,16)],[8,9,0,0,127,128,0,0]);assert.deepEqual([...g.Tangents.slice(0,4)],[1,0,0,1]);
 assert.equal(model.GeosetAnims[0].Alpha,0);
});

test('starter catalog migration exposes ten localized skins and preserves unrelated services',async t=>{
 const env=await fixture(t);env.db.prepare("UPDATE web_users SET battletag='Deadnoobs#21401' WHERE battletag='owner#1234'").run();
 const migration=readFileSync(new URL('../migrations/0090_store_skin_catalog.sql',import.meta.url),'utf8');env.db.exec(migration);env.db.exec(migration);
 assert.equal(env.db.prepare('SELECT count(*) AS n FROM web_store_services').get().n,10);
 for(const lang of ['ru','en','de','fr','pl','uk','pt-BR','sr','ko','zh']){
  const req=webRequest('/store/catalog?lang='+lang,{user:'admin'});const response=await webRoute(req,env,env.DB,new URL(req.url));const data=await response.json();assert.equal(data.total,10);
  for(const item of data.items){assert.ok(item.title.length<=80);assert.ok(item.category.length<=40);assert.ok(item.description);assert.ok(STORE_MODELS[item.model_key]);if(lang!=='ru')assert.doesNotMatch(item.title,/Скин:/);}
 }
});
