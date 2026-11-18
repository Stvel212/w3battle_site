import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,webRequest} from './web-auth-helpers.js';
import {webRoute} from '../src/web-router.js';
import {ApiError,json} from '../src/http.js';
async function call(env,action,user,body,tag='bob#1234',extra={}){
 const req=webRequest('/profile-social/'+action+'?tag='+encodeURIComponent(tag),{user,...(body!==undefined?{method:'POST',body}:{}),...extra});
 try{return await webRoute(req,env,env.DB,new URL(req.url));}catch(e){if(e instanceof ApiError)return json({error:e.message},e.status);throw e;}
}
test('friends require recipient acceptance and hide requests from third parties',async t=>{
 const env=await fixture(t);
 assert.equal((await call(env,'friend','alice',{action:'request',sender_id:'105'})).status,200);
 assert.equal((await(await call(env,'summary','alice')).json()).relation,'outgoing');
 assert.equal((await call(env,'friend','alice',{action:'accept'})).status,409);
 assert.equal((await(await call(env,'friends','moderator')).json()).requests.length,0);
 assert.equal((await(await call(env,'friends','bob')).json()).requests[0].tag,'alice#1234');
 assert.equal((await call(env,'friend','bob',{action:'accept'},'alice#1234')).status,200);
 assert.equal((await(await call(env,'summary','alice')).json()).friends,1);
 assert.equal((await(await call(env,'friends')).json()).friends[0].tag,'alice#1234');
 assert.equal((await call(env,'friend','alice',{action:'remove'})).status,200);
 assert.equal((await(await call(env,'summary','alice')).json()).friends,0);
});
test('wall uses session author, paginates without duplicates, permits only author/owner/staff deletion',async t=>{
 const env=await fixture(t);
 const post=await(await call(env,'wall','alice',{text:'<script>alert(1)</script>',author_id:'105'})).json();
 assert.equal((await(await call(env,'wall')).json()).items[0].tag,'alice#1234');
 assert.equal((await call(env,'wall-delete','admin',{id:post.id},'alice#1234')).status,404);
 env.db.prepare("INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES('106','charlie#1234',0,0)").run();
 // Bob owns the wall and can moderate it; an unrelated regular user cannot.
 const list=await(await call(env,'wall','alice')).json();assert.equal(list.items[0].canDelete,true);
 assert.equal((await call(env,'wall-delete','bob',{id:post.id})).status,200);
 assert.equal((await(await call(env,'wall')).json()).items.length,0);
 const ownPost=await(await call(env,'wall','bob',{text:'owner post'})).json();
 assert.equal((await call(env,'wall-delete','alice',{id:ownPost.id})).status,403);
 assert.equal((await call(env,'wall-delete','moderator',{id:ownPost.id})).status,200);
 for(let i=0;i<23;i++)env.db.prepare('INSERT INTO web_profile_wall(owner_id,author_id,text,created_at) VALUES(?,?,?,?)').run('105','104','message '+i,i);
 const page=await(await call(env,'wall')).json();assert.equal(page.items.length,20);assert.ok(page.next);
 const req=webRequest('/profile-social/wall?tag=bob%231234&before='+page.next);
 const second=await(await webRoute(req,env,env.DB,new URL(req.url))).json();assert.equal(second.items.length,3);assert.equal(second.next,null);assert.equal(new Set([...page.items,...second.items].map(x=>x.id)).size,23);
 assert.equal((await call(env,'wall','alice',{text:'x'.repeat(1001)})).status,400);
});
test('new-design notifications link requests and wall posts to the correct account tab',async t=>{
 const env=await fixture(t);await call(env,'friend','alice',{action:'request'});await call(env,'wall','alice',{text:'Hello'});
 const req=webRequest('/notify/list?profiles=1',{user:'bob'});
 const result=await(await webRoute(req,env,env.DB,new URL(req.url))).json();
 assert.deepEqual(new Set(result.items.map(x=>x.profileTab)),new Set(['friends','wall']));
 assert.equal(result.items.every(x=>x.by==='alice#1234'),true);
 const classic=webRequest('/notify/list',{user:'bob'});
 assert.equal((await(await webRoute(classic,env,env.DB,new URL(classic.url))).json()).items.length,0);
});
test('guests are private, deduplicated, limited to 24 hours; thanks cannot be multiplied',async t=>{
 const env=await fixture(t);
 for(let i=0;i<2;i++)assert.equal((await call(env,'visit','alice',{})).status,200);
 assert.equal((await call(env,'visit','bob',{})).status,200);
 assert.equal((await call(env,'visits','alice')).status,403);
 assert.equal((await(await call(env,'visits','bob')).json()).items.length,1);
 env.db.prepare('UPDATE web_profile_visits SET seen_at=0').run();
 assert.equal((await(await call(env,'visits','bob')).json()).items.length,0);
 for(let i=0;i<2;i++)assert.equal((await call(env,'thanks','alice',{enabled:true,author_id:'103'})).status,200);
 assert.equal((await(await call(env,'summary','alice')).json()).thanks,1);
 assert.equal((await call(env,'thanks','bob',{enabled:true})).status,400);
 await call(env,'thanks','alice',{enabled:false});assert.equal((await(await call(env,'summary')).json()).thanks,0);
});
test('profile mutations reject anonymous, cross origin and muted posts; missing players have no invented data',async t=>{
 const env=await fixture(t);
 for(const action of ['friend','wall','visit','thanks'])assert.equal((await call(env,action,undefined,{})).status,401);
 assert.equal((await call(env,'friend','alice',{action:'request'},'bob#1234',{originHeader:'https://other.example'})).status,403);
 env.db.prepare('UPDATE web_users SET mute_until=? WHERE id=?').run(Date.now()+60000,'104');
 assert.equal((await call(env,'wall','alice',{text:'muted'})).status,403);
 assert.equal((await call(env,'friend','alice',{action:'request'})).status,403);
 assert.deepEqual(await(await call(env,'summary',undefined,undefined,'Unknown#1234')).json(),{registered:false});
 assert.equal((await(await call(env,'summary',undefined,undefined,'owner#1234')).json()).role,'owner');
});

