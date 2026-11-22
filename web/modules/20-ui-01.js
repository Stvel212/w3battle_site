// W3Champions games are rated by the site's formula in their own pool (src/mmr-rebuild.js): the
// site's change comes first, as for every game, and W3Champions' own MMR and change after it.
const isW3c = (m) => m.src === "w3c";
const mmrSlot = (m, p) => (m.status === "validated" ? `<span class="dm-slot" data-s="${p.slot}"></span>` : "") + (isW3c(m) ? w3cBadge(p.w3c) : "");
// A rating's rows by BattleTag (lower case), built once per loaded list: the match history asks
// it for every player of every game, and a search through the list each time froze the page.
const LB_INDEX = new WeakMap();
function lbByTag(lb) {
  let c = LB_INDEX.get(lb);
  if (!c || c.n !== lb.length) {
    c = { n: lb.length, ix: new Map() };
    for (const x of lb) { const k = String(x.tag || "").toLowerCase(); c.ix.has(k) || c.ix.set(k, x); }
    LB_INDEX.set(lb, c);
  }
  return c.ix;
}
function lobbyMmr(m) {
  if (m.players.length !== 4) return null;
  const lb = isW3c(m) ? null : poolLb(m);
  if (!lb && !isW3c(m)) return null;
  const ix = lb && lbByTag(lb);
  const v = m.players.map((p) => {
    if (isW3c(m)) return p.w3c ? p.w3c[0] : null;
    const r = ix.get(String(p.tag || "").toLowerCase());
    return r ? r.mmr : null;
  });
  return v.every(Number.isFinite) ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null;
}
// The map gives the first foundation a random bonus and the second one the
// player's pick (Bonuses/BonusMMD.wurst); the card keeps that order. A pick the
// player let time out is random too, and still shows as a pick.
const bonusHow = (i) => t(i ? "lo.pick" : "lo.random");
const bonusTitle = (c, i) => `${codeName(c)} (${bonusHow(i)})`;
function loadout(p, size = 24) {
  if (!p.race) return "";
  const grp = (label, arr, title = (c) => undefined) => arr.filter(Boolean).length ? `<span class="lg" title="${esc(label)}">${arr.map((c, i) => c ? icon(c, size, title(c, i)) : "").join("")}</span>` : "";
  return `<span class="lo">${grp(t("match.bonus"), p.bonus, bonusTitle)}${grp(t("match.aura"), [p.aura])}${grp(t("match.ult"), [p.ult])}</span>`;
}
function matchCard(m, opts = {}) {
  const hi = opts.hi, pl = m.players.map((p) => `
    <div class="mpl${p.slot === m.winner ? " win" : ""}${hi && sameTag(p.tag, hi) ? " me" : ""}">
      ${placeBadge(p.place)}
      ${p.race ? icon(p.race, 32) : ""}
      <div class="t"><b>${playerLabel(p.tag, p.cc)}</b><span>${p.race ? esc(codeName(p.race)) : p.result === "WIN" ? t("match.win") : p.result === "LOSS" ? t("match.loss") : "—"}</span></div>
      ${mmrSlot(m, p)}
      ${opts.loadout !== !1 && m.hasStats ? loadout(p, 22) + loadoutText(p) : ""}
    </div>`).join(""), mmr = lobbyMmr(m);
  return `<a class="panel match" href="${href("match", m.id)}" data-mid="${esc(m.id)}">
    <div class="mh"><b>${esc(gameRef(m))}</b>
      <span class="meta"><span>${timeAgo(m.start)}</span><span class="dur"><span class="num">${fmtDur(m.dur, m.durApprox)}</span>${m.dur ? `<i class="durbar"><i style="width:${Math.min(100, m.dur / 36e5 * 100)}%"></i></i>` : ""}</span>
      ${mmr ? `<span title="${esc(t("matches.lobbyHint"))}">MMR <span class="num">${mmr}</span></span>` : ""}<span>v${esc(verLabel(m.ver))}</span>${m.hasStats ? "" : `<span>${t("matches.noStats")}</span>`}</span>
      ${statusPill(m.status)}</div>
    <div class="mp">${pl}</div></a>`;
}
function playerCell(p) {
  return `<span class="who"><b>${playerLabel(p.tag)}</b>${regBadge(p.tag)}<span class="tag">${tagNum(p.tag)}</span>${p.prov ? ` <span class="pill wait">${t("ladder.prov")}</span>` : ""}${me() && sameTag(me(), p.tag) ? ` <span class="pill ok">${t("cab.you")}</span>` : ""}</span>`;
}
function ladderRows(rows, compact) {
  return rows.map((p) => `<tr data-go="${href("player", p.tag)}" tabindex="0"${me() && sameTag(me(), p.tag) ? ' class="mine"' : ""}>
    <td class="rank r${p.rank}">${p.rank}</td>
    <td>${playerCell(p)}</td>
    ${compact ? `<td class="c-fav">${favCell(p.tag, 1)}</td>` : `<td class="hide-sm muted">${esc(t("regions." + regionKey(p.region)))}</td><td class="hide-sm">${favCell(p.tag)}</td>`}
    <td class="n mmr">${p.mmr}</td>
    <td class="n hide-sm c-g">${p.games}</td>
    <td class="n wl"><span class="w">${p.wins}</span><span class="sep">–</span><span class="l">${p.losses}</span></td>
    <td class="n"><span class="wr"><span class="num">${fmtPct(p.wr)}</span><span class="wrbar hide-sm"><i style="width:${Math.min(100, p.wr || 0)}%"></i></span></span></td>
  </tr>`).join("");
}
function ladderHead(compact) {
  return `<thead><tr><th>${t("ladder.rank")}</th><th>${t("ladder.player")}</th>${compact ? `<th title="${esc(t("ladder.favOneHint"))}">${t("ladder.favOne")}</th>` : `<th class="hide-sm">${t("ladder.region")}</th><th class="hide-sm">${t("ladder.fav")}</th>`}<th class="n">${t("ladder.mmr")}</th>
    <th class="n hide-sm c-g">${t("ladder.games")}</th><th class="n" title="${esc(t("ladder.wlHint"))}">${t("ladder.wl")}</th><th class="n">${t("ladder.wr")}</th></tr></thead>`;
}
function bars(items, max, fmt, link) {
  return items.length ? `<div class="bars">${items.map(([c, n]) => `
    <${link ? `a href="${href("race", c)}"` : "div"} class="bar">${icon(c, 24)}<div class="name"><span>${esc(codeName(c))}</span><span class="track"><i style="width:${Math.max(3, n / max * 100)}%"></i></span></div><span class="v">${fmt ? fmt(n) : n}</span></${link ? "a" : "div"}>`).join("")}</div>` : '<div class="empty">—</div>';
}
