import test from 'node:test';
import assert from 'node:assert/strict';
import {client} from './web-client-helpers.js';
test('personal Warcraft commands preserve the full BattleTag and reject extra chat lines or actions',async()=>{
  const c=await client();
  assert.equal(c.get('personalIgnoreCommand')('mute','Alex#269554'),'!mute Alex#269554');
  assert.equal(c.get('personalIgnoreCommand')('unmute','Игрок#1234'),'!unmute Игрок#1234');
  for(const [action,tag]of [['kick','Alex#1234'],['mute','Alex#1234\n!kick 2'],['mute','Alex']])assert.throws(()=>c.get('personalIgnoreCommand')(action,tag));
});
test('ignore rows escape names and label copy buttons without claiming the game was muted',async()=>{
  const c=await client();c.run('lang="ru"');
  const html=c.get('personalIgnoreRow')({battletag:'<img>#1234'});
  assert.doesNotMatch(html,/<img|onclick=|onerror=/);
  assert.match(html,/&lt;img&gt;#1234/);
  assert.match(html,/Копировать !mute/);assert.match(html,/Копировать !unmute/);
});
test('the private ignore section keeps its link in classic and modern profiles',async()=>{
  for(const modern of [false,true]){
    let target;
    const c=await client({location:{origin:'https://w3battle.net',pathname:'/',search:'',hash:''},history:{pushState:(_s,_t,url)=>target=url},Event:class{}});
    c.run('window.W3_NEW_DESIGN='+modern+';window.dispatchEvent=()=>{}');
    c.get('nav')('/me?tab=ignore');assert.equal(target,'/me?tab=ignore');
  }
});

test('moderators of either platform can open personal ignore in the admin panel; visitors and players cannot',async()=>{
  const c=await client();
  c.run(`lang='ru';let ignoreOpened=0;modTabCount=()=>{};adModPersonalIgnore=async()=>{ignoreOpened++;};`);
  for(const user of [null,{battletag:'Player#1234',role:null}]){
    c.run('AUTH.user='+JSON.stringify(user));
    await c.get('pages').admin('moderation','ignore');
    assert.equal(c.get('ignoreOpened'),0);
    assert.doesNotMatch(c.get('app').innerHTML,/data-at="moderation"/);
  }
  for(const user of [
    {role:'moderator',mod_platform:'bnet'},
    {role:'moderator',mod_platform:'w3c'},
    {role:'admin'},{role:'owner'}
  ]){
    c.run('AUTH.user='+JSON.stringify({battletag:'Staff#1234',...user}));
    const before=c.get('ignoreOpened');
    await c.get('pages').admin('moderation','ignore');
    assert.equal(c.get('ignoreOpened'),before+1);
    assert.match(c.get('app').innerHTML,/href="\/admin\/moderation" aria-selected="true"/);
  }
});

test('the moderation queue links to the shared personal list for both platform scopes',async()=>{
  const c=await client();c.run(`lang='ru';modPunishWire=()=>{};modTplWire=()=>{};`);
  const panel={innerHTML:'',querySelectorAll:()=>[]};
  for(const scope of [null,'bnet','w3c']){
    c.context.queueResult={scope,counts:{new:0,work:0,resolved:0,rejected:0,appeal:0},reports:[],page:1,pages:1,total:0};
    c.run('MOD.scope=queueResult.scope;MODAPI=async()=>queueResult;');
    await c.get('adModQueue')(panel);
    assert.match(panel.innerHTML,/href="\/admin\/moderation\/ignore">Мут<\/a>/);
  }
  const shared={};let rendered;
  panel.querySelector=()=>shared;
  c.context.captureIgnore=box=>{rendered=box;};c.run('renderPersonalIgnore=captureIgnore;');
  await c.get('adModPersonalIgnore')(panel);
  assert.equal(rendered,shared,'the admin entry uses the same account-owned component as the profile');
  assert.match(panel.innerHTML,/<h2>Мут<\/h2>/);
  assert.match(panel.innerHTML,/href="\/admin\/moderation">Очередь репортов/);
});
