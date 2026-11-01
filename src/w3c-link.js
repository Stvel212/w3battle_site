import { ApiError } from "./http.js";
import { decodeStatistics, receiveStatistics } from "./match-statistics.js";
import { decodeFinalStatistics, persistFinalStatistics } from "./final-statistics.js";
import { receiveTimeline } from "./match-timeline.js";
import { countryObservation, recordCountry } from "./player-country.js";
import { decodeCardC02, receiveCard } from "./card-c02.js";
import { decodeDeclaration } from "./custom-declaration.js";

// A W3Champions game is the declared game of the map when it began at most
// startLead before the map's first valid declaration (native loading, mode
// selection, delivery) and its length agrees with the map's own clock.
const startLead = 15 * 60000;
const startSlack = 2 * 60000;
const lengthSlack = 2 * 60000;
const playerEvents = new Set(["s", "l", "w0", "w1", "w2", "w3"]);

// The map's final card, once every sender that sent one agrees on it.
export async function stagedStatistics(db, id) {
  const { results } = await db.prepare("SELECT body FROM custom_receipts WHERE game_id=? ORDER BY seq").bind(id).all();
  const cards = new Set(), parts = new Map(), c02 = new Map();
  for (const { body } of results) {
    const data = JSON.parse(body);
    try {
      // r8 c02 card (map 1.59 fix5 onward): fragments per sender, decoded once all arrive.
      if (data.version === 8 && data.event === "card") {
        const sender = c02.get(data.slot) ?? { parts: data.parts, payloads: new Map() };
        if (sender.parts === data.parts) c02.set(data.slot, (sender.payloads.set(data.part, data.payload), sender));
      }
      if (data.version === 4 && data.event === "final") cards.add(JSON.stringify(decodeFinalStatistics(data.payload)));
      if (data.version === 3 && data.event === "stats") {
        const sender = parts.get(data.slot) ?? new Map();
        parts.set(data.slot, sender.set(data.part, data.payload));
      }
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
    }
  }
  for (const sender of parts.values()) {
    if (sender.size !== 3) continue;
    try {
      cards.add(JSON.stringify(decodeStatistics([0, 1, 2].map((part) => sender.get(part)).join(""))));
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
    }
  }
  for (const { parts: n, payloads } of c02.values()) {
    if (payloads.size !== n) continue;
    try {
      cards.add(JSON.stringify(decodeCardC02(Array.from({ length: n }, (_, part) => payloads.get(part)).join(""))));
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;
    }
  }
  return cards.size === 1 ? JSON.parse([...cards][0]) : null;
}

// Slot by BattleTag: the map places 1 to 4, W3Champions ranks 0 to 3. A
// single unplaced slot takes the single unmatched player; anything less
// complete or contradictory links nothing.
export function slotsByRank(card, game) {
  const byRank = new Map(game.players.map((p) => [p.rank, p.battletag]));
  if (byRank.size !== 4 || ![0, 1, 2, 3].every((rank) => byRank.has(rank))) return null;
  const slots = new Map();
  const open = [];
  for (const player of card.players) {
    if (player.place === null) open.push(player.slot);
    else slots.set(byRank.get(player.place - 1), player.slot);
  }
  const unmatched = game.players.filter((p) => !slots.has(p.battletag));
  if (open.length > 1 || unmatched.length !== open.length) return null;
  if (open.length) slots.set(unmatched[0].battletag, open[0]);
  const winner = game.players.find((p) => p.won);
  return slots.size === 4 && slots.get(winner.battletag) === card.winner_slot ? slots : null;
}

// FLO renames only the other seats, so each sender's declaration keeps its own
// BattleTag: [slot, tag] for every one of them.
async function declaredTags(db, id) {
  const { results } = await db.prepare(`SELECT sender_slot,part_count,part,payload FROM custom_declaration_parts
    WHERE game_id=? ORDER BY sender_slot,part_count,part,payload`).bind(id).all();
  const senders = new Map();
  for (const row of results) {
    const key = row.sender_slot + "/" + row.part_count;
    senders.set(key, [...(senders.get(key) ?? []), row]);
  }
  const tags = [];
  for (const rows of senders.values()) {
    let payloads = [""];
    for (let part = 0; part < rows[0].part_count; part++)
      payloads = payloads.flatMap((prefix) => rows.filter((r) => r.part === part).map((r) => prefix + r.payload));
    for (const payload of payloads) tags.push(...(decodeDeclaration(id, payload).revealed ?? []));
  }
  return tags;
}

