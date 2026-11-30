import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { importW3Champions } from "../src/w3champions.js";
import { advanceSeason } from "../src/mmr-season.js";
import { rebuildPools, poolStatus } from "../src/mmr-rebuild.js";
import { SEASONS, seasonAt, seasonStarts } from "../src/seasons.js";
import { planRebuild } from "../tools/rebuild-history.mjs";
import { environment, request, send } from "./helpers.js";

const tags = ["Alpha#1234", "Beta#1234", "Gamma#1234", "Delta#1234"];
const DEC1 = Date.UTC(2026, 10, 30, 21);
const since = "2026-10-25T12:00:00.000Z";
const at = (minutes) => new Date(Date.parse(since) + minutes * 60000).toISOString();
const w3cMatch = (n, start, winner) => ({
  id: n.toString(16).padStart(24, "0"), map: "3SurvivalChaosRebornv1_59afix", mapName: "Survival Chaos Reborn",
  gameMode: 1002, startTime: at(start), endTime: at(start + 90), durationInSeconds: 5400,
  teams: tags.map((battleTag, rank) => ({ matchRanking: rank,
    players: [{ battleTag, won: rank === winner, matchRanking: rank, oldMmr: 1500, location: "RU", countryCode: null }] })),
});
const settle = async (env) => assert.equal((await worker.fetch(request("/v1/leaderboard"), env)).status, 200);
const ratings = (env) => Object.fromEntries(env.db.prepare(`SELECT battletag,mmr,mmr_games,mmr_season,
  w3c_mmr,w3c_mmr_games,w3c_mmr_season FROM players ORDER BY battletag`).all().map(({ battletag, ...p }) => [battletag, { ...p }]));

// The database's clock for the moment a game is validated: the test sets it, as if it
// were that day. The real validation writes CURRENT_TIMESTAMP.
function clock(env) {
  env.db.exec(`CREATE TEMP TABLE test_clock(at TEXT);
    CREATE TEMP TRIGGER test_validated_at AFTER UPDATE OF status ON matches
      WHEN NEW.status='validated' AND (SELECT at FROM test_clock) IS NOT NULL BEGIN
      UPDATE matches SET finalized_at=(SELECT at FROM test_clock) WHERE id=NEW.id;
    END;`);
  return (ms) => { env.db.exec("DELETE FROM test_clock"); env.db.prepare("INSERT INTO test_clock VALUES(?)").run(new Date(ms).toISOString().slice(0, 19).replace("T", " ")); };
}

