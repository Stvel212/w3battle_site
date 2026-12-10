import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.js';
import {fixture,origin,accounts,sessionCookie,webRequest} from './web-auth-helpers.js';
import {digest} from '../src/http.js';

const pin='c'.repeat(64),verifier='b'.repeat(64),state='a'.repeat(64);
const send=(e,r)=>worker.fetch(r,e,{waitUntil(){}});
const form=(e,path,user,d={},o=origin)=>send(e,new Request(origin+'/launcher'+path,{method:'POST',
 headers:{Origin:o,Cookie:sessionCookie(user)},body:new URLSearchParams({account:accounts[user],...d})}));
const api=(e,name,token,body={})=>send(e,webRequest('/launcher/api/'+name,{method:'POST',headers:{Authorization:'Bearer '+token},body}));
async function grant(e,user='alice'){
 const r=await form(e,'/link',user,{port:51437,state,challenge:await digest(verifier)});
 assert.equal(r.status,303);
 const url=new URL(r.headers.get('Location'));
 assert.equal(url.origin,'http://127.0.0.1:51437');assert.equal(url.pathname,'/finish/'+state);
 return url.searchParams.get('code');
}
async function login(e,user){
 const code=await grant(e,user);
 const r=await api(e,'exchange','',{code,verifier});assert.equal(r.status,200);
 return (await r.json()).token;
}
test('launcher requires explicit same-origin consent, fixed loopback, and the same signed in account',async t=>{
 const e=await fixture(t),link='/launcher/link?port=51437&state='+state+'&challenge='+await digest(verifier);
 let r=await send(e,webRequest(link));assert.match(await r.text(),/auth\/login\?return=/);
 r=await send(e,webRequest(link,{user:'alice'}));assert.equal(r.headers.get('Cache-Control'),'no-store');assert.match(await r.text(),/alice#1234/);
 assert.equal(r.headers.get('Referrer-Policy'),'same-origin');
 assert.equal((await form(e,'/link','alice',{},'https://evil.example')).status,403);
 assert.equal((await form(e,'/link','alice',{port:'51437@evil.example',state,challenge:pin})).status,400);
 assert.equal((await form(e,'/link','alice',{account:accounts.bob})).status,409);
 assert.equal((await form(e,'/server','admin',{pin})).status,403);
 assert.equal((await send(e,webRequest('https://api.w3battle.net/launcher'))).status,404);
});
test('one-use exchange, proof of possession, expiry, no site authority',async t=>{
 const e=await fixture(t),code=await grant(e);
 assert.equal((await api(e,'exchange','',{code,verifier:pin})).status,401);
 const both=await Promise.all([1,2].map(()=>api(e,'exchange','',{code,verifier})));
 assert.deepEqual(both.map(r=>r.status).sort(),[200,401]);
 const {token}=await both.find(r=>r.ok).json();
 assert.equal((await (await api(e,'me',token)).json()).tag,'alice#1234');
 const page=await send(e,webRequest('/auth/me',{cookie:'__Host-w3l_session='+token}));
 assert.doesNotMatch(await page.text(),/alice#1234/);
 const late=await grant(e);e.db.exec('UPDATE launcher_codes SET expires=0');
 assert.equal((await api(e,'exchange','',{code:late,verifier})).status,401);
 assert.equal((await api(e,'ticket',token)).status,503);
});
test('server pin, ticket scope, stable identity, game bans, logout and rotation',async t=>{
 const e=await fixture(t);
 assert.equal((await form(e,'/server','owner',{pin})).status,303);
 const one=await login(e),two=await login(e),bob=await login(e,'bob');
 const ticket=async token=>(await (await api(e,'ticket',token)).json()).ticket;
 const a=await ticket(one),b=await ticket(two),c=await ticket(bob);
 const verify=k=>api(e,'verify',k,{pin});
 const id=async k=>{const r=await verify(k);assert.equal(r.status,200);return (await r.json()).account};
 assert.equal(await id(a),await id(b));assert.notEqual(await id(a),await id(c));
 assert.equal((await api(e,'verify',a,{pin:state})).status,401);
 assert.equal((await api(e,'me',a)).status,401);
 assert.equal((await verify(one)).status,401);
 await api(e,'logout',one);assert.equal((await verify(a)).status,401);
 e.db.prepare("INSERT INTO web_game_ban_events(id,game_id,target,action,until,reason,actor_id,source,request_hash,created_at) VALUES('test','survival-chaos','alice#1234','ban',?,'test','101','site','h',?)").run(Date.now()+60000,Date.now());
 assert.equal((await verify(b)).status,403);assert.equal((await api(e,'ticket',two)).status,403);
 await form(e,'','alice');assert.equal((await api(e,'me',two)).status,401);await id(c);
 await form(e,'/server','owner',{pin:state});assert.equal((await verify(c)).status,401);
 await form(e,'/server','owner',{disable:1});assert.equal((await api(e,'ticket',bob)).status,503);
});
test('site logout and expiry invalidate launcher credentials',async t=>{
 const e=await fixture(t),a=await login(e),b=await login(e,'bob');
 await send(e,webRequest('/auth/logout',{method:'POST',user:'alice'}));
 assert.equal((await api(e,'me',a)).status,401);
 e.db.exec('UPDATE web_sessions SET expires_at=0');
 assert.equal((await api(e,'me',b)).status,401);
});
