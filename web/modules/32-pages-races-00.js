pages.races = async function(sec) {
  sec = KB_SECTIONS.includes(sec) ? sec : "races";
  let fac = store.get("raceFaction") || "";
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("races.title")}</h1><p>${t("races.sub")}</p></header>
    ${kbSectionTabs(sec)}${sec === "races" ? '<div class="seg" id="rf"></div><div id="rg"></div>' : '<div id="kb"></div>'}</main></div>`;
  if (sec !== "races") return kbRenderSection(sec);
  let R = null;
  loadMatches(!0).then((ms) => {
    R = raceStats(ms).R, route.current === "races" && render();
  }).catch(() => {
  });
  function render() {
    $("#rf").innerHTML = [""].concat(FACTIONS).map((f) => `<button data-f="${f}" aria-pressed="${fac === f}">${f ? t("factions." + f) : t("races.all")}</button>`).join(""), $("#rf").querySelectorAll("button").forEach((b) => b.onclick = () => {
      fac = b.dataset.f, store.set("raceFaction", fac), render();
    });
    const groups = (fac ? [fac] : FACTIONS).map((f) => {
      const list = Object.entries(G.races).filter(([, r]) => r.f === f);
      return `<section style="margin-top:18px"><div class="sec-h"><h2>${t("factions." + f)}</h2></div><div class="races">${list.map(([c, r]) => {
        const s = R && R[c];
        return `<a class="panel race" href="${href("race", c)}">${icon(c, 56)}<div><h3>${esc(lang === "ru" ? r.ru : r.en)}</h3>
          <div class="sub"><span class="diff d-${esc(r.diff)}">${esc(lang === "ru" && G.diff_ru[r.diff] || r.diff)}</span>${lang === "ru" ? ` · ${esc(r.en)}` : ""}</div>
          <div class="stat muted">${s ? `<span>${s.picks} ${t("races.picks")}</span><span>${s.picks ? fmtPct(s.wr) + " " + t("races.wr") : ""}</span>` : "&nbsp;"}</div></div></a>`;
      }).join("")}</div></section>`;
    }).join("");
    $("#rg").innerHTML = groups;
  }
  render();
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
  const at = curPath(), here = () => route.current === "race" && curPath() === at;
  const tabs = kbTabs(KB_RACE_TABS.map((k) => [k, t("kb.tab." + k), k === "overview" ? href("race", code) : href("race", code, k)]), tab, codeName(code));
  const secs = ["Units", "Buildings", "Upgrades", "Magic"].filter((k) => r.sec[k] && r.sec[k].length);
  app.innerHTML = `<div class="wrap"><main class="page">
    <a href="/races" class="back">${t("races.back")}</a>
    <header class="racehead">${icon(code, 64)}<div><h1>${esc(lang === "ru" ? r.ru : r.en)}</h1>
      <div class="muted">${esc(t("factions." + r.f))} · ${t("races.diff")}: <span class="diff d-${esc(r.diff)}">${esc(lang === "ru" && G.diff_ru[r.diff] || r.diff)}</span>
      ${r.by ? " · " + esc(t("races.by", { a: r.by })) : ""}${r.rw ? ", " + esc(t("races.rw", { a: r.rw })) : ""}</div></div></header>
    <div class="panel kv" id="rk">${["picks", "wr", "place", "alive"].map((k) => `<div><b>—</b><span>${t("races.k." + k)}</span></div>`).join("")}</div>
    ${tabs}${tab === "overview" ? `<div class="panel"><p class="trait">${esc(r.tr[lang] ?? r.tr.en)}</p>
      <div class="cols">${secs.map((k) => `<section><h3>${esc((lang === "ru" ? { Units: "Юниты", Buildings: "Здания", Upgrades: "Улучшения", Magic: "Магия" } : { Units: "Units", Buildings: "Buildings", Upgrades: "Upgrades", Magic: "Magic" })[k])}</h3>
        <ul>${r.sec[k].map((l) => `<li>${esc(raceLine(l))}</li>`).join("")}</ul></section>`).join("")}</div>
    </div>` : ""}
    ${tab === "stats" ? `<div class="grid2" id="rpop">${loadingBox()}</div>
    <section id="rmu"></section>
    <section><div class="sec-h"><h2>${t("races.recent")}</h2></div><div class="matches" id="rrec"></div></section>` : `<div id="kb"><p class="muted">${t("kb.loading")}</p></div>`}
  </main></div>`;
  tab !== "stats" && kbRace(code).then((pack) => {
    here() && ($("#kb").innerHTML = kbRaceTab(pack, tab) + `<p class="note">${t("kb.note", { v: esc(pack.version) })}</p>`);
  }).catch(() => {
    here() && ($("#kb").innerHTML = errorBox());
  });
  try {
    const ms = await loadMatches(!0), s = raceStats(ms).R[code];
    if (!here()) return;
    $("#rk").innerHTML = `<div><b>${s.picks}</b><span>${t("races.k.picks")}</span></div><div><b>${s.picks ? fmtPct(s.wr) : "—"}</b><span>${t("races.k.wr")}</span></div>
      <div><b>${s.place ? s.place.toFixed(2).replace(".", lang === "ru" ? "," : ".") : "—"}</b><span>${t("races.k.place")}</span></div><div><b>${s.alive ? fmtDur(s.alive) : "—"}</b><span>${t("races.k.alive")}</span></div>`;
    if (tab !== "stats") return;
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
    tab === "stats" && here() && ($("#rpop").innerHTML = errorBox());
  }
};
