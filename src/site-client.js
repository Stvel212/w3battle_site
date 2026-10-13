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
  const r = await fetch(path, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) {
    const e = new Error("Request failed");
    e.status = r.status;
    throw e;
  }
  return r.json();
}
function date(value) {
  if (!value) return "";
  const d = new Date(
    value.includes("T") ? value : value.replace(" ", "T") + "Z",
  );
  return Number.isNaN(+d)
    ? ""
    : d.toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
}
function badge(match) {
  const names = {
    validated: "Verified",
    pending: "Awaiting " + match.reports_received + "/4",
    void: "Unranked",
    disputed: "Conflicting reports",
  };
  return element(
    "span",
    names[match.status] || match.status,
    "badge " + match.status,
  );
}
function renderLadder(data) {
  const body = byId("players");
  body.replaceChildren();
  if (!data.players.length) {
    const row = element("tr"),
      cell = element("td", undefined, "empty");
    cell.colSpan = 6;
    cell.append(
      element("strong", "The ladder starts with the first verified match."),
      element(
        "span",
        "Player records will appear here as results are confirmed.",
      ),
    );
    row.append(cell);
    body.append(row);
    return;
  }
  for (const p of data.players) {
    const row = element("tr");
    row.append(element("td", String(p.rank).padStart(2, "0")));
    const name = element("td"),
      button = element("button", p.battletag, "linkbutton");
    button.type = "button";
    button.addEventListener("click", () => findPlayer(p.battletag));
    name.append(button);
    row.append(name);
    for (const value of [p.rating, p.wins, p.losses, p.winrate + "%"])
      row.append(element("td", value));
    body.append(row);
  }
}
function renderMatches(data) {
  const list = byId("match-list");
  list.replaceChildren();
  if (!data.matches.length) {
    list.append(element("p", "No matches have been reported yet.", "muted"));
    return;
  }
  for (const match of data.matches) {
    const row = element("div", undefined, "match"),
      top = element("div", undefined, "match-top");
    top.append(
      element("strong", match.winner ? match.winner + " won" : match.map_name),
      badge(match),
    );
    row.append(
      top,
      element(
        "small",
        match.map_version +
          " · " +
          date(match.finalized_at || match.created_at),
      ),
    );
    list.append(row);
  }
}
let searching = 0;
async function findPlayer(tag) {
  const own = ++searching,
    status = byId("search-status"),
    panel = byId("profile");
  byId("tag").value = tag;
  status.textContent = "Finding player…";
  panel.hidden = true;
  try {
    const p = await get("/v1/players?battletag=" + encodeURIComponent(tag));
    if (own !== searching) return;
    panel.replaceChildren();
    const top = element("div", undefined, "profile-header"),
      close = element("button", "Close", "linkbutton");
    close.type = "button";
    close.addEventListener("click", () => {
      panel.hidden = true;
    });
    top.append(element("h3", p.battletag), close);
    panel.append(
      top,
      element(
        "p",
        (p.rank ? "Rank #" + p.rank : "Not ranked yet") +
          " · " +
          p.rating +
          " rating",
      ),
      element(
        "p",
        p.wins +
          " wins · " +
          p.losses +
          " losses" +
          (p.winrate === null ? "" : " · " + p.winrate + "% win rate"),
        "muted",
      ),
    );
    if (p.matches.length) {
      const list = element("ul");
      for (const m of p.matches) {
        const delta =
          m.rating_change === null
            ? ""
            : (m.rating_change > 0 ? " +" : " ") + m.rating_change;
        list.append(
          element(
            "li",
            (m.result ||
              {
                pending: "Awaiting results",
                void: "Unranked",
                disputed: "Conflicting reports",
              }[m.status] ||
              m.status) +
              delta +
              " · " +
              date(m.finalized_at || m.created_at),
          ),
        );
      }
      panel.append(list);
    }
    panel.hidden = false;
    status.textContent = "";
  } catch (e) {
    if (own !== searching) return;
    status.textContent =
      e.status === 404
        ? "No record for this player yet."
        : e.status === 400
          ? "Enter a full BattleTag, including # and its digits."
          : "Player records are temporarily unavailable. Please try again.";
  }
}
byId("search").addEventListener("submit", (event) => {
  event.preventDefault();
  findPlayer(byId("tag").value.trim());
});
let refreshing = false;
async function refresh() {
  if (refreshing) return;
  refreshing = true;
  const status = byId("refresh-status");
  const results = await Promise.allSettled([
    get("/v1/leaderboard"),
    get("/v1/matches?limit=10"),
    get("/v1/summary"),
  ]);
  if (results[0].status === "fulfilled") renderLadder(results[0].value);
  else if (byId("players").textContent.includes("Loading leaderboard")) {
    const cell = byId("players").querySelector("td");
    cell.textContent =
      "Standings are temporarily unavailable. Retrying automatically…";
  }
  if (results[1].status === "fulfilled") renderMatches(results[1].value);
  else if (byId("match-list").textContent.includes("Loading matches"))
    byId("match-list").replaceChildren(
      element(
        "p",
        "Match history is temporarily unavailable. Retrying automatically…",
        "muted",
      ),
    );
  if (results[2].status === "fulfilled") {
    const s = results[2].value;
    byId("ranked-players").textContent = s.ranked_players;
    byId("validated-matches").textContent = s.validated_matches;
    byId("pending-matches").textContent = s.pending_matches;
  }
  const failed = results.some((r) => r.status === "rejected");
  status.classList.toggle("error", failed);
  status.textContent = failed
    ? "Some results could not be refreshed. Retrying automatically…"
    : "Updated " +
      new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }) +
      " · Refreshes every 30 seconds";
  refreshing = false;
}
refresh();
setInterval(() => {
  if (!document.hidden) refresh();
}, 30000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) refresh();
});
`;
