import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { settleMmr } from "../src/mmr.js";
import { ballot, environment, registration, request, send } from "./helpers.js";

// Counts how often the search for an unrated match (it walks every validated match) is run.
function searches(e) {
  const prepare = e.DB.prepare;
  let n = 0;
  e.DB.prepare = (sql) => { if (/NOT EXISTS\(SELECT 1 FROM mmr_settlements/.test(sql) && !/^\s*INSERT/.test(sql)) n++; return prepare(sql); };
  return { taken: () => { const was = n; n = 0; return was; } };
}

test("reads search for unrated matches once per export revision", async (t) => {
  const e = await environment(t), count = searches(e);
  const read = async () => assert.equal((await worker.fetch(request("/v1/summary"), e)).status, 200);
  await read();
  assert.equal(count.taken(), 1);
  await read(); await read();
  assert.equal(count.taken(), 0, "nothing was written since the search that found nothing");
  // Any write to the tables the ratings are settled from moves the revision: the next read searches again.
  e.db.exec("INSERT INTO matches(id,map_version,ranked) VALUES('later','1.59a',1)");
  await read();
  assert.equal(count.taken(), 1);
  await read();
  assert.equal(count.taken(), 0);
});

test("a game validated by its reports is rated, and the reads after it search once more and then rest", async (t) => {
  const e = await environment(t), count = searches(e);
  const top = async () => (await (await worker.fetch(request("/v1/players?battletag=Alpha%231234"), e)).json()).mmr_games;
  await worker.fetch(request("/v1/summary"), e);
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 4; slot++) await send(e, "/v1/reports", ballot(slot));
  count.taken();
  assert.equal(await top(), 1, "the winner's game is counted in the rating");
  assert.ok(count.taken() <= 1);
  await top();
  assert.equal(count.taken(), 0);
});

test("a match opened from the history searches for unrated matches only after a write", async (t) => {
  const e = await environment(t), count = searches(e), match = registration();
  await send(e, "/v1/matches", match);
  const open = async () => assert.equal((await worker.fetch(request("/v1/matches/" + match.match_id), e)).status, 200);
  await open();
  count.taken();
  await open(); await open();
  assert.equal(count.taken(), 0);
  e.db.exec("INSERT INTO matches(id,map_version,ranked) VALUES('later','1.59a',1)");
  await open();
  assert.equal(count.taken(), 1);
});

test("a caller that keeps no record of the revision searches every time", async (t) => {
  const e = await environment(t), count = searches(e);
  await settleMmr(e.DB);
  await settleMmr(e.DB);
  assert.equal(count.taken(), 2);
  const seen = {};
  await settleMmr(e.DB, seen);
  await settleMmr(e.DB, seen);
  assert.equal(count.taken(), 1);
});
