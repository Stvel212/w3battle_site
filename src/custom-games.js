import { ApiError, digest } from "./http.js";
import { receiveReceipt } from "./ladder-sessions.js";
import { registration, rosterStatements } from "./reporting.js";
import { bannedAmong } from "./game-bans.js";
import { declarationPart, decodeDeclaration, parseRecord, recordBytes } from "./custom-declaration.js";
import { countryObservation } from "./player-country.js";
import { attachW3cReceipt } from "./w3c-link.js";

const decisionDelay = 60000;
// A single sender is closed this much after T0 + 60 s: a vote whose request
// read its clock inside the window may still be committing.
const singleSenderGrace = 30000;
const staleAfter = 3600000;
// How long before T0 an unseeded bot game may have started and still be the
// declared game. T0 is when the worker received the first valid declaration,
// so the lead is the native loading (55-406 s measured on production bot
// games), the mode selection (at most 31 s) and the declaration's delivery
// delay. That delay is longest while a worker or D1 outage holds declarations
// in the receiver's retry queue, which is also when bot lobbies fail to open
// their ladder session and start unseeded. The same outage holds the bot's
// own start back, so either one can reach the worker first (see `hosted`).
const botStartLead = 1800000;
const partsPerSender = 12;
const stagedPerGame = 64;
// A W3Champions game keeps every sender's statistics and timeline until the
// hourly import links it, at most this long after its decision.
const w3cStagedPerGame = 512;
const w3cWait = 6 * 3600000;
const decisionsPerSweep = 4;
const replaysPerSweep = 8;
const relinksPerSweep = 16;
const isCustomId = (ticket) => typeof ticket === "string" && /^g[0-9a-f]{15}$/.test(ticket);

// `g` ids are declared by the map. Every other ticket is a bot session and
// takes the unchanged path, including its errors.
export async function routeReceipt(db, collector, data) {
  if (!isCustomId(data.ticket)) return receiveReceipt(db, await relayed(db, collector, data.ticket), data);
  if (data.version === 7) return receiveDeclaration(db, collector, declarationPart(data));
  const game = await db.prepare(`SELECT status,w3c_state,
      EXISTS(SELECT 1 FROM custom_receipts WHERE game_id=custom_games.id) AS backlog
    FROM custom_games WHERE id=?`).bind(data.ticket).first();
  if (game?.status === "refused" || game?.status === "unconfirmed") return { dropped: game.status };
  if (game?.w3c_state === "linked") return attachW3cReceipt(db, collector, { ...data, ticket: data.ticket.slice(1) });
  // Staged receipts go first so the replay keeps arrival order.
  if (game?.status === "admitted" && !game.backlog)
    return receiveReceipt(db, collector, { ...data, ticket: data.ticket.slice(1) });
  return stage(db, collector, data);
}

// The DNS receiver relays the map's receipts for every host bot with its own key.
// A relay key delivers a bot session's receipt as the session's collector; any
// other key, or a relay's own session, keeps its own identity and checks.
async function relayed(db, collector, ticket) {
  if (typeof ticket !== "string" || !/^[0-9a-f]{15}$/.test(ticket)) return collector;
  const owner = await db.prepare(`SELECT m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id
    WHERE s.ticket=? AND m.collector_id<>?
      AND EXISTS(SELECT 1 FROM ingestion_keys WHERE id=? AND relays_receipts=1 AND enabled=1)`)
    .bind(ticket, collector, collector).first();
  return owner?.collector_id ?? collector;
}

