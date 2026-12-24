function progressBlock(p, lb, a) {
  const above = lb.filter(x => x.rank < p.rank).at(-1), below = lb.find(x => x.rank > p.rank), top10 = lb.find(x => x.rank >= 10), ref = nowRef(), today = a.rows.filter((x) => ref - x.m.t < DAY), progress = above ? Math.max(4, Math.min(100, (p.mmr - (below ? below.mmr : p.mmr - 50)) / Math.max(1, above.mmr - (below ? below.mmr : p.mmr - 50)) * 100)) : 100;
  return `<div class="panel cab"><div class="cab-rank">
    <div class="big-rank"><b>#${p.rank}</b><span>${t("cab.of", { n: lb.length })}</span></div>
    <div class="goal">
      <div class="goal-h"><span class="eyebrow">${t("cab.progress")}</span>${above ? `<span>${t("cab.toNext", { n: above.mmr - p.mmr + 1, r: above.rank })} · ${playerLabel(above.tag)}</span>` : `<span>${t("cab.top1")}</span>`}</div>
      <span class="track big"><i style="width:${progress}%"></i></span>
      <div class="goal-f muted small">${top10 && p.rank > 10 ? t("cab.toTop10", { n: top10.mmr - p.mmr + 1 }) : p.rank <= 10 ? t("cab.inTop10") : ""}${below ? ` · ${t("cab.lead", { n: p.mmr - below.mmr, who: playerLabel(below.tag) })}` : ""} · ${t("cab.today")}: ${today.length}</div>
    </div></div></div>`;
}
async function logout() {
  try {
    const response = await fetch("/auth/logout", { method: "POST", credentials: "same-origin" });
    if (!response.ok) throw new Error("logout_failed");
  } catch { adminToast(t("common.error")); return; }
  AUTH.user = null, shell(), route();
}
// The user's own Discord account on their profile: linked (its name, a button to unlink) or a
// button to link it; offered where the server says the link can finish. Coming back from Discord,
// the page says how it went (?discord=linked|taken|cancelled|failed) and drops that from the address.
function discordBox() {
  const d = AUTH.user && AUTH.user.discord;
  if (!d && !AUTH.user.discordLink) return "";
  const ico = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.3 5.3A17 17 0 0 0 15 4l-.5 1a15.6 15.6 0 0 0-5 0L9 4a17 17 0 0 0-4.3 1.3C2 9.4 1.3 13.4 1.6 17.3A17 17 0 0 0 6.9 20l1.1-1.8c-.6-.2-1.2-.5-1.7-.9l.4-.3a12 12 0 0 0 10.6 0l.4.3c-.5.4-1.1.7-1.7.9l1.1 1.8a17 17 0 0 0 5.3-2.7c.4-4.5-.7-8.5-3.1-12zM8.7 14.9c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1zm6.6 0c-1 0-1.9-1-1.9-2.1s.8-2.1 1.9-2.1 1.9 1 1.9 2.1-.8 2.1-1.9 2.1z"/></svg>`;
  return `<div class="pdiscord">${ico}${d ? `<span><b>${esc(d.name)}</b><small class="muted">${t("cab.discordLinked")}</small></span><button type="button" class="btn ghost2 sm" id="pdunlink">${t("cab.discordUnlink")}</button>`
    : `<a class="btn ghost2 wide" id="pdlink" href="/auth/discord/link?return=${encodeURIComponent(location.pathname + location.search.replace(/[?&]discord=[a-z]+/, ""))}">${t("cab.discordLink")}</a>`}</div>`;
}
// `card`: what the page has already asked for (web/modules/31-pages-player-07.js); the answers are kept in it, so that a
// card drawn again shows the boxes as they were left.
function discordWire(card) {
  const st = new URLSearchParams(location.search).get("discord");
  if (st && ["linked", "taken", "cancelled", "failed"].includes(st)) {
    adminToast(t("cab.discord." + st));
    const q = new URLSearchParams(location.search);
    q.delete("discord"), history.replaceState(history.state, "", location.pathname + (q.size ? "?" + q : ""));
  }
  // A real page load: Discord's sign-in is another site, not a page of this one.
  const a = $("#pdlink");
  a && (a.onclick = (e) => (e.stopPropagation(), e.preventDefault(), location.assign(a.href)));
  const u = $("#pdunlink");
  u && discordNotify(card).then(() => discordAlerts(card));
  u && (u.onclick = async () => {
    if (!confirm(t("cab.discordUnlinkConfirm"))) return;
    u.disabled = !0;
    try {
      const r = await fetch("/auth/discord/unlink", { method: "POST", credentials: "same-origin" });
      if (!r.ok) throw new Error();
      AUTH.user.discord = null, route({ preserveScroll: !0 });
    } catch {
      u.disabled = !1, adminToast(t("common.error"));
    }
  });
}
// The setting: the bell's notifications also in Discord direct messages, from the site's bot.
// Shown once the bot is set up and Discord is linked; the language is the one the page is in.
async function discordNotify(card) {
  const box = $(".pdiscord");
  let d = card.notify ??= await askProfile("/auth/discord/notify");
  if (!d || !d.available || !d.linked || !box || !box.isConnected) return;
  const paint = () => {
    let el = $("#pdnotify");
    el || (box.insertAdjacentHTML("afterend", '<label class="pdalerts" id="pdnotify"></label>'), el = $("#pdnotify"));
    el.innerHTML = `<input type="checkbox" id="pdnotifyc"${d.on ? " checked" : ""}> <span>${t("cab.discordNotify")}</span>`;
    $("#pdnotifyc").onchange = async (e) => {
      e.target.disabled = !0;
      try {
        const r = await fetch("/auth/discord/notify", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ on: e.target.checked, lang }) });
        if (!r.ok) throw new Error();
        d = card.notify = await r.json();
      } catch {
        adminToast(t("common.error"));
      }
      paint();
    };
  };
  paint();
}
// For a person the admins chose to get the data warnings in Discord direct messages: on or off for them.
async function discordAlerts(card) {
  const box = $(".pdiscord");
  let d = card.alerts ??= await askProfile("/auth/discord/alerts");
  if (!d || !d.chosen || !box || !box.isConnected) return;
  const paint = () => {
    let el = $("#pdalerts");
    el || (($("#pdnotify") || box).insertAdjacentHTML("afterend", '<label class="pdalerts" id="pdalerts"></label>'), el = $("#pdalerts"));
    el.innerHTML = `<input type="checkbox" id="pdalertsc"${d.on ? " checked" : ""}> <span>${t("cab.discordAlerts")}</span>`;
    $("#pdalertsc").onchange = async (e) => {
      e.target.disabled = !0;
      try {
        const r = await fetch("/auth/discord/alerts", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ on: e.target.checked }) });
        if (!r.ok) throw new Error();
        d = card.alerts = await r.json();
      } catch {
        adminToast(t("common.error"));
      }
      paint();
    };
  };
  paint();
}
