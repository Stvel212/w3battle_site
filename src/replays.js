import { ApiError, isMatchId, json, security } from "./http.js";
import { ascii, parseReplay } from "./w3g.js";

export const replayLimit = 16 * 1024 * 1024;
export const replayRoot = "https://w3ladder.net/replays/";
const parsesPerSweep = 4;
const maxParseAttempts = 3;
const key = (row) => `replays/${row.game_id}/${row.sha256}.w3g`;
const hex = (buffer) => [...new Uint8Array(buffer)].map((n) => n.toString(16).padStart(2, "0")).join("");

// Public download address of a live bot game's replay, NULL without one.
export const replayUrl = (game) => `(SELECT '${replayRoot}'||r.game_id||'.w3g'
  FROM bot_game_replays r JOIN bot_games rg ON rg.id=r.game_id
  WHERE r.game_id=${game} AND rg.is_test=0)`;

async function readReplay(request) {
  if (request.headers.get("Content-Type")?.split(";")[0].trim() !== "application/octet-stream")
    throw new ApiError(415, "octet_stream_required");
  if (Number(request.headers.get("Content-Length")) > replayLimit)
    throw new ApiError(413, "replay_too_large");
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, "empty_body");
  const chunks = [];
  let length = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    length += value.byteLength;
    if (length > replayLimit) {
      await reader.cancel();
      throw new ApiError(413, "replay_too_large");
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(length);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  if (ascii(bytes.subarray(0, 26)) !== "Warcraft III recorded game")
    throw new ApiError(400, "invalid_replay");
  return bytes;
}

async function analyse(db, row, bytes) {
  let analysis = null, error = null;
  try {
    analysis = JSON.stringify(await parseReplay(bytes));
  } catch (failure) {
    error = String(failure?.message || "parse_failed").slice(0, 120);
  }
  await db.batch([db.prepare(`UPDATE bot_game_replays SET parsed_at=CURRENT_TIMESTAMP,analysis=?,parse_error=?
    WHERE game_id=? AND sha256=? AND parsed_at IS NULL`)
    .bind(analysis, error, row.game_id, row.sha256)]);
}

// POST /v1/bot/games/{game_id}/replay: the bot that registered the game uploads
// its native .w3g once. The same bytes again are a duplicate; different bytes 409.
export async function uploadReplay(request, env, db, collector, gameId, ctx) {
  if (!isMatchId(gameId)) throw new ApiError(404, "bot_game_not_found");
  if (!env.REPLAYS) throw new ApiError(503, "replay_storage_unavailable");
  const game = await db.prepare(`SELECT g.id FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.id=? AND b.collector_id=?`).bind(gameId, collector).first();
  if (!game) throw new ApiError(404, "bot_game_not_found");
  const bytes = await readReplay(request);
  const row = { game_id: gameId, sha256: hex(await crypto.subtle.digest("SHA-256", bytes)) };
  const existing = await db.prepare("SELECT sha256 FROM bot_game_replays WHERE game_id=?").bind(gameId).first();
  if (existing && existing.sha256 !== row.sha256) throw new ApiError(409, "replay_conflict");
  if (!existing) {
    // Content-addressed: a racing upload of other bytes never overwrites this object.
    await env.REPLAYS.put(key(row), bytes, {
      sha256: row.sha256, httpMetadata: { contentType: "application/octet-stream" } });
    await db.batch([db.prepare(`INSERT INTO bot_game_replays(game_id,size,sha256) VALUES(?,?,?)
      ON CONFLICT(game_id) DO NOTHING`).bind(gameId, bytes.length, row.sha256)]);
    const saved = await db.prepare("SELECT sha256 FROM bot_game_replays WHERE game_id=?").bind(gameId).first();
    if (saved?.sha256 !== row.sha256) throw new ApiError(409, "replay_conflict");
    const parsing = analyse(db, row, bytes);
    if (ctx?.waitUntil) ctx.waitUntil(parsing); else await parsing;
  }
  return { game_id: gameId, size: bytes.length, sha256: row.sha256, duplicate: !!existing,
    url: replayRoot + gameId + ".w3g" };
}

// Replays an earlier request uploaded but did not finish parsing.
export async function parsePendingReplays(db, env) {
  if (!env.REPLAYS) return;
  // The upload request parses its own replay; give it time before a sweep does.
  const { results } = await db.prepare(`SELECT game_id,sha256,parse_attempts FROM bot_game_replays
    WHERE parsed_at IS NULL AND uploaded_at<datetime('now','-2 minutes')
    ORDER BY uploaded_at LIMIT ?`).bind(parsesPerSweep).all();
  for (const row of results) {
    const object = row.parse_attempts < maxParseAttempts ? await env.REPLAYS.get(key(row)) : null;
    await db.batch([object
      ? db.prepare("UPDATE bot_game_replays SET parse_attempts=parse_attempts+1 WHERE game_id=?").bind(row.game_id)
      : db.prepare(`UPDATE bot_game_replays SET parsed_at=CURRENT_TIMESTAMP,parse_error=?
        WHERE game_id=? AND parsed_at IS NULL`)
        .bind(row.parse_attempts < maxParseAttempts ? "missing_object" : "parse_abandoned", row.game_id)]);
    if (!object) continue;
    await analyse(db, row, new Uint8Array(await object.arrayBuffer()));
  }
}

const liveReplay = (db, gameId) => db.prepare(`SELECT r.game_id,r.size,r.sha256,r.uploaded_at,r.parsed_at,
    r.analysis,r.parse_error,g.game_number FROM bot_game_replays r JOIN bot_games g ON g.id=r.game_id
  WHERE r.game_id=? AND g.is_test=0`).bind(gameId).first();

// GET /v1/bot/games/{game_id}/replay: registration and parsed summary.
export async function replayView(db, gameId) {
  const row = isMatchId(gameId) ? await liveReplay(db, gameId) : null;
  if (!row) throw new ApiError(404, "replay_not_found");
  return { game_id: row.game_id, size: row.size, sha256: row.sha256, uploaded_at: row.uploaded_at,
    url: replayRoot + row.game_id + ".w3g",
    analysis: row.analysis ? JSON.parse(row.analysis) : null,
    status: row.parse_error ? "unreadable" : row.parsed_at ? "parsed" : "pending",
    parse_error: row.parse_error };
}

// GET /replays/{game_id}.w3g: the file itself, for live games only.
export async function replayFile(request, env, db, url) {
  if (!url.pathname.startsWith("/replays/") || url.pathname === "/replays/") return null;
  if (!["GET", "HEAD"].includes(request.method))
    return json({ error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
  const gameId = /^\/replays\/([^/]+)\.w3g$/.exec(url.pathname)?.[1];
  const row = gameId && isMatchId(gameId) ? await liveReplay(db, gameId) : null;
  const object = row && env.REPLAYS ? await env.REPLAYS.get(key(row)) : null;
  if (!object) return json({ error: "replay_not_found" }, 404);
  const name = `w3ladder-${row.game_number ?? row.game_id}.w3g`;
  return new Response(object.body, { headers: { ...security,
    "Content-Type": "application/octet-stream",
    "Content-Length": String(row.size),
    "Content-Disposition": `attachment; filename="${name}"`,
    "ETag": `"${row.sha256}"`,
    "Cache-Control": "public, max-age=86400, immutable" } });
}
