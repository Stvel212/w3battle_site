import test from 'node:test';
import assert from 'node:assert/strict';
import {call,fixture} from './web-auth-helpers.js';

test('private messages stay between participants, including against staff reads',async t=>{
 const env=await fixture(t);
 const send=(user,body)=>call(env,'/chat/private',{method:'POST',user,body});
 assert.equal((await send(undefined,{to:'bob#1234',text:'secret'})).status,401);
 assert.equal((await send('alice',{to:'bob#1234',text:'secret'})).status,200);
 const read=async(user,to)=>(await (await call(env,'/chat/private?to='+encodeURIComponent(to),{user})).json()).messages;
 assert.equal((await read('bob','alice#1234'))[0].text,'secret');
 assert.equal((await read('alice','bob#1234')).length,1);
 assert.equal((await read('admin','alice#1234')).length,0);
 const publicMessages=await (await call(env,'/chat/messages')).json();
 assert.equal(publicMessages.messages.length,0);
 assert.equal((await send('alice',{to:'missing#1234',text:'secret'})).status,400);
});
test('stickers are allowlisted and files cannot be attached across conversation scopes',async t=>{
 const env=await fixture(t);
 const send=(path,body)=>call(env,path,{method:'POST',user:'alice',body});
 assert.equal((await send('/chat/private',{to:'bob#1234',media:{sticker:'PikachuSticker'}})).status,200);
 assert.equal((await send('/chat/private',{to:'bob#1234',media:{sticker:'<script>'}})).status,400);
 env.db.prepare('INSERT INTO web_chat_files VALUES(?,?,?,?,?,?,?)').run('secret','104','105','test.txt',4,1,1);
 assert.equal((await send('/chat/send',{media:{file:'secret'}})).status,400);
 assert.equal((await call(env,'/chat/files/secret',{user:'admin'})).status,404);
 assert.equal((await call(env,'/chat/files/secret')).status,404);
});

test('forwarding verifies source access and preserves original author and sticker',async t=>{
 const env=await fixture(t);
 await call(env,'/chat/private',{method:'POST',user:'alice',body:{to:'bob#1234',text:'hello',media:{sticker:'PikachuSticker'}}});
 const forward={id:1,private:true};
 assert.equal((await call(env,'/chat/private',{method:'POST',user:'admin',body:{to:'bob#1234',forward}})).status,404);
 assert.equal((await call(env,'/chat/private',{method:'POST',user:'bob',body:{to:'admin#1234',forward}})).status,200);
 const data=await (await call(env,'/chat/private?to=bob%231234',{user:'admin'})).json();
 assert.match(data.messages[0].text,/alice#1234/);
 assert.equal(data.messages[0].media.id,'PikachuSticker');
});
test('private downloads enforce recipient scope',async t=>{
 const env=await fixture(t);
 env.REPLAYS={get:async()=>({body:'test'})};
 env.db.prepare('INSERT INTO web_chat_files VALUES(?,?,?,?,?,?,?)').run('secret','104','105','test.txt',4,1,1);
 assert.equal((await call(env,'/chat/files/secret',{user:'bob'})).status,200);
 assert.equal((await call(env,'/chat/files/secret',{user:'alice'})).status,200);
 assert.equal((await call(env,'/chat/files/secret',{user:'admin'})).status,404);
});