// Every declared tag sits in its slot among the game's players. One sender may
// play under a BattleTag W3Champions lists differently (a renamed or second
// account) when at least two other senders confirm the seats and its tag is no
// other player's of the game.
export function tagsAgree(tags, slots) {
  const seat = new Map([...slots].map(([battletag, s]) => [battletag.toLowerCase(), s]));
  const wrong = tags.filter(([slot, tag]) => seat.get(tag.toLowerCase()) !== slot);
  if (wrong.some(([, tag]) => seat.has(tag.toLowerCase()))) return false;
  const off = new Set(wrong.map(([slot]) => slot));
  const on = new Set(tags.map(([slot]) => slot).filter((slot) => !off.has(slot)));
  return off.size === 0 || off.size === 1 && on.size >= 2;
}

const agrees = (candidate, card, game) =>
  candidate.first_valid_at >= game.startedMs - startSlack && candidate.first_valid_at <= game.startedMs + startLead &&
  card.duration_ms <= game.endedMs - game.startedMs + lengthSlack &&
  card.duration_ms >= game.endedMs - game.startedMs - startLead;

// Each game gets the one waiting declaration that fits it, and that
// declaration fits no other game of the sweep; otherwise neither is linked.
export async function findLinks(db, games) {
  if (!games.length) return new Map();
  const first = Math.min(...games.map((g) => g.startedMs)) - startSlack;
  const last = Math.max(...games.map((g) => g.startedMs)) + startLead;
  const { results } = await db.prepare(`SELECT id,collector_id,first_valid_at FROM custom_games
    WHERE w3c_state='waiting' AND first_valid_at BETWEEN ? AND ?
      AND NOT EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=substr(custom_games.id,2))`)
    .bind(first, last).all();
  const fits = new Map(games.map((g) => [g.id, []]));
  const claims = new Map();
  for (const candidate of results) {
    const card = await stagedStatistics(db, candidate.id);
    if (!card) continue;
    const tags = await declaredTags(db, candidate.id);
    for (const game of games) {
      const slots = agrees(candidate, card, game) && slotsByRank(card, game);
      if (!slots || !tagsAgree(tags, slots)) continue;
      fits.get(game.id).push({ id: candidate.id, collector: candidate.collector_id, slots });
      claims.set(candidate.id, (claims.get(candidate.id) ?? 0) + 1);
    }
  }
  const links = new Map();
  for (const [id, found] of fits)
    if (found.length === 1 && claims.get(found[0].id) === 1) links.set(id, found[0]);
  return links;
}

