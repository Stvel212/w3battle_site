import { ApiError, isSlot } from "./http.js";

// c02 match-stats card (map branch "ladder"). The compact packet replaces the r4
// card: race/aura/ultimate/bonus travel as small table indices instead of 24-bit
// rawcodes, the winner field is gone (implied by place == 1) and no separate
// duration is sent (it equals the winner's alive time). Output matches
// decodeStatistics so the rest of the pipeline is unchanged.
//
// Frozen tables shared with the map (wurst/Ladder/LadderStatistics.wurst,
// SCLadderStatsTables). Append-only: never reorder or remove an entry.
const RACE = ["A190","A191","A192","A193","A194","A195","A196","A197","A198","A199","A19A","A19B","A19C","A19D","A19E","A19F","A19G","A19H","A19J","A19I","A19K","A19L"];
const AURA = ["A04A","A0B9","A0A8","A0A9","A0IE","A0AW","A0V7","A0V9","A09T","A103","A0AE","A104","InAu","A0AP","A0AQ","A1DW","A1DY","A0AZ","A0AC","A0AT","A0AR","A1BW","A1C0","A0AU","A0AY","A18E","A211","A214","A215","A0AV","A0JY","A34G","A28V","A19P","A19R","A19T","A1EA","A1EC"];
const ULT  = ["A0VV","A0OC","A0OD","A0QW","A0R6","A0R2","A0PQ","A0OB","A0SF","A24P","A24X"];
const BONUS = ["bshi","e00I","e00Q","e00S","e00V","e00W","e00Y","e010","e013","e015","eaoe","eaom","eaow","eate","edab","eden","edob","edos","emow","etoa","etoe","etol","etrp","h01C","h01R","h01T","h01U","h01V","h01W","h02A","h02B","h02E","h02F","h02R","h02S","h02X","h02Y","h02Z","h030","h031","h032","h033","h034","h035","h036","h037","h038","h039","h03A","h03B","h03C","h03D","h03E","h03G","h03J","h03K","h03L","h03M","h03N","h03O","h03P","h03R","h03S","h03U","h0BQ","h0RU","halt","harm","hars","hbar","hbla","hcas","hctw","hgra","hgtw","hlum","hvlt","hwtw","n00A","n00B","n00C","n00D","n00E","n00F","n00G","n00H","n00I","n00J","n00K","n00S","n00Y","n00Z","n011","n013","n014","n016","n018","n01D","n01K","n01M","n01P","n01Q","n01X","n01Y","n021","n024","n026","n02B","n02C","n02E","n02F","n02G","n02J","n02K","n02L","n02M","n02N","n02O","n02P","n032","n033","n034","n035","n036","n037","n038","n039","n03A","n03B","n03C","n041","n04M","n04R","n05J","n05Q","n05S","n05U","n05V","n05X","n05Z","n061","n064","n065","n066","n08T","n991","ncb0","ncb1","ncb2","ncb3","ncb4","ncb6","ncb7","ncb8","ncb9","ncba","ncbb","ncbc","ncbd","ncnt","nct1","nct2","ndch","ndh0","ndh1","ndrb","nef0","nef2","nef3","nef4","nef5","nef6","nefm","negm","nft1","nfv0","nfv2","nfv3","nfv4","ngwr","nmer","nmr0","nmr3","nmr4","nmr5","nmr6","nmr7","nmr9","nmra","nmrb","nmrc","nmrf","nmrk","npgf","npgr","nshp","nttt","nvr0","nvr1","nvr2","nwc1","nwc2","o02E","o02V","o04B","o04H","o04T","o04W","o04X","o05F","o05H","o05J","o05L","o05M","o05O","o05Q","o05S","o05U","o05V","o05Y","oalt","obar","obea","ocbw","ofor","ofrt","ogre","oshy","ostr","otrb","otto","ovln","u00R","u012","u022","uaod","ugol","ugrv","unp1","unp2","usap","ushp"];

