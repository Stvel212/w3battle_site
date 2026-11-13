import test from 'node:test';
import assert from 'node:assert/strict';
import {call,fixture} from './web-auth-helpers.js';
import {client} from './web-client-helpers.js';
test('file upload, publication and forwarding use separate private scopes',async t=>{
 const env=await fixture(t), objects=new Map();
 env.REPLAYS={put:async(k,v)=>objects.set(k,v),get:async k=>objects.has(k)?{body:objects.get(k)}:null};
 const upload=await call(env,'/chat/files/upload?to=bob%231234&name=test.txt',{method:'POST',user:'alice',body:'hello'});
 assert.equal(upload.status,200);const {key}=await upload.json();
 assert.equal((await call(env,'/chat/files/'+key,{user:'bob'})).status,404);
 assert.equal((await call(env,'/chat/private',{method:'POST',user:'alice',body:{to:'bob#1234',media:{file:key}}})).status,200);
 assert.equal((await call(env,'/chat/files/'+key,{user:'bob'})).status,200);
 await call(env,'/chat/private',{method:'POST',user:'bob',body:{to:'admin#1234',forward:{private:true,id:1}}});
 const data=await (await call(env,'/chat/private?to=bob%231234',{user:'admin'})).json();
 const copy=data.messages[0].media.k;
 assert.notEqual(copy,key);
 assert.equal((await call(env,'/chat/files/'+copy,{user:'admin'})).status,200);
 assert.equal((await call(env,'/chat/files/'+key,{user:'admin'})).status,404);
 assert.equal((await call(env,'/chat/files/'+copy,{user:'alice'})).status,404);
});
test('social media escapes filenames and rejects unsafe sticker and file paths',async()=>{
 const c=await client();
 assert.match(c.run(`socialMedia({t:'sticker',id:'PikachuSticker'})`),/chat-sticker/);
 assert.equal(c.run(`socialMedia({t:'sticker',id:'../../bad'})`),'');
 assert.equal(c.run(`socialMedia({t:'file',k:'javascript:bad'})`),'');
 assert.match(c.run(`socialMedia({t:'file',k:'12345678-1234-1234-1234-123456789abc',name:'<script>',size:10})`),/&lt;script&gt;/);
});
