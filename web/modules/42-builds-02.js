// A build checked against the recorded games: the games where a player of the build's race
// took its bonuses (the first two, as a game records two), on the build's version (all
// versions for a build without one): how many, the winrate and the average place, beside
// the race's own in the same games; and the latest of them to open. Under BD_STATS_MIN
// games the numbers are shown but marked as too few to tell. Computed in the page from the
// games it loads anyway; for an older version without recent games, the W3Champions archive.
const BD_STATS_MIN = 20;
// The bonuses that make a game one of the build's. Without them a build has no numbers, here or on its card.
const bdStatsWant = (b) => b.bonuses.slice(0, 2).filter(Boolean);
async function bdStatsCalc(b) {
  const want = bdStatsWant(b), ver = b.version ? verKey(b.version) : "";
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
  const a = sum(took), r = sum(race), d = a.n && r.n ? Math.round((a.wr - r.wr) * 10) / 10 : null, few = a.n < BD_STATS_MIN;
  // The note that the games are few takes the place of two of them.
  return { a, r, d, few, recent: took.filter((x) => !x.m.arch).sort((x, y) => (y.m.t || 0) - (x.m.t || 0)).slice(0, few ? 4 : 6) };
}
const bdDec = (v) => String(v).replace(".", lang === "ru" ? "," : ".");
const bdDiffHtml = (d) => `<b class="${d > 0 ? "lpeup" : d < 0 ? "lpedn" : ""}">${d == null ? "—" : (d > 0 ? "+" : d < 0 ? "−" : "") + bdDec(Math.abs(d))}</b>`;
// What stands in the build's block. It has the same places in every case, and so one height from the page's first frame:
// with many games, with few or none of them, and when they did not come (docs/performance.md, section 1). `s`: the
// numbers; undefined while they are counted, null when they could not be.
function bdStatsHtml(b, cat, s) {
  const soon = s === undefined, { a, r, d, few, recent } = s || {}, num = (like, value) => soon ? toCome(like) : value ?? "—";
  // The numbers in this label decide in how many lines it stands: the widest ones, unseen, hold its place.
  const versus = (wr, n) => t("bd.st.vsRace", { wr, n });
  const latest = (rows) => `<h3 class="bdsth">${t("bd.st.recent")}</h3><ul class="bdstg">${rows}</ul>`, say = (text) => `<p class="muted bdstsay">${text}</p>`;
  const row = ({ m, p }) => `<li><a href="${href("match", m.id)}">${p.place === 1 ? "🏆" : "#" + p.place}</a>${p.tag ? playerLabel(p.tag) : ""}<span class="muted small">${m.t ? fdate(m.t) : ""}${m.ver ? " · " + esc(verKey(m.ver)) : ""}</span></li>`;
  const last = !s ? say(t("common.error")) : !a.n ? say(t("bd.st.none"))
    : (few ? `<p class="muted small">${t("bd.st.few", { n: BD_STATS_MIN })}</p>` : "") + (recent.length ? latest(recent.map(row).join("")) : `<p class="muted small">${t("lab.archiveNote")}</p>`);
  return `<h2>${t("bd.st.title")}</h2>
    <p class="muted small">${t("bd.st.hint", { b: bdStatsWant(b).map((c) => esc(cat.bonus(c).name)).join(" + "), race: esc(codeName(b.race)), v: b.version ? esc(verKey(b.version)) : t("tl.allVersions") })}</p>
    <div class="labkv bdkv${few ? " few" : ""}"><div><b>${num("120", a && fmtInt(a.n))}</b><span>${t("bd.st.games")}</span></div>
      <div><b>${num("25.5%", a?.n ? fmtPct(a.wr) : null)}</b><span>${t("bd.st.wr")}</span></div><div><b>${num("2.45", a?.n ? bdDec(Math.round(a.place * 100) / 100) : null)}</b><span>${t("bd.st.place")}</span></div>
      <div>${soon ? `<b>${toCome("+2.5")}</b>` : bdDiffHtml(d)}<span class="bdvs"><span aria-hidden="true">${versus(fmtPct(88.8), fmtInt(88888))}</span><span>${versus(num("25.5%", r?.n ? fmtPct(r.wr) : null), num("1,234", r && fmtInt(r.n)))}</span></span></div></div>
    <div class="bdlast"><div class="bdroom"${soon ? "" : ' aria-hidden="true"'}>${latest(`<li><span>${toCome("🏆 Player Name 12 minutes ago · 1.59a")}</span></li>`.repeat(6))}</div>${soon ? "" : `<div>${last}</div>`}</div>`;
}
// Filled in after the page is drawn, so the build shows at once. The names wait a moment for their flags.
const BD_FLAGS_WAIT = 800;
async function bdStatsMount(b, cat) {
  const box = $("#bdstats");
  if (!box) return;
  const s = await bdStatsCalc(b).catch(() => null);
  s && await Promise.race([countries.ask(s.recent.map((x) => x.p.tag)), new Promise((resolve) => setTimeout(resolve, BD_FLAGS_WAIT))]);
  box.isConnected && (box.innerHTML = bdStatsHtml(b, cat, s));
}
// A card's line: the winrate of the games with its bonuses and the difference from the race's. It has its place on the card
// from the start, and stays empty there when no game was found.
const bdCardLine = (b) => bdStatsWant(b).length ? `<p class="small bdcst">${toCome(t("bd.st.card", { wr: "25.5%", n: 120 }) + " +2.5")}</p>` : "";
async function bdCardStats(el, b) {
  const line = el.querySelector(".bdcst");
  if (!line) return;
  const s = await bdStatsCalc(b).catch(() => null), n = s ? s.a.n : 0;
  line.classList.toggle("few", !!n && s.few), line.title = n ? t("bd.st.cardHint", { n: BD_STATS_MIN }) : "";
  line.innerHTML = n ? t("bd.st.card", { wr: fmtPct(s.a.wr), n: fmtInt(n) }) + (s.d == null ? "" : " " + bdDiffHtml(s.d)) : "";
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
