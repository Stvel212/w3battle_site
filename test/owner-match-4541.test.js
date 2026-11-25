import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import worker from '../src/worker.js';
import {calculatePair} from '../src/mmr-model.js';
import {environment,request,send} from './helpers.js';

const id='16e03051d336a9e62b2151eadf4f6e48';
const tags=['TvoeSchastye#2444','Arystokrates#2877','NOLIMIT#21920','Sabo#22862'];
const sql=readFileSync(new URL('../migrations/0100_owner_confirm_match_4541.sql',import.meta.url),'utf8');
const apply=e=>{e.db.exec('BEGIN');try{e.db.exec(sql);e.db.exec('COMMIT');}catch(error){e.db.exec('ROLLBACK');throw error;}};
const players=e=>tags.map(tag=>({...e.db.prepare('SELECT id,battletag,wins,losses,mmr,mmr_games,w3c_mmr FROM players WHERE battletag=?').get(tag)}));
const view=async e=>{const r=await worker.fetch(request('/v1/matches/'+id),e);assert.equal(r.status,200);return r.json();};

async function fixture(t){
  const e=await environment(t);
  e.db.exec("UPDATE mmr_policy SET model='winner-pair-v3' WHERE id=1");
  e.db.prepare("INSERT OR REPLACE INTO ranked_maps(name,versions,session) VALUES(?,'1.59a','mmr')").run('Survival Chaos Reforged 1.59a Ranked');
  e.db.prepare('INSERT INTO web_users(id,battletag,created_at,seen_at) VALUES(?,?,0,0)').run('owner','Deadnoobs#21401');
  const mmrs=[1750.5,1201.234,1843.1,1600],games=[30,5,14,22];
  for(let slot=0;slot<4;slot++)e.db.prepare('INSERT INTO players(id,battletag,mmr,mmr_games,wins) VALUES(?,?,?,?,?)').run('player-'+slot,tags[slot],mmrs[slot],games[slot],games[slot]);
  const registration={match_id:id,map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',mode:'ranked',packet_version:4,players:tags.map((battletag,slot)=>({slot,battletag,game_name:battletag.split('#')[0]}))};
  const session=await send(e,'/v1/ladder/sessions',registration);assert.equal(session.status,201,await session.clone().text());
  const {ticket}=await session.json();
  const bot=await send(e,'/v1/bot/games',{event:'game_started',version:2,game_id:id,ladder_match_id:id,bot_id:'owner-test-bot',bot_name:'Test host',game_name:'[MMR>1000]SurvChaos #4541',game_number:4541,map_name:registration.map_name,map_version:registration.map_version,started_at_ms:Date.now()-3600000,players:tags.map((battletag,slot)=>({slot,battletag,display_name:battletag.split('#')[0]}))});
  assert.equal(bot.status,201);
  for(const event of ['s','w0'])assert.equal((await send(e,'/v1/ladder/receipts',{ticket,slot:0,event})).status,201);
  e.db.prepare('INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,0,?)').run(id,JSON.stringify({winner_slot:0,duration_ms:3164000,players:tags.map((_,slot)=>({slot,place:slot+1,bonus:[]})),wire_version:8}));
  return {e,ticket,mmrs,games};
}

test('owner-confirmed #4541 uses the normal pregame pair formula, records one win and all four history deltas, and is idempotent',async t=>{
  const {e,mmrs,games}=await fixture(t),before=players(e);
  assert.equal((await view(e)).reports_received,1);
  // Another settled game may move live ratings after this lobby captured its roster.
  e.db.exec('UPDATE players SET mmr=mmr+50');
  const expected=calculatePair(mmrs.map((mmr,slot)=>({mmr,games:games[slot]})),0);
  apply(e);const result=await view(e);
  assert.equal(result.status,'validated');assert.equal(result.reports_received,1,'do not fabricate missing ballots');
  assert.deepEqual(result.players.map(p=>p.result),['WIN','LOSS','LOSS','LOSS']);
  assert.deepEqual(result.players.map(p=>p.mmr_change),expected.map(p=>p.delta));
  for(let slot=0;slot<4;slot++){
    const p=players(e)[slot];assert.equal(p.wins,before[slot].wins+(slot===0?1:0));assert.equal(p.losses,before[slot].losses+(slot===0?0:1));
    assert.equal(p.mmr_games,before[slot].mmr_games+1);assert.equal(p.w3c_mmr,before[slot].w3c_mmr);
    assert.equal(result.players[slot].mmr_before,mmrs[slot]+50);assert.equal(result.players[slot].mmr_after,p.mmr);
  }
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_result' AND actor_id='owner'").get().n,1);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_events WHERE match_id=?').get(id).n,4);
  const snapshot=players(e);apply(e);await view(e);assert.deepEqual(players(e),snapshot);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_settlements WHERE match_id=?').get(id).n,1);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM sqlite_master WHERE type='trigger' AND name='owner_confirm_match_4541'").get().n,0);
});

test('an already recorded win and departure loss are not counted twice',async t=>{
  const {e}=await fixture(t);
  e.db.prepare("INSERT INTO reports(match_id,player_id,result) VALUES(?,'player-0','WIN'),(?,'player-1','LOSS')").run(id,id);
  const before=players(e);apply(e);await view(e);const after=players(e);
  assert.equal(after[0].wins,before[0].wins);assert.equal(after[1].losses,before[1].losses);
  assert.equal(after[2].losses,before[2].losses+1);assert.equal(after[3].losses,before[3].losses+1);
});

test('a naturally settled match is unchanged by the one-off correction',async t=>{
  const {e,ticket}=await fixture(t);
  for(const slot of [1,2,3])for(const event of ['s','w0'])await send(e,'/v1/ladder/receipts',{ticket,slot,event});
  assert.equal((await view(e)).status,'validated');const before=players(e);apply(e);await view(e);
  assert.deepEqual(players(e),before);assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_result'").get().n,0);
});

test('the correction refuses another roster, conflicting results, another game number, missing winner statistics, or another model',async t=>{
  const changes=[
    "UPDATE players SET battletag='SomeoneElse#1234' WHERE id='player-3'",
    "INSERT INTO reports(match_id,player_id,result) VALUES('"+id+"','player-1','WIN')",
    'UPDATE bot_games SET game_number=4542',
    'DELETE FROM match_statistics',
    "UPDATE mmr_policy SET model='winner-pool-v2' WHERE id=1",
  ];
  for(const change of changes){
    const {e}=await fixture(t);e.db.exec(change);
    const before=e.db.prepare('SELECT * FROM reports ORDER BY player_id').all();apply(e);
    assert.equal(e.db.prepare('SELECT status FROM matches WHERE id=?').get(id).status,'pending');
    assert.deepEqual(e.db.prepare('SELECT * FROM reports ORDER BY player_id').all(),before);
    assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_result'").get().n,0);
  }
});
