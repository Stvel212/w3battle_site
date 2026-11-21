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

test('sticker picker uses actual GIF assets and has no source or direct-message controls',async()=>{
 const c=await client();
 const html=c.run('chatStickerChoices()');
 const paths=[...html.matchAll(/src="[^"]*\/img\/([^"/]+)"/g)].map(m=>m[1]);
 assert.equal(paths.length,6);
 const {existsSync,readFileSync}=await import('node:fs');
 for(const path of paths){assert.match(path,/\.gif$/);assert.ok(existsSync(new URL('../web/img/'+path,import.meta.url)));}
 assert.doesNotMatch(html,/tenor\.com/);
 const source=readFileSync(new URL('../web/modules/21-chat-03.js',import.meta.url),'utf8');
 assert.doesNotMatch(source,/data-social-private|data-chat-personal|function socialDialog|sticker-credit/);
});

test('a sticker is drawn with the size of its file and asked for when it comes near the screen', async () => {
  const fs = await import('node:fs/promises');
  const c = await client();
  for (const id of [...c.get('CHAT_STICKERS'), 'PikachuSticker']) {
    const png = id === 'PikachuSticker', file = await fs.readFile(new URL('../web/img/' + id + (png ? '.png' : '.gif'), import.meta.url));
    // The size a PNG and a GIF carry in their first bytes.
    const size = png ? [file.readUInt32BE(16), file.readUInt32BE(20)] : [file.readUInt16LE(6), file.readUInt16LE(8)];
    const markup = c.run('socialMedia({t:"sticker",id:' + JSON.stringify(id) + '})');
    assert.ok(markup.includes(' width="' + size[0] + '" height="' + size[1] + '" loading="lazy" decoding="async">'), id + ': ' + markup);
  }
  assert.equal(c.run('socialMedia({t:"sticker",id:"Unknown"})'), '');
});