// The receiver treats any 2xx as delivered, so the worker now owns the receipt.
async function stage(db, collector, data) {
  // A picks card (w3c-link.js) repeats a fragment from one round to the next: its round tells them apart.
  const identity = JSON.stringify([data.slot, data.event, data.version, data.part, data.header, data.payload,
    ...(data.round === undefined ? [] : [data.round])]);
  const body = JSON.stringify(data), country = countryObservation(data.country);
  const inserted = await db.batch([
    // As on the direct path, a retry can bring a newer country observation.
    db.prepare(`UPDATE custom_receipts SET body=? WHERE game_id=? AND identity=?
      AND ?>COALESCE(json_extract(body,'$.country.observed_at'),0)`)
      .bind(body, data.ticket, identity, country?.observed_at ?? 0),
    db.prepare(`INSERT INTO custom_receipts(game_id,collector_id,identity,body,received_at)
      SELECT ?,?,?,?,? WHERE (SELECT COUNT(*) FROM custom_receipts WHERE game_id=?)<(CASE WHEN EXISTS(
          SELECT 1 FROM custom_games WHERE id=? AND w3c_state='waiting') THEN ? ELSE ? END)
        AND NOT EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status IN ('refused','unconfirmed'))
      ON CONFLICT(game_id,identity) DO NOTHING`).bind(data.ticket, collector, identity, body,
      Date.now(), data.ticket, data.ticket, w3cStagedPerGame, stagedPerGame, data.ticket),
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

// The declarations a decision counts: those received before T0 + 60 s.
const windowRows = `(SELECT COUNT(*) FROM custom_declarations d WHERE d.game_id=custom_games.id
  AND d.received_at<custom_games.first_valid_at+${decisionDelay})`;
// A game is due at T0 + 60 s. While its window holds a single declaration it
// is due only once the grace has passed, so until then it takes no decision slot.
export const due = `status='collecting' AND w3c_state IS NULL AND first_valid_at<=? AND (first_valid_at<=? OR ${windowRows}>1)`;
const dueBinds = (now) => [now - decisionDelay, now - decisionDelay - singleSenderGrace];

// Lazy like settleMmr, and from the cron trigger. A failure is logged and the
// next request retries; it never fails bot sessions or their receipts.
export async function settleCustomGames(db) {
  const now = Date.now();
  await isolated(async () => {
    // Decided games accumulate while staged receipts stay few: staged receipts
    // drive every lookup that joins them, so a sweep never walks decided games.
    // A game has some sixteen of them, and the sweep comes with nearly every request of the
    // receiver: it steps by the index from one staged game to the next and looks at each once.
    const work = await db.prepare(`WITH RECURSIVE games(id) AS (
        SELECT MIN(game_id) FROM custom_receipts UNION ALL
        SELECT (SELECT MIN(game_id) FROM custom_receipts WHERE game_id>games.id) FROM games WHERE id IS NOT NULL
      ), staged AS (SELECT id,(SELECT status FROM custom_games WHERE id=games.id) AS status FROM games WHERE id IS NOT NULL)
      SELECT
        EXISTS(SELECT 1 FROM custom_games WHERE ${due}) AS due,
        EXISTS(SELECT 1 FROM staged WHERE status='admitted') AS backlog,
        EXISTS(SELECT 1 FROM custom_games WHERE status='collecting' AND first_valid_at IS NULL AND created_at<?)
          OR EXISTS(SELECT 1 FROM staged s WHERE s.status IS NULL
            AND EXISTS(SELECT 1 FROM custom_receipts r WHERE r.game_id=s.id AND r.received_at<?))
          OR EXISTS(SELECT 1 FROM custom_games WHERE w3c_state='waiting' AND decided_at<?) AS stale`)
      .bind(...dueBinds(now), now - staleAfter, now - staleAfter, now - w3cWait).first();
    if (work.due) {
      const { results } = await db.prepare(`SELECT id FROM custom_games WHERE ${due}
        ORDER BY first_valid_at,id LIMIT ?`).bind(...dueBinds(now), decisionsPerSweep).all();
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
  const fingerprint = results[0]?.fingerprint, w3c = !!fingerprint && parseRecord(recordBytes(fingerprint).slice(0, -3)).source === "w3c";
  if (new Set(results.map((d) => d.sender_slot)).size < 2) {
    // A request that read its clock before T0 + 60 s commits its vote a few
    // D1 round trips later: wait out the grace before closing the game.
    if (game.first_valid_at > now - decisionDelay - singleSenderGrace) return;
    // W3Champions alone gives the roster and the result, and the link checks the
    // sender's own BattleTag against it: one sender is enough to wait for it.
    if (!w3c) return close(db, id, now, "unconfirmed", "single_sender");
  }
  if (w3c) return awaitW3Champions(db, game, fingerprint, now);
  return admit(db, game, fingerprint, now);
}

// Only the hourly import lists a W3Champions game: it alone knows the
// BattleTags and the result. The admitted declaration keeps its staged
// statistics and timeline for that import, with the same veto rule as admit.
// A waiting game is always collecting: only its expiry or its link ends the wait.
const awaitW3Champions = (db, game, fingerprint, now) => db.batch([
  db.prepare(`UPDATE custom_games SET w3c_state='waiting',decided_at=?,fingerprint=?,source='w3c'
    WHERE id=? AND status='collecting' AND w3c_state IS NULL AND NOT EXISTS(SELECT 1 FROM custom_declarations d
      WHERE d.game_id=custom_games.id AND d.received_at<custom_games.first_valid_at+?
        AND (d.valid=0 OR d.fingerprint<>?))`).bind(now, fingerprint, game.id, decisionDelay, fingerprint),
]);

// Later declarations can only harden a refusal, so it closes at once. A single
// sender is final only while the window still holds the one declaration it was
// decided on: a vote stored inside the window after decide() read it keeps the
// game collecting, and the next sweep decides again. Staged receipts are
// dropped only once the game is decided.
const close = (db, id, now, status, reason) => db.batch([
  db.prepare(`UPDATE custom_games SET status=?,reason=?,decided_at=? WHERE id=? AND status='collecting'
    AND (?='refused' OR ${windowRows}<2)`).bind(status, reason, now, id, status),
  dropStaged(db, id),
]);

// An unseeded bot lobby g and an admitted custom game c are the same game when
// they agree on everything the bot knows. The bot hosts Battle.net lobbies
// only, so c is never a W3Champions game. Both have the same map and roster by
// slot. The declaration belongs either to the bot's collector or to an enabled
// trusted DNS relay, which also receives declarations from other host collectors.
// Linking only attaches lobby metadata; it leaves the match/receipt owner intact.
// The bot records its start when native loading begins, so
// that start precedes T0 by at most botStartLead. Either one can reach the
// worker first: the admission links the latest such start, and a start stored
// after the admission links the earliest such T0.
const botStartMs = "ROUND((julianday(g.started_at)-2440587.5)*86400000)";
const hosted = `g.ladder_match_id IS NULL AND g.is_test=0 AND c.status='admitted' AND c.source='custom'
  AND NOT EXISTS(SELECT 1 FROM bot_games l WHERE l.ladder_match_id=c.id)
  AND (c.collector_id=(SELECT collector_id FROM bots WHERE id=g.bot_id)
    OR EXISTS(SELECT 1 FROM ingestion_keys k WHERE k.id=c.collector_id AND k.relays_receipts=1 AND k.enabled=1))
  AND c.first_valid_at BETWEEN ${botStartMs} AND ${botStartMs}+${botStartLead}
  AND EXISTS(SELECT 1 FROM matches m WHERE m.id=c.id AND m.map_name=g.map_name AND m.map_version=g.map_version)
  AND (SELECT COUNT(*) FROM bot_game_players WHERE game_id=g.id AND role='player')=4
  AND (SELECT COUNT(*) FROM bot_game_players gp JOIN match_players mp ON mp.player_id=gp.player_id
    AND mp.slot=gp.slot WHERE gp.game_id=g.id AND gp.role='player' AND mp.match_id=c.id)=4`;

// One batch: claim the id, register the ranked roster exactly like
// registerMatch, open the ladder session named by the id, then link the bot
// lobby this game is or, if none, number the game per source.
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
  // A player banned from W3Battle games plays it unrated: the game is refused like a bad roster.
  if (record.source !== "w3c" && (await bannedAmong(db, roster.players.map((p) => p.battletag), now)).length)
    return close(db, game.id, now, "refused", "player_banned");
  // Distinct from any registerMatch hash: no collector request can claim this match.
  const hash = await digest(JSON.stringify({ custom_game: game.id, fingerprint }));
  const ticket = game.id.slice(1);
  const registered = "EXISTS(SELECT 1 FROM matches WHERE id=? AND registration_hash=? AND collector_id=?)";
  await db.batch([
    db.prepare(`UPDATE custom_games SET status='refused',reason='ticket_collision',decided_at=?
      WHERE id=? AND status='collecting' AND (EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=?)
        OR EXISTS(SELECT 1 FROM matches WHERE id=?))`).bind(now, game.id, ticket, game.id),
    // A veto stored inside the window after decide() read it blocks the claim;
    // the next sweep then refuses the game.
    db.prepare(`UPDATE custom_games SET status='admitted',decided_at=?,fingerprint=?,source=?
      WHERE id=? AND status='collecting' AND NOT EXISTS(SELECT 1 FROM custom_declarations d
        WHERE d.game_id=custom_games.id AND d.received_at<custom_games.first_valid_at+?
          AND (d.valid=0 OR d.fingerprint<>?))`)
      .bind(now, fingerprint, record.source, game.id, decisionDelay, fingerprint),
    // A map-declared W3Champions game rates in the W3Champions pool (never a bot lobby: see hosted).
    db.prepare(`INSERT INTO matches(id,map_version,map_name,registration_hash,collector_id,ranked,mmr_pool)
      SELECT ?,?,?,?,?,1,? WHERE EXISTS(SELECT 1 FROM custom_games WHERE id=? AND status='admitted' AND decided_at=?)
      ON CONFLICT(id) DO NOTHING`)
      .bind(game.id, roster.map_version, roster.map_name, hash, game.collector_id,
        record.source === "w3c" ? "w3c" : "ladder", game.id, now),
    ...rosterStatements(db, game.collector_id, roster, hash),
    db.prepare(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at)
      SELECT ?,?,?,? WHERE ${registered} ON CONFLICT DO NOTHING`)
      .bind(game.id, ticket, JSON.stringify({ source: record.source }), Math.floor(now / 1000) + 86400,
        game.id, hash, game.collector_id),
    // A bot lobby stored before this batch is listed instead, under its bot
    // title, and no custom number is spent on it.
    db.prepare(`UPDATE bot_games SET ladder_match_id=? WHERE id=(SELECT g.id FROM custom_games c, bot_games g
      WHERE c.id=? AND ${hosted} ORDER BY ${botStartMs} DESC,g.id LIMIT 1)`).bind(game.id, game.id),
    db.prepare(`UPDATE custom_games SET number=(SELECT COALESCE(MAX(number),0)+1 FROM custom_games WHERE source=?)
      WHERE id=? AND status='admitted' AND decided_at=? AND number IS NULL
        AND NOT EXISTS(SELECT 1 FROM bot_games WHERE ladder_match_id=?)`).bind(record.source, game.id, now, game.id),
    ...contradiction(db, game.id, now),
    dropStaged(db, game.id),
  ]);
}

// The other order: a bot lobby whose start reaches the worker after the
// admission. The outage that delays declarations also holds the bot's start in
// its retry queue, and the bot's own request runs the sweep before storing it.
// The custom number already spent stays a gap. Like the sweep, a failure is
// logged and never fails the bot's request.
const hostedGame = `SELECT c.id FROM bot_games g, custom_games c WHERE g.id=? AND ${hosted}
  ORDER BY c.first_valid_at,c.id LIMIT 1`;
export const linkBotGame = (db, id) => isolated(() => db.batch([db.prepare(`UPDATE bot_games
  SET ladder_match_id=(${hostedGame}) WHERE id=? AND EXISTS(${hostedGame})`).bind(id, id, id)]));

// The cron trigger retries the late links a failure left out: the bot's start
// already succeeded, so the bot never sends it again. Only recent unlinked
// starts can still precede an admission by at most botStartLead.
export async function relinkBotGames(db, now = Date.now()) {
  await isolated(async () => {
    // Apply the batch limit to starts with an eligible declaration. Otherwise the
    // same unrelated lobbies can consume every retry while a later match waits.
    const { results } = await db.prepare(`SELECT g.id FROM bot_games g WHERE g.is_test=0 AND g.ladder_match_id IS NULL
      AND g.started_at>=? AND EXISTS(SELECT 1 FROM custom_games c WHERE ${hosted})
      ORDER BY g.started_at,g.id LIMIT ?`)
      .bind(new Date(now - botStartLead - staleAfter).toISOString(), relinksPerSweep).all();
    for (const { id } of results) await linkBotGame(db, id);
  });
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

// An id without a valid declaration after an hour is never admitted, and a
// W3Champions game the import has not found within w3cWait never will be.
const expire = (db, now) => db.batch([
  db.prepare(`UPDATE custom_games SET status='unconfirmed',reason='no_valid_declaration',decided_at=?
    WHERE status='collecting' AND first_valid_at IS NULL AND created_at<?`).bind(now, now - staleAfter),
  db.prepare(`UPDATE custom_games SET status='unconfirmed',reason='w3c_unmatched',w3c_state=NULL,decided_at=?
    WHERE w3c_state='waiting' AND decided_at<?`).bind(now, now - w3cWait),
  db.prepare(`DELETE FROM custom_receipts
    WHERE (SELECT status FROM custom_games WHERE id=custom_receipts.game_id) IN ('refused','unconfirmed')
      OR (received_at<? AND NOT EXISTS(SELECT 1 FROM custom_games g WHERE g.id=custom_receipts.game_id))`)
    .bind(now - staleAfter),
]);
