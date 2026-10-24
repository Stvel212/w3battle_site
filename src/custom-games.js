import { ApiError, digest } from "./http.js";
import { receiveReceipt } from "./ladder-sessions.js";
import { registration, rosterStatements } from "./reporting.js";
import { declarationPart, decodeDeclaration, parseRecord, recordBytes } from "./custom-declaration.js";
import { countryObservation } from "./player-country.js";

const decisionDelay = 60000;
const staleAfter = 3600000;
// Measured on production bot games: native loading start to the map's first
// start receipt took 55-406 s; mode selection adds at most 31 s.
const botStartLead = 600000;
const partsPerSender = 12;
const stagedPerGame = 64;
const decisionsPerSweep = 4;
const replaysPerSweep = 8;
const isCustomId = (ticket) => typeof ticket === "string" && /^g[0-9a-f]{15}$/.test(ticket);

// `g` ids are declared by the map. Every other ticket is a bot session and
// takes the unchanged path, including its errors.
export async function routeReceipt(db, collector, data) {
  if (!isCustomId(data.ticket)) return receiveReceipt(db, collector, data);
  if (data.version === 7) return receiveDeclaration(db, collector, declarationPart(data));
  const game = await db.prepare(`SELECT status,
      EXISTS(SELECT 1 FROM custom_receipts WHERE game_id=custom_games.id) AS backlog
    FROM custom_games WHERE id=?`).bind(data.ticket).first();
  if (game?.status === "refused" || game?.status === "unconfirmed") return { dropped: game.status };
  // Staged receipts go first so the replay keeps arrival order.
  if (game?.status === "admitted" && !game.backlog)
    return receiveReceipt(db, collector, { ...data, ticket: data.ticket.slice(1) });
  return stage(db, collector, data);
}

// The receiver treats any 2xx as delivered, so the worker now owns the receipt.
async function stage(db, collector, data) {
  const identity = JSON.stringify([data.slot, data.event, data.version, data.part, data.header, data.payload]);
  const body = JSON.stringify(data), country = countryObservation(data.country);
  const inserted = await db.batch([
    // As on the direct path, a retry can bring a newer country observation.
    db.prepare(`UPDATE custom_receipts SET body=? WHERE game_id=? AND identity=?
      AND ?>COALESCE(json_extract(body,'$.country.observed_at'),0)`)
      .bind(body, data.ticket, identity, country?.observed_at ?? 0),
    db.prepare(`INSERT INTO custom_receipts(game_id,collector_id,identity,body,received_at)
      SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM custom_receipts WHERE game_id=?)<?
        AND NOT EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status IN ('refused','unconfirmed'))
      ON CONFLICT(game_id,identity) DO NOTHING`).bind(data.ticket, collector, identity, body,
      Date.now(), data.ticket, stagedPerGame, data.ticket),
  ]);
  if (inserted[1].meta.changes) return { staged: true, duplicate: false };
  if (await db.prepare("SELECT 1 FROM custom_receipts WHERE game_id=? AND identity=?").bind(data.ticket, identity).first())
    return { staged: true, duplicate: true };
  const game = await db.prepare("SELECT status FROM custom_games WHERE id=?").bind(data.ticket).first();
  if (game?.status === "refused" || game?.status === "unconfirmed") return { dropped: game.status };
  // Retryable: the receiver delivers it again once the staged receipts are replayed.
  throw new ApiError(429, "custom_game_staging_full");
}

