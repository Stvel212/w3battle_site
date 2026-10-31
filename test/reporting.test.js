import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import {
  environment,
  request,
  send,
  registration,
  ballot,
  scores,
  token,
} from "./helpers.js";

test("four concordant MMD reports update records atomically; retries never count twice", async (t) => {
  const e = await environment(t);
  assert.equal((await send(e, "/v1/matches", registration())).status, 201);
  assert.equal((await send(e, "/v1/matches", registration())).status, 200);
  for (const slot of [2, 0, 3]) {
    const r = await send(e, "/v1/reports", ballot(slot));
    assert.equal(r.status, 201);
    assert.equal((await r.json()).match.status, "pending");
  }
  assert.ok(scores(e).every((p) => p.rating === 1000 && !p.wins && !p.losses));
  const final = await send(e, "/v1/reports", ballot(1));
  assert.equal(final.status, 201);
  assert.equal((await final.json()).match.status, "validated");
  assert.deepEqual(
    scores(e).map((p) => [p.rating, p.wins, p.losses]),
    [
      [1000, 1, 0],
      [1000, 0, 1],
      [1000, 0, 1],
      [1000, 0, 1],
    ],
  );
  const retries = await Promise.all(
    Array.from({ length: 16 }, (_, i) => send(e, "/v1/reports", ballot(i % 4))),
  );
  assert.ok(retries.every((r) => r.status === 200));
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM rating_events").get().n, 0);
  assert.equal(
    scores(e).reduce((total, p) => total + p.rating, 0),
    4000,
  );
  assert.deepEqual(
    await (await worker.fetch(request("/v1/summary"), e)).json(),
    { ranked_players: 0, w3c_ranked_players: 0, validated_matches: 1, pending_matches: 0 },
  );
});
test("simultaneous registration and submissions deduplicate at the database boundary", async (t) => {
  const e = await environment(t);
  const create = await Promise.all(
    Array.from({ length: 4 }, () => send(e, "/v1/matches", registration())),
  );
  assert.deepEqual(create.map((r) => r.status).sort(), [200, 200, 200, 201]);
  const requests = await Promise.all(
    Array.from({ length: 16 }, (_, i) => send(e, "/v1/reports", ballot(i % 4))),
  );
  assert.equal(requests.filter((r) => r.status === 201).length, 4);
  assert.equal(requests.filter((r) => r.status === 200).length, 12);
  assert.equal(e.db.prepare("SELECT SUM(wins) n FROM players").get().n, 1);
});
test("a loser report sent before leaving combines with the remaining final reports", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  const early = { ...ballot(3), messages: ["FlagP 3 loser"] };
  assert.equal((await send(e, "/v1/reports", early)).status, 201);
  for (const slot of [0, 1, 2])
    assert.equal((await send(e, "/v1/reports", ballot(slot))).status, 201);
  assert.equal(
    e.db.prepare("SELECT status FROM matches").get().status,
    "validated",
  );
  assert.equal((await send(e, "/v1/reports", early)).status, 200);
});
test("remake, practice, draw and four own-loss reports never change the ladder", async (t) => {
  for (const kind of ["remake", "practice", "draw", "own-loss"]) {
    const e = await environment(t);
    await send(e, "/v1/matches", registration());
    const messages =
      kind === "remake"
        ? [0, 1, 2, 3].map((n) => "FlagP " + n + " loser")
        : kind === "practice"
          ? ["FlagP 0 practicing"]
          : ["FlagP 0 drawer"];
    if (kind === "own-loss")
      for (let slot = 0; slot < 4; slot++)
        await send(e, "/v1/reports", {
          ...ballot(slot),
          messages: ["FlagP " + slot + " loser"],
        });
    else
      assert.equal(
        (await send(e, "/v1/reports", { ...ballot(0), messages })).status,
        201,
      );
    assert.equal(
      e.db.prepare("SELECT status FROM matches").get().status,
      "void",
    );
    assert.ok(
      scores(e).every((p) => p.rating === 1000 && p.wins + p.losses === 0),
    );
    assert.equal(
      e.db.prepare("SELECT COUNT(*) n FROM rating_events").get().n,
      0,
    );
  }
});
test("contradictory reports dispute a pending match; changed retries cannot overwrite it", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  await send(e, "/v1/reports", ballot(0));
  assert.equal(
    (await send(e, "/v1/reports", ballot(1, undefined, 1))).status,
    201,
  );
  assert.equal(
    e.db.prepare("SELECT status FROM matches").get().status,
    "disputed",
  );
  assert.equal((await send(e, "/v1/reports", ballot(2))).status, 409);
  assert.ok(scores(e).every((p) => p.rating === 1000));
  const e2 = await environment(t);
  await send(e2, "/v1/matches", registration());
  await send(e2, "/v1/reports", ballot(0));
  assert.equal(
    (await send(e2, "/v1/reports", ballot(0, undefined, 1))).status,
    409,
  );
  assert.equal(
    e2.db.prepare("SELECT status FROM matches").get().status,
    "disputed",
  );
});
test("finalized match is immutable when a later report disagrees", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 4; slot++)
    await send(e, "/v1/reports", ballot(slot));
  const before = scores(e);
  assert.equal(
    (await send(e, "/v1/reports", ballot(0, undefined, 1))).status,
    409,
  );
  assert.deepEqual(scores(e), before);
  assert.equal(
    e.db.prepare("SELECT status FROM matches").get().status,
    "validated",
  );
  assert.equal(
    e.db.prepare("SELECT COUNT(*) n FROM report_conflicts").get().n,
    1,
  );
});
test("test-mode matches validate without changing scores or appearing in public history", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration(undefined, "test"));
  for (let slot = 0; slot < 4; slot++)
    await send(e, "/v1/reports", ballot(slot));
  assert.equal(
    e.db.prepare("SELECT status FROM matches").get().status,
    "validated",
  );
  assert.ok(scores(e).every((p) => p.rating === 1000));
  assert.deepEqual(
    (await (await worker.fetch(request("/v1/matches"), e)).json()).matches,
    [],
  );
  assert.notEqual(
    (await worker.fetch(request("/v1/matches/match-test-000001"), e)).status,
    200,
  );
  assert.equal(
    (await worker.fetch(request("/v1/players?battletag=Alpha%231234"), e))
      .status,
    404,
  );
  assert.equal(
    (
      await worker.fetch(
        request("/v1/matches/match-test-000001", "GET", undefined, true),
        e,
      )
    ).status,
    200,
  );
});
test("storage failure during rating finalization rolls back fourth report and every score", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  for (let slot = 0; slot < 3; slot++)
    await send(e, "/v1/reports", ballot(slot));
  e.db.exec(
    "CREATE TRIGGER fail_rating BEFORE UPDATE ON players BEGIN SELECT RAISE(ABORT,'forced_failure'); END",
  );
  const failed = await send(e, "/v1/reports", ballot(3));
  assert.equal(failed.status, 503);
  assert.equal((await failed.json()).error, "service_unavailable");
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM mmd_ballots").get().n, 3);
  assert.equal(
    e.db.prepare("SELECT status FROM matches").get().status,
    "pending",
  );
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM rating_events").get().n, 0);
  assert.ok(scores(e).every((p) => p.rating === 1000));
  e.db.exec("DROP TRIGGER fail_rating");
  assert.equal((await send(e, "/v1/reports", ballot(3))).status, 201);
  assert.equal(e.db.prepare("SELECT SUM(wins) n FROM players").get().n, 1);
});
test("registration rejects changed rosters, duplicates and malformed identity without side effects", async (t) => {
  const e = await environment(t);
  await send(e, "/v1/matches", registration());
  const changed = registration();
  changed.players[3].battletag = "Other#1234";
  assert.equal((await send(e, "/v1/matches", changed)).status, 409);
  const duplicate = registration("match-test-000002");
  duplicate.players[3] = duplicate.players[2];
  assert.equal((await send(e, "/v1/matches", duplicate)).status, 400);
  const invalid = registration("match-test-000003");
  invalid.players[0].battletag = "Unverified";
  assert.equal((await send(e, "/v1/matches", invalid)).status, 400);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM players").get().n, 4);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM matches").get().n, 1);
});
test("anonymous, revoked and other-collector credentials cannot submit game results", async (t) => {
  const e = await environment(t);
  for (const path of ["/v1/reports", "/v1/matches"])
    assert.equal(
      (await worker.fetch(request(path, "POST", {}), e)).status,
      401,
    );
  await send(e, "/v1/matches", registration());
  e.db.exec("UPDATE matches SET collector_id=NULL");
  assert.equal((await send(e, "/v1/reports", ballot(0))).status, 404);
  e.db.exec("UPDATE ingestion_keys SET enabled=0");
  assert.equal((await send(e, "/v1/matches", registration())).status, 401);
  assert.equal(e.db.prepare("SELECT COUNT(*) n FROM mmd_ballots").get().n, 0);
});
test("bounded JSON handling rejects malformed, oversized and wrong-content-type requests", async (t) => {
  const e = await environment(t);
  const headers = {
    Authorization: "Bearer " + token,
    "Content-Type": "application/json",
  };
  for (const [body, status] of [
    ["{", 400],
    ["[]", 400],
    [" ", 400],
    ["x".repeat(20000), 413],
  ]) {
    assert.equal(
      (
        await worker.fetch(
          new Request("https://w3battle.net/v1/reports", {
            method: "POST",
            headers,
            body,
          }),
          e,
        )
      ).status,
      status,
    );
  }
  assert.equal(
    (
      await worker.fetch(
        new Request("https://w3battle.net/v1/reports", {
          method: "POST",
          headers: { Authorization: "Bearer " + token },
          body: "FlagP 0 winner",
        }),
        e,
      )
    ).status,
    415,
  );
});
