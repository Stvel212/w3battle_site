// The players' earlier history (the admin panel's /admin/moderation/history): the punishments announced
// and the reports filed in the Discord channel before the site had its Moderation section. An admin
// brings it in from a file made on the owner's computer (tools/discord-reports-build.mjs); every member
// of the staff reads the list, and sees a player's line of it beside a report on them in the queue.
MOD.history = { q: "", page: 1 };
const MOD_PAST_SOURCE = "discord-w3c-reports", MOD_PAST_TAG = /^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u;
// A message of the channel as the server takes it: its day, author, text and the names of its files.
const modPastSaid = (m) => m && typeof m === "object" && !Array.isArray(m) ? { date: /^\d{4}-\d{2}-\d{2}$/.test(m.date) ? m.date : null,
  by: String(m.by || "").replace(/\s+/g, " ").trim().slice(0, 64), text: String(m.text || "").replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, "").trim().slice(0, 1200),
  files: (Array.isArray(m.files) ? m.files : []).slice(0, 5).map((f) => String(f).replace(/\s+/g, " ").trim().slice(0, 100)).filter(Boolean) } : null;
// The file's players as the server takes them: only those banned or muted there.
function modPastPayload(file) {
  const players = file && Array.isArray(file.players) ? file.players : null;
  if (!players || !players.length) throw new Error("bad_history");
  return players.filter((p) => p && typeof p.battletag === "string" && Array.isArray(p.punishments) && p.punishments.length).map((p) => ({ battletag: p.battletag.trim(),
    punishments: (p.punishments || []).slice(0, 20).map((x) => ({ date: x.date || null, text: String(x.punishment || x.text || "").trim().slice(0, 200),
      by: String(x.by || "").trim().slice(0, 64), said: modPastSaid(x.said), report: modPastSaid(x.report) })).filter((x) => x.text),
    reports: Math.max(0, p.reports | 0), reporters: Math.max(0, p.reporters | 0), passedOn: Math.max(0, p.passedOn | 0), first: p.first || null, last: p.last || null,
    reasons: (p.reasons || []).slice(0, 6).map((r) => String(r).trim().slice(0, 160)).filter(Boolean),
    messages: (p.messages || []).map(modPastSaid).filter((m) => m && (m.text || m.files.length)).slice(0, 40) })).filter((p) => p.punishments.length);
}
// Sent in parts of up to fifty players and some 200 KB, which one request takes; the first part takes
// out what the source held before. Tags the site does not take as BattleTags are left out and counted.
function modPastParts(players) {
  const parts = [], bytes = (s) => s.length + s.replace(/[\x00-\x7f]/g, "").length * 2;
  let part = [], size = 0;
  for (const p of players) {
    const n = bytes(JSON.stringify(p));
    part.length && (part.length === 50 || size + n > 2e5) && (parts.push(part), part = [], size = 0);
    part.push(p), size += n;
  }
  return part.length && parts.push(part), parts;
}
async function modPastImport(file, say) {
  const all = modPastPayload(JSON.parse(await file.text())), ok = all.filter((p) => MOD_PAST_TAG.test(p.battletag));
  if (!ok.length) throw new Error("bad_history");
  let done = 0;
  for (const [i, part] of modPastParts(ok).entries()) {
    await MODAPI("history/import", { source: MOD_PAST_SOURCE, reset: i === 0, total: ok.length, players: part });
    say(modT("pastProgress", { n: done += part.length, all: ok.length }));
  }
  return { saved: ok.length, skipped: all.length - ok.length };
}
// A message's text, its line breaks kept; a link to a player's W3Champions page reads as their BattleTag.
function modPastText(s) {
  return String(s || "").split(/(https?:\/\/(?:www\.)?w3champions\.com\/player\/[^\s/,)\]]+)/).map((part, i) => {
    if (i % 2 === 0) return esc(part);
    let tag = part.replace(/^.*\/player\//, "");
    try {
      tag = decodeURIComponent(tag);
    } catch {
    }
    return `<b>${esc(tag)}</b>`;
  }).join("");
}
const modPastMsg = (m) => `<li class="modpastmsg"><span class="muted small">${esc(m.date || "")}${m.by ? " · " + esc(m.by) : ""}</span>
    ${m.text ? `<div class="modpasttext">${modPastText(m.text)}</div>` : ""}${m.files.length ? `<span class="muted small">${modT("pastFiles")}: ${m.files.map(esc).join(", ")}</span>` : ""}</li>`;
