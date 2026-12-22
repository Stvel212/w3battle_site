const HC = { el: null, timer: 0, link: null };
// The card's last games and favourite races come from the match history. A page that does not show games has not
// read it: it is read when the first card is asked for, and the card is drawn again with them.
function hoverCard(a) {
  drawCard(a);
  if (MS.done && FAV) return;
  loadMatches(true).then((list) => {
    favRaces(list), HC.link === a && a.isConnected && drawCard(a);
  }).catch(() => {});
}
function drawCard(a) {
  const tag = (() => {
    try {
      return decodeURIComponent((a.getAttribute("href") || a.dataset.go || "").split("/")[2] || "");
    } catch {
      return "";
    }
  })();
  if (!tag) return;
  const p = LB && LB.find((x2) => sameTag(x2.tag, tag)), mine = (MS.list || []).filter((m) => m.players.some((x2) => sameTag(x2.tag, tag))).slice(0, 6), form = mine.map((m) => {
    const x2 = m.players.find((y2) => sameTag(y2.tag, tag));
    return x2.result === "WIN" ? '<i class="fw">W</i>' : x2.result === "LOSS" ? '<i class="fl">L</i>' : "<i>·</i>";
  }).join(""), fav = FAV && FAV.get(tag.toLowerCase()), top = fav ? Object.entries(fav).sort((x2, y2) => y2[1].n - x2[1].n).slice(0, 3) : [];
  if (!p && !mine.length) return;
  const el = HC.el || (HC.el = Object.assign(document.createElement("div"), { className: "hcard", role: "tooltip" }));
  el.innerHTML = `<div class="hc-h"><b>${playerLabel(tag, p && p.cc)}</b>${regBadge(tag)}<span class="muted small">${esc(tagNum(tag))}</span></div>
    ${p ? `<div class="hc-s"><div><b class="num">#${p.rank}</b><span>${t("tour.place")}</span></div><div><b class="num">${p.mmr}</b><span>MMR</span></div><div><b class="num">${p.wins}–${p.losses}</b><span>${t("ladder.wl")}</span></div><div><b class="num">${fmtPct(p.wr)}</b><span>${t("ladder.wr")}</span></div></div>` : ""}
    ${top.length ? `<div class="hc-r">${top.map(([c, x2]) => `<span title="${esc(codeName(c))}">${icon(c, 24)}<small>${x2.n}</small></span>`).join("")}</div>` : ""}
    ${form ? `<div class="hc-f"><span class="muted small">${t("d2.form")}</span>${form}</div>` : ""}`, document.body.appendChild(el);
  const r = zRect(a.querySelector(".who") || a), w = el.offsetWidth, h = el.offsetHeight, vw = zW(), vh = zH();
  let x = r.left, y = r.bottom + 8;
  x + w > vw - 12 && (x = vw - w - 12), y + h > vh - 12 && (y = r.top - h - 8), el.style.left = Math.max(12, x) + "px", el.style.top = Math.max(12, y) + "px", el.classList.add("on");
}
function hideCard() {
  clearTimeout(HC.timer), HC.link = null, HC.el && HC.el.classList.remove("on");
}
document.addEventListener("mouseover", (e) => {
  if (!D2.on || !matchMedia("(hover: hover)").matches) return;
  const a = e.target.closest && (e.target.closest('a[href^="/player/"]') || e.target.closest('tr[data-go^="/player/"]'));
  !a || a === HC.link || (hideCard(), HC.link = a, HC.timer = setTimeout(() => {
    HC.link === a && a.isConnected && hoverCard(a);
  }, 320));
}), document.addEventListener("mouseout", (e) => {
  HC.link && !(e.relatedTarget && HC.link.contains(e.relatedTarget)) && (e.target.closest && (e.target.closest('a[href^="/player/"]') || e.target.closest('tr[data-go^="/player/"]'))) === HC.link && hideCard();
}), window.addEventListener("scroll", hideCard, { passive: !0 }), window.addEventListener("w3l:route", hideCard), window.addEventListener("popstate", hideCard);
