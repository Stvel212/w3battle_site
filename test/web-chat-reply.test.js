import test from 'node:test';
import assert from 'node:assert/strict';
import {call,fixture} from './web-auth-helpers.js';
test('public reply quotes the server source and refuses missing or other-room messages',async t=>{
 const env=await fixture(t);
 let r=await call(env,'/chat/send',{method:'POST',user:'alice',body:{text:'original'}});const {message}=await r.json();
 r=await call(env,'/chat/send',{method:'POST',user:'bob',body:{text:'answer',replyTo:message.id}});
 const result=await r.json();assert.equal(r.status,200);assert.equal(result.message.media.reply.text,'original');assert.equal(result.message.media.reply.bt,'alice#1234');
 r=await call(env,'/chat/send?game=global',{method:'POST',user:'admin',body:{text:'answer',replyTo:message.id}});assert.equal(r.status,404);
 env.db.prepare('UPDATE web_chat SET deleted_at=1 WHERE id=?').run(message.id);
 r=await call(env,'/chat/send',{method:'POST',user:'admin',body:{text:'answer',replyTo:message.id}});assert.equal(r.status,404);
});
test('private reply is restricted to the exact conversation and works with stickers',async t=>{
 const env=await fixture(t);
 await call(env,'/chat/private',{method:'POST',user:'alice',body:{to:'bob#1234',text:'private source'}});
 let r=await call(env,'/chat/private',{method:'POST',user:'bob',body:{to:'admin#1234',text:'leak',replyTo:1}});assert.equal(r.status,404);
 r=await call(env,'/chat/private',{method:'POST',user:'bob',body:{to:'alice#1234',media:{sticker:'PikachuSticker'},replyTo:1}});assert.equal(r.status,200);
 const data=await (await call(env,'/chat/private?to=bob%231234',{user:'alice'})).json();assert.equal(data.messages[1].media.reply.text,'private source');assert.equal(data.messages[1].media.id,'PikachuSticker');
});