async function receiveDeclaration(db, collector, part) {
  const now = Date.now();
  const inserted = await db.batch([
    db.prepare("INSERT INTO custom_games(id,collector_id,created_at) VALUES(?,?,?) ON CONFLICT(id) DO NOTHING")
      .bind(part.id, collector, now),
    db.prepare(`INSERT INTO custom_declaration_parts(game_id,sender_slot,part_count,part,payload,received_at)
      SELECT ?,?,?,?,?,? WHERE EXISTS(SELECT 1 FROM custom_games WHERE id=? AND collector_id=?)
        AND (SELECT COUNT(*) FROM custom_declaration_parts WHERE game_id=? AND sender_slot=?)<?
      ON CONFLICT DO NOTHING`).bind(part.id, part.sender, part.count, part.part, part.payload, now,
      part.id, collector, part.id, part.sender, partsPerSender),
  ]);
  const game = await db.prepare("SELECT collector_id FROM custom_games WHERE id=?").bind(part.id).first();
  if (game.collector_id !== collector) throw new ApiError(404, "session_not_found");
  const duplicate = !inserted[1].meta.changes;
  if (duplicate && !await db.prepare(`SELECT 1 FROM custom_declaration_parts WHERE game_id=? AND sender_slot=?
      AND part_count=? AND part=? AND payload=?`).bind(part.id, part.sender, part.count, part.part, part.payload).first())
    return { dropped: "declaration_part_limit" };
  // A retry derives the declarations again: the request that stored this part
  // may have failed before recording them. Every statement below is idempotent.
  const records = await senderRecords(db, part);
  await db.batch([
    ...records.map((record) => db.prepare(`INSERT INTO custom_declarations(game_id,sender_slot,fingerprint,valid,received_at)
      VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING`)
      .bind(part.id, part.sender, record.fingerprint, record.status === "valid" ? 1 : 0, now)),
    db.prepare(`UPDATE custom_games SET first_valid_at=? WHERE id=? AND first_valid_at IS NULL
      AND EXISTS(SELECT 1 FROM custom_declarations WHERE game_id=? AND valid=1)`).bind(now, part.id, part.id),
    // A check-passing record that no roster can satisfy is still a statement:
    // inside the window it refuses the game, like any differing declaration.
    db.prepare(`UPDATE custom_games SET status='refused',reason='invalid_declaration',decided_at=?
      WHERE id=? AND status='collecting' AND (first_valid_at IS NULL OR ?<first_valid_at+?)
        AND EXISTS(SELECT 1 FROM custom_declarations WHERE game_id=? AND valid=0)`)
      .bind(now, part.id, now, decisionDelay, part.id),
    dropStaged(db, part.id),
    ...contradiction(db, part.id, now),
  ]);
  return { duplicate, declarations: records.map((record) => record.status) };
}

// Each combination of a sender's part variants is a candidate record. Only a
// combination whose check matches is a declaration; corrupt ones never vote or veto.
async function senderRecords(db, part) {
  const { results } = await db.prepare(`SELECT part,payload FROM custom_declaration_parts
    WHERE game_id=? AND sender_slot=? AND part_count=? ORDER BY part,payload`)
    .bind(part.id, part.sender, part.count).all();
  let payloads = [""];
  for (let index = 0; index < part.count; index++)
    payloads = payloads.flatMap((prefix) => results.filter((r) => r.part === index).map((r) => prefix + r.payload));
  const records = new Map();
  for (const payload of payloads) {
    const record = decodeDeclaration(part.id, payload);
    if (record.status !== "corrupt") records.set(record.fingerprint, record);
  }
  return [...records.values()];
}

const dropStaged = (db, id) => db.prepare(`DELETE FROM custom_receipts WHERE game_id=?
  AND EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status IN ('refused','unconfirmed'))`).bind(id, id);

// After admission a different record vetoes a pending match; a finalized match
// keeps its result and the declaration stays recorded.
const contradiction = (db, id, now) => [
  db.prepare(`UPDATE matches SET status='disputed',finalized_at=CURRENT_TIMESTAMP WHERE id=? AND status='pending'
    AND EXISTS(SELECT 1 FROM custom_games g JOIN custom_declarations d ON d.game_id=g.id
      WHERE g.id=? AND g.status='admitted' AND d.fingerprint<>g.fingerprint)`).bind(id, id),
  db.prepare(`UPDATE custom_games SET contradicted_at=? WHERE id=? AND status='admitted' AND contradicted_at IS NULL
    AND EXISTS(SELECT 1 FROM custom_declarations d WHERE d.game_id=custom_games.id
      AND d.fingerprint<>custom_games.fingerprint)`).bind(now, id),
];

