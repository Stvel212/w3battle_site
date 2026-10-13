import test from "node:test";
import assert from "node:assert/strict";
import { syncCanaryHistory } from "../src/canary-history.js";
import { digest } from "../src/http.js";
import worker from "../src/worker.js";
import { environment, request } from "./helpers.js";

const receiver = "history-test", token = "c".repeat(25), native = "n".repeat(25);
const auth = "history_test_secret_123456", reader = "b".repeat(64), hook = "a".repeat(64);
const payload = "1-6119153-0-1-7-979148";
const hit = (n = 0, value = payload) => ({
  token_type: "dns", input_channel: "DNS", time_of_hit: 1791899812.125 + n,
  src_data: value === null ? null : { generic_data: value }, src_ip: "192.0.2.1",
});
const body = (hits) => ({
  canarydrop: { canarytoken: { _value: token }, auth }, history: { token_type: "dns", hits },
});
const noop = async () => {};
async function setup(t, configured = true) {
  const env = await environment(t);
  env.db.prepare("INSERT INTO canary_receivers VALUES(?,?,?,?)")
    .run(receiver, await digest(hook), await digest(reader), "2099-01-01 00:00:00");
  env.db.prepare("INSERT INTO canary_tokens(token,receiver_id,lane,history_auth) VALUES(?,?,?,?)")
    .run(token, receiver, "control", configured ? auth : null);
  env.db.prepare("INSERT INTO canary_tokens(token,receiver_id,lane) VALUES(?,?,?)").run(native, receiver, "native");
  return env;
}
const rows = (e) => e.db.prepare("SELECT * FROM canary_receipts ORDER BY id").all();
const status = (e) => e.db.prepare("SELECT history_status FROM canary_tokens WHERE token=?").get(token).history_status;
const resetCooldown = (e) => e.db.prepare("UPDATE canary_tokens SET history_next_sync_after=0").run();
async function register(e, data, ctx) {
  const req = request("/v1/canarytokens/tokens", "POST", data);
  req.headers.set("Authorization", "Bearer " + reader);
  return worker.fetch(req, e, ctx);
}

test("a late DNS payload is retrieved exactly, labeled as history and isolated from the native lane", async (t) => {
  const e = await setup(t), delays = [], calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, options });
    return Response.json(body(calls.length === 1 ? [hit(0, null)] : [hit(0, null), hit(1)]));
  };
  await syncCanaryHistory(e.DB, receiver, token, { fetcher, sleep: async (ms) => delays.push(ms) });
  assert.deepEqual(delays, [1000, 7000]);
  assert.equal(calls.length, 2);
  const url = new URL(calls[0].url);
  assert.equal(url.origin, "https://canarytokens.org");
  assert.equal(url.searchParams.get("token"), token);
  assert.equal(url.searchParams.get("auth"), auth);
  assert.equal(calls[0].options.redirect, "manual");
  assert.ok(calls[0].options.signal instanceof AbortSignal);
  const receipts = rows(e);
  assert.equal(receipts.length, 1);
  assert.equal(receipts[0].generic_data, payload);
  assert.equal(receipts[0].receipt_source, "canary_history");
  assert.equal(receipts[0].lane, "control");
  assert.equal(receipts[0].reported_at, new Date(hit(1).time_of_hit * 1000).toISOString());
  assert.doesNotMatch(JSON.stringify(receipts), /history_test_secret|192\.0\.2/);
  assert.equal(status(e), "ok");
  for (const table of ["matches", "players", "bot_games"])
    assert.equal(e.db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n, 0);
});

test("concurrent notifications share one job; repeated history is deduplicated across jobs", async (t) => {
  const e = await setup(t);
  let calls = 0;
  const options = { sleep: noop, fetcher: async () => { calls++; return Response.json(body([hit(), hit()])); } };
  await Promise.all(Array.from({ length: 8 }, () => syncCanaryHistory(e.DB, receiver, token, options)));
  assert.equal(calls, 2);
  assert.equal(rows(e).length, 1);
  resetCooldown(e);
  await syncCanaryHistory(e.DB, receiver, token, options);
  assert.equal(calls, 4);
  assert.equal(rows(e).length, 1);
});

test("unconfigured, foreign and expired tokens never fetch history", async (t) => {
  const e = await setup(t, false);
  let calls = 0;
  const options = { sleep: noop, fetcher: async () => { calls++; throw new Error("unexpected"); } };
  await syncCanaryHistory(e.DB, receiver, token, options);
  await syncCanaryHistory(e.DB, "different", token, options);
  e.db.prepare("UPDATE canary_tokens SET history_auth=? WHERE token=?").run(auth, token);
  e.db.prepare("UPDATE canary_receivers SET expires_at='2000-01-01 00:00:00'").run();
  await syncCanaryHistory(e.DB, receiver, token, options);
  assert.equal(calls, 0);
});

test("provider failures and invalid envelopes fail closed without leaking secrets", async (t) => {
  const e = await setup(t);
  for (const makeResponse of [
    () => Response.json({ ...body([hit()]), canarydrop: { canarytoken: { _value: native } } }),
    () => Response.json({ ...body([hit()]), history: { token_type: "web", hits: [hit()] } }),
    () => new Response("x".repeat(262145)),
    () => new Response("invalid json"),
    () => new Response("private-provider-error", { status: 403 }),
    () => new Response(JSON.stringify(body([hit()])), { status: 302, headers: { Location: "https://example.invalid/" } }),
    () => { throw new Error("private-fetch-error"); },
  ]) {
    resetCooldown(e);
    await syncCanaryHistory(e.DB, receiver, token, { sleep: noop, fetcher: async () => makeResponse() });
    assert.equal(status(e), "error");
    assert.equal(rows(e).length, 0);
  }
});

