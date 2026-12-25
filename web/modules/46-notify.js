// The bell beside the user's chip: for every player, their race builds marked useful; for the
// balance helpers and developers also answers to their comments, votes and comments on their
// proposals, their votings closed, the developer's marks, what was done in a patch. Fetched
// with the page and every few minutes while signed in; opening it marks all it shows as seen.
const NT = { d: null, open: !1, timer: 0, busy: !1 };
async function notifyLoad() {
  if (NT.busy || !AUTH.user) return;
  NT.busy = !0, NT.err = !1;
  try {
    const r = await fetch("/notify/list?profiles=1", { headers: { Accept: "application/json" }, cache: "no-store" });
    if (!r.ok) throw new Error();
    NT.d = await r.json(), NT.err = !1, notifyPaint();
  } catch {
    // Not left loading: the pop-up says it failed, and the next opening tries again.
    NT.err = !0, notifyPaint();
  }
  NT.busy = !1;
}
function notifyText(n) {
  const who = n.by ? esc(n.by.split("#")[0]) : "";
  if(n.kind==='profile_friend')return who+(uiText(" отправил заявку в друзья"," sent you a friend request"));
  if(n.kind==='profile_wall')return who+(uiText(" оставил запись на вашей стене"," posted on your profile wall"));
  // Moderation (web/modules/47-moderation-00.js): a report that waits for the staff, the decision on one's own.
  if (n.kind === "report_against") return modT("bellAgainst", { r: `<b>${esc(modT("r." + n.report.reason))}</b>` });
  if (n.kind === "appeal_new") return modT("bellAppealNew", { who, n: n.report.id });
  if (n.kind === "appeal_done") return modT(n.report.status === "granted" ? "bellAppealGranted" : "bellAppealDenied", { n: n.report.id });
  if (n.kind === "report_new") return modT("bellNew", { who, p: `<b>${esc(n.report.target.split("#")[0])}</b>` });
  if (n.kind === "report_done") return modT(n.report.status === "resolved" ? "bellResolved" : "bellRejected", { p: `<b>${esc(n.report.target.split("#")[0])}</b>` });
  if (n.kind === "useful") return t("bell.useful", { who, b: `<b>${esc(n.build.title)}</b>` });
  const p = n.proposal, subj = `<b>${esc(blTitle(p, BLICO.get(p.code)))}</b>`;
  return n.kind === "reply" ? t("bell.reply", { who, p: subj }) : n.kind === "comment" ? t("bell.comment", { who, p: subj })
    : n.kind === "vote" ? t(n.vote === "for" ? "bell.voteFor" : "bell.voteAgainst", { who, p: subj })
    : n.kind === "closed" ? t("bell.closed." + n.result, { p: subj })
    : n.kind === "verdict" ? t("bell.verdict", { who, p: subj, v: esc(t("bal.verdict." + n.text)) })
    : t("bell.done", { who, p: subj, patch: esc(n.text) });
}
function notifyPaint() {
  const b = $("#bellbtn"), d = NT.d;
  if (!b) return;
  b.hidden = !AUTH.user;
  const n = d ? d.unseen : 0;
  b.querySelector(".bellc").textContent = n > 9 ? "9+" : n || "", b.classList.toggle("on", n > 0), b.setAttribute("aria-expanded", NT.open);
  b.title = n ? t("bell.new", { n }) : t("bell.title");
  let pop = $("#bellpop");
  if (!NT.open) return void (pop && pop.remove());
  pop || (pop = Object.assign(document.createElement("div"), { id: "bellpop", className: "panel bellpop" }), pop.setAttribute("role", "dialog"), pop.setAttribute("aria-label", t("bell.title")), document.body.append(pop));
  pop.innerHTML = `<div class="bellh"><b>${t("bell.title")}</b><span class="muted small">${t("bell.days")}</span></div>${!d ? (NT.err ? `<p class="muted">${t("common.error")}</p>` : loadingBox()) : d.items.length ? `<ul>${d.items.map((x) => `<li class="${x.new ? "new" : ""}"><a ${x.profileTab ? `href="/me?tab=${esc(x.profileTab)}"` : x.report ? `href="${["report_new", "appeal_new"].includes(x.kind) ? "/admin/moderation" : "/moderation/report"}" data-go` : x.build ? `href="/builds/${x.build.id}"` : `href="${esc(blLink(x.proposal))}" data-bp="${esc(blLink(x.proposal))}"`}><span>${notifyText(x)}</span>${x.text && ["reply", "comment", "vote", "report_done", "report_against", "appeal_done"].includes(x.kind) ? `<q>${esc(x.text.length > 140 ? x.text.slice(0, 140) + "…" : x.text)}</q>` : ""}<span class="muted small">${fdate(x.at)}</span></a></li>`).join("")}</ul>` : `<p class="muted">${t("bell.none")}</p>`}`;
  pop.querySelectorAll('a[href^="/me?tab="],a[data-go]').forEach(a=>a.onclick=e=>{e.preventDefault();const dest=a.getAttribute('href');NT.open=false;notifyPaint();nav(dest);});
  // Under the bell, from its left edge, kept inside the window wherever the menu puts the bell;
  // a bell low in the side menu opens it above itself, as tall as the room there.
  const r = zRect(b), vw = zCW(), vh = zH();
  const below = vh - r.bottom - 14, above = r.top - 14, up = below < 320 && above > below;
  pop.style.maxHeight = Math.min(520, up ? above : below) + "px";
  pop.style.top = up ? "auto" : r.bottom + 6 + "px", pop.style.bottom = up ? vh - r.top + 6 + "px" : "auto";
  pop.style.left = Math.max(8, Math.min(r.left, vw - pop.offsetWidth - 8)) + "px";
  pop.querySelectorAll("[data-bp]").forEach((a) => a.onclick = (e) => {
    if (e.button || e.ctrlKey || e.metaKey || e.shiftKey) return;
    // The Balance page scrolls to #p<id>, which the site's own navigation would drop.
    e.preventDefault(), NT.open = !1, notifyPaint(), history.pushState(null, "", a.dataset.bp), dispatchEvent(new Event("w3l:route"));
  });
}
async function notifyToggle() {
  NT.open = !NT.open, notifyPaint();
  if (!NT.open || !NT.d || !NT.d.unseen) return;
  // Seen up to the newest shown; the count goes now, the marks of what was new stay until it closes.
  const at = Math.max(...NT.d.items.map((x) => x.at));
  try {
    await fetch("/notify/seen", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ at }) });
    NT.d.unseen = 0, notifyPaint();
  } catch {
  }
}
// Made once beside the user's chip; shown to a signed-in user.
function notifyBell(uc) {
  let b = $("#bellbtn");
  if (!b && uc) {
    b = Object.assign(document.createElement("button"), { id: "bellbtn", type: "button", className: "chipbtn bellbtn" });
    b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/></svg><span class="bellc"></span>`;
    b.setAttribute("aria-haspopup", "dialog"), b.onclick = notifyToggle, uc.parentNode.insertBefore(b, uc);
    document.addEventListener("click", (e) => NT.open && !e.target.closest("#bellpop,#bellbtn") && (NT.open = !1, notifyPaint()));
    document.addEventListener("keydown", (e) => { e.key === "Escape" && NT.open && (NT.open = !1, notifyPaint(), b.focus()); });
    addEventListener("resize", () => NT.open && notifyPaint());
  }
  if (!b) return;
  notifyPaint();
  if (AUTH.user) {
    // The header is drawn before the page: the page asks for its own data first.
    NT.d || Promise.resolve().then(notifyLoad);
    NT.timer || (NT.timer = setInterval(() => document.hidden || notifyLoad(), 3e5));
  } else NT.d = null, NT.open = !1, notifyPaint();
}
