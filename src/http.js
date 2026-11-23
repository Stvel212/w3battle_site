export const VERSION = "0.13.0";
export const security = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000",
};
export class ApiError extends Error {
  // extra: fields sent beside { error } (e.g. the banned players on a refused session).
  constructor(status, code, extra) {
    super(code);
    this.status = status;
    if (extra) this.extra = extra;
  }
}
export function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...security,
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...headers,
    },
  });
}
// The same answer from text that is JSON already (one kept at the edge).
export function jsonText(body, headers = {}) {
  return new Response(body, { headers: { ...security, "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store", ...headers } });
}
export async function readJson(request, limit = 16384) {
  if (
    request.headers.get("Content-Type")?.split(";")[0].trim() !==
    "application/json"
  )
    throw new ApiError(415, "json_required");
  if (Number(request.headers.get("Content-Length")) > limit)
    throw new ApiError(413, "report_too_large");
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, "empty_body");
  const chunks = [];
  let length = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > limit) {
      await reader.cancel();
      throw new ApiError(413, "report_too_large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  try {
    const data = JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes),
    );
    if (!data || Array.isArray(data) || typeof data !== "object")
      throw new Error();
    return data;
  } catch {
    throw new ApiError(400, "invalid_json");
  }
}
export async function digest(value) {
  const buffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return [...new Uint8Array(buffer)]
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");
}
export const isSlot = (value) =>
  Number.isInteger(value) && value >= 0 && value < 4;
export const isMatchId = (value) =>
  typeof value === "string" && /^[A-Za-z0-9_-]{12,80}$/.test(value);
export const isBattleTag = (value) =>
  typeof value === "string" &&
  value.length <= 64 &&
  /^[^\s\x00-\x1f#]+#\d{4,12}$/u.test(value);
export function boundedLimit(url, fallback = 20) {
  const value = url.searchParams.get("limit") ?? String(fallback);
  if (!/^\d{1,3}$/.test(value) || +value < 1 || +value > 100)
    throw new ApiError(400, "invalid_limit");
  return +value;
}
