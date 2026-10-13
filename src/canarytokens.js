import { ApiError, digest, json, readJson } from "./http.js";
import { storeCanaryReceipt, syntheticPayload } from "./canary-receipts.js";
import { queueCanaryHistory } from "./canary-history.js";

const root = "/v1/canarytokens";
const keyPattern = /^[a-f0-9]{64}$/;
const tokenPattern = /^[a-z0-9]{20,40}$/;

async function receiverFor(db, key, purpose) {
  if (!keyPattern.test(key ?? "")) throw new ApiError(401, "unauthorized");
  // purpose is selected by this module, never by request input.
  const column = purpose === "webhook" ? "webhook_hash" : "reader_hash";
  const receiver = await db.prepare(
    `SELECT id,expires_at FROM canary_receivers WHERE ${column}=? AND expires_at>datetime('now')`,
  ).bind(await digest(key)).first();
  if (!receiver) throw new ApiError(401, "unauthorized");
  return receiver;
}

function decodedPayload(data) {
  // The generic webhook carries hit.src_data inside additional_data. Older
  // integrations may populate the top-level field; conflicting values fail closed.
  const values = [data.additional_data?.src_data?.generic_data, data.src_data?.generic_data]
    .filter((value) => value !== undefined && value !== null);
  if (!values.length) return null; // A DNS observation can contain no custom data.
  if (values.length === 2 && values[0] !== values[1])
    throw new ApiError(422, "conflicting_generic_data");
  return syntheticPayload(values[0]);
}

const withPayloadStatus = (receipt) => ({
  ...receipt,
  payload_status: receipt.kind === "validation" ? "validation" : receipt.generic_data === null ? "absent" : "synthetic",
});

function reportedTime(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2} \(UTC\)$/.test(value))
    throw new ApiError(422, "invalid_reported_time");
  const iso = value.slice(0, 19).replace(" ", "T") + "Z";
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 19) !== iso.slice(0, 19))
    throw new ApiError(422, "invalid_reported_time");
  return value;
}

async function receive(db, receiver, data, ctx) {
  const reportedAt = reportedTime(data.time);
  const validation = data.token === "a+test+token" && data.channel === "HTTP" && data.token_type === "dns";
  let lane = "validation", payload = null;
  if (!validation) {
    if (data.channel !== "DNS" || data.token_type !== "dns" || typeof data.token !== "string" || !tokenPattern.test(data.token))
      throw new ApiError(422, "invalid_dns_notification");
    const token = await db.prepare(
      "SELECT lane FROM canary_tokens WHERE token=? AND receiver_id=?",
    ).bind(data.token, receiver.id).first();
    if (!token) throw new ApiError(403, "unregistered_token");
    lane = token.lane;
    payload = decodedPayload(data);
  }
  // Do not retain manage_url, resolver addresses, memo, or arbitrary metadata.
  // This is a webhook receipt, never proof of a game execution or ranked result.
  const eventHash = await digest(JSON.stringify([data.token, data.channel, reportedAt, payload]));
  const bodyHash = await digest(JSON.stringify(data));
  const receipt = await storeCanaryReceipt(db, {
    receiver: receiver.id, eventHash, bodyHash, kind: validation ? "validation" : "dns",
    lane, token: data.token, reportedAt, payload, source: "webhook",
  });
  if (!validation) queueCanaryHistory(db, receiver.id, data.token, ctx);
  return json(withPayloadStatus(receipt), 200);
}

async function registerToken(db, receiver, data, ctx) {
  if (typeof data.token !== "string" || !tokenPattern.test(data.token) || !["native", "control"].includes(data.lane))
    throw new ApiError(422, "invalid_token_registration");
  if (data.history_auth !== undefined && (typeof data.history_auth !== "string" || !/^[a-zA-Z0-9_-]{16,128}$/.test(data.history_auth)))
    throw new ApiError(422, "invalid_history_auth");
  await db.batch([db.prepare(
    "INSERT INTO canary_tokens(token,receiver_id,lane) VALUES(?,?,?) ON CONFLICT DO NOTHING",
  ).bind(data.token, receiver.id, data.lane)]);
  const token = await db.prepare(
    "SELECT token,lane FROM canary_tokens WHERE receiver_id=? AND lane=?",
  ).bind(receiver.id, data.lane).first();
  if (token?.token !== data.token) throw new ApiError(409, "token_registration_conflict");
  if (data.history_auth !== undefined) {
    const [update] = await db.batch([db.prepare(
      `UPDATE canary_tokens SET history_auth=?,history_status=CASE WHEN history_auth IS NULL THEN 'pending' ELSE history_status END
       WHERE receiver_id=? AND token=? AND (history_auth IS NULL OR history_auth=?)`,
    ).bind(data.history_auth, receiver.id, data.token, data.history_auth)]);
    if (!update.meta.changes) throw new ApiError(409, "history_auth_conflict");
    queueCanaryHistory(db, receiver.id, data.token, ctx);
  }
  return json(token);
}

export async function canaryRoute(request, db, url, ctx) {
  if (url.pathname !== root && !url.pathname.startsWith(root + "/")) return null;
  if (url.pathname.startsWith(root + "/webhook/")) {
    if (request.method !== "POST")
      return json({ error: "method_not_allowed" }, 405, { Allow: "POST" });
    const receiver = await receiverFor(db, url.pathname.slice((root + "/webhook/").length), "webhook");
    return receive(db, receiver, await readJson(request), ctx);
  }
  if (![root + "/events", root + "/tokens"].includes(url.pathname))
    return json({ error: "not_found" }, 404);
  const receiver = await receiverFor(db, request.headers.get("Authorization")?.match(/^Bearer ([a-f0-9]{64})$/)?.[1], "reader");
  if (url.pathname === root + "/tokens" && request.method === "POST")
    return registerToken(db, receiver, await readJson(request), ctx);
  if (url.pathname === root + "/events" && ["GET", "HEAD"].includes(request.method)) {
    const after = url.searchParams.get("after") ?? "0";
    if (!/^\d{1,15}$/.test(after)) throw new ApiError(400, "invalid_cursor");
    const result = await db.prepare(
      `SELECT id,kind,lane,token,reported_at,generic_data,received_at,body_hash,receipt_source
       FROM canary_receipts WHERE receiver_id=? AND id>? ORDER BY id LIMIT 100`,
    ).bind(receiver.id, Number(after)).all();
    const sync = await db.prepare(
      "SELECT lane,history_auth IS NOT NULL AS enabled,history_status AS status,history_synced_at AS synced_at FROM canary_tokens WHERE receiver_id=? ORDER BY lane",
    ).bind(receiver.id).all();
    return json({ receiver: receiver.id, expires_at: receiver.expires_at, evidence: "receiver_observation_only", history_sync: sync.results, events: result.results.map(withPayloadStatus) });
  }
  return json({ error: "method_not_allowed" }, 405, {
    Allow: url.pathname.endsWith("/tokens") ? "POST" : "GET, HEAD",
  });
}