test("malformed and non-synthetic hits are skipped while a valid sibling is imported", async (t) => {
  const e = await setup(t);
  const hits = [null, {}, hit(1, null), hit(2, "private text"),
    { ...hit(3), time_of_hit: 1e300 }, { ...hit(4), input_channel: "HTTP" }, hit(5)];
  await syncCanaryHistory(e.DB, receiver, token, { sleep: noop, fetcher: async () => Response.json(body(hits)) });
  assert.equal(status(e), "ok");
  assert.equal(rows(e).length, 1);
  assert.equal(rows(e)[0].reported_at, new Date(hit(5).time_of_hit * 1000).toISOString());
});

test("large valid histories bound writes, retain newest hits and report partial import", async (t) => {
  const e = await setup(t);
  const options = { sleep: noop, fetcher: async () => Response.json(body(Array.from({ length: 20 }, (_, i) => hit(i)))) };
  await syncCanaryHistory(e.DB, receiver, token, options);
  assert.equal(rows(e).length, 16);
  assert.equal(rows(e)[0].reported_at, new Date(hit(19).time_of_hit * 1000).toISOString());
  assert.equal(status(e), "partial");
  resetCooldown(e);
  await syncCanaryHistory(e.DB, receiver, token, options);
  assert.equal(rows(e).length, 20);
  assert.equal(status(e), "ok");
});

test("history authentication registration stays private and immutable", async (t) => {
  const e = await setup(t, false);
  const data = { token, lane: "control", history_auth: auth };
  for (let i = 0; i < 2; i++) {
    const response = await register(e, data);
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { token, lane: "control" });
  }
  assert.equal((await register(e, { ...data, history_auth: "different_secret_12345" })).status, 409);
  assert.equal((await register(e, { ...data, history_auth: "bad" })).status, 422);
  assert.equal((await register(e, { ...data, lane: "native" })).status, 409);
  const req = request("/v1/canarytokens/events");
  req.headers.set("Authorization", "Bearer " + reader);
  const result = await (await worker.fetch(req, e)).json();
  assert.doesNotMatch(JSON.stringify(result), /history_test_secret|history_auth/);
  assert.deepEqual(result.history_sync.map((x) => [x.lane, x.enabled, x.status]), [
    ["control", 1, "pending"], ["native", 0, "not_configured"],
  ]);
});

test("a DNS webhook passes its background work to the Worker context", async (t) => {
  const e = await setup(t, false), pending = [];
  const ctx = { waitUntil: (promise) => pending.push(promise) };
  const notification = { channel: "DNS", token_type: "dns", token, time: "2026-10-13 13:00:00 (UTC)" };
  const response = await worker.fetch(request("/v1/canarytokens/webhook/" + hook, "POST", notification), e, ctx);
  assert.equal(response.status, 200);
  assert.equal(pending.length, 1);
  await Promise.all(pending);
  assert.equal(rows(e)[0].receipt_source, "webhook");
  assert.equal(rows(e)[0].generic_data, null);
});

function instrumentDatabase(db, before) {
  function prepare(sql, statement = db.prepare(sql)) {
    return {
      ...statement,
      bind: (...values) => prepare(sql, statement.bind(...values)),
      first: async () => { before(sql); return statement.first(); },
      all: async () => { before(sql); return statement.all(); },
    };
  }
  return { prepare, batch: async (statements) => { before("batch"); return db.batch(statements); } };
}

test("slow database calls consume the time budget and leave a partial result before the Worker deadline", async (t) => {
  const e = await setup(t);
  let elapsed = 0;
  const db = instrumentDatabase(e.DB, () => { elapsed += 750; });
  await syncCanaryHistory(db, receiver, token, {
    now: () => elapsed,
    sleep: async (ms) => { elapsed += ms; },
    fetcher: async () => {
      elapsed += 3900;
      return Response.json(body(Array.from({ length: 20 }, (_, i) => hit(i))));
    },
  });
  assert.ok(elapsed < 30000, `simulated duration ${elapsed}ms`);
  assert.equal(status(e), "partial");
  assert.ok(rows(e).length > 0 && rows(e).length < 16);
});

test("a committed insert followed by a failed receipt read still consumes the write budget", async (t) => {
  const e = await setup(t);
  let failed = false;
  const db = instrumentDatabase(e.DB, (sql) => {
    if (!failed && sql.startsWith("SELECT id,kind,lane,generic_data")) {
      failed = true;
      throw new Error("injected failure after insert committed");
    }
  });
  await syncCanaryHistory(db, receiver, token, {
    sleep: noop,
    fetcher: async () => Response.json(body(Array.from({ length: 20 }, (_, i) => hit(i)))),
  });
  assert.equal(failed, true);
  assert.equal(rows(e).length, 16);
  assert.equal(status(e), "partial");
});

test("budget exhaustion during the last receipt or status write still marks the skipped second pass partial", async (t) => {
  for (const count of [9, 8]) {
    const e = await setup(t);
    let elapsed = 0, fetches = 0;
    const db = instrumentDatabase(e.DB, (sql) => {
      elapsed += count === 8 && sql === "batch" && rows(e).length === 8 ? 2000 : 750;
    });
    await syncCanaryHistory(db, receiver, token, {
      now: () => elapsed,
      sleep: async (ms) => { elapsed += ms; },
      fetcher: async () => {
        elapsed += 3900;
        fetches++;
        return Response.json(body(Array.from({ length: count }, (_, i) => hit(i))));
      },
    });
    assert.equal(rows(e).length, count);
    assert.equal(fetches, 1);
    assert.ok(elapsed < 30000);
    assert.equal(status(e), "partial");
  }
});
