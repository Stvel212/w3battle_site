// The players' earlier history (the admin panel's /admin/moderation/history): the punishments announced
// and the reports filed in the Discord channel before the site had its Moderation section. An admin
// brings it in from a file made on the owner's computer (tools/discord-reports-build.mjs); every member
// of the staff reads the list, and sees a player's line of it beside a report on them in the queue.
MOD.history = { q: "", page: 1 };
const MOD_PAST_SOURCE = "discord-w3c-reports", MOD_PAST_TAG = /^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u;
// The file's players as the server takes them; a player with nothing against them is left out.
function modPastPayload(file) {
  const players = file && Array.isArray(file.players) ? file.players : null;
  if (!players || !players.length) throw new Error("bad_history");
  return players.filter((p) => p && typeof p.battletag === "string" && (p.reports || p.passedOn || (p.punishments || []).length)).map((p) => ({ battletag: p.battletag.trim(),
    punishments: (p.punishments || []).slice(0, 20).map((x) => ({ date: x.date || null, text: String(x.punishment || x.text || "").trim().slice(0, 200), link: x.message || x.link || "" })).filter((x) => x.text),
    reports: Math.max(0, p.reports | 0), reporters: Math.max(0, p.reporters | 0), passedOn: Math.max(0, p.passedOn | 0), first: p.first || null, last: p.last || null,
    reasons: (p.reasons || []).slice(0, 6).map((r) => String(r).trim().slice(0, 160)).filter(Boolean), links: (p.messages || p.links || []).slice(0, 10) }));
}
// Sent in parts of fifty; the first part takes out what the source held before. Tags the site does not
// take as BattleTags are left out and counted.
async function modPastImport(file, say) {
  const all = modPastPayload(JSON.parse(await file.text())), ok = all.filter((p) => MOD_PAST_TAG.test(p.battletag));
  if (!ok.length) throw new Error("bad_history");
  for (let i = 0; i < ok.length; i += 50) {
    await MODAPI("history/import", { source: MOD_PAST_SOURCE, reset: i === 0, total: ok.length, players: ok.slice(i, i + 50) });
    say(modT("pastProgress", { n: Math.min(i + 50, ok.length), all: ok.length }));
  }
  return { saved: ok.length, skipped: all.length - ok.length };
}
const modPastLink = (href, label) => `<a href="${esc(href)}" target="_blank" rel="noopener nofollow">${label}</a>`;
function modPastCard(p) {
  return `<article class="panel modcard"><div class="modcard-h"><span>${modPlayer(p.battletag)}</span>${p.punishments.length ? `<span class="pill modst ms-new">${modT("pastPunished", { n: p.punishments.length })}</span>` : ""}
      <span class="pill">${modT("pastReports", { n: p.reports, k: p.reporters })}</span>${p.passedOn ? `<span class="pill">${modT("pastPassed", { n: p.passedOn })}</span>` : ""}
      <span class="muted small modcard-d">${esc(p.first || "")}${p.last && p.last !== p.first ? " — " + esc(p.last) : ""}</span></div>
    ${p.punishments.length ? `<ul class="modpast">${p.punishments.map((x) => `<li><b>${esc(x.text)}</b> <span class="muted small">${esc(x.date || "")}</span>${x.link ? " " + modPastLink(x.link, modT("pastMessage")) : ""}</li>`).join("")}</ul>` : ""}
    ${p.reasons.length ? `<p class="small muted modtext">${modT("pastReasons")}: ${p.reasons.map(esc).join(" · ")}</p>` : ""}
    ${p.links.length ? `<p class="small modmeta">${p.links.map((l, i) => modPastLink(l, modT("pastMessage") + " " + (i + 1))).join("")}</p>` : ""}</article>`;
}
// Beside a report in the queue: what is known of the player from before, and the site's own count
// when this is not the only report on them here.
function modPastLine(r) {
  const h = r.history, parts = [];
  if (!h) return "";
  h.punishments.length && parts.push(`<b class="modpastp">${modT("pastWas")}: ${h.punishments.map((x) => esc(x.text) + (x.date ? " (" + esc(x.date) + ")" : "")).join("; ")}</b>`);
  (h.reports || h.passedOn) && parts.push(modT("pastDiscord", { n: h.reports, k: h.reporters }) + (h.passedOn ? ", " + modT("pastPassed", { n: h.passedOn }) : ""));
  (h.site > 1 || h.siteResolved > 0) && parts.push(modT("pastSite", { n: h.site, r: h.siteResolved }));
  return parts.length ? `<p class="small modhist">${modT("pastBefore")}: ${parts.join(" · ")}${h.punishments.length || h.reports || h.passedOn ? ` <a href="/admin/moderation/history" data-history="${esc(r.target)}">${modT("pastMore")}</a>` : ""}</p>` : "";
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
    <div class="modlist">${d.players.map(modPastCard).join("") || `<div class="panel empty">${modT(S.q ? "pastNone" : "pastNothing")}</div>`}</div>${fpager(d.page, d.pages, (p) => "/admin/moderation/history/" + p)}`;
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
