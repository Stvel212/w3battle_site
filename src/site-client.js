export const client = String.raw`
"use strict";
const byId = (id) => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = String(text);
  if (className) node.className = className;
  return node;
}
async function get(path) {
  const response = await fetch(path, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) {
    const error = new Error("Request failed");
    error.status = response.status;
    throw error;
  }
  return response.json();
}
function date(value) {
  if (!value) return "";
  const parsed = new Date(value.includes("T") ? value : value.replace(" ", "T") + "Z");
  return Number.isNaN(+parsed) ? "" : parsed.toLocaleString(undefined, {
    month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });
}
function emptyLadder(title, detail) {
  const row = element("tr");
  const cell = element("td", undefined, "empty");
  cell.colSpan = 6;
  cell.append(element("strong", title));
  if (detail) cell.append(element("span", detail));
  row.append(cell);
  byId("players").replaceChildren(row);
}
function renderLadder(data, region) {
  if (!data.players.length) {
    emptyLadder(region ? "No ranked players in this region yet." : "No ranked players yet.",
      "Three verified games are required to enter the ladder.");
    return;
  }
  const body = byId("players");
  const rows = [];
  for (const player of data.players) {
    const row = element("tr");
    const rank = element("td");
    rank.append(element("span", player.rank, "rank-number"));
    const name = element("td");
    const button = element("button", undefined, "player-link");
    button.type = "button";
    button.setAttribute("aria-label", "View " + player.battletag);
    const split = player.battletag.lastIndexOf("#");
    button.append(element("span", player.battletag.slice(0, split), "battletag-name"),
      element("span", player.battletag.slice(split), "battletag-suffix"));
    button.addEventListener("click", () => findPlayer(player.battletag));
    name.append(button);
    const location = element("td");
    location.append(element("span", player.region_label || "—",
      player.region_label ? "" : "unknown-region"));
    if (!player.region_label) location.setAttribute("aria-label", "Region unknown");
    row.append(rank, name, location);
    for (const value of [player.wins, player.losses, Number(player.winrate).toFixed(1) + "%"])
      row.append(element("td", value));
    rows.push(row);
  }
  const firstRender = !body.dataset.loaded;
  body.replaceChildren(...rows);
  body.dataset.loaded = "true";
  if (firstRender) {
    body.classList.add("reveal");
    setTimeout(() => body.classList.remove("reveal"), 700);
  }
}
function badge(match) {
  const names = { validated: "Verified", pending: "Awaiting " + match.reports_received + "/4",
    void: "Unranked", disputed: "Conflicting reports" };
  return element("span", names[match.status] || match.status, "badge " + match.status);
}
function renderMatches(data) {
  const list = byId("match-list");
  if (!data.matches.length) {
    list.replaceChildren(element("p", "No matches reported yet.", "empty"));
    return;
  }
  list.replaceChildren(...data.matches.map((match) => {
    const row = element("article", undefined, "match");
    const top = element("div", undefined, "match-top");
    top.append(element("strong", match.winner ? match.winner + " won" : match.map_name), badge(match));
    row.append(top, element("small", match.map_version + " — " +
      date(match.finalized_at || match.created_at)));
    return row;
  }));
}
let searchRequest = 0;
function closeProfile() {
  searchRequest++;
  byId("profile").close();
  byId("search-status").textContent = "";
}
function record(label, value) {
  const group = element("div");
  group.append(element("dt", label), element("dd", value));
  return group;
}
async function findPlayer(tag) {
  const own = ++searchRequest;
  const panel = byId("profile");
  const status = byId("search-status");
  byId("tag").value = tag;
  status.textContent = "Finding player…";
  panel.close();
  try {
    const player = await get("/v1/players?battletag=" + encodeURIComponent(tag));
    if (own !== searchRequest) return;
    const heading = element("div", undefined, "dialog-heading");
    const title = element("h2", player.battletag);
    title.id = "profile-title";
    const close = element("button", "×", "close-dialog");
    close.type = "button";
    close.setAttribute("aria-label", "Close player profile");
    close.addEventListener("click", closeProfile);
    heading.append(title, close);
    const stats = element("dl", undefined, "profile-record");
    stats.append(record("Wins", player.wins), record("Losses", player.losses),
      record("Win rate", player.winrate === null ? "—" : Number(player.winrate).toFixed(1) + "%"));
    const rank = player.rank ? "Rank #" + player.rank :
      "Unranked. Three verified games required.";
    panel.replaceChildren(heading, element("p", rank), stats);
    if (player.matches.length) {
      const list = element("ul", undefined, "profile-games");
      for (const match of player.matches) {
        const result = match.result || {
          pending: "Awaiting results", void: "Unranked", disputed: "Conflicting reports",
        }[match.status] || match.status;
        const item = element("li");
        item.append(element("span", result),
          element("time", date(match.finalized_at || match.created_at)));
        list.append(item);
      }
      panel.append(list);
    }
    status.textContent = "";
    panel.showModal();
  } catch (error) {
    if (own !== searchRequest) return;
    status.textContent = error.status === 404 ? "No record for this player yet." :
      error.status === 400 ? "Enter a full BattleTag, including # and its digits." :
      "Player records are temporarily unavailable. Please try again.";
  }
}
byId("search").addEventListener("submit", (event) => {
  event.preventDefault();
  findPlayer(byId("tag").value.trim());
});
byId("profile").addEventListener("cancel", () => { searchRequest++; });
for (const id of ["profile", "rules"]) {
  byId(id).addEventListener("click", (event) => {
    if (event.target !== byId(id)) return;
    const rect = byId(id).getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
      if (id === "profile") closeProfile();
      else byId(id).close();
    }
  });
}
byId("open-rules").addEventListener("click", () => byId("rules").showModal());
byId("rules").querySelector(".close-dialog").addEventListener("click", () => byId("rules").close());
byId("select-map").addEventListener("click", () => { byId("map-selector").open = false; });
document.addEventListener("click", (event) => {
  if (!byId("map-selector").contains(event.target)) byId("map-selector").open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") byId("map-selector").open = false;
});
function selectView() {
  const matches = location.hash === "#matches";
  byId("ladder").hidden = matches;
  byId("matches").hidden = !matches;
  byId("region").disabled = matches;
  for (const id of ["ladder", "matches"]) {
    const active = (id === "matches") === matches;
    if (active) byId(id + "-tab").setAttribute("aria-current", "page");
    else byId(id + "-tab").removeAttribute("aria-current");
  }
}
for (const id of ["ladder", "matches"]) {
  byId(id + "-tab").addEventListener("click", (event) => {
    event.preventDefault();
    if (location.hash !== "#" + id) history.pushState(null, "", "#" + id);
    selectView();
  });
}
window.addEventListener("hashchange", selectView);
window.addEventListener("popstate", selectView);
selectView();
let ladderRequest = 0, loadedRegion = null, matchesLoading = false;
async function refreshLadder() {
  const region = byId("region").value;
  const own = ++ladderRequest;
  const body = byId("players"), status = byId("refresh-status");
  body.setAttribute("aria-busy", "true");
  if (region !== loadedRegion) emptyLadder("Loading leaderboard…");
  try {
    const data = await get("/v1/leaderboard" + (region ? "?region=" + encodeURIComponent(region) : ""));
    if (own !== ladderRequest) return;
    renderLadder(data, region);
    loadedRegion = region;
    status.classList.remove("error");
    status.textContent = "";
  } catch {
    if (own !== ladderRequest) return;
    if (region !== loadedRegion) emptyLadder("Standings are temporarily unavailable.", "Retrying automatically.");
    status.classList.add("error");
    status.textContent = "Could not refresh standings. Retrying automatically.";
  } finally {
    if (own === ladderRequest) body.removeAttribute("aria-busy");
  }
}
async function refreshMatches() {
  if (matchesLoading) return;
  matchesLoading = true;
  try {
    renderMatches(await get("/v1/matches?limit=20"));
    byId("match-list").dataset.loaded = "true";
  } catch {
    if (!byId("match-list").dataset.loaded)
      byId("match-list").replaceChildren(element("p", "Match history is temporarily unavailable. Retrying automatically.", "empty"));
  } finally { matchesLoading = false; }
}
function refresh() {
  refreshLadder();
  refreshMatches();
}
byId("region").addEventListener("change", refreshLadder);
refresh();
setInterval(() => { if (!document.hidden) refresh(); }, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });

`;
