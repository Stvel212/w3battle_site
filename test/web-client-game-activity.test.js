import test from 'node:test';
import assert from 'node:assert/strict';
import {client} from './web-client-helpers.js';

test('activity distinguishes unavailable data from zero and discards stale data',async()=>{
  const c=await client();c.run('lang="ru"');
  assert.match(c.run('gameActivityHtml()'),/<b>—<\/b>/);
  c.run('GAME_ACTIVITY.players=0;GAME_ACTIVITY.checked=Date.now()');
  assert.match(c.run('gameActivityHtml()'),/is-current/);
  assert.match(c.run('gameActivityHtml()'),/<b>0<\/b>/);
  c.run('GAME_ACTIVITY.checked=Date.now()-91000');
  assert.doesNotMatch(c.run('gameActivityHtml()'),/is-current/);
  assert.match(c.run('gameActivityHtml()'),/<b>—<\/b>/);
});

test('the hover card shows bot totals and keyboard-readable daily points without exposing untrusted map markup',async()=>{
  const c=await client();c.run(`lang='ru';GAME_ACTIVITY.players=42;GAME_ACTIVITY.checked=Date.now();
    GAME_ACTIVITY.data={matches:11,lobby_players:3,lobby_updated_at:new Date().toISOString(),map_title:'Survival Chaos Reborn 1.59c <img src=x onerror=alert(1)>',
    history:{today:185,yesterday:273,week:1791,days:Array.from({length:7},(_,i)=>({date:'2026-11-'+(24+i),games:i+100}))}};`);
  assert.match(c.run('gameActivityHtml()'),/<b>45<\/b>/);
  const html=c.run('gameActivityPanelContent()');
  for(const value of ['42','11','185','273','1791','v1.59c','3 ждут в лобби'])assert.ok(html.includes(value),value);
  assert.equal((html.match(/data-activity-point=/g)||[]).length,7);
  assert.match(html,/aria-label="[^\"]*ноября: 100"/);
  assert.doesNotMatch(html,/<img|onerror/);
  assert.match(c.run('gameActivityHtml()'),/aria-haspopup="dialog"/);
});

test('a stale lobby report falls back to the in-game count instead of inventing an online total',async()=>{
  const c=await client();c.run(`lang='ru';GAME_ACTIVITY.players=42;GAME_ACTIVITY.checked=Date.now();
    GAME_ACTIVITY.data={matches:11,lobby_players:3,lobby_updated_at:new Date(Date.now()-120000).toISOString()};`);
  assert.match(c.run('gameActivityHtml()'),/<b>42<\/b>/);
  assert.match(c.run('gameActivityPanelContent()'),/Лобби: нет свежих данных/);
  assert.doesNotMatch(c.run('gameActivityPanelContent()'),/3 ждут в лобби/);
});

test('a small clock difference does not hide valid activity, but implausible future snapshots are rejected',async()=>{
  let skew=5000;
  const c=await client({fetcher:async()=>({ok:true,json:async()=>({players:42,lobby_players:3,
    lobby_updated_at:new Date(Date.now()+skew).toISOString(),updated_at:new Date(Date.now()+skew).toISOString()})})});
  await c.run('gameActivityRefresh()');assert.match(c.run('gameActivityHtml()'),/<b>45<\/b>/);
  skew=60000;await c.run('gameActivityRefresh()');assert.equal(c.run('GAME_ACTIVITY.players'),null);
});
test('both navigation menus carry activity and failed refresh clears the prior count',async()=>{
  let fail=false, calls=0;
  const c=await client({fetcher:async()=>{calls++;return {ok:!fail,json:async()=>({players:42,updated_at:new Date().toISOString()})};}});
  await c.run('gameActivityRefresh()');
  assert.equal(c.run('GAME_ACTIVITY.players'),42);
  assert.match(c.run('navHtml([])'),/data-game-activity/);
  assert.match(c.run('mobileNavigationHtml()'),/data-game-activity/);
  fail=true;await c.run('gameActivityRefresh()');
  assert.equal(c.run('GAME_ACTIVITY.players'),null);
  c.run('document.hidden=true');await c.run('gameActivityRefresh()');assert.equal(calls,2);
});
