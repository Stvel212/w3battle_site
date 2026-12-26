// How often each race was taken and how its games ended. The server counts it over all the games (src/race-numbers.js): the
// page read the whole match history for the two numbers of a card, and they came three seconds after the cards.
const RACE_NUMBERS = { held: null, at: 0, loading: null };
const readRaceNumbers = () => RACE_NUMBERS.loading ||= getJSON("/v1/race-numbers").then((r) => r.json()).then((all) => {
  RACE_NUMBERS.at = Date.now();
  return RACE_NUMBERS.held = all;
}).finally(() => { RACE_NUMBERS.loading = null; });
// Gives `write` the numbers of a race by its code, now and when newer ones come. Moderators and admins are shown the void
// and unreported games too, so theirs count those. Where no answer comes it is given nothing.
function raceNumbers(write) {
  const here = pageHere(), told = (all) => here() && write(all && ((code) => raceSums(all[isStaff() ? "staff" : "visitors"][code])));
  heldCopy(RACE_NUMBERS.held, RACE_NUMBERS.at, readRaceNumbers, told).then(told, () => told(null));
}
pages.races = async function(sec) {
  sec = KB_SECTIONS.includes(sec) ? sec : "races";
  let fac = store.get("raceFaction") || "";
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("races.title")}</h1><p>${t("races.sub")}</p></header>
    ${kbSectionTabs(sec)}${sec === "races" ? '<div class="seg" id="rf"></div><div id="rg"></div>' : '<div id="kb"></div>'}</main></div>`;
  if (sec !== "races") return kbRenderSection(sec);
  // The numbers on a card: a place for them until they come, and nothing in it when they do not. The line has one height
  // whatever they are: the widest lie under them unseen.
  let numbers;
  const words = (picks, won) => `<span>${picks} ${t("races.picks")}</span><span>${won ? won + " " + t("races.wr") : ""}</span>`;
  const line = (code) => {
    if (!numbers) return numbers === null ? "" : words(toCome(4000), toCome("25.5%"));
    const s = numbers(code);
    return words(s.picks, s.picks && fmtPct(s.wr));
  };
  function render() {
    $("#rf").innerHTML = [""].concat(FACTIONS).map((f) => `<button data-f="${f}" aria-pressed="${fac === f}">${f ? t("factions." + f) : t("races.all")}</button>`).join(""), $("#rf").querySelectorAll("button").forEach((b) => b.onclick = () => {
      fac = b.dataset.f, store.set("raceFaction", fac), render();
    });
    const groups = (fac ? [fac] : FACTIONS).map((f) => {
      const list = Object.entries(G.races).filter(([, r]) => r.f === f);
      return `<section style="margin-top:18px"><div class="sec-h"><h2>${t("factions." + f)}</h2></div><div class="races">${list.map(([c, r]) => {
        return `<a class="panel race" href="${href("race", c)}">${icon(c, 56)}<div><h3>${esc(uiText(r.ru,r.en))}</h3>
          <div class="sub"><span class="diff d-${esc(r.diff)}">${esc(uiText(G.diff_ru[r.diff]||r.diff,r.diff))}</span>${lang === "ru" ? ` · ${esc(r.en)}` : ""}</div>
          <div class="stat muted"><div aria-hidden="true">${words(88888, fmtPct(88.8))}</div><div data-race="${c}">${line(c)}</div></div></div></a>`;
      }).join("")}</div></section>`;
    }).join("");
    $("#rg").innerHTML = groups;
  }
  render();
  raceNumbers((all) => {
    numbers = all, $("#rg").querySelectorAll("[data-race]").forEach((el) => { el.innerHTML = line(el.dataset.race); });
  });
}, pages.race = async function(code, tab) {
  code = raceCode(code);
  const r = G.races[code];
  if (!r) {
    nav("/races");
    return;
  }
  tab = KB_RACE_TABS.includes(tab) ? tab : "overview";
  // Old links by code keep working and show the name in the address.
  const named = tab === "overview" ? href("race", code) : href("race", code, tab);
  curPath() !== named && history.replaceState(history.state, "", named);
  const here = pageHere();
  const tabs = kbTabs(KB_RACE_TABS.map((k) => [k, t("kb.tab." + k), k === "overview" ? href("race", code) : href("race", code, k)]), tab, codeName(code));
  const secs = ["Units", "Buildings", "Upgrades", "Magic"].filter((k) => r.sec[k] && r.sec[k].length);
  app.innerHTML = `<div class="wrap"><main class="page">
    <a href="/races" class="back">${t("races.back")}</a>
    <header class="racehead">${icon(code, 64)}<div><h1>${esc(uiText(r.ru,r.en))}</h1>
      <div class="muted">${esc(t("factions." + r.f))} · ${t("races.diff")}: <span class="diff d-${esc(r.diff)}">${esc(uiText(G.diff_ru[r.diff]||r.diff,r.diff))}</span>
      ${r.by ? " · " + esc(t("races.by", { a: r.by })) : ""}${r.rw ? ", " + esc(t("races.rw", { a: r.rw })) : ""}</div></div></header>
    <div class="panel kv" id="rk">${["picks", "wr", "place", "alive"].map((k) => `<div><b>—</b><span>${t("races.k." + k)}</span></div>`).join("")}</div>
    ${tabs}${tab === "overview" ? `<div class="panel"><p class="trait">${esc(uiText(r.tr.ru,r.tr.en))}</p>
      <div class="cols">${secs.map((k) => `<section><h3>${esc(uiText({Units:'Юниты',Buildings:'Здания',Upgrades:'Улучшения',Magic:'Магия'}[k],k))}</h3>
        <ul>${r.sec[k].map((l) => `<li>${esc(raceLine(l))}</li>`).join("")}</ul></section>`).join("")}</div>
    </div>` : ""}
    ${tab === "stats" ? `<div class="grid2" id="rpop">${loadingBox()}</div>
    <section id="rmu"></section>
    <section><div class="sec-h"><h2>${t("races.recent")}</h2></div><div class="matches" id="rrec"></div></section>` : `<div id="kb">${loadingBox(t("kb.loading"))}</div>`}
  </main></div>`;
  tab !== "stats" && kbRace(code).then((pack) => {
    here() && ($("#kb").innerHTML = kbRaceTab(pack, tab));
  }).catch(() => {
    here() && ($("#kb").innerHTML = errorBox());
  });
  raceNumbers((all) => {
    const s = all && all(code);
    if (s) $("#rk").innerHTML = `<div><b>${s.picks}</b><span>${t("races.k.picks")}</span></div><div><b>${s.picks ? fmtPct(s.wr) : "—"}</b><span>${t("races.k.wr")}</span></div>
      <div><b>${s.place ? s.place.toFixed(2).replace(".", lang === "ru" ? "," : ".") : "—"}</b><span>${t("races.k.place")}</span></div><div><b>${s.alive ? fmtDur(s.alive) : "—"}</b><span>${t("races.k.alive")}</span></div>`;
  });
  if (tab !== "stats") return;
  try {
    const ms = await loadMatches(!0), s = raceStats(ms).R[code];
    if (!here()) return;
    const ps = ms.filter((m) => m.hasStats).flatMap((m) => m.players.filter((p) => p.race === code).map((p) => ({ p, m }))), bon = counter(ps.flatMap((x) => x.p.bonus)).slice(0, 8), aur = counter(ps.map((x) => x.p.aura)).slice(0, 6), ult = counter(ps.map((x) => x.p.ult)).slice(0, 6), heroes = counter(ms.filter((m) => m.tl).flatMap((m) => {
      const p = m.players.find((x) => x.race === code);
      return p ? m.tl.e.filter((e) => e[0] === p.slot && e[1] === "HERO_BUY").map((e) => e[2]) : [];
    })).slice(0, 8), box = (title, items) => `<section><div class="sec-h"><h2 style="font-size:1.3rem">${title}</h2></div><div class="panel">${items.length ? bars(items, items[0][1]) : '<div class="empty">—</div>'}</div></section>`;
    $("#rpop").innerHTML = `<div class="stack">${box(t("races.pop.bonus"), bon)}${box(t("races.pop.hero"), heroes)}</div>
      <div class="stack" style="align-content:start">${box(t("races.pop.aura"), aur)}${box(t("races.pop.ult"), ult)}</div>`, s.picks < 10 && $("#rpop").insertAdjacentHTML("afterend", `<p class="note">${t("races.fewData")}</p>`);
    const { W, N } = matchupStats(ms), mu = Object.keys(G.races).filter((c) => c !== code && N[code + "|" + c]).map((c) => ({ c, n: N[code + "|" + c], w: W[code + "|" + c] || 0 })).map((x) => ({ ...x, v: pct(x.w, x.n) })), good = mu.filter((x) => x.v >= 50).sort((a, b) => b.v - a.v || b.n - a.n).slice(0, 5), bad = mu.filter((x) => x.v < 50).sort((a, b) => a.v - b.v || b.n - a.n).slice(0, 5), muList = (l) => l.length ? `<div class="bars">${l.map((x) => `<a class="bar" href="${href("race", x.c)}">${icon(x.c, 24)}<div class="name"><span>${esc(codeName(x.c))}</span><span class="track"><i style="width:${x.v}%"></i></span></div><span class="v">${x.w}/${x.n}</span></a>`).join("")}</div>` : '<div class="empty">—</div>';
    $("#rmu").innerHTML = `<div class="sec-h"><h2>${t("races.vs")}</h2><span class="muted small">${t("races.vsHint")}</span></div>
      <div class="grid2"><div><h3 class="lbl" style="margin:0 0 8px">${t("races.vsGood")}</h3><div class="panel">${muList(good)}</div></div><div><h3 class="lbl" style="margin:0 0 8px">${t("races.vsBad")}</h3><div class="panel">${muList(bad)}</div></div></div>
      <div class="panel pad" style="margin-top:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="lbl">${t("stats.col.places")}</span>${placesBar(s.places)}<span class="muted small">${s.places.map((v, i) => `${i + 1}: ${v}`).join(" · ")}</span></div>`, $("#rrec").innerHTML = ms.filter((m) => m.players.some((p) => p.race === code)).slice(0, 6).map(matchCard).join("") || '<div class="panel empty">—</div>';
  } catch {
    here() && ($("#rpop").innerHTML = errorBox());
  }
};
