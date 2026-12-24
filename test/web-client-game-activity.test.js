import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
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

test('the left column\'s counter has room for three digits before any number comes',async()=>{
  const styles=await fs.readFile(new URL('../web/new-design/design.css',import.meta.url),'utf8');
  assert.match(styles,/\.preview-rail-footer \.game-activity b \{ min-width:3\.\d+ch;[^}]*text-align:center/);
});

test('the classic design\'s counter has that room too, in the menu and in the phone\'s one',async()=>{
  const styles=await fs.readFile(new URL('../web/styles/style-game-activity.css',import.meta.url),'utf8');
  assert.match(styles,/html\.d2:not\(\.new-design\) \.game-activity b \{ min-width:1\.75em;[^}]*text-align:center/);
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


async function withSeries(){
  const c=await client();
  c.run(`lang='ru'; GAME_ACTIVITY.players=40; GAME_ACTIVITY.checked=Date.now();
    const series=Array.from({length:60},(_,i)=>({
      date:new Date(Date.UTC(2026,10,1+i)).toISOString().slice(0,10),
      games:100+i,players:300+i,long:12,medium:7,short:3,avg_minutes:45.8
    }));
    GAME_ACTIVITY.data={matches:11,lobby_players:4,lobby_updated_at:new Date().toISOString(),history:{series}}`);
  return c;
}
test('7/14/30-day selector aligns previous days, totals, dates and accessible plot markers',async()=>{
  const c=await withSeries();
  for(const period of [7,14,30]){
    c.run(`GAME_ACTIVITY.period=${period}`);
    const html=c.run('gameActivityPanelContent()');
    assert.equal((html.match(/data-activity-point=/g)||[]).length,period);
    assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
    assert.match(html,/is-previous/);
    assert.equal(c.run('activityHistory().total'),period*(319-period)/2);
    assert.equal(c.run('activityHistory().prior'),period*(319-3*period)/2);
    assert.equal(c.run('activityHistory().today'),159);
    assert.equal(c.run('activityHistory().yesterday'),158);
    const day=c.run('activityReadout(gameActivityContent(),activityHistory(),0)');
    assert.ok(day.includes(`<strong>${160-period}</strong>`));
    assert.ok(day.includes(`<strong>${360-period}</strong>`));
    assert.ok(day.includes(`назад ${160-2*period}`));
    assert.match(day,/игра ~46 мин/);
    assert.equal(c.run('gameActivityContent().count'),44);
    assert.match(c.run('activityDurations(activityHistory(),0)'),/<b>12<\/b>.*<b>7<\/b>.*<b>3<\/b>/s);
    assert.ok(c.run('activityDurations(activityHistory(),-1)').includes(`<b>${12*period}</b>`));
  }
});
test('duration percentages sum to 100 and empty days do not invent a mean or growth',async()=>{
  const c=await withSeries();
  assert.equal(c.run("activityDurationParts([{long:1,medium:1,short:1}]).percentages.join(',')"),'34,33,33');
  assert.equal(c.run("activityDurationParts([{long:4,medium:0,short:0}]).percentages.join(',')"),'100,0,0');
  c.run('Object.assign(series[59],{long:0,medium:0,short:0,avg_minutes:null});series[52].games=0');
  assert.equal(c.run('activityDurationParts([series[59]])'),null);
  assert.match(c.run('activityDurations(activityHistory(),6)'),/Пока нет игр/);
  const html=c.run('activityReadout(gameActivityContent(),activityHistory(),6)');
  assert.match(html,/Нет длительности/);
  assert.doesNotMatch(html,/NaN|Infinity|activity-delta/);
  assert.match(c.run('activityComparison(100,50)'),/▲ 100%/);
  assert.match(c.run('activityComparison(0,50)'),/▼ 100%/);
});
test('malformed or missing history does not change the live count or inject client markup',async()=>{
  const c=await withSeries();
  c.run(`Object.assign(series[59],{players:'<img>',long:'<img>',avg_minutes:'<img>'})`);
  assert.doesNotMatch(c.run('activityReadout(gameActivityContent(),activityHistory(),6)+activityDurations(activityHistory(),6)'),/<img>/);
  c.run('series[59].date=series[58].date');
  assert.equal(c.run('activityHistory()'),null);
  assert.doesNotMatch(c.run('gameActivityPanelContent()'),/data-activity-point=/);
  c.run('GAME_ACTIVITY.data.history=null');
  assert.equal(c.run('gameActivityContent().count'),44);
  assert.match(c.run('gameActivityPanelContent()'),/Статистика временно недоступна/);
});
