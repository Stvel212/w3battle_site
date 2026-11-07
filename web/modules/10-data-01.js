function parseTime(s) {
  return s ? Date.parse(s.replace(" ", "T") + (/[zZ]|[+-]\d\d:?\d\d$/.test(s) ? "" : "Z")) : NaN;
}
// Bot lobbies keep their own numbers; W3Champion and Custom games are numbered
// separately, so every game label and lookup key carries its source.
const GAME_LABELS = { w3c: "W3C ", custom: "Custom " };
const gameRef = (m) => (GAME_LABELS[m.src] || "") + "#" + (m.num ?? ""), gameNo = (m) => GAME_LABELS[m.src] ? gameRef(m) : m.num;
function gameRefOf(text) {
  const r = /^(?:(w3c|w3champions?|custom)(?:\s+game)?\s*:?\s*)?#?\s*(\d+)$/i.exec(String(text ?? "").trim());
  return r && { src: !r[1] ? "bot" : /^w3c/i.test(r[1]) ? "w3c" : "custom", num: r[2] };
}
const isGame = (m, ref) => !!ref && (m.src || "bot") === ref.src && String(m.num) === ref.num;
function normFull(m) {
  const st = m.statistics && m.statistics.status !== "missing" && m.statistics.players ? m.statistics : null, bySlot = {};
  st && st.players.forEach((p) => bySlot[p.slot] = p);
  const players = m.players.map((p) => {
    const s = bySlot[p.slot] || {};
    return {
      slot: p.slot,
      tag: p.battletag,
      region: p.battle_net_region,
      result: p.result,
      cc: p.country_code || null,
      w3c: Number.isFinite(p.w3c_mmr_before) && Number.isFinite(p.w3c_mmr_after) ? [p.w3c_mmr_before, p.w3c_mmr_after - p.w3c_mmr_before] : null,
      race: s.race || null,
      bonus: s.bonus || [],
      aura: s.aura || null,
      ult: s.ultimate || null,
      place: s.place || null,
      alive: s.time_alive_ms || null,
      rerolls: s.rerolls || 0,
      initRace: s.initial_race || null,
      rerollRaces: s.reroll_races || [],
      aspect: s.aspect || null,
      aspectRnd: !!s.aspect_random
    };
  }), tl = m.timeline && m.timeline.events && m.timeline.events.length ? { st: m.timeline.status, e: m.timeline.events.map((e) => [e.slot, e.type, e.id, e.time]) } : null;
  return finish(applyCatalogBuild({
    id: m.id,
    num: m.game_number,
    src: m.source || "bot",
    name: m.game_name,
    ver: m.map_version,
    status: m.status,
    start: m.started_at || m.created_at,
    end: m.finalized_at,
    dur: st ? st.duration_ms : null,
    winner: st ? st.winner_slot : null,
    hasStats: !!st,
    replay: m.replay_url ? safeWebUrl(m.replay_url) : null,
    tl,
    players
  }, G.catalogBuilds));
}
function finish(x) {
  const winners = x.players.filter(p => p.result === 'WIN');
  if (x.status === 'validated') x.winner = winners.length === 1 ? winners[0].slot : null;
  else if (x.status === 'void' || x.status === 'disputed') x.winner = null;
  else if (x.winner == null && winners.length === 1) x.winner = winners[0].slot;
  if (x.players.forEach((p) => {
    !p.place && p.slot === x.winner && (p.place = 1);
  }), x.players.sort((a, b) => (a.place || 9) - (b.place || 9) || a.slot - b.slot), x.t = parseTime(x.start), !x.dur && x.start && x.end) {
    const d = parseTime(x.end) - x.t;
    d > 6e4 && d < 4 * 36e5 && (x.dur = d, x.durApprox = !0);
  }
  return x.races = x.players.map((p) => p.race).filter(Boolean), x;
}