async function ladderGame(env, id, winner) {
  assert.equal((await send(env, "/v1/matches", { match_id: id, map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  for (const slot of [0, 1, 2, 3]) assert.equal((await send(env, "/v1/reports", { match_id: id, sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1",
      ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`)] })).status, 201);
  await settle(env);
}

async function seasonEnvironment(t) {
  const env = await environment(t);
  // The helpers take the seasons out so no other test depends on the day it runs; put them back.
  const start = seasonStarts[0];
  env.db.prepare("INSERT INTO mmr_seasons(id,starts_at) VALUES(1,?)").run(start);
  env.db.prepare("UPDATE mmr_policy SET model='winner-pair-v3',initial=1500 WHERE id=1").run();
  return { env, setClock: clock(env) };
}

// Season 0: three W3Champions games and three ladder games, validated in November.
async function seasonZero(env, setClock) {
  setClock(Date.UTC(2026, 10, 28, 12));
  env.db.prepare("UPDATE w3c_import_state SET since=?").run(since);
  const games = [w3cMatch(1, 100, 0), w3cMatch(2, 200, 0), w3cMatch(3, 300, 1)];
  for (let n = 1; n <= 3; n++) {
    await importW3Champions(env.DB, async () => Response.json({ matches: games.slice(0, n).reverse(), count: n }),
      Date.parse(at(100000)));
    await settle(env);
  }
  setClock(DEC1 - 1000);
  await ladderGame(env, "match-season0-00001", 3);
  await ladderGame(env, "match-season0-00002", 3);
  await ladderGame(env, "match-season0-00003", 0);
}

test("the seasons: 0 until 30 November, 1 «winter» from 1 December 2026 for three months, as the migration starts them", () => {
  assert.equal(SEASONS[0].no, 0);
  assert.equal(new Date(SEASONS[0].to).toISOString(), "2026-11-30T21:00:00.000Z");
  assert.deepEqual({ ...SEASONS[1] }, { no: 1, from: DEC1, to: Date.UTC(2027, 1, 28, 21), name: "winter" });
  assert.equal(seasonAt(DEC1 - 1), 0);
  assert.equal(seasonAt(DEC1), 1);
  const migration = readFileSync(new URL("../migrations/0104_mmr_seasons.sql", import.meta.url), "utf8");
  const update=readFileSync(new URL('../migrations/0106_season_moscow_records.sql',import.meta.url),'utf8');
  assert.ok(update.includes("starts_at='"+seasonStarts[0]+"'"));
});

test("on 1 December only the host-bot ladder goes back to 1500 with placement games, once", async (t) => {
  const { env, setClock } = await seasonEnvironment(t);
  await seasonZero(env, setClock);
  const november = ratings(env);
  assert.ok(Object.values(november).every((p) => p.mmr !== 1500 && p.w3c_mmr !== 1500 && p.mmr_games === 3 && p.w3c_mmr_games === 3));
  assert.ok(Object.values(november).every((p) => p.mmr_season === 0 && p.w3c_mmr_season === 0));
  // The last minute of November changes nothing.
  assert.equal(await advanceSeason(env.DB, DEC1 - 1000), false);
  assert.deepEqual(ratings(env), november);
  // A game validated in the last second of November but not settled yet belongs to season 0.
  setClock(DEC1 - 1000);
  assert.equal((await send(env, "/v1/matches", { match_id: "match-season0-late01", map_version: "1.59", mode: "ranked",
    players: tags.map((battletag, slot) => ({ slot, battletag, game_name: battletag.split("#")[0] })) })).status, 201);
  env.db.exec("CREATE TEMP TRIGGER test_hold_settlement BEFORE INSERT ON mmr_settlements BEGIN SELECT RAISE(IGNORE); END");
  for (const slot of [0, 1, 2, 3]) await send(env, "/v1/reports", { match_id: "match-season0-late01", sender_slot: slot,
    format: "w3mmd", version: 1, messages: ["init version 1 1", ...[0, 1, 2, 3].map((n) => `FlagP ${n} ${n ? "loser" : "winner"}`)] });
  env.db.exec("DROP TRIGGER test_hold_settlement");
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_settlements WHERE match_id='match-season0-late01'").get().n, 0);
  // After Moscow midnight: settle the late game in season 0, then reset the bot ladder.
  const revision = env.db.prepare("SELECT revision FROM export_revision").get().revision;
  assert.equal(await advanceSeason(env.DB, DEC1 + 30000), true);
  const late = env.db.prepare("SELECT games_before FROM mmr_events WHERE match_id='match-season0-late01'").all();
  assert.deepEqual(late.map((e) => e.games_before), [3, 3, 3, 3]);
  const december = ratings(env);
  for (const tag of tags) assert.deepEqual(december[tag],
    { ...november[tag], mmr: 1500, mmr_games: 0, mmr_season: 1 }, tag);
  assert.ok(env.db.prepare("SELECT revision FROM export_revision").get().revision > revision);
  assert.equal(env.db.prepare("SELECT season FROM mmr_season_state").get().season, 1);
  // Again: nothing more to do.
  assert.equal(await advanceSeason(env.DB, DEC1 + 90000), false);
  assert.deepEqual(ratings(env), december);
  // The ladder starts empty: nobody has the three games yet.
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM players WHERE mmr_games>=3").get().n, 0);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM players WHERE w3c_mmr_games>=3").get().n, 4);
  // The first game of the winter season is a placement game from 1500.
  setClock(DEC1 + 3600000);
  await ladderGame(env, "match-season1-00001", 2);
  const first = env.db.prepare(`SELECT p.battletag,e.mmr_before,e.games_before,e.delta_milli FROM mmr_events e
    JOIN players p ON p.id=e.player_id WHERE e.match_id='match-season1-00001' ORDER BY p.battletag`).all();
  assert.ok(first.every((e) => e.mmr_before === 1500 && e.games_before === 0));
  const settlement = JSON.parse(env.db.prepare("SELECT updates FROM mmr_settlements WHERE match_id='match-season1-00001'").get().updates);
  assert.ok(settlement.every((u) => u.placement === 3));
  assert.equal(ratings(env)["Gamma#1234"].mmr_games, 1);
  assert.ok(ratings(env)["Gamma#1234"].mmr > 1500);
  // W3Champions keeps its old rating and calibration progress.
  assert.equal(ratings(env)["Gamma#1234"].w3c_mmr, november["Gamma#1234"].w3c_mmr);
  assert.equal((await poolStatus(env.DB)).separated, true);
});

test("a game validated after midnight resets its players even before the worker's minute", async (t) => {
  const { env, setClock } = await seasonEnvironment(t);
  await seasonZero(env, setClock);
  const november = ratings(env);
  setClock(DEC1 + 10000);
  await ladderGame(env, "match-season1-early1", 1);
  const events = env.db.prepare("SELECT mmr_before,sigma_before,games_before FROM mmr_events WHERE match_id='match-season1-early1'").all();
  assert.ok(events.every((e) => e.mmr_before === 1500 && e.sigma_before === 80 && e.games_before === 0));
  const now = ratings(env);
  for (const tag of tags) {
    assert.equal(now[tag].mmr_games, 1, tag);
    assert.equal(now[tag].mmr_season, 1, tag);
    // Neither a ladder game nor the worker resets their W3Champions rating.
    assert.equal(now[tag].w3c_mmr, november[tag].w3c_mmr, tag);
  }
  assert.equal(await advanceSeason(env.DB, DEC1 + 60000), true);
  const after = ratings(env);
  for (const tag of tags) {
    assert.equal(after[tag].mmr, now[tag].mmr, tag);
    assert.equal(after[tag].mmr_games, 1, tag);
    assert.equal(after[tag].w3c_mmr, november[tag].w3c_mmr, tag);
    assert.equal(after[tag].w3c_mmr_games, november[tag].w3c_mmr_games, tag);
    assert.equal(after[tag].w3c_mmr_season, 0, tag);
  }
});

test("a rebuild across the season start gives the live ratings, by the site and by the tool", async (t) => {
  const { env, setClock } = await seasonEnvironment(t);
  await seasonZero(env, setClock);
  await advanceSeason(env.DB, DEC1 + 30000);
  setClock(DEC1 + 3600000);
  await ladderGame(env, "match-season1-00001", 2);
  await ladderGame(env, "match-season1-00002", 2);
  const winter = ratings(env);
  // A November game whose result is recovered after the reset, with its own past moment
  // (as src/corroborated-results.js does): it counts for season 0, not for the winter rating.
  setClock(DEC1 - 3600000);
  await ladderGame(env, "match-season0-recov1", 1);
  assert.equal(env.db.prepare("SELECT COUNT(*) n FROM mmr_events WHERE match_id='match-season0-recov1'").get().n, 4);
  assert.deepEqual(ratings(env), winter);
  assert.equal((await poolStatus(env.DB)).separated, true);
  setClock(DEC1 + 3700000);
  await ladderGame(env, "match-season1-00003", 0);
  const live = ratings(env);
  assert.equal(live["Alpha#1234"].mmr_games, 3);
  // The admin page's rebuild of the whole history.
  await rebuildPools(env.DB, { now: DEC1 + 7200000, actor: null, game: "global" });
  assert.deepEqual(ratings(env), live);
  // The command-line tool's plan.
  const plan = planRebuild(env.db, { cutoff: "2026-12-01 03:00:00" });
  const gamma = env.db.prepare("SELECT id FROM players WHERE battletag='Gamma#1234'").get().id;
  assert.equal(plan.states.get(gamma).mmr, live["Gamma#1234"].mmr);
  assert.equal(plan.states.get(gamma).games, 3);
  env.db.exec(plan.sql);
  assert.deepEqual(ratings(env), live);
  assert.equal((await poolStatus(env.DB)).separated, true);
  // A switch of the rating formula replays everything again: the reset stays.
  await rebuildPools(env.DB, { now: DEC1 + 7300000, actor: null, game: "global", model: "winner-pool-v2" });
  const switched = ratings(env);
  for (const tag of tags) {
    assert.equal(switched[tag].mmr_games, 3, tag);
    assert.equal(switched[tag].mmr_season, 1, tag);
    assert.deepEqual([switched[tag].w3c_mmr_games, switched[tag].w3c_mmr_season], [3, 0], tag);
  }
  const sum = env.db.prepare(`SELECT p.battletag,1500+SUM(e.delta_milli)/1000.0 AS mmr FROM mmr_events e
    JOIN players p ON p.id=e.player_id JOIN matches m ON m.id=e.match_id
    WHERE m.mmr_pool='ladder' AND m.finalized_at>='2026-12-01 00:00:00' GROUP BY p.id`).all();
  for (const r of sum) assert.equal(switched[r.battletag].mmr, r.mmr, r.battletag);
  assert.equal((await poolStatus(env.DB)).separated, true);
});

test("the winter season's table is the reset rating; season 0 keeps all history before it", async (t) => {
  const { env, setClock } = await seasonEnvironment(t);
  await seasonZero(env, setClock);
  const november = ratings(env);
  await advanceSeason(env.DB, DEC1 + 30000);
  setClock(DEC1 + 3600000);
  await ladderGame(env, "match-season1-00001", 2);
  const live = ratings(env);
  const table = async (query) => (await worker.fetch(request("/season/standings?" + query), env)).json();
  const winter = await table("season=1");
  assert.equal(winter.season, 1); assert.equal(winter.name, "winter");
  assert.equal(winter.from, DEC1); assert.equal(winter.to, Date.UTC(2027, 1, 28, 21));
  assert.equal(winter.matches, 1);
  for (const p of winter.players) assert.equal(p.pts, Math.round(live[p.tag].mmr * 10) / 10, p.tag);
  const zero = await table("season=0");
  assert.equal(zero.season, 0); assert.equal(zero.from, 0); assert.equal(zero.to, DEC1);
  assert.equal(zero.matches, 3);
  for (const p of zero.players) assert.equal(p.pts, Math.round(november[p.tag].mmr * 10) / 10, p.tag);
  assert.equal((await table("season=0&pool=w3c")).matches, 3);
  assert.equal((await table("season=1&pool=w3c")).matches, 0);
  for (const bad of ["season=2", "season=-1", "season=x", "season=1.5"])
    assert.equal((await worker.fetch(request("/season/standings?" + bad), env)).status, 400, bad);
});

test('the first API request at Moscow midnight resets only the bot ladder and preserves W3Champions records and history',async t=>{
  const {env,setClock}=await seasonEnvironment(t);
  await seasonZero(env,setClock);
  const total=env.db.prepare('SELECT COUNT(*) n FROM mmr_events').get().n;
  const allTime=env.db.prepare('SELECT wins,losses,w3c_wins,w3c_losses FROM players ORDER BY battletag').all();
  t.mock.timers.enable({apis:['Date'],now:DEC1-1});
  const get=async path=>{const r=await worker.fetch(request(path),env);assert.equal(r.status,200,await r.clone().text());return r.json();};
  const old=await get('/v1/players?battletag=Alpha%231234');
  assert.notEqual(old.mmr_exact,1500);
  t.mock.timers.setTime(DEC1);
  const p=await get('/v1/players?battletag=Alpha%231234');
  assert.deepEqual([p.mmr_exact,p.mmr_games,p.wins,p.losses],[1500,0,0,0]);
  assert.deepEqual([p.w3c.mmr_exact,p.w3c.mmr_games,p.w3c.wins,p.w3c.losses],
    [old.w3c.mmr_exact,old.w3c.mmr_games,old.w3c.wins,old.w3c.losses]);
  const qs=new URLSearchParams({rating:'mmr'});for(const tag of tags)qs.append('battletag',tag);
  const roster=await get('/v1/profiles?'+qs);
  assert.ok(roster.players.every(p=>p.mmr===1500&&p.mmr_games===0&&p.wins===0&&p.losses===0));
  const contract=await get('/v1/reporting');
  assert.equal(contract.policy.season,1);assert.deepEqual(contract.policy.mmr.placement,[[3,3]]);
  assert.equal(contract.policy.scheduled_season.starts_at,'2026-11-30T21:00:00.000Z');
  assert.deepEqual(contract.policy.scheduled_season.pools,['ladder']);
  assert.equal(env.db.prepare('SELECT COUNT(*) n FROM mmr_events').get().n,total);
  assert.deepEqual(env.db.prepare('SELECT wins,losses,w3c_wins,w3c_losses FROM players ORDER BY battletag').all(),allTime);
  assert.ok(p.matches.length>=3);
});

test('only the first three games of a new season use placement, records and rebuild agree after game four',async t=>{
  const {env,setClock}=await seasonEnvironment(t);
  await seasonZero(env,setClock);await advanceSeason(env.DB,DEC1);
  for(let i=0;i<4;i++){
    setClock(DEC1+(i+1)*60000);await ladderGame(env,'season-calibration-'+i,i);
    const values=JSON.parse(env.db.prepare('SELECT updates FROM mmr_settlements WHERE match_id=?').get('season-calibration-'+i).updates);
    assert.ok(values.every(p=>p.placement===(i<3?3:1)),String(i));
  }
  const stats=env.db.prepare('SELECT mmr_games,mmr_season_wins,mmr_season_losses FROM players').all();
  assert.ok(stats.every(p=>p.mmr_games===4&&p.mmr_season_wins===1&&p.mmr_season_losses===3));
  const before=ratings(env);await rebuildPools(env.DB,{now:DEC1+3600000,actor:null,game:'global'});
  assert.deepEqual(ratings(env),before);
  assert.deepEqual(env.db.prepare('SELECT mmr_games,mmr_season_wins,mmr_season_losses FROM players').all(),stats);
  // A recovered old result must not leak into the new season's records.
  setClock(DEC1-1000);await ladderGame(env,'season-prior-recovered',0);
  assert.deepEqual(env.db.prepare('SELECT mmr_games,mmr_season_wins,mmr_season_losses FROM players').all(),stats);
});

test('a lobby packet refreshes at the boundary while its result ticket remains valid for the normal reporting window',async t=>{
  const {env,setClock}=await seasonEnvironment(t);
  await seasonZero(env,setClock);
  env.db.exec("INSERT OR REPLACE INTO ranked_maps(name,versions,session) VALUES('Survival Chaos Reforged 1.59a Ranked','1.59a','mmr')");
  t.mock.timers.enable({apis:['Date'],now:DEC1-600000});
  const body={match_id:'season-packet-before',map_name:'Survival Chaos Reforged 1.59a Ranked',map_version:'1.59a',packet_version:4,players:tags.map((battletag,slot)=>({slot,battletag}))};
  const r=await send(env,'/v1/ladder/sessions',body);assert.equal(r.status,201,await r.clone().text());const old=await r.json();
  assert.equal(old.expires_at-3600,DEC1/1000,'the installed bot uses a one-hour preparation margin');
  assert.equal(old.rating_season,0);
  const stored=env.db.prepare('SELECT expires_at FROM ladder_sessions WHERE ticket=?').get(old.ticket);
  assert.ok(stored.expires_at>DEC1/1000+3600,'receipts of games already running do not expire at midnight');
  t.mock.timers.setTime(DEC1);
  const fresh=await send(env,'/v1/ladder/sessions',{...body,match_id:'season-packet-after'});
  assert.equal(fresh.status,201,await fresh.clone().text());const next=await fresh.json();
  assert.equal(next.rating_season,1);assert.ok(next.players.every(p=>p.mmr===1500&&p.mmr_games===0&&p.wins===0&&p.losses===0));
});

test('a December W3Champions result continues its old rating, placement progress and records through a rebuild',async t=>{
  const {env,setClock}=await seasonEnvironment(t);
  await seasonZero(env,setClock);
  const november=ratings(env);
  const oldRecords=env.db.prepare('SELECT w3c_wins,w3c_losses FROM players ORDER BY battletag').all();
  await advanceSeason(env.DB,DEC1);
  setClock(DEC1+60000);
  const g={...w3cMatch(101,100,1),startTime:new Date(DEC1+1000).toISOString(),endTime:new Date(DEC1+60000).toISOString(),durationInSeconds:59};
  await importW3Champions(env.DB,async()=>Response.json({matches:[g],count:1}),DEC1+3600000);
  await settle(env);
  const columns='mmr,mmr_games,mmr_season_wins,mmr_season_losses,w3c_mmr,w3c_mmr_games,w3c_mmr_season,w3c_wins,w3c_losses,w3c_season_wins,w3c_season_losses';
  const read=()=>env.db.prepare('SELECT '+columns+' FROM players ORDER BY battletag').all();
  const before=read();assert.ok(before.every(p=>p.mmr===1500&&p.mmr_games===0&&p.mmr_season_wins===0&&p.mmr_season_losses===0));
  assert.ok(before.every((p,i)=>p.w3c_mmr_games===4&&p.w3c_mmr_season===0&&
    p.w3c_wins===oldRecords[i].w3c_wins+(i===1?1:0)&&p.w3c_losses===oldRecords[i].w3c_losses+(i===1?0:1)));
  const match=env.db.prepare('SELECT match_id FROM w3c_imports WHERE w3c_id=?').get(g.id).match_id;
  assert.equal(env.db.prepare('SELECT season FROM mmr_match_season WHERE match_id=?').get(match).season,0);
  const events=env.db.prepare('SELECT p.battletag,e.mmr_before,e.games_before FROM mmr_events e JOIN players p ON p.id=e.player_id WHERE e.match_id=?').all(match);
  assert.ok(events.every(e=>e.mmr_before===november[e.battletag].w3c_mmr&&e.games_before===3));
  const updates=JSON.parse(env.db.prepare('SELECT updates FROM mmr_settlements WHERE match_id=?').get(match).updates);
  assert.ok(updates.every(p=>p.placement===3),'W3Champions fourth career game retains its original calibration multiplier');
  await rebuildPools(env.DB,{now:DEC1+7200000,actor:null,game:'global'});assert.deepEqual(read(),before);
  const r=await worker.fetch(request('/v1/players?battletag=Beta%231234'),env);assert.equal(r.status,200);const p=await r.json();
  assert.deepEqual([p.wins,p.losses,p.w3c.wins,p.w3c.losses],[0,0,oldRecords[1].w3c_wins+1,oldRecords[1].w3c_losses]);
  const plan=planRebuild(env.db,{cutoff:'2026-12-01 03:00:00'});env.db.exec(plan.sql);
  assert.deepEqual(read(),before,'the command-line replay also keeps W3Champions continuous');
});
