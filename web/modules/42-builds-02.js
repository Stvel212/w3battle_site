// A build checked against the recorded games: the games where a player of the build's race
// took its bonuses (the first two, as a game records two), on the build's version (all
// versions for a build without one): how many, the winrate and the average place, beside
// the race's own in the same games; and the latest of them to open. Under BD_STATS_MIN
// games the numbers are shown but marked as too few to tell. Computed in the page from the
// games it loads anyway; for an older version without recent games, the W3Champions archive.
const BD_STATS_MIN = 20;
// The numbers alone (the build page and the cards of the list): null for a build without bonuses.
async function bdStatsCalc(b) {
  const want = b.bonuses.slice(0, 2).filter(Boolean);
  if (!want.length) return null;
  const ver = b.version ? verKey(b.version) : "";
  let games = (await loadMatches(!0)).filter((m) => m.hasStats && verMatch(m.ver, ver));
  ver && !games.length && (games = (await labArchive().catch(() => [])).filter((m) => verMatch(m.ver, ver)));
  const race = [], took = [];
  games.forEach((m) => m.players.forEach((p) => {
    // A player whose bonuses the game didn't record counts on neither side.
    const has = new Set((p.bonus || []).filter(Boolean));
    if (p.race !== b.race || !p.place || !has.size) return;
    race.push({ m, p });
    want.every((c) => has.has(c)) && took.push({ m, p });
  }));
  const sum = (xs) => ({ n: xs.length, wr: pct(xs.filter((x) => x.p.place === 1).length, xs.length), place: xs.length ? xs.reduce((s, x) => s + x.p.place, 0) / xs.length : null });
  const a = sum(took), r = sum(race), d = a.n && r.n ? Math.round((a.wr - r.wr) * 10) / 10 : null;
  return { want, ver, took, a, r, d };
}
async function bdStatsHtml(b, cat) {
  const s = await bdStatsCalc(b);
  if (!s) return "";
  const { want, ver, took, a, r, d } = s;
  const place = (v) => v == null ? "—" : String(Math.round(v * 100) / 100).replace(".", lang === "ru" ? "," : ".");
  const recent = took.filter((x) => !x.m.arch).sort((x, y) => (y.m.t || 0) - (x.m.t || 0)).slice(0, 6);
  return `<section class="panel bdsec bdstats"><h2>${t("bd.st.title")}</h2>
    <p class="muted small">${t("bd.st.hint", { b: want.map((c) => esc(cat.bonus(c).name)).join(" + "), race: esc(codeName(b.race)), v: ver ? esc(ver) : t("tl.allVersions") })}</p>
    ${a.n ? `<div class="labkv bdkv${a.n < BD_STATS_MIN ? " few" : ""}"><div><b>${fmtInt(a.n)}</b><span>${t("bd.st.games")}</span></div>
      <div><b>${fmtPct(a.wr)}</b><span>${t("bd.st.wr")}</span></div><div><b>${place(a.place)}</b><span>${t("bd.st.place")}</span></div>
      <div><b class="${d > 0 ? "lpeup" : d < 0 ? "lpedn" : ""}">${d == null ? "—" : (d > 0 ? "+" : d < 0 ? "−" : "") + String(Math.abs(d)).replace(".", lang === "ru" ? "," : ".")}</b><span>${t("bd.st.vsRace", { wr: fmtPct(r.wr), n: fmtInt(r.n) })}</span></div></div>
      ${a.n < BD_STATS_MIN ? `<p class="muted small">${t("bd.st.few", { n: BD_STATS_MIN })}</p>` : ""}
      ${recent.length ? `<h3 class="bdsth">${t("bd.st.recent")}</h3><ul class="bdstg">${recent.map((x) => `<li><a href="${href("match", x.m.id)}">${x.p.place === 1 ? "🏆" : "#" + x.p.place}</a> ${x.p.tag ? playerLabel(x.p.tag) : ""}<span class="muted small">${x.m.t ? fdate(x.m.t) : ""}${x.m.ver ? " · " + esc(verKey(x.m.ver)) : ""}</span></li>`).join("")}</ul>` : ""}`
    : `<p class="muted">${t("bd.st.none")}</p>`}</section>`;
}
// A card's line: the winrate of the games with its bonuses and the difference from the race's.
async function bdCardStats(el, b) {
  const s = await bdStatsCalc(b).catch(() => null);
  if (!s || !s.a.n || !el.isConnected || el.querySelector(".bdcst")) return;
  const few = s.a.n < BD_STATS_MIN, d = s.d;
  el.insertAdjacentHTML("beforeend", `<p class="small bdcst${few ? " few" : ""}" title="${esc(t("bd.st.cardHint", { n: BD_STATS_MIN }))}">${t("bd.st.card", { wr: fmtPct(s.a.wr), n: fmtInt(s.a.n) })}${d == null ? "" : ` <b class="${d > 0 ? "lpeup" : d < 0 ? "lpedn" : ""}">${d > 0 ? "+" : d < 0 ? "−" : ""}${String(Math.abs(d)).replace(".", lang === "ru" ? "," : ".")}</b>`}</p>`);
}
// Filled in after the page is drawn, so the build shows at once.
function bdStatsMount(b, cat, here) {
  const box = $("#bdstats");
  box && bdStatsHtml(b, cat).then((html) => here() && (box.outerHTML = html || "")).catch(() => here() && box.remove());
}
// "Useful": a signed-in player marks another's build, or takes the mark back; the list
// sorts by the marks. The author and a signed-out reader see the count only.
function bdUseBtn(b) {
  const n = b.useful ? ` <b>${fmtInt(b.useful)}</b>` : "";
  return b.canVote ? `<button type="button" class="btn ghost2 bduseb${b.liked ? " on" : ""}" id="bduse" aria-pressed="${b.liked}" title="${esc(t("bd.useful.hint"))}">👍 ${t("bd.useful.btn")}${n}</button>`
    : b.useful ? `<span class="bduse" title="${esc(t("bd.useful.n", { n: b.useful }))}">👍 ${fmtInt(b.useful)}</span>` : "";
}
function bdUseWire(b) {
  const btn = $("#bduse");
  btn && (btn.onclick = async () => {
    btn.disabled = !0;
    try {
      const nb = (await BDAPI("vote", { id: b.id, useful: !b.liked })).build;
      b.liked = nb.liked, b.useful = nb.useful, btn.outerHTML = bdUseBtn(b), bdUseWire(b);
    } catch (e) {
      btn.disabled = !1, $("#bderr").textContent = BDERR(e.message);
    }
  });
}
