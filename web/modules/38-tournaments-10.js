// Substitutes: people apply after the main registration (until the tournament ends or the organizer closes the list);
// the organizer swaps one of them (or a waiting applicant) into the bracket for a player there, nothing else changes.
const tourLive = (x) => ["registration", "upcoming", "running"].includes(x.status);
// The players of the bracket who can be swapped out: in a running single elimination, those still in the last round.
function tourField(x) {
  const list = x.field || [];
  if (x.mode === "team" || x.status !== "running" || !x.rounds.length) return list;
  const last = new Set(x.rounds[x.rounds.length - 1].lobbies.flatMap((l) => l.players.map((p) => tlc(p.bt))));
  return list.filter((bt) => last.has(tlc(bt)));
}
// The organizer and the staff see the linked Discord of the applicants and substitutes, and copy their mentions at once
// (a ping in our Discord when a substitute is needed).
const tdisc = (x, bt) => {
  const d = x.discord && x.discord[bt];
  return d ? `<a class="tdisc" href="https://discord.com/users/${esc(d.id)}" target="_blank" rel="noopener" title="${esc(t("tour.discord.open"))}">@${esc(d.name || d.id)}</a>` : "";
};
function tourPingBox(x, list, label) {
  if (!x.discord) return "";
  const ids = list.map((bt) => x.discord[bt]).filter(Boolean), missing = list.length - ids.length;
  if (!list.length) return "";
  return `<div class="tping">${ids.length ? `<button type="button" class="btn ghost2 sm" data-ping="${esc(ids.map((d) => "<@" + d.id + ">").join(" "))}">${label} · ${ids.length}</button>` : ""}<span class="muted small" data-pingmsg>${missing ? t("tour.discord.missing", { n: missing }) : ""}</span></div>`;
}
function tourPingBind(box) {
  box.querySelectorAll("[data-ping]").forEach((b) => b.onclick = async () => {
    const msg = b.parentNode.querySelector("[data-pingmsg]");
    try {
      await navigator.clipboard.writeText(b.dataset.ping), msg.textContent = t("tour.discord.copied");
    } catch {
      msg.textContent = b.dataset.ping;
    }
  });
}
// The organizer's swap: who goes out of the bracket, who comes in.
function tourSwapBox(x) {
  if (!x.me || !x.me.canManage || !tourLive(x) || !x.bench || x.mode !== "team" && x.status === "running" && x.format !== "se") return "";
  const field = tourField(x), bench = x.bench;
  if (x.mode === "team" && !x.team.teams.length) return "";
  const teamOf = (bt) => x.mode === "team" ? (x.team.teams.find((tm) => tm.members.some((m) => tlc(m) === tlc(bt))) || {}).name : "";
  return `<section class="panel tbox tswap"><h3>${t("tour.subs.swapTitle")}</h3><p class="muted small">${t("tour.subs.swapHint")}</p>
    ${bench.length && field.length ? `<div class="mgrow"><label class="tf"><span>${t("tour.subs.out")}</span><select data-swout><option value="">—</option>${field.map((bt) => `<option value="${esc(bt)}">${esc(bt)}${teamOf(bt) ? " · " + esc(teamOf(bt)) : ""}</option>`).join("")}</select></label>
      <label class="tf"><span>${t("tour.subs.in")}</span><select data-swin><option value="">—</option>${bench.map((bt) => `<option value="${esc(bt)}">${esc(bt)}${x.subs.some((s) => tlc(s.bt) === tlc(bt)) ? "" : " · " + esc(t("tour.subs.applicant"))}</option>`).join("")}</select></label>
      <button type="button" class="btn primary sm" data-swap>${t("tour.subs.swap")}</button></div>` : `<p class="muted">${t("tour.subs.noBench")}</p>`}
    <p class="terr" role="alert"></p></section>`;
}
function tourSwapBind(x, box, tab) {
  const sec = box.querySelector(".tswap"), b = sec && sec.querySelector("[data-swap]");
  if (!b) return;
  b.onclick = async () => {
    const out = sec.querySelector("[data-swout]").value, inn = sec.querySelector("[data-swin]").value, err = sec.querySelector(".terr");
    if (!out || !inn) return void (err.textContent = t("tour.err.bad_swap"));
    try {
      await TAPI("action", { id: x.id, action: "swap", out, in: inn }), tgo(x.id, tab);
    } catch (e) {
      err.textContent = TERR(e);
    }
  };
}
// The tab: the list, the button to apply as a substitute; for the organizer the list's controls and the swap.
function tourSubs(x, box) {
  const me = x.me || {}, manage = !!me.canManage, live = tourLive(x);
  const state = !live ? t("tour.subs.over") : x.subsOpen ? t("tour.subs.open") : t("tour.subs.closed");
  const self = !live || !x.subsOpen && !me.sub ? "" : !me.battletag ? `${bnetButton()}<span class="muted small">${t("tour.loginToJoin")}</span>` : me.registered ? `<span class="muted small">${t("tour.subs.youPlay")}</span>` : me.sub ? `<span class="pill ok">✓ ${t("tour.subs.youIn")}</span><button class="btn ghost2" type="button" data-subleave>${t("tour.leave")}</button>` : `<button class="btn primary" type="button" data-subjoin>${t("tour.subs.join")}</button>`;
  box.innerHTML = `<section class="panel tbox tsubs"><h3>${t("tour.subs.title")} · ${x.subs.length}</h3>
      <p class="muted small">${t("tour.subs.hint")}</p><p class="small"><b>${state}</b></p>
      <div class="treg">${self}<span class="terr" role="alert" id="tsuberr"></span></div>
      ${manage && live ? `<div class="mgrow"><button type="button" class="btn ghost2 sm" data-subsopen="${x.subsOpen ? 0 : 1}">${x.subsOpen ? t("tour.subs.close") : t("tour.subs.reopen")}</button><div id="tsubpick"></div></div>` : ""}
      ${manage ? tourPingBox(x, x.bench || x.subs.map((p) => p.bt), t("tour.discord.pingBench")) : ""}
      ${x.subs.length ? `<ul class="tplist">${x.subs.map((p) => `<li>${tdot(p.bt)}${tname(p.bt)}${regBadge(p.bt)}${tdisc(x, p.bt)}<span class="tpend"><span class="muted small">${tdate(p.at)}</span>${manage && live ? `<button type="button" class="linkbtn danger" data-subrm="${esc(p.bt)}">${t("adm.remove")}</button>` : ""}</span></li>`).join("")}</ul>` : `<p class="muted">${t("tour.subs.none")}</p>`}</section>
    ${tourSwapBox(x)}`;
  const err = $("#tsuberr"), run = async (path, body) => {
    try {
      await TAPI(path, Object.assign({ id: x.id }, body)), tgo(x.id, "subs");
    } catch (e) {
      err && (err.textContent = TERR(e));
    }
  };
  const j = box.querySelector("[data-subjoin]"), l = box.querySelector("[data-subleave]"), o = box.querySelector("[data-subsopen]");
  j && (j.onclick = () => run("register", { sub: !0 }));
  l && (l.onclick = () => run("unregister", { sub: !0 }));
  o && (o.onclick = () => run("action", { action: "subsopen", open: o.dataset.subsopen === "1" }));
  box.querySelectorAll("[data-subrm]").forEach((b) => b.onclick = () => run("action", { action: "subremove", battletag: b.dataset.subrm }));
  $("#tsubpick") && tourPicker($("#tsubpick"), { taken: () => [...x.subs.map((p) => p.bt), ...x.players.map((p) => p.bt)], onPick: (bt) => run("action", { action: "subadd", battletag: bt }) });
  tourSwapBind(x, box, "subs"), tourPingBind(box);
}
