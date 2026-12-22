let PAL = null;
function palette() {
  if (PAL) {
    PAL.input.focus();
    return;
  }
  const prev = document.activeElement, wrap = document.createElement("div");
  wrap.className = "pal-wrap", wrap.innerHTML = `<div class="pal" role="dialog" aria-modal="true" aria-label="${esc(t("d2.search"))}">
    <div class="pal-in"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/></svg><input type="text" placeholder="${esc(t("d2.palPh"))}" aria-label="${esc(t("d2.search"))}" autocomplete="off" spellcheck="false"><kbd>Esc</kbd></div>
    <ul class="pal-res" role="listbox"></ul><p class="pal-hint small muted">${t("d2.palHint")}</p></div>`, document.body.appendChild(wrap);
  const input = wrap.querySelector("input"), ul = wrap.querySelector(".pal-res");
  let items = [], sel = 0, tours = null;
  TAPI("list").then((d) => {
    tours = d.tournaments, draw();
  }).catch(() => {
  }), loadLadder().then(draw).catch(() => {
  });
  // Games are found by their number in the match history. Only the pages that show games have read it: elsewhere it
  // is read when a number is first typed.
  let gamesAsked = !1;
  const askGames = () => {
    if (gamesAsked || !gameRefOf(input.value)) return;
    gamesAsked = !0, loadMatches(!0).then(() => PAL && PAL.input === input && draw()).catch(() => { gamesAsked = !1; });
  };
  function collect(q) {
    const s = q.trim().toLowerCase(), out = [], pagesL = ["home", "ladder", "matches", "races", "stats", "guide"].map((k) => ({ g: "page", label: t("nav." + k), href: "/" + (k === "home" ? "" : k) }));
    isStaff() && pagesL.push({ g: "page", label: t("adm.title"), href: "/admin" });
    const ref = gameRefOf(s);
    return ref && MS.list && MS.list.filter((m) => (m.src || "bot") === ref.src && String(m.num).startsWith(ref.num)).slice(0, 4).forEach((m) => out.push({ g: "game", label: GAME_LABELS[m.src] ? gameRef(m) : `${t("d2.game")} #${m.num}`, players: m.players.map(p => p.tag), href: href("match", m.id) })), s && (LB || []).filter((p) => p.tag.toLowerCase().includes(s)).slice(0, 6).forEach((p) => out.push({ g: "player", label: nameOf(p.tag), sub: `#${p.rank} · MMR ${p.mmr} · ${p.wins}–${p.losses}`, href: href("player", p.tag), tag: p.tag })), s && tours && tours.filter((x) => x.title.toLowerCase().includes(s)).slice(0, 3).forEach((x) => out.push({ g: "tour", label: x.title, sub: t("tour.st." + tshown(x)), href: "/tournament/" + x.id })), s && Object.keys(G.races || {}).filter((c) => codeName(c).toLowerCase().includes(s)).slice(0, 4).forEach((c) => out.push({ g: "race", label: codeName(c), href: href("race", c), race: c })), pagesL.filter((p) => !s || p.label.toLowerCase().includes(s)).forEach((p) => out.push(p)), out.slice(0, 14);
  }
  function draw() {
    items = collect(input.value), sel >= items.length && (sel = Math.max(0, items.length - 1));
    let last = "";
    ul.innerHTML = items.length ? items.map((it, i) => {
      const head = it.g !== last ? `<li class="pal-g" role="presentation">${t("d2.pg." + it.g)}</li>` : "";
      return last = it.g, `${head}<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}">${it.race ? icon(it.race, 24) : ""}<span><b>${it.tag ? playerLabel(it.tag) : esc(it.label)}</b>${it.players ? `<small>${it.players.map(tag => playerLabel(tag)).join(", ")}</small>` : it.sub ? `<small>${esc(it.sub)}</small>` : ""}</span>${it.tag ? regBadge(it.tag) : ""}</li>`;
    }).join("") : `<li class="pal-empty">${t("d2.palNone")}</li>`, input.setAttribute("aria-activedescendant", items.length ? "pal-" + sel : "");
    const cur = ul.querySelector('[aria-selected="true"]');
    cur && cur.scrollIntoView({ block: "nearest" });
  }
  const go = (i) => {
    const it = items[i];
    it && (close(), nav(it.href));
  };
  function close() {
    wrap.remove(), PAL = null, prev && prev.focus && prev.focus();
  }
  input.addEventListener("input", () => {
    sel = 0, draw(), askGames();
  }), input.addEventListener("keydown", (e) => {
    e.key === "ArrowDown" ? (e.preventDefault(), sel = Math.min(items.length - 1, sel + 1), draw()) : e.key === "ArrowUp" ? (e.preventDefault(), sel = Math.max(0, sel - 1), draw()) : e.key === "Enter" ? (e.preventDefault(), go(sel)) : e.key === "Escape" ? (e.preventDefault(), close()) : e.key === "Tab" && e.preventDefault();
  }), ul.addEventListener("click", (e) => {
    const li = e.target.closest("[data-i]");
    li && go(+li.dataset.i);
  }), ul.addEventListener("mousemove", (e) => {
    const li = e.target.closest("[data-i]");
    li && +li.dataset.i !== sel && (sel = +li.dataset.i, ul.querySelectorAll("[data-i]").forEach((x) => x.setAttribute("aria-selected", +x.dataset.i === sel)));
  }), wrap.addEventListener("mousedown", (e) => {
    e.target === wrap && close();
  }), PAL = { input, close }, draw(), input.focus();
}
