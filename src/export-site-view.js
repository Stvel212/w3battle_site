// The site's view of a day's export document (?view=site): the fields its pages read and nothing
// else. The whole document also carries every MMD ballot, receipt and departure and a second copy of
// the statistics as a match card, which the site never reads: about three fifths of the bytes it had to
// download, parse and keep for every day of the history. The values kept are the document's own,
// untouched, under the same names, so web/modules/10-data-01.js reads either form.
const pick = (from, names) => Object.fromEntries(names.filter((name) => name in from).map((name) => [name, from[name]]));

const matchFields = ["id", "game_number", "source", "game_name", "map_version", "status", "started_at", "created_at",
  "finalized_at", "replay_url"];
const playerFields = ["slot", "battletag", "battle_net_region", "result", "w3c_mmr_before", "w3c_mmr_after"];
const statisticFields = ["slot", "race", "bonus", "aura", "ultimate", "place", "time_alive_ms", "rerolls", "initial_race",
  "reroll_races", "aspect", "aspect_random"];
const eventFields = ["slot", "type", "id", "time"];

function matchView(m) {
  const s = m.statistics, t = m.timeline;
  return { ...pick(m, matchFields), players: m.players.map((p) => pick(p, playerFields)),
    statistics: s && s.status !== "missing" && s.players
      ? { ...pick(s, ["status", "winner_slot", "duration_ms"]), players: s.players.map((p) => pick(p, statisticFields)) }
      : s ? { status: s.status } : null,
    timeline: t && t.events && t.events.length ? { status: t.status, events: t.events.map((e) => pick(e, eventFields)) }
      : t ? { status: t.status } : null };
}

// From the text of the whole document to the text of the site's view of it.
export function siteView(body) {
  const document = JSON.parse(body);
  return JSON.stringify({ schema_version: document.schema_version, view: "site", date: document.date, timezone: document.timezone,
    total_matches: document.total_matches, matches: document.matches.map(matchView) });
}
