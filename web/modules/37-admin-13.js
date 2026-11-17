// The Data tab: how the games come in. By source (the bot's lobbies, W3Champions, custom
// games): the latest game, the games of a day and a week, and a bar an hour for the week,
// a source silent longer than it should be in red; games by status, those pending for
// hours; whether the Discord warning is set up (the secret DISCORD_ALERT_WEBHOOK).
const AD_SRC = { bot: "Bot", w3c: "W3Champions", custom: "Custom" };
async function adData(box) {
  const d = await AAPI("health"), H = 3600000, srcs = Object.keys(d.sources).sort((a, b) => (d.sources[b].week || 0) - (d.sources[a].week || 0));
  const ago = (ms) => ms ? `${fdate(ms)} · ${t("adm.hl.ago", { h: Math.max(0, Math.floor((d.now - ms) / H)) })}` : "—";
  // The bars grouped by day (Moscow time, as the site's dates): each day under its bars
  // with its total, and on hover the hour and the day it is in.
  const tz = { timeZone: "Europe/Moscow" }, dayF = new Intl.DateTimeFormat(loc(), { ...tz, weekday: "short", day: "numeric", month: "short" }),
    hourF = new Intl.DateTimeFormat(loc(), { ...tz, hour: "2-digit", minute: "2-digit" }), dayOf = (ms) => Math.floor((ms + 3 * H) / (24 * H));
  const bars = (s) => {
    const max = Math.max(1, ...s.hourly), days = [];
    s.hourly.forEach((n, i) => {
      const at = d.start + i * H, k = dayOf(at), last = days[days.length - 1];
      if (!last || last.k !== k) days.push({ k, at, sum: 0, bars: [] });
      const day = days[days.length - 1];
      day.sum += n;
      day.bars.push(`<i style="height:${n ? Math.max(8, Math.round(n / max * 100)) : 2}%"${n ? "" : ' class="z"'} data-at="${at}" data-n="${n}"></i>`);
    });
    const top = Math.max(...days.map((x) => x.sum));
    return `<div class="hlchart"><div class="hlbars" role="img" aria-label="${esc(t("adm.hl.hourly"))}">${days.map((x) =>
      `<span class="hlday" style="flex:${x.bars.length}" data-sum="${x.sum}" data-day="${esc(dayF.format(new Date(x.at)))}">${x.bars.join("")}</span>`).join("")}</div>
      <div class="hlaxis muted small">${days.map((x) => `<span style="flex:${x.bars.length}"${x.sum === top && top ? ' class="hlmax"' : ""}>${x.bars.length >= 8 ? `${esc(dayF.format(new Date(x.at)))} · <b>${fmtInt(x.sum)}</b>` : ""}</span>`).join("")}</div>
      <div class="hltip" hidden></div></div>`;
  };
  const hover = (e) => {
    const bar = e.target.closest(".hlbars i"), chart = e.target.closest(".hlchart");
    if (!chart) return;
    const tip = chart.querySelector(".hltip");
    if (!bar) { tip.hidden = !0; return; }
    const at = +bar.dataset.at, day = bar.parentNode;
    tip.innerHTML = `<b>${esc(day.dataset.day)}, ${hourF.format(new Date(at))}–${hourF.format(new Date(at + H))}</b><br>${t("adm.hl.tipHour", { n: fmtInt(+bar.dataset.n) })}<br>${t("adm.hl.tipDay", { n: fmtInt(+day.dataset.sum) })}`;
    tip.hidden = !1;
    const r = chart.getBoundingClientRect(), b = bar.getBoundingClientRect();
    tip.style.left = Math.min(Math.max(0, b.left - r.left + b.width / 2 - tip.offsetWidth / 2), r.width - tip.offsetWidth) + "px";
  };
  box.innerHTML = `<div class="mgstats">${srcs.map((k) => {
    const s = d.sources[k];
    return `<div class="panel mgstat hlsrc${s.silent ? " bad" : ""}"><b class="num">${fmtInt(s.day)}</b><span>${esc(AD_SRC[k] || k)} · ${t("adm.hl.day")}</span>
      <small class="muted">${t("adm.hl.week", { n: fmtInt(s.week) })}</small><small class="${s.silent ? "hlwarn" : "muted"}">${t("adm.hl.last")}: ${ago(s.last)}</small>
      ${s.silence ? `<small class="muted">${t("adm.hl.silence", { h: s.silence })}</small>` : ""}</div>`;
  }).join("")}
    <div class="panel mgstat${d.stuck ? " bad" : ""}"><b class="num">${fmtInt(d.stuck)}</b><span>${t("adm.hl.stuck")}</span><small class="muted">${Object.entries(d.status).map(([k, n]) => `${esc(k)} ${fmtInt(n)}`).join(" · ")}</small></div></div>
    ${srcs.map((k) => `<section class="panel mgbox"><div class="sec-h"><h2>${esc(AD_SRC[k] || k)}</h2><span class="muted small">${t("adm.hl.hourly")}</span></div>${bars(d.sources[k])}</section>`).join("")}
    <section class="panel mgbox"><h2>${t("adm.hl.alerts")}</h2>
      <p>${d.alerts.configured ? `✅ ${t("adm.hl.alertsOn")}` : `⚪ ${t("adm.hl.alertsOff")}`}</p>
      ${Object.keys(d.alerts.state || {}).length ? `<p class="hlwarn">${t("adm.hl.silentNow", { s: Object.keys(d.alerts.state).map((k) => AD_SRC[k] || k).join(", ") })}</p>` : ""}
      ${d.w3cSince ? `<p class="muted small">${t("adm.hl.w3cSince", { at: fdateFull(d.w3cSince) })}</p>` : ""}</section>
    <section class="panel mgbox" id="hldm"></section>
    <section class="panel mgbox"><h2>${t("adm.hl.notify")}</h2>${d.notify && d.notify.error ? `<p class="hlwarn">${t("adm.hl.notifyErr", { at: fdateFull(d.notify.at) })}</p><pre class="small">${esc(d.notify.error)}</pre>` : d.notify && d.notify.running ? `<p class="hlwarn">${t("adm.hl.notifyRunning", { at: fdateFull(d.notify.at) })}</p>` : d.notify ? `<p>${t("adm.hl.notifyRun", { at: fdateFull(d.notify.at), on: d.notify.on, news: d.notify.news, sent: d.notify.sent })}</p>
      ${(d.notify.failed || []).length ? `<ul class="hlppl">${d.notify.failed.map((f) => `<li>${adWho(f.bt)}<span class="hlwarn small">${esc(f.why)}</span></li>`).join("")}</ul><p class="muted small">${t("adm.hl.notifyWhy")}</p>` : ""}`
      : `<p class="muted">${t("adm.hl.notifyNone")}</p>`}</section>`;
  box.onmouseover = hover;
  box.onmouseleave = () => box.querySelectorAll(".hltip").forEach((x) => (x.hidden = !0));
  adDms($("#hldm"), d.alerts);
}
// The people who get the warnings in Discord direct messages: the admins add and remove them
// and send a test; a person without Discord linked, or who turned them off, is shown so.
function adDms(box, a) {
  const admin = (ROLE_RANK[AUTH.user && AUTH.user.role] || 0) >= 2;
  const why = (p) => p.off ? t("adm.hl.dmOff") : p.discord == null ? t("adm.hl.dmNoDiscord") : "Discord: " + esc(p.discord);
  box.innerHTML = `<h2>${t("adm.hl.dm")}</h2><p>${a.dm ? "✅ " + t("adm.hl.dmOn") : "⚪ " + t("adm.hl.dmNoBot")}</p>
    ${a.people.length ? `<ul class="hlppl">${a.people.map((p) => `<li>${adWho(p.bt)}<span class="${p.off || p.discord == null ? "hlwarn" : "muted"} small">${why(p)}</span>${admin ? `<button type="button" class="btn ghost2 small" data-rm="${esc(p.bt)}">${t("adm.hl.dmRemove")}</button>` : ""}</li>`).join("")}</ul>` : `<p class="muted">${t("adm.hl.dmNone")}</p>`}
    ${admin ? `<div class="hladd"><input id="hlbt" placeholder="${esc(t("adm.hl.dmAddPh"))}" autocomplete="off"><button type="button" class="btn ghost2" id="hladdb">${t("adm.hl.dmAdd")}</button>
      ${a.dm && a.people.length ? `<button type="button" class="btn ghost2" id="hltest">${t("adm.hl.dmTest")}</button>` : ""}</div>` : ""}<p class="mgerr" role="alert" id="hlerr"></p>`;
  const say = (e) => {
    const k = e.message, own = t("adm.hl.err." + k);
    $("#hlerr").textContent = own !== "adm.hl.err." + k ? own : t("adm.err." + k) !== "adm.err." + k ? t("adm.err." + k) : t("tl.err.other");
  };
  const set = async (bt, on) => {
    try {
      adDms(box, await AAPI("alerts", { battletag: bt, on }));
    } catch (e) {
      say(e);
    }
  };
  box.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => set(b.dataset.rm, !1));
  $("#hladdb") && ($("#hladdb").onclick = () => $("#hlbt").value.trim() && set($("#hlbt").value.trim(), !0));
  $("#hltest") && ($("#hltest").onclick = async (e) => {
    e.target.disabled = !0;
    try {
      const r = await AAPI("alerts/test", {});
      $("#hlerr").textContent = r.people.map((p) => `${p.bt.split("#")[0]}: ${p.ok ? "✅" : "❌ " + t("adm.hl.why." + p.why)}`).join(" · ");
    } catch (x) {
      say(x);
    }
    e.target.disabled = !1;
  });
}
