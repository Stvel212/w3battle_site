import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../src/worker.js';

function env() {
  const db = new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON;');
  db.exec(readFileSync(new URL('../migrations/0001_initial.sql',import.meta.url),'utf8'));
  const wrap=(sql,values=[])=>({bind:(...args)=>wrap(sql,args),first:async()=>db.prepare(sql).get(...values)??null,all:async()=>({results:db.prepare(sql).all(...values)})});
  return {db,DB:{prepare:sql=>wrap(sql)}};
}
const req=(path,method='GET')=>new Request('https://w3ladder.net'+path,{method});

test('health checks actual schema; unavailable database returns 503 without internal errors',async()=>{
  const e=env();const r=await worker.fetch(req('/health'),e);assert.equal(r.status,200);assert.equal((await r.json()).database,'ok');
  const bad=await worker.fetch(req('/health'),{});assert.equal(bad.status,503);
  e.db.close();
});
test('real leaderboard ranks ties together and excludes players without matches',async()=>{
  const e=env();e.db.exec("INSERT INTO players(id,battletag,rating,wins,losses) VALUES ('a','Alpha#1234',1100,1,3),('b','Beta#1234',1100,2,2),('c','Gamma#1234',1000,0,0),('d','Delta#1234',900,0,4)");
  const data=await (await worker.fetch(req('/v1/leaderboard'),e)).json();assert.deepEqual(data.players.map(p=>p.rank),[1,1,3]);assert.equal(data.players[0].winrate,25);
  const result=await (await worker.fetch(req('/v1/players?battletag=beta%231234'),e)).json();assert.equal(result.battletag,'Beta#1234');assert.equal(result.rank,1);e.db.close();
});
test('submission routes fail closed before the game is authenticated and connected',async()=>{
  const e=env();for(const path of ['/v1/reports','/v1/matches']) assert.equal((await worker.fetch(req(path,'POST'),e)).status,503);
  assert.equal(e.db.prepare('SELECT COUNT(*) AS n FROM reports').get().n,0);e.db.close();
});
test('bounded reads, missing records, HEAD and redirects behave correctly',async()=>{
  const e=env();assert.equal((await worker.fetch(req('/v1/leaderboard?limit=1000'),e)).status,400);
  assert.equal((await worker.fetch(req('/v1/players?battletag=x%27%20OR%201%3D1%231234'),e)).status,400);
  assert.equal((await worker.fetch(req('/v1/players?battletag=Missing%231234'),e)).status,404);
  assert.equal(await (await worker.fetch(req('/health','HEAD'),e)).text(),'');
  const redirect=await worker.fetch(new Request('https://www.w3ladder.net/a?q=b'),e);assert.equal(redirect.status,308);assert.equal(redirect.headers.get('Location'),'https://w3ladder.net/a?q=b');e.db.close();
});
test('schema refuses duplicate reports and reports from players outside the match',()=>{
  const e=env();e.db.exec("INSERT INTO players(id,battletag) VALUES('a','A#1234'),('b','B#1234'); INSERT INTO matches(id,map_version) VALUES('m','1.59'); INSERT INTO match_players VALUES('m','a',0); INSERT INTO reports(match_id,player_id,result) VALUES('m','a','WIN')");
  assert.throws(()=>e.db.exec("INSERT INTO reports(match_id,player_id,result) VALUES('m','a','LOSS')"));
  assert.throws(()=>e.db.exec("INSERT INTO reports(match_id,player_id,result) VALUES('m','b','LOSS')"));e.db.close();
});