// The map's details for a linked game. The result and the rating come from
// W3Champions alone: no map receipt here can submit a ballot or a departure.
export async function attachW3cReceipt(db, collector, data) {
  let result;
  if (data.version === 5 || data.version === 6) result = await receiveTimeline(db, collector, data);
  else if (data.version === 4) result = await persistFinalStatistics(db, collector, data);
  else if (data.version === 8) result = await receiveCard(db, collector, data);
  else if (data.version === 3) result = await receiveStatistics(db, collector, data);
  else if ((data.version === undefined || data.version === 1) && playerEvents.has(data.event)) {
    const inserted = await db.batch([db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM ladder_sessions s JOIN matches m ON m.id=s.match_id
        WHERE s.ticket=? AND m.collector_id=?) ON CONFLICT DO NOTHING`)
      .bind(data.ticket, data.slot, data.event, data.ticket, collector)]);
    result = { duplicate: inserted[0].meta.changes === 0 };
  } else return { ignored: true };
  await recordCountry(db, collector, data, countryObservation(data.country));
  return result;
}

// Staged receipts of a linked game, in arrival order. A refused receipt is
// dropped as the receiver would drop it; a server failure keeps it for the next sweep.
export async function attachStaged(db, id, collector) {
  const { results } = await db.prepare("SELECT seq,body FROM custom_receipts WHERE game_id=? ORDER BY seq").bind(id).all();
  for (const row of results) {
    try {
      await attachW3cReceipt(db, collector, { ...JSON.parse(row.body), ticket: id.slice(1) });
    } catch (error) {
      if (!(error instanceof ApiError) || error.status >= 500) throw error;
    }
    await db.batch([db.prepare("DELETE FROM custom_receipts WHERE seq=?").bind(row.seq)]);
  }
}

// A W3Champions game imported before its declaration could be linked keeps its
// import seats (by BattleTag). Its map card and the players' start and end
// receipts are moved onto those seats, so the site shows the races and bonuses;
// the result and the rating stay W3Champions' own.
export async function attachLate(db, matchId, link) {
  const seats = new Map((await db.prepare(`SELECT mp.slot,p.battletag FROM match_players mp
    JOIN players p ON p.id=mp.player_id WHERE mp.match_id=?`).bind(matchId).all()).results
    .map((r) => [r.battletag.toLowerCase(), r.slot]));
  const seat = new Map([...link.slots].map(([tag, slot]) => [slot, seats.get(tag.toLowerCase())]));
  if (seat.size !== 4 || [...seat.values()].some((v) => !Number.isInteger(v))) return false;
  const card = await stagedStatistics(db, link.id);
  if (!card) return false;
  const ticket = link.id.slice(1);
  const moved = { ...card, winner_slot: seat.get(card.winner_slot),
    players: card.players.map((p) => ({ ...p, slot: seat.get(p.slot) })).sort((a, b) => a.slot - b.slot) };
  const payload = JSON.stringify({ ...moved, wire_version: 8 });
  const { results } = await db.prepare("SELECT body FROM custom_receipts WHERE game_id=?").bind(link.id).all();
  const senders = new Set(), events = [];
  for (const { body } of results) {
    const data = JSON.parse(body);
    if (!seat.has(data.slot)) continue;
    if (data.version === 8 && data.event === "card") senders.add(seat.get(data.slot));
    if ((data.version === undefined || data.version === 1) && data.event === "s") events.push([seat.get(data.slot), "s"]);
  }
  // The card stands in for each sender's end receipt, as the map's own card does.
  senders.forEach((slot) => events.push([slot, slot === moved.winner_slot ? "w" + slot : "l"]));
  const claimed = "EXISTS(SELECT 1 FROM custom_games WHERE id=? AND w3c_state='waiting')";
  await db.batch([
    db.prepare(`INSERT INTO ladder_sessions(match_id,ticket,snapshot,expires_at) SELECT ?,?,?,? WHERE ${claimed}
      AND NOT EXISTS(SELECT 1 FROM ladder_sessions WHERE match_id=?) ON CONFLICT DO NOTHING`)
      .bind(matchId, ticket, JSON.stringify({ source: "w3c" }), Math.floor(Date.now() / 1000) + 86400, link.id, matchId),
    ...[...senders].map((slot) => db.prepare(`INSERT INTO match_statistics(match_id,sender_slot,payload)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=? AND match_id=?) ON CONFLICT DO NOTHING`)
      .bind(matchId, slot, payload, ticket, matchId)),
    ...events.map(([slot, event]) => db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
      SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=? AND match_id=?) ON CONFLICT DO NOTHING`)
      .bind(ticket, slot, event, ticket, matchId)),
    db.prepare(`UPDATE custom_games SET w3c_state='linked',w3c_match_id=? WHERE id=? AND w3c_state='waiting'
      AND EXISTS(SELECT 1 FROM ladder_sessions WHERE ticket=? AND match_id=?)`).bind(matchId, link.id, ticket, matchId),
    // Its staged receipts carry map slots: they must never be attached as they are.
    db.prepare(`DELETE FROM custom_receipts WHERE game_id=? AND EXISTS(SELECT 1 FROM custom_games
      WHERE id=? AND w3c_match_id=?)`).bind(link.id, link.id, matchId),
  ]);
  return true;
}