// Lazy like settleMmr, and from the cron trigger. A failure is logged and the
// next request retries; it never fails bot sessions or their receipts.
export async function settleCustomGames(db) {
  const now = Date.now();
  await isolated(async () => {
    // Decided games accumulate while staged receipts stay few: staged receipts
    // drive every lookup that joins them, so a sweep never walks decided games.
    const work = await db.prepare(`SELECT
        EXISTS(SELECT 1 FROM custom_games WHERE status='collecting' AND first_valid_at<=?) AS due,
        EXISTS(SELECT 1 FROM custom_receipts r
          WHERE (SELECT status FROM custom_games WHERE id=r.game_id)='admitted') AS backlog,
        EXISTS(SELECT 1 FROM custom_games WHERE status='collecting' AND first_valid_at IS NULL AND created_at<?)
          OR EXISTS(SELECT 1 FROM custom_receipts r WHERE r.received_at<?
            AND NOT EXISTS(SELECT 1 FROM custom_games g WHERE g.id=r.game_id)) AS stale`)
      .bind(now - decisionDelay, now - staleAfter, now - staleAfter).first();
    if (work.due) {
      const { results } = await db.prepare(`SELECT id FROM custom_games WHERE status='collecting' AND first_valid_at<=?
        ORDER BY first_valid_at,id LIMIT ?`).bind(now - decisionDelay, decisionsPerSweep).all();
      for (const { id } of results) await isolated(() => decide(db, id, now));
    }
    if (work.due || work.backlog) await isolated(() => replay(db));
    if (work.stale) await isolated(() => expire(db, now));
  });
}

async function isolated(step) {
  try {
    await step();
  } catch {
    console.error("w3ladder_custom_games_failed");
  }
}

// The decision is taken as of T0 + 60 s: later declarations are contradictions.
async function decide(db, id, now) {
  const game = await db.prepare("SELECT * FROM custom_games WHERE id=? AND status='collecting'").bind(id).first();
  if (!game || game.first_valid_at > now - decisionDelay) return;
  const { results } = await db.prepare(`SELECT sender_slot,fingerprint,valid FROM custom_declarations
    WHERE game_id=? AND received_at<?`).bind(id, game.first_valid_at + decisionDelay).all();
  if (results.some((d) => !d.valid)) return close(db, id, now, "refused", "invalid_declaration");
  if (new Set(results.map((d) => d.fingerprint)).size > 1) return close(db, id, now, "refused", "conflicting_declarations");
  if (new Set(results.map((d) => d.sender_slot)).size < 2) return close(db, id, now, "unconfirmed", "single_sender");
  return admit(db, game, results[0].fingerprint, now);
}

const close = (db, id, now, status, reason) => db.batch([
  db.prepare("UPDATE custom_games SET status=?,reason=?,decided_at=? WHERE id=? AND status='collecting'")
    .bind(status, reason, now, id),
  dropStaged(db, id),
]);

