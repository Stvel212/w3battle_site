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