const alphabet = "0123456789abcdefghijklmnopqrstuv";
const rawAlphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

// A reader over one base32 card payload (LSB first), with the map's Sel encoding.
function cardReader(payload) {
  if (typeof payload !== "string" || !/^[0-9a-v]{1,96}$/.test(payload))
    throw new ApiError(400, "invalid_card_payload");
  let bit = 0;
  const take = (width) => {
    let result = 0;
    for (let n = 0; n < width; n++, bit++) {
      const index = Math.floor(bit / 5);
      if (index >= payload.length) throw new ApiError(400, "truncated_card_payload");
      result += ((alphabet.indexOf(payload[index]) >> (bit % 5)) & 1) * 2 ** n;
    }
    return result;
  };
  // A nonzero 24-bit base62 rawcode, zero is absent. Only used for the Sel raw
  // fallback (a code the map could not find in its own table).
  const rawcode = () => {
    let value = take(24);
    if (value === 0) return null;
    if (value > 62 ** 4) throw new ApiError(400, "invalid_card_rawcode");
    value--;
    let text = "";
    for (let n = 0; n < 4; n++) { text = rawAlphabet[value % 62] + text; value = Math.floor(value / 62); }
    return text;
  };
  // Sel: 0 = absent, 1 = raw fallback (24 bits), N >= 2 = table[N - 2].
  const sel = (width, table) => {
    const value = take(width);
    if (value === 0) return null;
    if (value === 1) return rawcode();
    if (value - 2 >= table.length) throw new ApiError(400, "invalid_card_index");
    return table[value - 2];
  };
  // The flushed packet is exactly the bits written, padded to the next base32 char.
  const done = () => { if (payload.length !== Math.ceil(bit / 5)) throw new ApiError(400, "invalid_card_length"); };
  // More characters than the fields read so far fill: a tail follows.
  const more = () => payload.length > Math.ceil(bit / 5);
  return { take, sel, done, more };
}

// What a player picked: race, bonuses, aura, ultimate and the race rerolls.
function readPicks(take, sel) {
  const race = sel(5, RACE);
  const bonus = [sel(8, BONUS), sel(8, BONUS)].filter(Boolean);
  const aura = sel(6, AURA), ultimate = sel(4, ULT);
  return { race, bonus, aura, ultimate };
}
function readRerolls(take, sel) {
  const rerolls = take(2);
  let initial_race = null;
  const reroll_races = [];
  if (rerolls >= 1) { initial_race = sel(5, RACE); reroll_races.push(sel(5, RACE)); }
  if (rerolls >= 2) reroll_races.push(sel(5, RACE));
  return { rerolls, initial_race, reroll_races };
}

// The tail both cards end with from map 1.59b: per player Draconid's aspect
// (1 Blue, 2 Black, 3 Green; 0 none) and whether it was random. Older cards end
// before it. A player with no aspect gets no fields.
function readAspects(take, more, players) {
  if (!more()) return;
  for (const p of players) {
    const aspect = take(2), random = take(1);
    if (aspect) p.aspect = aspect, p.aspect_random = random === 1;
  }
}

// Decode one c02 card payload (variable length base32) into the statistics shape.
export function decodeCardC02(payload) {
  const { take, sel, done, more } = cardReader(payload);
  const players = Array.from({ length: 4 }, (_, slot) => {
    const picks = readPicks(take, sel);
    const place = take(2) + 1, time_alive_ms = take(17) * 1000;
    return { slot, ...picks, place, time_alive_ms, ...readRerolls(take, sel) };
  });
  readAspects(take, more, players);
  done();

  const winner = players.find((p) => p.place === 1);
  if (!winner) throw new ApiError(400, "invalid_card_winner");
  const winner_slot = winner.slot, duration_ms = winner.time_alive_ms;
  const places = players.map((p) => p.place);
  if (new Set(places).size !== 4 || players.some((p) => p.time_alive_ms > duration_ms))
    throw new ApiError(400, "invalid_card_statistics");
  return { winner_slot, duration_ms, players };
}

