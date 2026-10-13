import { ApiError } from "./http.js";

export function syntheticPayload(value) {
  if (typeof value !== "string" || !/^1-[1-9]\d{0,6}-[01]-[01]-(0|[1-9]\d{0,4})-[1-9]\d{5}$/.test(value))
    throw new ApiError(422, "invalid_synthetic_payload");
  if (+value.split("-")[4] > 86400)
    throw new ApiError(422, "invalid_synthetic_payload");
  return value;
}

export async function storeCanaryReceipt(db, row) {
  const [insert] = await db.batch([db.prepare(
    `INSERT INTO canary_receipts(receiver_id,event_hash,body_hash,kind,lane,token,reported_at,generic_data,receipt_source)
     SELECT ?,?,?,?,?,?,?,?,? WHERE
       (SELECT COUNT(*) FROM canary_receipts WHERE receiver_id=?)<1000
     ON CONFLICT(receiver_id,event_hash) DO NOTHING`,
  ).bind(row.receiver, row.eventHash, row.bodyHash, row.kind, row.lane, row.token,
    row.reportedAt, row.payload, row.source, row.receiver)]);
  const receipt = await db.prepare(
    "SELECT id,kind,lane,generic_data,received_at,receipt_source FROM canary_receipts WHERE receiver_id=? AND event_hash=?",
  ).bind(row.receiver, row.eventHash).first();
  if (!receipt) throw new ApiError(429, "experiment_capacity_reached");
  return { ...receipt, duplicate: insert.meta.changes === 0 };
}
