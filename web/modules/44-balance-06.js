// Game length by map version (/balance/time), for the balance helpers and developers (admins
// among them): per version, fix by fix, how many games, the average and median length, and
// how many lasted longer than a chosen number of minutes, with the margin of that share.
// From the games the site has (W3Champions, the bot's lobbies, custom games) and, for the
// versions before them, the W3Champions archive. Games under 5 minutes or over 4 hours,
// voided games and those whose length is only guessed from their start and end are left out.
// The bot's lobbies record the version without its fix, so their games are given the fix
// W3Champions was playing when they started.
const GT = { lim: 70, src: "w3c", runs: 0 };
const GT_MIN = 30, GT_LO = 5 * 6e4, GT_HI = 4 * 36e5;
// "3SurvivalChaosRebornv1_59afix7", "1.59a_fix2", "1.59a" → "1.59a fix7", "1.59a fix2", "1.59a".
const gtVer = (v) => {
  const x = /(\d+)[._](\d+)([a-z]?)(?:[ _-]*(fix\d*))?/i.exec(String(v || "").replace(/^\d*SurvivalChaosReborn/i, ""));
  return x ? `${x[1]}.${x[2]}${x[3].toLowerCase()}${x[4] ? " " + x[4].toLowerCase() : ""}` : String(v || "?");
};
const gtBase = (v) => v.split(" ")[0];
async function gtGames() {
  const [site, arch] = await Promise.all([loadMatches(!0), labArchive().catch(() => [])]);
  const ok = (m) => m.dur >= GT_LO && m.dur < GT_HI && !m.durApprox && m.status !== "void" && m.t;
  const w3c = site.filter((m) => m.src === "w3c" && ok(m)).map((m) => ({ src: "w3c", ver: gtVer(m.ver), t: m.t, dur: m.dur }));
  // The archive's games are W3Champions games too; a version the site has is taken from the site.
  const seen = new Set(w3c.map((g) => g.ver));
  arch.forEach((m) => ok(m) && !seen.has(gtVer(m.ver)) && w3c.push({ src: "w3c", ver: gtVer(m.ver), t: m.t, dur: m.dur }));
  // When each fix began on W3Champions: its first games, a version with a few strays not counted.
  const start = {};
  w3c.forEach((g) => (start[g.ver] ||= []).push(g.t));
  const begins = Object.entries(start).filter(([, ts]) => ts.length >= 10).map(([v, ts]) => [v, ts.sort((a, b) => a - b)[Math.min(2, ts.length - 1)]]);
  const fixAt = (base, t) => begins.filter(([v, at]) => gtBase(v) === base && at <= t).sort((a, b) => b[1] - a[1])[0]?.[0];
  const lobby = site.filter((m) => m.src !== "w3c" && ok(m)).map((m) => {
    const v = gtVer(m.ver), guess = !v.includes(" ") && fixAt(v, m.t);
    return { src: "bot", ver: guess || v, guessed: !!guess, t: m.t, dur: m.dur };
  });
  return { w3c, lobby };
}
function gtRows(games, lim) {
  const by = {};
  games.forEach((g) => (by[g.ver] ||= []).push(g));
  const q = (s, p) => s[Math.min(s.length - 1, Math.floor(p * s.length))];
  return Object.entries(by).filter(([, gs]) => gs.length >= GT_MIN).map(([v, gs]) => {
    const d = gs.map((g) => g.dur).sort((a, b) => a - b), ts = gs.map((g) => g.t), n = d.length, long = d.filter((x) => x > lim * 6e4).length, p = long / n;
    return { v, n, avg: d.reduce((s, x) => s + x, 0) / n, med: q(d, .5), long, share: p * 100, margin: 196 * Math.sqrt(p * (1 - p) / n), from: Math.min(...ts), to: Math.max(...ts), guessed: gs.some((g) => g.guessed) };
  }).sort((a, b) => kdCmp(b.v, a.v) || b.from - a.from);
}
const gtMin = (ms) => `${Math.floor(ms / 6e4)}:${String(Math.round(ms / 1e3) % 60).padStart(2, "0")}`;
const gtNum = (v) => String(Math.round(v * 10) / 10).replace(".", lang === "ru" ? "," : ".");
function gtMarkdown(rows, lim) {
  return [`| ${t("gt.ver")} | ${t("gt.period")} | ${t("gt.games")} | ${t("gt.avg")} | ${t("gt.med")} | ${t("gt.longer", { m: lim })} |`, "|---|---|---|---|---|---|",
    ...rows.map((r) => `| ${r.v} | ${fdate(r.from)}–${fdate(r.to)} | ${r.n} | ${gtMin(r.avg)} | ${gtMin(r.med)} | ${r.long} · ${gtNum(r.share)}% ±${gtNum(r.margin)} |`)].join("\n");
}
async function gtPage() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage gtpage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="gtbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#gtbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("gt.noAccess")}</div>`;
  const run = ++GT.runs;
  let data;
  try {
    data = await gtGames();
  } catch {
    return here() && run === GT.runs && (box.innerHTML = errorBox());
  }
  if (!here() || run !== GT.runs) return;
  const presets = [45, 50, 60, 70, 80, 90];
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico"><svg viewBox="0 0 24 24" aria-hidden="true">${NAV_ICO.gametime}</svg></span><div><h1>${t("gt.title")}</h1><p>${t("gt.sub")}</p></div></header>
    <div class="tfilter kdbar"><label>${t("gt.lim")} <input type="number" id="gtlim" min="1" max="240" step="1" value="${GT.lim}" class="gtlim"> ${t("gt.minutes")}</label>
      <span class="gtpre">${presets.map((m) => `<button type="button" class="btn ghost2 sm" data-m="${m}">${m}</button>`).join("")}</span>
      <select id="gtsrc" aria-label="${esc(t("gt.src"))}">${["w3c", "bot", "all"].map((s) => `<option value="${s}"${s === GT.src ? " selected" : ""}>${t("gt.s." + s)}</option>`).join("")}</select>
      <button type="button" class="btn ghost2" id="gtcopy">${t("kd.copy")}</button></div>
    <div id="gtout"></div><p class="muted small">${t("gt.note", { n: GT_MIN })}</p>`;
  let rows = [];
  const draw = () => {
    const games = GT.src === "w3c" ? data.w3c : GT.src === "bot" ? data.lobby : [...data.w3c, ...data.lobby];
    rows = gtRows(games, GT.lim);
    const top = Math.max(1, ...rows.map((r) => r.share));
    document.querySelectorAll(".gtpre [data-m]").forEach((b) => b.classList.toggle("on", +b.dataset.m === GT.lim));
    $("#gtout").innerHTML = rows.length ? `<div class="panel gttable"><table class="mgt"><thead><tr><th>${t("gt.ver")}</th><th>${t("gt.period")}</th><th class="num">${t("gt.games")}</th><th class="num">${t("gt.avg")}</th><th class="num">${t("gt.med")}</th><th>${t("gt.longer", { m: GT.lim })}</th></tr></thead>
      <tbody>${rows.map((r) => `<tr><td><b>${esc(r.v)}</b>${r.guessed ? ` <span class="muted small" title="${esc(t("gt.guessed"))}">≈</span>` : ""}</td><td class="muted small">${fdate(r.from)} – ${fdate(r.to)}</td><td class="num">${fmtInt(r.n)}</td><td class="num">${gtMin(r.avg)}</td><td class="num">${gtMin(r.med)}</td>
        <td><div class="gtshare"><span class="track"><i style="width:${Math.max(1, r.share / top * 100)}%"></i></span><b>${gtNum(r.share)}%</b><span class="muted small">±${gtNum(r.margin)} · ${fmtInt(r.long)}</span></div></td></tr>`).join("")}</tbody></table></div>`
      : `<div class="panel empty">${t("gt.none")}</div>`;
  };
  const setLim = (m) => {
    m = Math.round(+m);
    if (!(m >= 1 && m <= 240)) return;
    GT.lim = m, $("#gtlim").value = m, draw();
  };
  $("#gtlim").oninput = (e) => setLim(e.target.value);
  document.querySelectorAll(".gtpre [data-m]").forEach((b) => b.onclick = () => setLim(b.dataset.m));
  $("#gtsrc").onchange = (e) => (GT.src = e.target.value, draw());
  $("#gtcopy").onclick = async (e) => {
    try {
      await navigator.clipboard.writeText(gtMarkdown(rows, GT.lim)), e.target.textContent = t("tl.copied");
    } catch {
      adminToast(t("common.error"));
    }
  };
  draw();
}