// Receive one r8 card fragment (version 8, event "card"). Fragments are stored
// until the whole set arrives, then decoded and persisted into match_statistics
// exactly like the r4 final card, so the site renders it unchanged. The winner's
// WIN (or a loser's loss) is recorded so the match validates.
export async function receiveCard(db, collector, data) {
  if (data.event !== "card" || !isSlot(data.slot) ||
      typeof data.ticket !== "string" || !/^[0-9a-f]{15}$/.test(data.ticket) ||
      !Number.isInteger(data.parts) || data.parts < 1 || data.parts > 3 ||
      !Number.isInteger(data.part) || data.part < 0 || data.part >= data.parts ||
      typeof data.payload !== "string" || !/^[0-9a-v]{1,25}$/.test(data.payload))
    throw new ApiError(400, "invalid_card_fragment");
  const session = await db.prepare(`SELECT s.match_id,s.expires_at,m.collector_id FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id WHERE ticket=?`).bind(data.ticket).first();
  if (!session || session.collector_id !== collector) throw new ApiError(404, "session_not_found");
  if (session.expires_at <= Math.floor(Date.now() / 1000)) throw new ApiError(410, "session_expired");
  const inserted = await db.batch([db.prepare(`INSERT INTO card_fragments(match_id,sender_slot,part,parts,payload)
    VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING`).bind(session.match_id, data.slot, data.part, data.parts, data.payload)]);
  const { results } = await db.prepare(`SELECT part,parts,payload FROM card_fragments
    WHERE match_id=? AND sender_slot=? ORDER BY part`).bind(session.match_id, data.slot).all();
  const row = results.find((r) => r.part === data.part);
  if (row.payload !== data.payload || row.parts !== data.parts)
    throw new ApiError(409, "conflicting_card_fragment");
  let event = null;
  if (results.length === data.parts) {
    const stats = decodeCardC02(results.map((r) => r.payload).join(""));
    const payload = JSON.stringify({ ...stats, wire_version: 8 });
    // Preserve a loser's earlier self-report instead of replacing it with a wider ballot.
    event = stats.winner_slot === data.slot ? "w" + stats.winner_slot : "l";
    await db.batch([
      db.prepare(`INSERT INTO match_statistics(match_id,sender_slot,payload) VALUES(?,?,?)
        ON CONFLICT DO NOTHING`).bind(session.match_id, data.slot, payload),
      db.prepare(`INSERT INTO ladder_receipts(ticket,slot,event)
        SELECT ?,?,? WHERE EXISTS(SELECT 1 FROM match_statistics WHERE match_id=? AND sender_slot=? AND payload=?)
        ON CONFLICT DO NOTHING`).bind(data.ticket, data.slot, event, session.match_id, data.slot, payload),
    ]);
    const stored = await db.prepare(`SELECT payload FROM match_statistics WHERE match_id=? AND sender_slot=?`)
      .bind(session.match_id, data.slot).first();
    if (stored.payload !== payload) throw new ApiError(409, "conflicting_card_statistics");
  }
  return { duplicate: inserted[0].meta.changes === 0, match_id: session.match_id,
    fragments_received: results.length, complete: results.length === data.parts, event };
}

// c03 picks card (W3Champions games, map 1.59a fix7 onward): the c02 fields a
// player has chosen so far, without place and alive time, sent twice during play
// (round 0 at 5 min, round 1 at 25 min). A game the map never finishes (every
// opponent left and the winner closed it at once) has no c02 card; its picks
// still give the site the races and bonuses (w3c-link.js).
export function decodePicksC03(payload) {
  const { take, sel, done, more } = cardReader(payload);
  const players = Array.from({ length: 4 }, (_, slot) => ({ slot, ...readPicks(take, sel), ...readRerolls(take, sel) }));
  readAspects(take, more, players);
  done();
  return { players };
}

// Reference tables, exported for tests and tooling.
export const CARD_TABLES = { RACE, AURA, ULT, BONUS };
