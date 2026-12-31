import { applyCatalogBuild } from "../web/catalog-build.js";
import catalogBuilds from "../web/games/survival-chaos/catalog-builds.json" with { type: "json" };
import { winnerOf } from "./day-counts.js";

// A game with statistics as the pages read it (normFull and finish of web/modules/10-data-01.js), out of a day's document or its
// site's view, for the counts that go by the pages' own rules: the codes are those of the catalogue, whichever the game's own
// version of the map had for them, and the winner of whom the statistics give no place has the first.
export { catalogBuilds };
export function gameOf(m) {
  const slots = new Map(m.statistics.players.map((s) => [s.slot, s])), winner = winnerOf(m), events = m.timeline?.events;
  const players = m.players.map((p) => {
    const s = slots.get(p.slot) || {};
    return { slot: p.slot, tag: p.battletag, race: s.race || null, initRace: s.initial_race || null, bonus: s.bonus || [], aura: s.aura || null,
      ult: s.ultimate || null, place: s.place || (p.slot === winner ? 1 : null), alive: s.time_alive_ms || null, rerolls: s.rerolls || 0 };
  });
  const game = applyCatalogBuild({ id: m.id, src: m.source || "bot", ver: m.map_version, start: m.started_at || m.created_at, players,
    tl: events?.length ? { e: events.map((e) => [e.slot, e.type, e.id, e.time]) } : null }, catalogBuilds);
  game.players.sort((a, b) => (a.place || 9) - (b.place || 9) || a.slot - b.slot);
  return game;
}
