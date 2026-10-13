import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/worker.js";
import { digest } from "../src/http.js";
import { environment, request, token as collectorKey } from "./helpers.js";

const hook = "a".repeat(64), reader = "b".repeat(64);
const native = "n".repeat(25), control = "c".repeat(25);
const root = "/v1/canarytokens";
const payload = "1-7794211-0-0-4-640051";
const notification = (token = control) => ({
  channel: "DNS", token_type: "dns", token,
  time: "2026-10-13 13:00:00 (UTC)",
  src_data: { generic_data: payload },
  memo: "synthetic test", src_ip: "192.0.2.1",
  manage_url: "https://example.invalid/private-management-link",
  additional_data: { src_data: { generic_data: payload }, time_hm: "13:00" },
});
const validation = () => ({ ...notification("a+test+token"), channel: "HTTP", src_data: null });
async function setup(t) {
  const env = await environment(t);
  env.db.prepare("INSERT INTO canary_receivers VALUES(?,?,?,?)")
    .run("test-experiment", await digest(hook), await digest(reader), "2099-01-01 00:00:00");
  return env;
}
function call(env, path, method = "GET", data, key) {
  const req = request(root + path, method, data);
  if (key) req.headers.set("Authorization", "Bearer " + key);
  return worker.fetch(req, env);
}
const post = (env, data, key = hook) => call(env, "/webhook/" + key, "POST", data);
async function register(env, lane, token) {
  const response = await call(env, "/tokens", "POST", { lane, token }, reader);
  assert.equal(response.status, 200);
}
const read = async (env, query = "") => (await call(env, "/events" + query, "GET", undefined, reader)).json();

test("Canary validation and DNS receipts preserve exact payload and separate lanes from ranked data", async (t) => {
  const e = await setup(t);
  await register(e, "native", native);
  await register(e, "control", control);
  assert.equal((await post(e, validation())).status, 200);
  assert.equal((await post(e, notification())).status, 200);
  assert.equal((await post(e, notification(native))).status, 200);
  const data = await read(e);
  assert.equal(data.evidence, "webhook_receipt_only");
  assert.deepEqual(data.events.map((x) => [x.kind, x.lane, x.generic_data]), [
    ["validation", "validation", null], ["dns", "control", payload], ["dns", "native", payload],
  ]);
  const row = e.db.prepare("SELECT * FROM canary_receipts WHERE lane='control'").get();
  assert.equal(row.body_hash, await digest(JSON.stringify(notification())));
  assert.doesNotMatch(JSON.stringify(data), /private-management-link|192\.0\.2|synthetic test/);
  for (const table of ["players", "matches", "bot_games"])
    assert.equal(e.db.prepare(`SELECT COUNT(*) AS n FROM ${table}`).get().n, 0);
});

test("write, read and collector credentials are isolated; bad authentication writes nothing", async (t) => {
  const e = await setup(t);
  for (const key of ["bad", reader, "c".repeat(64)])
    assert.equal((await post(e, validation(), key)).status, 401);
  for (const key of [undefined, hook, collectorKey]) {
    assert.equal((await call(e, "/events", "GET", undefined, key)).status, 401);
    assert.equal((await call(e, "/tokens", "POST", { token: control, lane: "control" }, key)).status, 401);
  }
  assert.equal(e.db.prepare("SELECT COUNT(*) AS n FROM canary_receipts").get().n, 0);
  e.db.prepare("UPDATE canary_receivers SET expires_at='2000-01-01 00:00:00'").run();
  assert.equal((await post(e, validation())).status, 401);
  assert.equal((await call(e, "/events", "GET", undefined, reader)).status, 401);
});

test("token registration is idempotent, fixed per lane and cannot mix control with native", async (t) => {
  const e = await setup(t);
  await register(e, "control", control);
  await register(e, "control", control);
  for (const data of [{ lane: "native", token: control }, { lane: "control", token: native }])
    assert.equal((await call(e, "/tokens", "POST", data, reader)).status, 409);
  assert.equal((await post(e, notification(native))).status, 403);
  const events = await read(e);
  assert.equal(events.events.length, 0);
});

test("retries deduplicate even if provider metadata changes; distinct times remain distinct", async (t) => {
  const e = await setup(t);
  await register(e, "control", control);
  const one = await (await post(e, notification())).json();
  const again = await (await post(e, { ...notification(), memo: "changed metadata" })).json();
  assert.equal(one.duplicate, false);
  assert.equal(again.duplicate, true);
  assert.equal(one.id, again.id);
  await post(e, { ...notification(), time: "2026-10-13 13:00:01 (UTC)" });
  assert.equal((await read(e)).events.length, 2);
  assert.equal((await read(e, "?after=" + one.id)).events.length, 1);
});

test("unexpected channels, non-synthetic data and malformed timestamps do not enter storage", async (t) => {
  const e = await setup(t);
  await register(e, "control", control);
  for (const patch of [
    { channel: "HTTP" }, { token_type: "web" },
    { token: [control] },
    { time: "2026-02-31 13:00:00 (UTC)" }, { time: "yesterday" },
    { src_data: null }, { src_data: { generic_data: "private information" } },
    { src_data: { generic_data: "1-7794211-0-0-86401-640051" } },
    { src_data: { generic_data: "1-7794211-0-0-04-640051" } },
    { src_data: { generic_data: payload + "\n" } },
  ]) assert.equal((await post(e, { ...notification(), ...patch })).status, 422);
  assert.equal((await read(e)).events.length, 0);
});

test("the numeric laboratory format admits the minimum match id and maximum duration", async (t) => {
  const e = await setup(t);
  await register(e, "control", control);
  const value = "1-1-1-0-86400-100000";
  const result = await post(e, { ...notification(), src_data: { generic_data: value } });
  assert.equal(result.status, 200);
  assert.equal((await result.json()).generic_data, value);
});

test("body size, media type, methods and private pagination are bounded", async (t) => {
  const e = await setup(t);
  assert.equal((await post(e, { ...validation(), memo: "x".repeat(16384) })).status, 413);
  const wrongType = new Request("https://w3ladder.net" + root + "/webhook/" + hook, { method: "POST", body: "{}" });
  assert.equal((await worker.fetch(wrongType, e)).status, 415);
  const malformed = new Request(wrongType.url, { method: "POST", headers: { "Content-Type": "application/json" }, body: "[]" });
  assert.equal((await worker.fetch(malformed, e)).status, 400);
  assert.equal((await call(e, "/webhook/" + hook)).status, 405);
  assert.equal((await call(e, "/events?after=-1", "GET", undefined, reader)).status, 400);
  const head = await call(e, "/events", "HEAD", undefined, reader);
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
  assert.equal(head.headers.get("Cache-Control"), "no-store");
  assert.equal((await call(e, "/unknown")).status, 404);
});

test("atomic capacity bound rejects new receipts while continuing to acknowledge duplicates", async (t) => {
  const e = await setup(t);
  await post(e, validation());
  const insert = e.db.prepare("INSERT INTO canary_receipts(receiver_id,event_hash,body_hash,kind,lane,token,reported_at) VALUES(?,?,?,?,?,?,?)");
  for (let i = 1; i < 1000; i++) insert.run("test-experiment", String(i).padStart(64, "0"), "0".repeat(64), "validation", "validation", "a+test+token", "fixture");
  assert.equal((await post(e, validation())).status, 200);
  assert.equal((await post(e, { ...validation(), time: "2026-10-13 14:00:00 (UTC)" })).status, 429);
  assert.equal(e.db.prepare("SELECT COUNT(*) AS n FROM canary_receipts").get().n, 1000);
});
