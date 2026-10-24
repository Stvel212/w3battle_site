export const matchClient = String.raw`
function matchTime(match) {
  if (!match.started_at) return "Start time unavailable";
  const value = match.started_at.includes("T") ? match.started_at : match.started_at.replace(" ", "T") + "Z";
  const time = new Date(value);
  if (Number.isNaN(+time)) return "Start time unavailable";
  const label = time.toLocaleString("en-GB", {
    day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit",
    timeZoneName: "short",
  });
  return (match.time_source === "map" ? "Start observed: " : "") + label;
}
function matchResult(match) {
  if (match.winner) {
    const winner = element("span", "🏆 " + match.winner, "match-winner");
    addCountry(winner, (match.players || []).find(p => p.battletag === match.winner) || {});
    winner.setAttribute("aria-label", "Winner: " + match.winner);
    return winner;
  }
  let label = "In progress";
  if (match.drawn) label = "Draw";
  else if (match.status === "void") label = "No winner";
  else if (match.status === "disputed") label = "Results disputed";
  else if (match.status === "untracked") label = "Results unavailable";
  else if (match.started_at && Date.now() - Date.parse(match.started_at.includes("T") ?
    match.started_at : match.started_at.replace(" ", "T") + "Z") > 6 * 3600000)
    label = "Results incomplete";
  return element("span", label, "badge " + match.status);
}
function renderMatches(data) {
  const list = byId("match-list");
  const opened = new Set([...list.querySelectorAll("details[open]")].map((row) => row.dataset.matchId));
  const focused = list.contains(document.activeElement) ? document.activeElement.closest("details")?.dataset.matchId : null;
  if (!data.matches.length) {
    list.replaceChildren(element("p", "No games started yet.", "empty"));
    return;
  }
  list.replaceChildren(...data.matches.map((match) => {
    const row = element("details", undefined, "match");
    row.dataset.matchId = match.id;
    row.open = opened.has(match.id);
    const summary = element("summary", undefined, "match-summary");
    const arrow = element("span", "›", "match-chevron");
    arrow.setAttribute("aria-hidden", "true");
    const content = element("div", undefined, "match-content");
    // Only bot lobbies use the bare #number; other titles carry their own numbering.
    const bot = !match.source || match.source === "bot";
    const metadata = (match.game_number && bot ? "#" + match.game_number + " · " : "") + matchTime(match);
    const time = element("small", metadata, "match-time");
    const top = element("div", undefined, "match-top");
    top.append(element("strong", match.game_name || match.map_name, "match-name"), matchResult(match));
    content.append(time, top);
    if (!match.game_name) content.append(element("small", "Original lobby name unavailable", "match-legacy"));
    const players = match.players || [];
    const roster = element("div", "Players: ", "match-players");
    players.forEach((player, index) => {
      if (index) roster.append(" / ");
      roster.append(addCountry(element("span", player.battletag), player));
    });
    content.append(roster);
    summary.append(arrow, content);
    const losses = players.filter((p) => p.result === "LOSS");
    const body = element("div", undefined, "match-losses");
    body.append(element("div", match.winner ? "Losses" : "Recorded losses", "match-losses-label"));
    if (losses.length) {
      const names = element("ul");
      for (const player of losses) names.append(addCountry(element("li", player.battletag), player));
      body.append(names);
    } else body.append(element("p", "No losses recorded.", "match-no-losses"));
    if (!match.winner && !match.drawn) body.append(element("small", "No winner recorded.", "match-note"));
    if (match.drawn && losses.length) body.append(element("small", "Losses recorded before the draw are retained.", "match-note"));
    if (match.recovery_method === "three_confirmed_losses")
      body.append(element("small", "Historical result recovered from three confirmed losses.", "match-note"));
    row.append(summary, body);
    return row;
  }));
  if (focused) [...list.children].find((row) => row.dataset.matchId === focused)?.querySelector("summary").focus({ preventScroll: true });
}
`;