// A moderator's "Report <tag>" line names no punishment: it reads "Punished".
const modPastWhat = (x) => x.text === "punished" ? modT("pastPunishedOne") : esc(x.text);
function modPastCard(p, open) {
  return `<article class="panel modcard"><div class="modcard-h"><span>${modPlayer(p.battletag)}</span>${p.punishments.length ? `<span class="pill modst ms-new">${modT("pastPunished", { n: p.punishments.length })}</span>` : ""}
      <span class="pill">${modT("pastReports", { n: p.reports, k: p.reporters })}</span>${p.passedOn ? `<span class="pill">${modT("pastPassed", { n: p.passedOn })}</span>` : ""}
      <span class="muted small modcard-d">${esc(p.first || "")}${p.last && p.last !== p.first ? " — " + esc(p.last) : ""}</span></div>
    ${p.punishments.length ? `<ul class="modpast">${p.punishments.map((x) => `<li><b>${modPastWhat(x)}</b> <span class="muted small">${esc(x.date || "")}${x.by ? " · " + esc(x.by) : ""}</span>
      ${x.report ? `<div class="small"><span class="muted">${modT("pastAnswer")}</span><ul class="modpastmsgs">${modPastMsg(x.report)}</ul></div>` : ""}</li>`).join("")}</ul>` : ""}
    ${p.reasons.length ? `<p class="small muted modtext">${modT("pastReasons")}: ${p.reasons.map(esc).join(" · ")}</p>` : ""}
    ${p.messages.length ? `<details class="modpastall"${open ? " open" : ""}><summary class="small">${modT("pastMessages", { n: p.messages.length })}</summary>
      <ol class="modpastmsgs">${p.messages.map(modPastMsg).join("")}</ol></details>` : ""}</article>`;
}
// Beside a report in the queue: what is known of the player from before, and the site's own count
// when this is not the only report on them here.
function modPastLine(r) {
  const h = r.history, parts = [];
  if (!h) return "";
  // The latest punishments (the file lists them newest first), one a line: the punishment, the rule,
  // then the day and the moderator; the rest behind the link.
  const n = h.punishments.length, when = (x) => [x.date, x.by].filter(Boolean).map(esc).join(" · ");
  const line = (x) => {
    const [what, ...why] = x.text === "punished" ? [modT("pastPunishedOne")] : String(x.text).split(" — ");
    return `<li><b class="modpastp">${esc(what)}</b>${why.length ? ` — ${esc(why.join(" — "))}` : ""}${when(x) ? ` <span class="muted">${when(x)}</span>` : ""}</li>`;
  };
  const list = n ? `<div class="modhist-h"><b>${modT("pastWasN", { n })}</b></div><ul class="modhist-l">${h.punishments.slice(0, 5).map(line).join("")}${n > 5 ? `<li class="muted">${modT("pastShown", { n: n - 5 })}</li>` : ""}</ul>` : "";
  (h.reports || h.passedOn) && parts.push(modT("pastDiscord", { n: h.reports, k: h.reporters }) + (h.passedOn ? ", " + modT("pastPassed", { n: h.passedOn }) : ""));
  (h.site > 1 || h.siteResolved > 0) && parts.push(modT("pastSite", { n: h.site, r: h.siteResolved }));
  return list || parts.length ? `<div class="small modhist">${list}${parts.length || n ? `<p class="muted">${n ? "" : modT("pastBefore") + ": "}${parts.join(" · ")}${n ? `${parts.length ? " · " : ""}<a href="/admin/moderation/history" data-history="${esc(r.target)}">${modT("pastMore")}</a>` : ""}</p>` : ""}</div>` : "";
}
async function adModHistory(box) {
  const S = MOD.history, d = await MODAPI(`history?page=${S.page}&q=${encodeURIComponent(S.q)}`);
  const loaded = d.imports.map((i) => modT("pastLoaded", { n: i.players, p: i.punished, d: esc(fdateFull(i.at)), who: esc(String(i.by || "").split("#")[0]) })).join(" ") || modT("pastNothing");
  box.innerHTML = `<div class="sec-h"><h2>${modT("past")}</h2><a href="/admin/moderation">← ${modT("toQueue")}</a></div>
    <p class="muted small">${modT("pastLead")}</p>
    ${d.canImport ? `<section class="panel mgbox modimport"><b>${modT("pastImport")}</b><p class="muted small">${modT("pastImportHint")}</p>
      <div class="modsend"><label class="sr" for="modpastfile">${modT("pastImport")}</label><input type="file" id="modpastfile" accept=".json,application/json">
        <p class="modmsg ok" role="status">${loaded}</p><button type="button" class="btn primary" id="modpastgo">${modT("pastImportGo")}</button></div></section>`
    : `<p class="muted small">${loaded}</p>`}
    <div class="filters"><label class="sr" for="modpq">${t("adm.search")}</label><input id="modpq" type="search" placeholder="${esc(modT("playerPh"))}" value="${esc(S.q)}"><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <div class="modlist">${d.players.map((p) => modPastCard(p, d.players.length === 1)).join("") || `<div class="panel empty">${modT(S.q ? "pastNone" : "pastNothing")}</div>`}</div>${fpager(d.page, d.pages, (p) => "/admin/moderation/history/" + p)}`;
  box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adModHistory(box);
  });
  const go = $("#modpastgo");
  go && (go.onclick = async () => {
    const file = $("#modpastfile").files[0], msg = box.querySelector(".modimport .modmsg"), say = (text, ok) => (msg.textContent = text, msg.className = "modmsg" + (ok ? " ok" : ""));
    if (!file) return void say(modT("pastChoose"));
    go.disabled = !0, say(modT("pastProgress", { n: 0, all: "…" }), !0);
    try {
      const r = await modPastImport(file, (text) => say(text, !0));
      adminToast(modT("pastDone", { n: r.saved }) + (r.skipped ? " " + modT("pastSkipped", { n: r.skipped }) : "")), S.page = 1, await adModHistory(box);
    } catch (e) {
      say(e instanceof SyntaxError || e.message === "bad_history" ? modT("e.bad_history") : MODERR(e)), go.disabled = !1;
    }
  });
  let tmr;
  $("#modpq").oninput = (e) => {
    clearTimeout(tmr), tmr = setTimeout(() => {
      S.q = e.target.value.trim(), S.page = 1, adModHistory(box).then(() => {
        const i = $("#modpq");
        i.focus(), i.setSelectionRange(i.value.length, i.value.length);
      });
    }, 300);
  };
}
