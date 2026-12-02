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
