function warMap(m) {
  const fig = $("#warmap");
  if (!fig) return;
  if (!m) {
    fig.querySelector(".wm-cap").textContent = t("d2.noData");
    return;
  }
  const C = [[70, 70], [330, 70], [330, 330], [70, 330]], mid = [200, 200], pl = m.players.slice().sort((a, b) => a.slot - b.slot).slice(0, 4), hue = (bt) => {
    let h = 0;
    for (const c of String(bt)) h = (h * 31 + c.charCodeAt(0)) % 360;
    return h;
  }, lanes = [];
  pl.forEach((p, i) => {
    const [x, y] = C[i], nx = C[(i + 1) % 4];
    lanes.push({ d: `M${x} ${y} L${mid[0]} ${mid[1]}`, p, i }), lanes.push({ d: `M${x} ${y} L${nx[0]} ${nx[1]}`, p, i });
  });
  const anim = !reducedMotion(), svg = `<svg viewBox="0 0 400 400" class="wm-svg" aria-hidden="true">
    ${lanes.map((l) => `<path d="${l.d}" class="wm-lane" style="--c:hsl(${hue(l.p.tag)} 70% 62%)"/>`).join("")}
    ${anim ? lanes.map((l, k) => [0, 1, 2].map((j) => `<circle r="${l.p.slot === m.winner ? 4.2 : 3.2}" class="wm-wave" style="--c:${l.p.slot === m.winner ? "var(--gold)" : `hsl(${hue(l.p.tag)} 70% 62%)`}"><animateMotion dur="${(5 + k % 3).toFixed(1)}s" begin="${(j * 1.7 + k * 0.23).toFixed(2)}s" repeatCount="indefinite" path="${l.d}"/></circle>`).join("")).join("") : ""}
    <circle cx="200" cy="200" r="20" class="wm-core"/></svg>`, corner = (p, i) => `<a class="wm-p c${i}${p.slot === m.winner ? " win" : ""}" href="${href("player", p.tag)}" style="--c:hsl(${hue(p.tag)} 70% 62%)">
      ${p.race ? icon(p.race, 40, codeName(p.race)) : `<span class="wm-ini">${esc(initials(nameOf(p.tag)))}</span>`}
      <span class="wm-n"><b>${playerLabel(p.tag)}</b><small>${p.place ? t("tour.placeN", { n: p.place }) : p.result === "WIN" ? t("match.win") : p.result === "LOSS" ? t("match.loss") : ""}${p.race ? " · " + esc(codeName(p.race)) : ""}</small></span>${p.slot === m.winner ? '<span class="wm-crown" aria-hidden="true">♛</span>' : ""}</a>`;
  fig.querySelector(".wm-board").innerHTML = svg + pl.map(corner).join("") + `<a class="wm-mid" href="${href("match", m.id)}"><b>${esc(gameRef(m))}</b><span>${fmtDur(m.dur, m.durApprox)}</span></a>`, fig.querySelector(".wm-cap").innerHTML = `${t("d2.lastBattle")} · ${timeAgo(new Date(m.t || Date.parse(m.start)).toISOString())} · <a href="${href("match", m.id)}">${t("d2.openMatch")}</a>`;
}
