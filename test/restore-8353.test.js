import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {environment,send} from './helpers.js';
import {settleMmr} from '../src/mmr.js';
const id='f4dd2fe4ef67a820f685860bf94d5b1f';
const sql=readFileSync(new URL('../migrations/0113_restore_match_8353.sql',import.meta.url),'utf8');
async function fixture(t){
  const e=await environment(t);
  const tags=['Aspen#2590','Camuss#11603','Cemsso#2236','WildPants#22914'];
  const r=await send(e,'/v1/ladder/sessions',{match_id:id,map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',packet_version:4,players:tags.map((battletag,slot)=>({slot,battletag}))});
  assert.equal(r.status,201,await r.clone().text());
  e.db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot1','Host','test')");
  e.db.prepare("INSERT INTO bot_games(id,bot_id,game_name,game_number,map_name,started_at,payload_hash,ladder_match_id) VALUES(?,'bot1','SurvChaos #8353',8353,'Survival Chaos Reforged 1.59a Ranked',CURRENT_TIMESTAMP,printf('%064d',0),?)").run(id,id);
  for(let slot=0;slot<3;slot++)e.db.prepare("INSERT INTO mmd_ballots(match_id,sender_slot,outcome,observations,payload_hash,source) VALUES(?,?,?,'{}',printf('%064d',0),'dns_result')").run(id,slot,slot===0?'WIN':'LOSS');
  e.db.prepare('INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,0,?)').run(id,JSON.stringify({wire_version:8,winner_slot:0,duration_ms:3382000}));
  e.db.prepare("UPDATE matches SET status='void' WHERE id=?").run(id);
  e.db.prepare("INSERT INTO stale_match_closures(match_id,reason,detail) VALUES(?,'missing_ballots','{}')").run(id);
  return e;
}
test('owner restoration settles four players once without manufacturing a missing ballot',async t=>{
  const e=await fixture(t);e.db.exec(sql);await settleMmr(e.DB);
  assert.equal(e.db.prepare('SELECT status FROM matches WHERE id=?').get(id).status,'validated');
  const rows=e.db.prepare('SELECT p.slot,r.result,x.delta_milli FROM match_players p JOIN reports r USING(match_id,player_id) JOIN mmr_events x USING(match_id,player_id) WHERE p.match_id=? ORDER BY p.slot').all(id);
  assert.deepEqual(rows.map(x=>x.result),['WIN','LOSS','LOSS','LOSS']);
  assert.ok(rows[0].delta_milli>0);assert.ok(rows.slice(1).every(x=>x.delta_milli<0));
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmd_ballots').get().n,3);
  e.db.exec(sql);await settleMmr(e.DB);
  assert.equal(e.db.prepare('SELECT COUNT(*) n FROM mmr_events').get().n,4);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_restore'").get().n,1);
});
test('wrong roster, missing evidence and conflicting results prevent manual migration',async t=>{
  for(const change of ["UPDATE players SET battletag='Different#123' WHERE battletag='WildPants#22914'","DELETE FROM match_statistics","UPDATE mmd_ballots SET outcome='WIN' WHERE sender_slot=1","UPDATE bot_games SET game_number=8354"]){
    const e=await fixture(t);e.db.exec(change);e.db.exec(sql);
    assert.equal(e.db.prepare('SELECT status FROM matches WHERE id=?').get(id).status,'void',change);
    assert.equal(e.db.prepare("SELECT COUNT(*) n FROM web_audit WHERE action='match.owner_restore'").get().n,0);
  }
});
