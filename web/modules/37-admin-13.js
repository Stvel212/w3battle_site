// The Data tab: how the games come in. By source (the bot's lobbies, W3Champions, custom
// games): the latest game, the games of a day and a week, a source silent longer than it
// should be in red; games by status, those pending for hours; and a chart of the games by
// day (60 days) or by hour (7 days). The Discord warnings and the bell's messages keep
// running on the server, without their blocks here (the owner, 2026-12-01).
const AD_SRC = { bot: "Bot", w3c: "W3Champions", custom: "Custom" };
const AD_COL = { all: "#5aa9e6", bot: "#e0b44c", w3c: "#3fbf8f", custom: "#c06bd8" }, AD_MORE = ["#e06c6c", "#7f8cf0", "#9ccf5a"];
// The games of each day for the last 60 days, as W3Champions draws its statistics: a line for
// each source and one for all of them, a legend that hides and shows a line, and on hover the
// day with each line's games. Drawn as wide as its box is.
function adLines(box, d, srcs, hidden) {
  const series = [{ k: "all", name: t("adm.hl.all"), v: d.days.map((_, i) => srcs.reduce((n, k) => n + (d.sources[k].daily[i] || 0), 0)) },
    ...srcs.map((k, j) => ({ k, name: AD_SRC[k] || k, v: d.sources[k].daily }))];
  series.forEach((s, j) => s.c = AD_COL[s.k] || AD_MORE[j % AD_MORE.length]);
  const shown = series.filter((s) => !hidden.has(s.k)), n = d.days.length;
  const W = Math.max(320, Math.round(box.clientWidth || 900)), H = W < 600 ? 220 : 280, L = 40, R = 12, T = 12, B = 28;
  const most = Math.max(1, ...shown.flatMap((s) => s.v)), raw = most / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((x) => x >= raw), top = Math.ceil(most / step) * step;
  const x = (i) => L + i * (W - L - R) / Math.max(1, n - 1), y = (v) => T + (H - T - B) * (1 - v / top);
  const dayF = new Intl.DateTimeFormat(loc(), { day: "numeric", month: "short", timeZone: "UTC" }), longF = new Intl.DateTimeFormat(loc(), { weekday: "short", day: "numeric", month: "long", timeZone: "UTC" });
  const date = (i) => new Date(d.days[i] + "T00:00:00Z"), every = Math.ceil(n / Math.max(2, Math.floor((W - L) / 70)));
  const grid = Array.from({ length: Math.round(top / step) + 1 }, (_, j) => j * step).map((v) => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="hlgrid"/><text x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${fmtInt(v)}</text>`).join("");
  const ticks = d.days.map((_, i) => (n - 1 - i) % every ? "" : `<line x1="${x(i)}" x2="${x(i)}" y1="${T}" y2="${H - B}" class="hlgrid v"/><text x="${x(i)}" y="${H - 8}" text-anchor="middle">${esc(dayF.format(date(i)))}</text>`).join("");
  const path = (s) => s.v.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const lines = shown.map((s) => `${s.k === "all" ? `<path d="${path(s)}L${x(n - 1)},${y(0)}L${x(0)},${y(0)}Z" fill="${s.c}" opacity=".14"/>` : ""}<path d="${path(s)}" fill="none" stroke="${s.c}" stroke-width="2" stroke-linejoin="round"/>
    ${n <= 90 ? s.v.map((v, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="2.4" fill="${s.c}"/>`).join("") : ""}`).join("");
  box.innerHTML = `<div class="hllegend">${series.map((s) => `<button type="button" data-line="${esc(s.k)}" aria-pressed="${!hidden.has(s.k)}"><i style="background:${s.c}"></i>${esc(s.name)}</button>`).join("")}</div>
    <div class="hlchart"><svg class="hllines" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(t("adm.hl.daily"))}">${grid}${ticks}${lines}
      <line class="hlguide" y1="${T}" y2="${H - B}" x1="-9" x2="-9"/><g class="hldots"></g><rect x="${L}" y="${T}" width="${W - L - R}" height="${H - T - B}" fill="transparent"/></svg><div class="hltip" hidden></div></div>`;
  box.querySelectorAll("[data-line]").forEach((b) => b.onclick = () => {
    const k = b.dataset.line;
    hidden.has(k) ? hidden.delete(k) : shown.length > 1 && hidden.add(k);
    adLines(box, d, srcs, hidden);
  });
  const svg = box.querySelector("svg"), tip = box.querySelector(".hltip"), guide = svg.querySelector(".hlguide"), dots = svg.querySelector(".hldots");
  svg.onmousemove = (e) => {
    const r = zRect(svg), i = Math.max(0, Math.min(n - 1, Math.round(((e.clientX / pageZoom() - r.left) * W / r.width - L) / ((W - L - R) / Math.max(1, n - 1)))));
    guide.setAttribute("x1", x(i)), guide.setAttribute("x2", x(i));
    dots.innerHTML = shown.map((s) => `<circle cx="${x(i)}" cy="${y(s.v[i])}" r="4.5" fill="${s.c}" stroke="var(--bg)" stroke-width="1.5"/>`).join("");
    tip.innerHTML = `<b>${esc(longF.format(date(i)))}</b>${shown.map((s) => `<br><i class="hlsw" style="background:${s.c}"></i>${esc(s.name)}: <b>${fmtInt(s.v[i])}</b>`).join("")}`;
    tip.hidden = !1;
    const px = x(i) * r.width / W, w = tip.offsetWidth;
    tip.style.left = (px + 14 + w > r.width ? px - 14 - w : px + 14) + "px", tip.style.top = "8px", tip.style.bottom = "auto";
  };
  svg.onmouseleave = () => (tip.hidden = !0, dots.innerHTML = "", guide.setAttribute("x1", -9), guide.setAttribute("x2", -9));
}
async function adData(box) {
  const mode = store.get("hlmode") === "hour" ? "hour" : "day";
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
    // The chart by day has its own hover (adLines).
    if (!chart || chart.querySelector("svg")) return;
    const tip = chart.querySelector(".hltip");
    if (!bar) { tip.hidden = !0; return; }
    const at = +bar.dataset.at, day = bar.parentNode;
    tip.innerHTML = `<b>${esc(day.dataset.day)}, ${hourF.format(new Date(at))}–${hourF.format(new Date(at + H))}</b><br>${t("adm.hl.tipHour", { n: fmtInt(+bar.dataset.n) })}<br>${t("adm.hl.tipDay", { n: fmtInt(+day.dataset.sum) })}`;
    tip.hidden = !1;
    const r = zRect(chart), b = zRect(bar);
    tip.style.left = Math.min(Math.max(0, b.left - r.left + b.width / 2 - tip.offsetWidth / 2), r.width - tip.offsetWidth) + "px";
  };
  box.innerHTML = `<div class="mgstats">${srcs.map((k) => {
    const s = d.sources[k];
    return `<div class="panel mgstat hlsrc${s.silent ? " bad" : ""}"><b class="num">${fmtInt(s.day)}</b><span>${esc(AD_SRC[k] || k)} · ${t("adm.hl.day")}</span>
      <small class="muted">${t("adm.hl.week", { n: fmtInt(s.week) })}</small><small class="${s.silent ? "hlwarn" : "muted"}">${t("adm.hl.last")}: ${ago(s.last)}</small>
      ${s.silence ? `<small class="muted">${t("adm.hl.silence", { h: s.silence })}</small>` : ""}</div>`;
  }).join("")}
    <div class="panel mgstat${d.stuck ? " bad" : ""}"><b class="num">${fmtInt(d.stuck)}</b><span>${t("adm.hl.stuck")}</span><small class="muted">${Object.entries(d.status).map(([k, n]) => `${esc(k)} ${fmtInt(n)}`).join(" · ")}</small></div></div>
    <section class="panel mgbox"><div class="sec-h"><h2>${t("adm.hl.chart")}</h2><div class="filters seg" role="group" aria-label="${esc(t("adm.hl.chart"))}">
      <button type="button" data-hlmode="day" aria-pressed="${mode === "day"}">${t("adm.hl.byDay")}</button><button type="button" data-hlmode="hour" aria-pressed="${mode === "hour"}">${t("adm.hl.byHour")}</button></div></div>
      <p class="muted small">${t(mode === "day" ? "adm.hl.daily" : "adm.hl.hourly")}</p><div id="hlview">${mode === "hour" ? srcs.map((k) => `<h3>${esc(AD_SRC[k] || k)}</h3>${bars(d.sources[k])}`).join("") : ""}</div></section>`;
  box.onmouseover = hover;
  box.onmouseleave = () => box.querySelectorAll(".hltip").forEach((x) => (x.hidden = !0));
  mode === "day" && adLines($("#hlview"), d, srcs, new Set());
  box.querySelectorAll("[data-hlmode]").forEach((b) => b.onclick = () => (store.set("hlmode", b.dataset.hlmode), adData(box)));
}