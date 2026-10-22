import { matchClient } from "./match-client.js";
import { paginationClient } from "./pagination-client.js";
import { countryClient } from "./country-client.js";
export const client = String.raw`
"use strict";
const byId = (id) => document.getElementById(id);
function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = String(text);
  if (className) node.className = className;
  return node;
}
${countryClient}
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
      "Three validated games are required to enter the ladder.");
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
    name.append(addCountry(button, player));
    const location = element("td");
    location.append(element("span", player.region_label || "—",
      player.region_label ? "" : "unknown-region"));
    if (!player.region_label) location.setAttribute("aria-label", "Region unknown");
    row.append(rank, name, location);
    for (const value of [player.wins, player.losses, player.mmr])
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
${matchClient}
${paginationClient}
let searchRequest = 0, profilePager = null;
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
async function findPlayer(tag, page = 1) {
  const own = ++searchRequest;
  const panel = byId("profile");
  const status = byId("search-status");
  byId("tag").value = tag;
  status.textContent = "Finding player…";
  const keepOpen = panel.open && byId("profile-title")?.textContent === tag;
  if (keepOpen) profilePager?.setLoading(true);
  else panel.close();
  try {
    const player = await get("/v1/players?battletag=" + encodeURIComponent(tag) + "&limit=10&page=" + page);
    if (own !== searchRequest) return;
    const heading = element("div", undefined, "dialog-heading");
    const title = element("h2", player.battletag);
    title.id = "profile-title";
    const close = element("button", "×", "close-dialog");
    close.type = "button";
    close.setAttribute("aria-label", "Close player profile");
    close.addEventListener("click", closeProfile);
    heading.append(title, close);
    const flag = countryFlag(player);
    if (flag) heading.insertBefore(flag, title);
    const stats = element("dl", undefined, "profile-record");
    stats.append(record("Wins", player.wins), record("Losses", player.losses),
      record("MMR", player.mmr + (player.provisional ? " (provisional)" : "")));
    const rank = player.rank ? "Rank #" + player.rank :
      "Unranked. Three validated games required.";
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
    profilePager = createPagination(panel, "Player history", next => findPlayer(player.battletag, next));
    profilePager.render(player.pagination);
    const profileStatus = element("p", "", "statusline error");
    profileStatus.id = "profile-status";
    profileStatus.setAttribute("role", "status");
    panel.append(profileStatus);
    status.textContent = "";
    if (!panel.open) panel.showModal();
    if (keepOpen) panel.querySelector('.pagination [aria-current="page"]').focus({ preventScroll: true });
  } catch (error) {
    if (own !== searchRequest) return;
    status.textContent = error.status === 404 ? "No record for this player yet." :
      error.status === 400 ? "Enter a full BattleTag, including # and its digits." :
      "Player records are temporarily unavailable. Please try again.";
    if (keepOpen) byId("profile-status").textContent = status.textContent;
  } finally {
    if (own === searchRequest) profilePager?.setLoading(false);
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
const ladderPager = createPagination(byId("ladder-pagination"), "Leaderboard", page => refreshLadder(page));
const matchesPager = createPagination(byId("matches-pagination"), "Matches", page => refreshMatches(page));
let ladderRequest = 0, loadedRegion = null, ladderLoading = false, matchesLoading = false;
async function refreshLadder(page = ladderPager.page, regionChanged = false) {
  if (ladderLoading && !regionChanged) return;
  const changedPage = page !== ladderPager.page;
  const region = byId("region").value;
  const own = ++ladderRequest;
  const body = byId("players"), status = byId("refresh-status");
  ladderLoading = true;
  ladderPager.setLoading(true);
  body.setAttribute("aria-busy", "true");
  if (region !== loadedRegion) emptyLadder("Loading leaderboard…");
  try {
    const data = await get("/v1/leaderboard?limit=20&page=" + page + (region ? "&region=" + encodeURIComponent(region) : ""));
    if (own !== ladderRequest) return;
    renderLadder(data, region);
    ladderPager.setLoading(false);
    ladderPager.render(data.pagination);
    if (changedPage) focusHeading("ladder-heading");
    loadedRegion = region;
    status.classList.remove("error");
    status.textContent = "";
  } catch {
    if (own !== ladderRequest) return;
    if (region !== loadedRegion) emptyLadder("Standings are temporarily unavailable.", "Retrying automatically.");
    status.classList.add("error");
    status.textContent = "Could not refresh standings. Retrying automatically.";
  } finally {
    if (own === ladderRequest) {
      body.removeAttribute("aria-busy");
      ladderLoading = false;
      ladderPager.setLoading(false);
    }
  }
}
async function refreshMatches(page = matchesPager.page) {
  if (matchesLoading) return;
  const changedPage = page !== matchesPager.page;
  matchesLoading = true;
  matchesPager.setLoading(true);
  byId("match-list").setAttribute("aria-busy", "true");
  try {
    const data = await get("/v1/matches?limit=20&page=" + page);
    renderMatches(data);
    matchesPager.setLoading(false);
    matchesPager.render(data.pagination);
    if (changedPage) focusHeading("matches-heading");
    byId("match-list").dataset.loaded = "true";
    byId("matches-status").textContent = "";
  } catch {
    byId("matches-status").textContent = "Could not load match history. Please try again.";
    if (!byId("match-list").dataset.loaded)
      byId("match-list").replaceChildren(element("p", "Match history is temporarily unavailable. Retrying automatically.", "empty"));
  } finally {
    matchesLoading = false;
    matchesPager.setLoading(false);
    byId("match-list").removeAttribute("aria-busy");
  }
}
function focusHeading(id) {
  const heading = byId(id);
  heading.tabIndex = -1;
  heading.scrollIntoView({ block: "start" });
  heading.focus({ preventScroll: true });
}
function refresh() {
  refreshLadder();
  refreshMatches();
}
byId("region").addEventListener("change", () => {
  ladderPager.reset();
  refreshLadder(1, true);
});
refresh();
setInterval(() => { if (!document.hidden) refresh(); }, 30000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) refresh(); });

`;
