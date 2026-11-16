import test from "node:test";
import assert from "node:assert/strict";
import { fillReplayStatistics, replayStatistics } from "../src/w3c-replay.js";
import { matchView } from "../src/reporting.js";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

const hour = 3600000, w3c = "6afa399429a47ff1bf4c3559";
const started = Date.parse("2026-11-15T22:15:17.535Z"), ended = Date.parse("2026-11-15T23:00:36.259Z");
const tags = ["Apslay#2139", "bassline#21127", "Kingsslayer#2830", "Snorlii#2448"];
// W3Champions' list: ranks 0..3, Apslay won.
const game = { id: w3c, startedMs: started, endedMs: ended,
  players: tags.map((battletag, i) => ({ battletag, won: i === 0, rank: [0, 2, 1, 3][i] })) };
// Game #2779's replay as src/w3g.js reads it: the map's W3MMD words, FLO watching in slot 23.
const replay = (players = [tags[1], tags[2], tags[0], tags[3]]) => ({
  players: [...players.map((battletag, slot) => ({ slot, battletag, observer: false })), { slot: 23, battletag: null, observer: true }],
  mmd: ["init version 1 1", "Event reroll 1 Draconid Orc", "VarP 1 rerolls = 1",
    'VarP 0 bonus1 = "nmrf"', 'VarP 1 bonus1 = "ncb2"', 'VarP 2 bonus1 = "hgtw"', 'VarP 3 bonus1 = "h035"',
    'VarP 1 bonus2 = "ncb0"', 'VarP 3 bonus2 = "nttt"', 'VarP 0 bonus2 = "nef0"', 'VarP 2 bonus2 = "nef0"',
    "VarP 2 item3 = A105", "VarP 1 item3 = A068", "VarP 3 item3 = A042", "VarP 0 item3 = A0B0",
    "FlagP 0 loser", "VarP 2 item2 = A0MM", "FlagP 2 winner"] });

async function seeded(t) {
  const e = await environment(t);
  // The import seated the players by BattleTag; the replay has them in other slots.
  e.db.exec(`INSERT INTO matches(id,map_version,map_name,ranked) VALUES('w1','1.59b','Survival Chaos Reborn',1);
    INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at)
      VALUES('${w3c}','w1',1,'2026-11-15T22:15:17.535Z','2026-11-15T23:00:36.259Z',0);
    INSERT INTO players(id,battletag) VALUES('a','${tags[0]}'),('b','${tags[1]}'),('c','${tags[2]}'),('d','${tags[3]}');
    INSERT INTO match_players(match_id,player_id,slot,game_name) VALUES('w1','a',0,'x'),('w1','b',1,'x'),('w1','c',2,'x'),('w1','d',3,'x');`);
  return e;
}

test("a W3Champions game without the map's card five hours on takes its statistics from the replay", async (t) => {
  const e = await seeded(t), asked = [];
  const fetcher = async (url, init) => (asked.push([url, init.headers["User-Agent"]]), new Response(new Uint8Array(4)));
  await fillReplayStatistics(e.DB, [game], fetcher, ended + 4 * hour, async () => replay());
  assert.equal(asked.length, 0, "not before five hours");
  await fillReplayStatistics(e.DB, [game], fetcher, ended + 5 * hour, async () => replay());
  assert.deepEqual(asked, [["https://website-backend.w3champions.com/api/replays/" + w3c, "w3battle-site"]]);
  const gap = e.db.prepare("SELECT reason,attempts,outcome FROM w3c_gaps").get();
  assert.deepEqual({ ...gap }, { reason: "no_declaration", attempts: 1, outcome: "replay" });
  const st = (await matchView(e.DB, "w1")).statistics;
  assert.equal(st.source, "w3c_replay");
  assert.equal(st.winner_slot, 0);
  assert.deepEqual(st.players.map((p) => [p.slot, p.race, p.place, p.aura, p.ultimate]),
    [[0, "A196", 1, "A104", "A0OD"], [1, "A19E", 3, "A0AY", null], [2, "A197", 2, "A04A", null], [3, "A193", 4, "A09T", null]]);
  assert.deepEqual([st.players[2].bonus, st.players[2].initial_race, st.players[2].reroll_races], [["ncb2", "ncb0"], "A192", ["A197"]]);
  const day = await (await worker.fetch(request("/exports/daily/2026-11-15.json"), e)).json();
  assert.equal(day.matches[0].statistics.source, "w3c_replay", "the daily export shows them too");
  await fillReplayStatistics(e.DB, [game], fetcher, ended + 7 * hour, async () => replay());
  assert.equal(asked.length, 1, "a game with statistics is not asked again");
});

test("a replay of another roster is logged and tried again an hour later, a refusal waits uncounted", async (t) => {
  const e = await seeded(t);
  const ok = async () => new Response(new Uint8Array(4)), at = ended + 5 * hour;
  await fillReplayStatistics(e.DB, [game], async () => new Response("slow", { status: 429 }), at, async () => replay());
  assert.equal(e.db.prepare("SELECT attempts FROM w3c_gaps").get().attempts, 0);
  await fillReplayStatistics(e.DB, [game], ok, at, async () => replay([tags[1], tags[2], "Other#1", tags[3]]));
  assert.deepEqual({ ...e.db.prepare("SELECT attempts,outcome,payload FROM w3c_gaps").get() }, { attempts: 1, outcome: "replay_roster", payload: null });
  await fillReplayStatistics(e.DB, [game], ok, at + 10 * 60000, async () => replay());
  assert.equal(e.db.prepare("SELECT attempts FROM w3c_gaps").get().attempts, 1, "an hour between tries");
  await fillReplayStatistics(e.DB, [game], ok, at + hour, async () => replay());
  assert.equal(e.db.prepare("SELECT outcome FROM w3c_gaps").get().outcome, "replay");
});

test("a race the replay does not tell, or a winner W3Champions does not list, gives nothing", () => {
  const seats = new Map(tags.map((t, i) => [t.toLowerCase(), i]));
  const bare = replay(), lost = replay();
  bare.mmd = bare.mmd.filter((l) => !/bonus1 = "nmrf"/.test(l));
  lost.mmd = lost.mmd.map((l) => l.replace("FlagP 2 winner", "FlagP 3 winner"));
  assert.deepEqual(replayStatistics(bare, seats, game), { error: "replay_race" });
  assert.deepEqual(replayStatistics(lost, seats, game), { error: "replay_winner" });
});