test('activity combines the latest public chat and forum posts without exposing deleted or private messages',async t=>{
 const env=await fixture(t);
 const section=env.db.prepare("SELECT id FROM web_forum_sections WHERE game_id='survival-chaos' LIMIT 1").get().id;
 const topic=env.db.prepare("INSERT INTO web_forum_topics(game_id,section_id,user_id,title,search_title,created_at,creation_key) VALUES('survival-chaos',?,'105','Topic','topic',1,'activity-topic') RETURNING id").get(section).id;
 env.db.prepare("INSERT INTO web_forum_posts(game_id,topic_id,user_id,text,search_text,created_at,mutation_key) VALUES('survival-chaos',?,'105','Forum post','forum post',1050,'activity-post')").run(topic);
 const add=env.db.prepare('INSERT INTO web_chat(game_id,user_id,text,created_at,deleted_at,media) VALUES(?,?,?,?,?,?)');
 for(let i=0;i<24;i++)add.run('survival-chaos','105','Chat '+i,1000+i,null,null);
 add.run('survival-chaos','105','Deleted',2000,2001,null);
 add.run('survival-chaos','104','Another author',2000,null,null);
 add.run('global','105','Other room',2000,null,null);
 add.run('survival-chaos','105','Sticker',1060,null,JSON.stringify({t:'sticker',id:'PikaHappy',reply:{text:'Hidden quote'}}));
 env.db.prepare("INSERT INTO web_private_messages(sender,recipient,text,created_at) VALUES('105','104','Private message',3000)").run();
 const response=await call(env,'activity');assert.equal(response.status,200);
 const {items}=await response.json();assert.equal(items.length,20);
 assert.equal(items[0].kind,'chat');assert.equal(items[0].sticker,'PikaHappy');assert.equal(items[1].kind,'forum');
 assert.ok(items.every((x,i)=>!i||items[i-1].at>=x.at));
 assert.doesNotMatch(JSON.stringify(items),/Deleted|Another author|Other room|Private message|Hidden quote/);
 assert.equal(items[19].text,'Chat 6');
});
