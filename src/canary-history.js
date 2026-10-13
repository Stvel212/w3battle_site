import { digest } from "./http.js";
import { storeCanaryReceipt, syntheticPayload } from "./canary-receipts.js";

async function historyBody(response) {
  if (!response.ok || !response.body) throw new Error("history_unavailable");
  const reader = response.body.getReader(), chunks = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 262144) {
      await reader.cancel();
      throw new Error("history_too_large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

export async function syncCanaryHistory(db, receiver, token, {
  fetcher = fetch,
  sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
  now = () => performance.now(),
} = {}) {
  const deadline = now() + 20000, exhausted = new Error("history_time_budget");
  const checkBudget = () => { if (now() >= deadline) throw exhausted; };
  // A callback storm can start at most one bounded job per token per 30 seconds.
  const [claim] = await db.batch([db.prepare(
    `UPDATE canary_tokens SET history_next_sync_after=unixepoch()+30,history_status='running'
     WHERE receiver_id=? AND token=? AND history_auth IS NOT NULL AND history_next_sync_after<=unixepoch()
     AND EXISTS(SELECT 1 FROM canary_receivers WHERE id=? AND expires_at>datetime('now'))`,
  ).bind(receiver, token, receiver)]);
  if (!claim.meta.changes) return;
  const config = await db.prepare(
    "SELECT lane,history_auth FROM canary_tokens WHERE receiver_id=? AND token=?",
  ).bind(receiver, token).first();
  const url = new URL("https://canarytokens.org/d3aece8093b71007b5ccfedad91ebb11/history");
  url.searchParams.set("token", token);
  url.searchParams.set("auth", config.history_auth);
  // Bound database work as well as network work, including on a large history.
  // A larger backlog is reported as partial and may continue on a later job.
  let remainingWrites = 16;
  // Notifications may precede the complete DNS hit. Stop starting work after
  // 20 seconds, leaving headroom within waitUntil's 30-second lifetime for an
  // in-flight D1 operation and the final status write. D1 itself is not abortable.
  for (const delay of [1000, 7000]) {
    let status = "ok", phase = "delay", httpStatus = 0;
    try {
      if (now() + delay >= deadline) throw exhausted;
      await sleep(delay);
      checkBudget();
      phase = "fetch";
      const response = await fetcher(url.toString(), {
        headers: { Accept: "application/json", "User-Agent": "w3ladder-canary-experiment/1.0" },
        // Return redirects without following them; historyBody rejects all 3xx.
        redirect: "manual", signal: AbortSignal.timeout(Math.max(1, Math.min(4000, Math.floor(deadline - now())))),
      });
      httpStatus = response.status;
      phase = "body";
      const data = await historyBody(response);
      checkBudget();
      phase = "validate";
      if (data.canarydrop?.canarytoken?._value !== token || data.history?.token_type !== "dns" ||
          !Array.isArray(data.history.hits) || data.history.hits.length > 1000)
        throw new Error("invalid_history");
      phase = "persist";
      const stored = await db.prepare(
        "SELECT event_hash FROM canary_receipts WHERE receiver_id=? AND token=? AND receipt_source='canary_history'",
      ).bind(receiver, token).all();
      const seen = new Set(stored.results.map((row) => row.event_hash));
      // Favor the newest observations when the bounded job cannot import all hits.
      for (const hit of [...data.history.hits].sort((a, b) => (b?.time_of_hit ?? 0) - (a?.time_of_hit ?? 0))) {
        checkBudget();
        if (!hit || hit.token_type !== "dns" || hit.input_channel !== "DNS" ||
            typeof hit.time_of_hit !== "number" || !Number.isFinite(hit.time_of_hit)) continue;
        let payload;
        try { payload = syntheticPayload(hit.src_data?.generic_data); } catch { continue; }
        const date = new Date(hit.time_of_hit * 1000);
        if (!Number.isFinite(date.getTime())) continue;
        const eventHash = await digest(JSON.stringify(["canary_history", token, hit.time_of_hit, payload]));
        if (seen.has(eventHash)) continue;
        if (!remainingWrites) { status = "partial"; continue; }
        checkBudget();
        // Charge attempts before the INSERT: a later read can fail even though
        // the insertion committed, and must not grant an extra write next round.
        remainingWrites--;
        await storeCanaryReceipt(db, {
          receiver, eventHash, bodyHash: await digest(JSON.stringify(hit)), kind: "dns", lane: config.lane,
          token, reportedAt: date.toISOString(), payload, source: "canary_history",
        });
        seen.add(eventHash);
      }
    } catch (error) {
      status = error === exhausted ? "partial" : "error";
      // Never log URLs, authentication keys or provider bodies.
      if (status === "error") console.warn(JSON.stringify({
        event: "canary_history_error", phase, http_status: httpStatus,
        timeout: error?.name === "TimeoutError",
        error_type: ["TypeError", "ReferenceError", "Error", "DOMException"].includes(error?.name) ? error.name : "other",
        failure: /illegal invocation/i.test(error?.message ?? "") ? "illegal_invocation" :
          /redirect/i.test(error?.message ?? "") ? "redirect" :
          /AbortSignal|timeout is not a function/i.test(error?.message ?? "") ? "abort_api" :
          /certificate|TLS|SSL/i.test(error?.message ?? "") ? "tls" : "unclassified",
      }));
    }
    await db.batch([db.prepare(
      `UPDATE canary_tokens SET history_status=?,history_synced_at=CASE WHEN ?='ok'
       THEN CURRENT_TIMESTAMP ELSE history_synced_at END WHERE receiver_id=? AND token=?`,
    ).bind(status, status, receiver, token)]);
    // The next pass must record partial if the last receipt or status write
    // crossed the deadline; its guard skips the delay and fetch in that case.
  }
}

export function queueCanaryHistory(db, receiver, token, ctx) {
  if (ctx?.waitUntil)
    ctx.waitUntil(syncCanaryHistory(db, receiver, token).catch(() => {
      console.error("canary_history_sync_failed");
    }));
}