// One batch: claim the id, number it per source, register the ranked roster
// exactly like registerMatch and open the ladder session named by the id.
async function admit(db, game, fingerprint, now) {
  const record = parseRecord(recordBytes(fingerprint).slice(0, -3));
  if (record.status !== "valid") return close(db, game.id, now, "refused", record.reason);
  let roster;
  try {
    roster = registration({ match_id: game.id, map_name: record.map_name, map_version: record.map_version,
      mode: "ranked", players: record.names.map((battletag, slot) => ({ slot, battletag })) });
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
    return close(db, game.id, now, "refused", error.message);
  }
  // Distinct from any registerMatch hash: no collector request can claim this match.
  const hash = await digest(JSON.stringify({ custom_game: game.id, fingerprint }));
  const ticket = game.id.slice(1), start = new Date(game.first_valid_at).toISOString();
  // An unseeded bot game with this exact roster is the same game: link it so
  // it is listed once under its bot title, and spend no custom number on it.
  // The bot records its start when native loading begins, so that start always
  // precedes the declaration, by the loading and the mode selection.
  const bot = await db.prepare(`SELECT g.id FROM bot_games g JOIN bots b ON b.id=g.bot_id
    WHERE g.ladder_match_id IS NULL AND g.is_test=0 AND b.collector_id=? AND g.map_name=? AND g.map_version=?
      AND julianday(g.started_at) BETWEEN julianday(?) AND julianday(?)
      AND (SELECT COUNT(*) FROM bot_game_players WHERE game_id=g.id AND role='player')=4
      AND (SELECT COUNT(*) FROM bot_game_players gp JOIN players p ON p.id=gp.player_id
        JOIN json_each(?) j ON j.key=gp.slot AND p.battletag=j.value WHERE gp.game_id=g.id AND gp.role='player')=4
    ORDER BY julianday(g.started_at) DESC,g.id LIMIT 1`)
    .bind(game.collector_id, roster.map_name, roster.map_version,
      new Date(game.first_valid_at - botStartLead).toISOString(), start, JSON.stringify(record.names)).first();
  const registered = "EXISTS(SELECT 1 FROM matches WHERE id=? AND registration_hash=? AND collector_id=?)";
  await db.batch([
    db.prepare(`UPDATE custom_games SET status='refused',reason='ticket_collision',decided_at=?
      WHERE id=? AND status='collecting' AND (EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=?)
        OR EXISTS(SELECT 1 FROM matches WHERE id=?))`).bind(now, game.id, ticket, game.id),
    // A veto stored inside the window after decide() read it blocks the claim;
    // the next sweep then refuses the game.
    db.prepare(`UPDATE custom_games SET status='admitted',decided_at=?,fingerprint=?,source=?,
      number=CASE WHEN EXISTS(SELECT 1 FROM bot_games WHERE id=? AND ladder_match_id IS NULL) THEN NULL
        ELSE (SELECT COALESCE(MAX(number),0)+1 FROM custom_games WHERE source=?) END
      WHERE id=? AND status='collecting' AND NOT EXISTS(SELECT 1 FROM custom_declarations d
        WHERE d.game_id=custom_games.id AND d.received_at<custom_games.first_valid_at+?
          AND (d.valid=0 OR d.fingerprint<>?))`)
      .bind(now, fingerprint, record.source, bot?.id ?? null, record.source, game.id, decisionDelay, fingerprint),
    db.prepare(`INSERT INTO matches(id,map_version,map_name,registration_hash,collector_id,ranked)
      SELECT ?,?,?,?,?,1 WHERE EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status='admitted' AND decided_at=?)
      ON CONFLICT(id) DO NOTHING`)
      .bind(game.id, roster.map_version, roster.map_name, hash, game.collector_id, game.id, now),
    ...rosterStatements(db, game.collector_id, roster, hash),
    db.prepare(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at)
      SELECT ?,?,?,? WHERE ${registered} ON CONFLICT DO NOTHING`)
      .bind(game.id, ticket, JSON.stringify({ source: record.source }), Math.floor(now / 1000) + 86400,
        game.id, hash, game.collector_id),
    ...(bot ? [db.prepare(`UPDATE bot_games SET ladder_match_id=? WHERE id=? AND ladder_match_id IS NULL
      AND EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status='admitted' AND number IS NULL) AND ${registered}`)
      .bind(game.id, bot.id, game.id, game.id, hash, game.collector_id)] : []),
    ...contradiction(db, game.id, now),
    dropStaged(db, game.id),
  ]);
}

// Staged receipts reach the unchanged processing in arrival order, as the
// receiver would deliver them: a 4xx is final, anything else is retried later.
async function replay(db) {
  const { results } = await db.prepare(`SELECT seq,game_id,collector_id,body FROM custom_receipts r
    WHERE (SELECT status FROM custom_games WHERE id=r.game_id)='admitted' ORDER BY seq LIMIT ?`)
    .bind(replaysPerSweep).all();
  for (const row of results) {
    try {
      await receiveReceipt(db, row.collector_id, { ...JSON.parse(row.body), ticket: row.game_id.slice(1) });
    } catch (error) {
      if (!(error instanceof ApiError) || error.status >= 500 || [401, 403, 408, 429].includes(error.status))
        throw error;
    }
    await db.batch([db.prepare("DELETE FROM custom_receipts WHERE seq=?").bind(row.seq)]);
  }
}

// An id without a valid declaration after an hour is never admitted.
const expire = (db, now) => db.batch([
  db.prepare(`UPDATE custom_games SET status='unconfirmed',reason='no_valid_declaration',decided_at=?
    WHERE status='collecting' AND first_valid_at IS NULL AND created_at<?`).bind(now, now - staleAfter),
  db.prepare(`DELETE FROM custom_receipts
    WHERE (SELECT status FROM custom_games WHERE id=custom_receipts.game_id) IN ('refused','unconfirmed')
      OR (received_at<? AND NOT EXISTS(SELECT 1 FROM custom_games g WHERE g.id=custom_receipts.game_id))`)
    .bind(now - staleAfter),
]);
