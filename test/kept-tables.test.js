import test from "node:test";
import assert from "node:assert/strict";
import { environment, keptTables } from "./helpers.js";

// The tables that triggers keep (migrations/0120_rows_read.sql) have to follow any write of a game, also one the site does
// not make today: a new way of writing is then covered before anybody thinks of these tables. So here everything they are
// kept from is written, changed and taken away at random, always in the same order, and compared after every write.
const many = ["g00000000000000a", "g00000000000000b", "g00000000000000c", "match-a", "match-b", "match-c", "match-d"], lobbies = ["lobby-a", "lobby-b", "lobby-c"];
const ticket = (id) => String(many.indexOf(id)).padStart(15, "0");
async function writes(t, seed, count) {
  const e = await environment(t), { db } = e;
  const any = (...list) => { seed = Math.imul(seed ^ seed >>> 15, 2246822507) + 0x9e3779b9 >>> 0; return list[((seed ^ seed >>> 13) >>> 0) % list.length]; };
  const id = () => any(...many), custom = () => any(...many.slice(0, 3)), lobby = () => any(...lobbies), player = () => any("p0", "p1", "p2", "p3"), slot = () => any(0, 1, 2, 3), day = () => any(19, 20, 21, 22);
  const sql = () => `2026-11-${day()} ${any("00", "09", "23")}:59:0${slot()}`, iso = () => `2026-11-${day()}T${any("00:00:00Z", "10:30:00.000Z", "23:59:59.999Z")}`, ms = () => any(null, Date.parse(iso()), Date.parse(iso()));
  const map = () => any("Survival Chaos Reborn", "Survival Chaos Reborn", "Another map", ""), status = () => any("pending", "validated", "disputed", "void"), decided = () => any(null, 1794851999999, 1794852000000, 1794852000000, 1794852000000), region = () => any(null, "eu", "us", "kr");
  const ways = [
    ...Array(3).fill(() => ["INSERT INTO matches(id,map_version,map_name,status,created_at,ranked) VALUES(?,'1',?,?,?,?)", id(), map(), status(), sql(), any(1, 1, 1, 0)]),
    ...Array(2).fill(() => ["UPDATE matches SET status=? WHERE id=?", status(), id()]),
    () => ["UPDATE matches SET ranked=?,created_at=? WHERE id=?", any(0, 1), sql(), id()],
    () => ["UPDATE matches SET status=?", status()],
    () => ["DELETE FROM matches WHERE id=?", id()],
    ...Array(2).fill(() => ["INSERT INTO match_players(match_id,player_id,slot) VALUES(?,?,?)", id(), player(), slot()]),
    ...Array(2).fill(() => ["INSERT INTO reports(match_id,player_id,result) SELECT match_id,player_id,'LOSS' FROM match_players WHERE match_id=? LIMIT 1", id()]),
    () => ["DELETE FROM reports WHERE match_id=?", id()],
    ...Array(2).fill(() => { const of = id(); return ["INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at) VALUES(?,?,'{}',0)", of, ticket(of)]; }),
    ...Array(3).fill(() => ["INSERT INTO ladder_receipts(ticket,slot,event,received_at) VALUES(?,?,?,?)", ticket(id()), slot(), any("s", "s", "l"), sql()]),
    () => ["UPDATE OR IGNORE ladder_receipts SET ticket=?,event=?,received_at=? WHERE ticket=?", ticket(id()), any("s", "l"), sql(), ticket(id())],
    ...Array(2).fill(() => ["DELETE FROM ladder_receipts WHERE ticket=? AND slot<?", ticket(id()), any(2, 4)]),
    ...Array(2).fill(() => ["INSERT INTO w3c_imports(w3c_id,match_id,number,started_at,ended_at,imported_at) VALUES(?,?,?,?,'',0)", any("a", "b", "c").repeat(24), id(), any(1, 2, 3, 4), iso()]),
    () => ["UPDATE OR IGNORE w3c_imports SET match_id=?,started_at=? WHERE match_id=?", id(), iso(), id()],
    () => ["DELETE FROM w3c_imports WHERE match_id=?", id()],
    ...Array(2).fill(() => ["INSERT INTO custom_games(id,collector_id,status,created_at,first_valid_at,decided_at,fingerprint,source) VALUES(?,'test',?,?,?,?,'f',?)", custom(), any("admitted", "admitted", "collecting"), Date.parse(iso()), ms(), decided(), any("custom", "custom", "custom", "w3c")]),
    () => ["UPDATE custom_games SET status=?,first_valid_at=? WHERE id=?", any("admitted", "refused"), ms(), custom()],
    () => ["UPDATE custom_games SET source=?,decided_at=? WHERE id=?", any("custom", "w3c"), decided(), custom()],
    () => ["DELETE FROM custom_games WHERE id=?", custom()],
    ...Array(2).fill(() => ["INSERT INTO bot_games(id,bot_id,game_name,map_name,started_at,is_test,payload_hash,ladder_match_id) VALUES(?,'bot','L',?,?,?,?,?)", lobby(), map(), iso(), any(0, 0, 0, 1), "a".repeat(64), any(null, id())]),
    ...Array(2).fill(() => ["UPDATE OR IGNORE bot_games SET ladder_match_id=? WHERE id=?", any(null, id(), id()), lobby()]),
    () => ["UPDATE bot_games SET map_name=?,started_at=?,is_test=? WHERE id=?", map(), iso(), any(0, 0, 1), lobby()],
    () => ["DELETE FROM bot_games WHERE id=?", lobby()],
    ...Array(3).fill(() => ["INSERT INTO bot_game_players(game_id,player_id,slot,display_name,role,battle_net_region) VALUES(?,?,?,'P',?,?)", lobby(), player(), slot(), any("player", "player", "observer"), region()]),
    () => ["UPDATE OR IGNORE bot_game_players SET player_id=?,role=?,battle_net_region=? WHERE game_id=? AND player_id=?", player(), any("player", "observer"), region(), lobby(), player()],
    () => ["DELETE FROM bot_game_players WHERE game_id=?", lobby()],
    ...Array(3).fill(() => ["INSERT INTO mmr_settlements(match_id,model,source,updates) VALUES(?,'winner-pair-v3','pregame','[1,2,3,4]')", id()]),
    () => ["DELETE FROM mmr_settlements WHERE match_id<?", any("h", "z")],
  ];
  db.exec("INSERT INTO bots(id,name,collector_id) VALUES('bot','Bot','test'); INSERT INTO players(id,battletag) VALUES('p0','A#1'),('p1','B#1'),('p2','C#1'),('p3','D#1')");
  // The ledger's own triggers take whole games with a result only; here a settlement is just a row.
  for (const { name } of db.prepare("SELECT name FROM sqlite_schema WHERE type='trigger' AND tbl_name='mmr_settlements' AND name NOT LIKE 'mmr_queue_%'").all()) db.exec("DROP TRIGGER " + name);
  let changed = 0;
  for (let n = 0; n < count; n++) {
    const [statement, ...values] = any(...ways)();
    // What the games' own tables do not take (a second row of an id, a row that points at nothing) is no write.
    try { if (!db.prepare(statement).run(...values).changes) continue; } catch (error) {
      assert.match(error.message, /^(UNIQUE|FOREIGN KEY|CHECK) constraint failed(?!.*(mmr_queue|history_|player_regions))/, statement);
      continue;
    }
    changed++;
    try { keptTables(db); } catch (error) { error.message = `after ${statement} ${JSON.stringify(values)}: ${error.message}`; throw error; }
  }
  return changed;
}

for (const seed of [1, 2, 3])
  test("the kept tables follow every write of a game, whatever it is: random writes, " + seed, async (t) => {
    assert.ok(await writes(t, seed, 1200) > 450);
  });
