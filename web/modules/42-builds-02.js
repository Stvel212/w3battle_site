// A build checked against the recorded games: the games where a player of the build's race
// took its bonuses (the first two, as a game records two), on the build's version (all
// versions for a build without one): how many, the winrate and the average place, beside
// the race's own in the same games; and the latest of them to open. Under BD_STATS_MIN
// games the numbers are shown but marked as too few to tell. The server counts them over the
// match history (src/build-numbers.js) and sends them with the build, in `numbers`.
const BD_STATS_MIN = 20;
function bdStats({ took, race, latest = [] }) {
  const sum = ([n, wins, places]) => ({ n, wr: pct(wins, n), place: n ? places / n : null });
  const a = sum(took), r = sum(race), few = a.n < BD_STATS_MIN;
  // The note that the games are few takes the place of two of them.
  return { a, r, d: a.n && r.n ? Math.round((a.wr - r.wr) * 10) / 10 : null, few, recent: latest.slice(0, few ? 4 : 6) };
}
// What is known of a build's numbers when it is drawn. The server has none yet for a build published a moment ago. For
// a map version of which the site has no games the page counts the W3Champions archive, a file of its own: undefined until then.
const bdStatsNow = (b) => !b.numbers ? { why: t("bd.st.soon") } : b.numbers.archive ? undefined : bdStats(b.numbers);
const bdStatsOld = (b) => labArchive().then((games) => bdStats(countBuild(games.filter((m) => verMatch(m.ver, verKey(b.version))), b))).catch(() => ({ why: t("common.error") }));
const bdDec = (v) => String(v).replace(".", lang === "ru" ? "," : ".");
const bdDiffHtml = (d) => `<b class="${d > 0 ? "lpeup" : d < 0 ? "lpedn" : ""}">${d == null ? "—" : (d > 0 ? "+" : d < 0 ? "−" : "") + bdDec(Math.abs(d))}</b>`;
// What stands in the build's block. It has the same places in every case, and so one height from the page's first frame:
// with many games, with few or none of them, and when there are no numbers (docs/performance.md, section 1). `s`: the
// numbers; undefined while they are on their way, { why } when there are none. `named`: the latest games can be shown,
// with their players' flags; until then only their place is there.
function bdStatsHtml(b, cat, s, named = !0) {
  const soon = s === undefined, { a, r, d, few, recent, why } = s || {}, num = (like, value) => soon ? toCome(like) : value ?? "—";
  // The numbers in this label decide in how many lines it stands: the widest ones, unseen, hold its place.
  const versus = (wr, n) => t("bd.st.vsRace", { wr, n });
  const latest = (rows) => `<h3 class="bdsth">${t("bd.st.recent")}</h3><ul class="bdstg">${rows}</ul>`, say = (text) => `<p class="muted bdstsay">${text}</p>`;
  const row = ([id, start, ver, place, tag]) => `<li><a href="${href("match", id)}">${place === 1 ? "🏆" : "#" + place}</a>${tag ? playerLabel(tag) : ""}<span class="muted small">${start ? fdate(parseTime(start)) : ""}${ver ? " · " + esc(ver) : ""}</span></li>`;
  const wait = soon || !named && recent?.length, last = wait ? "" : !a ? say(why) : !a.n ? say(t("bd.st.none"))
    : (few ? `<p class="muted small">${t("bd.st.few", { n: BD_STATS_MIN })}</p>` : "") + (recent.length ? latest(recent.map(row).join("")) : `<p class="muted small">${t("lab.archiveNote")}</p>`);
  return `<h2>${t("bd.st.title")}</h2>
    <p class="muted small">${t("bd.st.hint", { b: buildBonuses(b).map((c) => esc(cat.bonus(c).name)).join(" + "), race: esc(codeName(b.race)), v: b.version ? esc(verKey(b.version)) : t("tl.allVersions") })}</p>
    <div class="labkv bdkv${few ? " few" : ""}"><div><b>${num("120", a && fmtInt(a.n))}</b><span>${t("bd.st.games")}</span></div>
      <div><b>${num("25.5%", a?.n ? fmtPct(a.wr) : null)}</b><span>${t("bd.st.wr")}</span></div><div><b>${num("2.45", a?.n ? bdDec(Math.round(a.place * 100) / 100) : null)}</b><span>${t("bd.st.place")}</span></div>
      <div>${soon ? `<b>${toCome("+2.5")}</b>` : bdDiffHtml(d)}<span class="bdvs"><span aria-hidden="true">${versus(fmtPct(88.8), fmtInt(88888))}</span><span>${versus(num("25.5%", r?.n ? fmtPct(r.wr) : null), num("1,234", r && fmtInt(r.n)))}</span></span></div></div>
    <div class="bdlast"><div class="bdroom"${wait ? "" : ' aria-hidden="true"'}>${latest(`<li><span>${toCome("🏆 Player Name 12 minutes ago · 1.59a")}</span></li>`.repeat(6))}</div>${wait ? "" : `<div>${last}</div>`}</div>`;
}
// The names of the latest games wait a moment for their flags, which are asked for as soon as the build is there: mostly
// they have come when the page is drawn.
const BD_FLAGS_WAIT = 800;
function bdFlags(s) {
  const tags = (s?.recent || []).map(([, , , , tag]) => tag), wait = { over: tags.every((tag) => countries.lookup(tag)) };
  wait.end = wait.over ? null : Promise.race([countries.ask(tags), new Promise((resolve) => setTimeout(resolve, BD_FLAGS_WAIT))]).then(() => wait.over = !0);
  return wait;
}
// What was not there yet when the page was drawn goes into its place: the names, and the numbers of the archive.
async function bdStatsMount(b, cat, s, flags) {
  const box = $("#bdstats");
  if (!box || s && flags.over) return;
  s ? await flags.end : s = await bdStatsOld(b);
  box.isConnected && (box.innerHTML = bdStatsHtml(b, cat, s));
}
// A card's line: the winrate of the games with its bonuses and the difference from the race's. It has its place on the card
// from the start, and stays empty there when no game was found.
function bdCardLine(b, s = bdStatsNow(b)) {
  if (!buildBonuses(b).length) return "";
  const n = s?.a?.n, line = !s ? toCome(t("bd.st.card", { wr: "25.5%", n: 120 }) + " +2.5") : !n ? ""
    : t("bd.st.card", { wr: fmtPct(s.a.wr), n: fmtInt(n) }) + (s.d == null ? "" : " " + bdDiffHtml(s.d));
  return `<p class="small bdcst${n && s.few ? " few" : ""}"${n ? ` title="${esc(t("bd.st.cardHint", { n: BD_STATS_MIN }))}"` : ""}>${line}</p>`;
}
async function bdCardStats(el, b) {
  const line = b.numbers?.archive && el.querySelector(".bdcst");
  line && (line.outerHTML = bdCardLine(b, await bdStatsOld(b)));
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
