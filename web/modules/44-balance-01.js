// The balance page: races and the lists every race shares (shrines, ultimates); the
// chosen one's items, the proposal form for the chosen subject and its proposals (a
// race shows its items' too); the developer also manages helpers here.
const BL_GROUPS = [["bonus", "bd.bonuses"], ["upgrade", "bd.towers"], ["main", "bal.mainUps"], ["magic", "bal.magicUps"], ["hero", "kb.h.heroes"], ["super", "bal.kind.superH"], ["skill", "bal.skills"], ["aura", "bal.auras"], ["bspell", "bal.bspells"], ["hitem", "bal.hitems"], ["shrine", ""], ["ultimate", ""]];
async function blPage(scopeSlug, itemCode) {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage"><div id="blbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#blbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  const races = labRaceCodes(), shared = BL_SHARED[String(scopeSlug).toLowerCase()] || "";
  const race = !shared && races.includes(raceCode(scopeSlug)) ? raceCode(scopeSlug) : "", scope = race || shared;
  let items = [], list = [];
  try {
    [items, list] = await Promise.all([scope ? blScopeItems(scope).catch(() => []) : [], BLAPI("list?state=all").then((d) => d.proposals)]);
  } catch (e) {
    return here() && (box.innerHTML = e.status === 403 ? `<div class="panel empty">${t("bal.noAccess")}</div>` : errorBox());
  }
  if (!here()) return;
  const item = items.find((b) => b.c === itemCode || b.slug === itemCode.toLowerCase()) || null, dev = blAccess() === "developer";
  const itemMaps = new Map(), itemOf = (p) => p.kind !== "race" ? (itemMaps.get(blScopeOf(p)) || new Map()).get(p.code) : null;
  scope && itemMaps.set(scope, new Map(items.map((b) => [b.c, b])));
  // Icons for items of other races and lists in the proposals, fetched once.
  await Promise.all([...new Set(list.filter((p) => !itemMaps.has(blScopeOf(p))).map(blScopeOf))]
    .map((s) => blScopeItems(s).then((bs) => itemMaps.set(s, new Map(bs.map((b) => [b.c, b])))).catch(() => {})));
  if (!here()) return;
  list.forEach((p) => blRelink(p, itemMaps.get(blScopeOf(p))));
  // The groups each author has made, to pick from.
  BL.byAuthor = new Map();
  list.forEach((p) => p.group && (BL.byAuthor.get(p.by) || BL.byAuthor.set(p.by, new Set()).get(p.by)).add(p.group));
  items.forEach((b) => BLICO.set(b.c, b)), itemMaps.forEach((m) => m.forEach((b) => BLICO.set(b.c, b)));
  const subject = item ? { kind: item.kind, ...(race ? { race } : {}), code: item.c } : race ? { kind: "race", race, code: race } : null;
  // A proposal marked done (in the game) leaves the lists for the Done tab, where the state filter does not apply.
  const inScope = (p) => (!BL.mark || (p.verdict && p.verdict.mark === BL.mark)) && (!BL.patchF || p.patch === BL.patchF) && (!scope || blScopeOf(p) === scope && (!item || p.code === item.c) && (race || p.kind === shared)) && (BL.cat === "all" || BL.cat === "groups" || (p.mode || "rebalance") === BL.cat);
  const fin = (p) => !!(p.done || p.status), finAt = (p) => p.done ? p.done.at : (p.verdict && p.verdict.at) || p.at;
  const doneList = list.filter((p) => fin(p) && inScope(p)).sort((a, b) => finAt(b) - finAt(a));
  // "Not voted": the open proposals of others this helper has no vote on yet.
  const unvoted = (p) => p.canVote && !p.myVote, unvotedN = list.filter((p) => !fin(p) && inScope(p) && unvoted(p)).length;
  // With the mark or the patch filter on, every proposal that fits shows, whatever its voting state; those with a Done, Cancelled or Rejected status stay in the Done tab.
  const byFilter = !!(BL.mark || BL.patchF);
  const shown = list.filter((p) => inScope(p) && !fin(p) && (byFilter || BL.state === "all" || (BL.state === "unvoted" ? unvoted(p) : (BL.state === "open") === p.open)));
  // Race Rework: the groups the authors made, as compact tiles; a group opens the author's tab with the full proposals side by side.
  const card = (p) => blCard(p, itemOf(p), itemMaps.get(blScopeOf(p))), groupList = blGroupsOf(list.filter((p) => !scope || blScopeOf(p) === scope));
  if (BL.cat !== "groups") BL.grp = null;
  // Helpers' stats: the top three of the likes and dislikes their proposals got, and of the comments they wrote.
  const statsHtml = () => {
    const tot = new Map(), bump = (by, k, n) => { if (!by || !n) return; const r = tot.get(by) || tot.set(by, { by, like: 0, dis: 0, com: 0 }).get(by); r[k] += n; };
    list.forEach((p) => { bump(p.by, "like", p.votes.for); bump(p.by, "dis", p.votes.against); p.notes.forEach((n) => bump(n.by, "com", 1)); p.ballots.forEach((b) => b.comment && bump(b.by, "com", 1));
      // The ignored: the likes and comments a proposal got, on average, per proposal of its author.
      const r = tot.get(p.by) || tot.set(p.by, { by: p.by, like: 0, dis: 0, com: 0 }).get(p.by);
      r.n = (r.n || 0) + 1, r.got = (r.got || 0) + p.votes.for + p.notes.length + p.ballots.filter((b) => b.comment).length; });
    tot.forEach((r) => r.avg = r.n ? r.got / r.n : null);
    const cats = [["like", "🧠", "bal.stat.smart"], ["dis", "🤷", "bal.stat.genius"], ["com", "💨", "bal.stat.air"], ["avg", "👻", "bal.stat.ignored"]], medal = ["🥇", "🥈", "🥉"];
    return `<div class="blstats">${cats.map(([k, ico, tl]) => { const top = [...tot.values()].filter((r) => k === "avg" ? r.avg !== null : r[k] > 0).sort((a, b) => (k === "avg" ? a.avg - b.avg : b[k] - a[k]) || a.by.localeCompare(b.by)).slice(0, 3);
      return `<section class="panel blstat"><h3>${ico} ${t(tl)}</h3>${top.length ? `<ol>${top.map((r, i) => `<li><span class="blmedal">${medal[i]}</span><a class="blvn" href="${href("player", r.by)}">${esc(r.by.split("#")[0])}</a><b>${k === "avg" ? (Math.round(r.avg * 10) / 10) : r[k]}</b></li>`).join("")}</ol>` : `<p class="muted">${t("bal.stat.none")}</p>`}</section>`; }).join("")}</div>`;
  };
  const groupsHtml = () => {
    if (!BL.grp) return groupList.length ? `<div class="blgrid">${groupList.map((g, i) => `<button type="button" class="panel blgtile" data-gi="${i}"><span class="blgh"><b>${esc(g.name)}</b><span class="muted small">${esc(g.by.split("#")[0])} · ${g.items.length}</span></span><span class="blchips">${g.items.map((p) => `<span class="blchip">${blIcon(p, itemOf(p), 32)}<span>${esc(blTitle(p, itemOf(p)))}</span></span>`).join("")}</span></button>`).join("")}</div>` : `<div class="panel empty">${t("bal.groupsNone")}</div>`;
    // The tab of the author opened from a group shows that group only.
    const key = BL.grp.name.toLowerCase(), ps = list.filter((p) => p.by === BL.grp.by && (p.group || "").toLowerCase() === key);
    return `<div class="blauthorbar"><button type="button" class="btn ghost2" data-gback>← ${t("bal.back")}</button><h2>${t("bal.authorTab", { who: esc(BL.grp.by.split("#")[0]) })}</h2></div><section class="blgsec blgonly"><h3>${esc(BL.grp.name)} <span class="muted small">${ps.length}</span>${ps.length && (BL.grp.by === me() || blAccess() === "developer") ? `<button type="button" class="btn ghost2 sm" data-grn="${ps.map((p) => p.id).join(",")}" data-gname="${esc(ps[0].group)}">✎ ${t("bal.rename")}</button>` : ""}</h3><div class="blgcards">${ps.map(card).join("")}</div></section>`;
  };
  // Summary: every proposal in a short line (icon, name, the votes, the days left, what the developer decided) in two columns;
  // the headers sort it: a click sorts by the column, a second click turns the order round.
  const summaryHtml = () => {
    const rows = list.filter((p) => !scope || blScopeOf(p) === scope), S = BL.sumSort || (BL.sumSort = { k: "", d: 1 });
    const mark = { next: 0, backlog: 1, wontfix: 2 }, key = {
      name: (p) => blTitle(p, itemOf(p)).toLowerCase(), for: (p) => p.votes.for, against: (p) => p.votes.against,
      left: (p) => p.open ? p.closes : -1, status: (p) => p.status ? 5 : p.done ? 4 : p.verdict ? (mark[p.verdict.mark] ?? 2) : 3 };
    S.k && key[S.k] && rows.sort((x, y) => { const u = key[S.k](x), v = key[S.k](y); return (u < v ? -1 : u > v ? 1 : 0) * S.d || y.at - x.at; });
    if (!rows.length) return `<div class="panel empty">${t("bal.none")}</div>`;
    // Four tables side by side (the rows are shared out in turn: first quarter, second ...); every header sorts all of them.
    const th = (k, label, cls = "") => `<th class="blsh ${cls}" data-sk="${k}" role="button" tabindex="0" aria-sort="${S.k === k ? (S.d > 0 ? "ascending" : "descending") : "none"}">${label}${S.k === k ? (S.d > 0 ? " ↑" : " ↓") : ""}</th>`;
    const head = `<thead><tr>${th("name", t("bal.sum.proposal"))}${th("for", "▲", "n")}${th("against", "▼", "n")}${th("left", t("bal.sum.left"))}${th("status", t("bal.sum.status"))}</tr></thead>`;
    const stc = (p) => p.verdict ? "st-" + p.verdict.mark : "st-none";
    const row = (p) => { const it = itemOf(p); return `<tr class="blsr ${p.open ? "" : p.result}"><td><a class="blsl" href="#p${p.id}" data-goto="${p.id}"><span class="blsi">${blIcon(p, it, 28)}</span><b>${esc(blTitle(p, it))}</b></a></td>
      <td class="n blup">${p.votes.for}</td><td class="n bldn">${p.votes.against}</td>
      <td>${p.canEdit ? `<span class="blsdw"><input type="number" min="1" max="365" class="bdsn blsd" data-sd="${p.id}" value="${blDays(p)}" title="${esc(t("bal.voteDays"))}"${blUnlimited(p) ? " disabled" : ""}><label class="blunl small" title="${esc(t("bal.noLimitOpt"))}"><input type="checkbox" data-su="${p.id}"${blUnlimited(p) ? " checked" : ""}>∞</label></span>` : ""}<span class="muted small blsdl">${p.open ? blLeft(p) : t("bal.sum.ended")}</span></td>
      <td>${p.status ? `<span class="blsv st-rejected">${t("bal.verdict." + p.status)}</span> ` : p.done ? `<span class="blsv st-next">✓ ${t("bal.done.tab")}</span> ` : ""}${dev ? `<select class="bdsn blsvs ${stc(p)}" data-vs="${p.id}" aria-label="${esc(t("bal.sum.status"))}"><option value="">${t("bal.awaiting")}</option>${BL_VERDICTS.map((v) => `<option value="${v}"${p.verdict && p.verdict.mark === v ? " selected" : ""}>${t("bal.verdict." + v)}</option>`).join("")}</select>` : `<span class="blsv ${stc(p)}">${p.verdict ? t("bal.verdict." + p.verdict.mark) : t("bal.awaiting")}</span>`}${dev ? `<input class="bdsn blsp${p.status ? " sp-bad" : p.done ? " sp-done" : ""}" data-sp="${p.id}" maxlength="24" placeholder="${esc(t("bal.patchPh"))}" aria-label="${esc(t("bal.done.patch"))}" value="${esc(p.patch || "")}">` : p.patch ? `<span class="blsp muted small${p.status ? " sp-bad" : p.done ? " sp-done" : ""}">${esc(p.patch)}</span>` : ""}</td></tr>`; };
    const per = Math.ceil(rows.length / 4), table = (part) => part.length ? `<table class="lt blsumt">${head}<tbody>${part.map(row).join("")}</tbody></table>` : "";
    return `<div class="blsum4">${[0, 1, 2, 3].map((i) => table(rows.slice(i * per, (i + 1) * per))).join("")}</div>`;
  };
  // Approved: every proposal the developer approved for the next patch, by race, as a short readable list
  // with its text; the race and type filters apply. The whole list copies as plain text for a changelog or Discord.
  const scopeName = (k) => BL_SHARED[k + "s"] ? t("bal.shared." + k) : codeName(k);
  const okKind = (p) => { const it = itemOf(p); return p.kind === "race" ? "" : t("bal.kind." + (it && it.group || p.kind)); };
  // The text of a proposal as plain lines: the card its constructor builds, or its changed tooltip.
  const okText = (p) => { const c = blCardFields(p.text); return blPlain(blMk(c ? blCtorMk(c) : blSplit(p.text).mk)); };
  const okList = () => {
    const order = [...races, ...Object.values(BL_SHARED)], pos = (p) => (order.indexOf(blScopeOf(p)) + 1) || 999, by = new Map();
    list.filter((p) => !fin(p) && p.verdict && p.verdict.mark === "next" && (!scope || blScopeOf(p) === scope) && (BL.cat === "all" || BL.cat === "groups" || (p.mode || "rebalance") === BL.cat))
      .sort((x, y) => pos(x) - pos(y) || blTitle(x, itemOf(x)).localeCompare(blTitle(y, itemOf(y))))
      .forEach((p) => (by.get(blScopeOf(p)) || by.set(blScopeOf(p), []).get(blScopeOf(p))).push(p));
    return by;
  };
  const okCopy = () => [...okList()].map(([k, ps]) => `**${scopeName(k)}**\n` + ps.map((p) => `• ${blTitle(p, itemOf(p))}${okKind(p) ? ` (${okKind(p)})` : ""} — ${t("bal.mode." + (p.mode || "rebalance"))}\n`
    + okText(p).split("\n").filter(Boolean).map((l) => "   " + l).join("\n")).join("\n")).join("\n\n");
  const okHtml = () => {
    const by = okList(), n = [...by.values()].reduce((a, ps) => a + ps.length, 0);
    if (!n) return `<div class="panel empty">${t("bal.ok.none")}</div>`;
    return `<div class="blokbar"><span class="muted">${t("bal.ok.count", { n })}</span><button type="button" class="btn primary" data-okcopy>${t("bal.ok.copy")}</button></div>
      <div class="blokg">${[...by].map(([k, ps]) => `<section class="panel blok"><h3>${BL_SHARED[k + "s"] ? "" : icon(k, 32)}<span>${esc(scopeName(k))}</span> <span class="muted small">${ps.length}</span></h3><ul>${ps.map((p) => { const it = itemOf(p); return `<li><div class="blokh"><a class="blsl" href="#p${p.id}" data-goto="${p.id}"><span class="blsi">${blIcon(p, it, 32)}</span><b>${esc(blTitle(p, it))}</b></a>${okKind(p) ? `<span class="muted small">${esc(okKind(p))}</span>` : ""}<span class="blmode m-${p.mode || "rebalance"}">${t("bal.mode." + (p.mode || "rebalance"))}</span><span class="blsv2"><span class="blup">▲ ${p.votes.for}</span><span class="bldn">▼ ${p.votes.against}</span></span><span class="muted small">${esc(p.by.split("#")[0])}</span></div><p class="bloktx">${esc(okText(p))}</p></li>`; }).join("")}</ul></section>`).join("")}</div>`;
  };
  const base = "/balance", scopePath = race ? base + "/" + raceSlug(race) : shared ? base + "/" + shared + "s" : base;
  const title = race ? `${icon(race, 72)} <a href="${scopePath}">${esc(codeName(race))}</a>` : `<a href="${scopePath}">${t("bal.shared." + shared)}</a>`;
  const formFor = item || race, mode = race ? BL.mode : "rebalance";
  // Rework and concept build a card from the race's units and heroes.
  const info = race && mode !== "rebalance" ? await blRaceInfo(race).catch(() => ({ units: [], heroes: [] })) : null;
  if (!here()) return;
  const modeBar = race ? `<div class="blmodes" role="tablist">${BL_MODES.map((m) => `<button type="button" role="tab" class="btn ${mode === m ? "primary" : "ghost2"}" data-mode="${m}" aria-selected="${mode === m}">${t("bal.mode." + m)}</button>`).join("")}</div>` : "";
  const grp = ([k, h]) => items.some((b) => (b.group || b.kind) === k) ? `<div class="blgrp g-${k}">${h ? `<h3 class="bdpalg">${t(h)}</h3>` : ""}<div class="bdpick">${items.filter((b) => (b.group || b.kind) === k).map((b) => `<a class="bdpk${b === item ? " on" : ""}" href="${scopePath}/${b.slug}" title="${esc(w3Plain(b.desc).slice(0, 400))}">${b.ico(32)}<span>${esc(b.name)}</span>${blCount(blOpen(list, (p) => blScopeOf(p) === scope && p.code === b.c))}</a>`).join("")}</div></div>` : "";
  // Bonuses and fortress skills in the left column, towers, heroes and the Super Unit in the right.
  // Row one: bonuses | towers; row two: fortress skills | heroes and the Super Unit.
  const cell = (keys) => keys.map((k) => grp(BL_GROUPS.find(([g]) => g === k))).join("");
  const cats = `<div class="blcol">${cell(["bonus"])}</div><div class="blcol">${cell(["upgrade", "main", "magic"])}</div><div class="blcol blhs">${cell(["skill", "aura", "bspell", "hitem", "shrine", "ultimate", "super"])}</div><div class="blcol">${cell(["hero"])}</div>`;
  const head = `<h3 class="bdpalg">${t(mode === "concept" ? "bal.conceptFor" : item ? "bal.proposeFor." + (item.group || item.kind) : "bal.proposeFor.race", { name: item && mode !== "concept" ? item.name : race ? codeName(race) : "" })}</h3>`;
  const foot = `<label class="blgroupf"><span class="blcmph">${t("bal.group")}</span><span id="blgroup">${blGroupField(me(), "")}</span></label><label class="blreasonf"><span class="blcmph">${t("bal.reason")}</span><textarea id="blreason" class="bdsn" rows="2" placeholder="${esc(t("bal.reasonPh"))}"></textarea></label>
    <div class="blformb"><span class="muted small">${t("bal.week")}</span><span class="mgerr" role="alert" id="blerr"></span><button type="button" class="btn primary" id="blsend">${t("bal.propose")}</button></div>`;
  const now = item ? `<div class="blnow">${item.card()}</div>` : "";
  // Rebalance edits the item's own card in place; rework and concept use the constructor.
  const form = !formFor ? `<p class="muted">${t("bal.pickShared")}</p>` : (mode === "rebalance" || mode === "rework") && item
    ? `<div class="blform">${head}${blTools()}<div class="blcmp blcmpf"><div class="blbefore"><span class="blcmph">${t("bal.before")}</span><div id="blnowedit">${blCardOf(item, {}, item.mk, !0, itemMaps.get(scope))}</div></div><span class="blarrow" aria-hidden="true">→</span>
        <div class="blafter"><span class="blcmph">${t("bal.after")}</span><div id="bledit">${blCardOf(item, {}, item.mk, !0, itemMaps.get(scope))}</div></div></div>${foot}</div>`
    : mode === "rebalance" ? `<div class="blform">${head}<div class="blcmp blcmpf"><label class="blbefore"><span class="blcmph">${t("bal.before")}</span><textarea id="blbefore" class="bdsn" rows="5" placeholder="${esc(t("bal.beforePh"))}"></textarea></label>
        <span class="blarrow" aria-hidden="true">→</span>
        <label class="blafter"><span class="blcmph">${t("bal.after")}</span><textarea id="bltext" class="bdsn" rows="5" placeholder="${esc(t("bal.textPh"))}"></textarea></label></div>${foot}</div>`
    : `<div class="blform${mode === "concept" ? " blconcept" : ""}">${head}<div class="blcmp blcmpf${mode === "concept" || !item ? " blsolo" : ""}">${mode === "rework" && item ? `<div class="blbefore"><span class="blcmph">${t("bal.before")}</span>${now}</div><span class="blarrow" aria-hidden="true">→</span>` : ""}
        <div class="blafter"><span class="blcmph">${t("bal.after")}</span>${blBuilder(info, mode === "rework" && item ? item.name : "", mode === "concept")}</div></div>${mode === "concept" ? `<div class="blwhyside"><div id="blbprev"></div>${foot.replace(/<label class="blreasonf">.*?<\/label>/s, "")}</div>` : foot}</div>`;
  box.innerHTML = `<header class="panel thead blhead"><h1 class="sr-only">${t("bal.title")}</h1>
      <div class="tlacts">${dev ? `<a class="btn primary" href="/balance/board">${t("dev.btn")}</a>` : ""}<a class="btn ghost2" href="/balance/perks">${t("bp.btn")}</a><a class="btn ghost2" href="/balance/shrine-abilities">${t("sh.btn")}</a><a class="btn ghost2" href="/balance/comments">${t("bal.comments")}</a><a class="btn ghost2" href="/balance/time">${t("nav.gametime")}</a><a class="btn ghost2" href="/prices">${t("nav.prices")}</a>${dev ? `<a class="btn ghost2" href="/tiers/avg">${t("bal.tierAvg")}</a>` : ""}${dev ? `<button type="button" class="btn ghost2" id="blhelp">${t("bal.helpers")}</button>` : ""}${dev ? `<button type="button" class="btn ghost2" id="bltrb">${t("bal.trello.btn")}</button>` : ""}</div><p class="blver muted small" id="blver"></p></header>
    <div id="blhelpers" hidden></div><div id="bltrello" hidden></div>${!scope ? statsHtml() : ""}

    <nav class="labstrip blraces" aria-label="${esc(t("bd.race"))}"><a class="blshared blall" href="${base}"${!scope ? ' aria-current="page"' : ""}><span>${t("bal.state.all")}</span></a>${races.map((c) => `<a href="${base}/${raceSlug(c)}"${c === race ? ' aria-current="page"' : ""} title="${esc(codeName(c))}">${icon(c, 50)}${blCount(blOpen(list, (p) => p.race === c))}</a>`).join("")}
      ${Object.entries(BL_SHARED).map(([s, k]) => `<a class="blshared" href="${base}/${s}"${k === shared ? ' aria-current="page"' : ""}><span>${t("bal.shared." + k)}</span>${blCount(blOpen(list, (p) => p.kind === k))}</a>`).join("")}</nav>
    ${scope ? `<section class="panel bdsec"><div class="blsech"><h2>${title}${item ? ` › ${esc(item.name)}` : ""}</h2>${modeBar}</div>
      ${mode === "concept" ? form : `<div class="blsplit"><div class="blcats">${cats}${item && item.desc ? `<details class="bldesc"><summary>${t("bal.desc")}</summary><p>${fmtW3(item.desc)}</p></details>` : ""}</div><div class="blside">${form}</div></div>`}</section>`
      : ""}
    <div class="blbars"><div class="tfilter bltabs" role="tablist">${["open", "unvoted", "all", "closed"].map((s) => `<button type="button" role="tab" class="btn ${BL.state === s ? "primary" : "ghost2"}" data-st="${s}" aria-selected="${BL.state === s}"${s === "unvoted" ? ` title="${esc(t("bal.unvotedTitle"))}"` : ""}>${t("bal.state." + s)}${s === "unvoted" && unvotedN ? ` · ${unvotedN}` : ""}</button>`).join("")}</div>
    <div class="tfilter bltabs blcatabs" role="tablist" aria-label="${esc(t("bal.cat"))}">${["all", ...BL_MODES, "groups"].map((m) => `<button type="button" role="tab" class="btn ${BL.cat === m ? "primary" : "ghost2"}" data-cat="${m}" aria-selected="${BL.cat === m}">${t(m === "all" ? "bal.state.all" : m === "groups" ? "bal.raceRework" : "bal.mode." + m)}</button>`).join("")}</div><div class="blfilters"><select class="bdsn" data-fmark aria-label="${esc(t("bal.sum.status"))}"><option value="">${t("bal.sum.status")}</option>${BL_VERDICTS.map((v) => `<option value="${v}"${BL.mark === v ? " selected" : ""}>${t("bal.verdict." + v)}</option>`).join("")}</select><select class="bdsn" data-fpatch aria-label="${esc(t("bal.done.patch"))}"><option value="">${t("bal.patchAll")}</option>${[...new Set(list.map((p) => p.patch).filter(Boolean))].sort((a, b) => b.localeCompare(a, undefined, { numeric: true })).map((v) => `<option value="${esc(v)}"${BL.patchF === v ? " selected" : ""}>${esc(v)}</option>`).join("")}</select></div><div class="tfilter bltabs blsumbar"><button type="button" class="btn ${BL.approved ? "primary" : "ghost2"}" data-okview aria-pressed="${!!BL.approved}">${t("bal.ok.btn")}</button><button type="button" class="btn ${BL.doneView ? "primary" : "ghost2"}" data-doneview aria-pressed="${!!BL.doneView}">✓ ${t("bal.done.tab")}${doneList.length ? ` · ${doneList.length}` : ""}</button><button type="button" class="btn ${BL.summary ? "primary" : "ghost2"}" data-sum aria-pressed="${!!BL.summary}">${t("bal.summary")}</button></div></div>
    <div class="blcards${BL.summary || BL.approved ? " blsummary" : ""}">${BL.doneView ? doneList.map((p) => card(p)).join("") || `<div class="panel empty">${t("bal.done.none")}</div>` : BL.approved ? okHtml() : BL.summary ? summaryHtml() : BL.cat === "groups" ? groupsHtml() : shown.map((p) => card(p)).join("") || `<div class="panel empty">${t("bal.none")}</div>`}</div>`;
  // An address by rawcode becomes the one by names.
  const named = scope ? scopePath + (item ? "/" + item.slug : "") : base;
  curPath() !== named && history.replaceState(history.state, "", named + location.search);
  const reload = () => {
    const y = window.scrollY;
    return blPage(scopeSlug, itemCode).then(() => window.scrollTo(0, y));
  };
  box.querySelectorAll("[data-st]").forEach((b) => b.onclick = () => (BL.state = b.dataset.st, reload()));
  box.querySelectorAll("[data-fmark]").forEach((s) => s.onchange = () => (BL.mark = s.value, reload()));
  box.querySelectorAll("[data-fpatch]").forEach((s) => s.onchange = () => (BL.patchF = s.value, reload()));
  box.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => (BL.mode = b.dataset.mode, reload()));
  box.querySelectorAll("[data-cat]").forEach((b) => b.onclick = () => (BL.cat = b.dataset.cat, BL.grp = null, reload()));
  // The patch of a card, filled or changed right in the summary (Enter or leaving the field saves it).
  box.querySelectorAll("[data-sp]").forEach((i) => (i.onkeydown = (e) => { e.key === "Enter" && i.blur(); }, i.onchange = async () => {
    i.disabled = !0;
    try {
      await BLAPI("patch", { id: +i.dataset.sp, patch: i.value.trim().replace(/\s+/g, " ") }), reload();
    } catch (x) {
      i.disabled = !1, alert(BLERR(x.message));
    }
  }));
  // A developer sets the status right in the summary; the note written before stays with the same mark.
  box.querySelectorAll("[data-vs]").forEach((s) => s.onchange = async () => {
    const p = list.find((q) => q.id === +s.dataset.vs);
    s.disabled = !0;
    try {
      await BLAPI("verdict", { id: +s.dataset.vs, verdict: s.value || null, note: p && p.verdict && p.verdict.mark === s.value ? p.verdict.note || "" : "" }), reload();
    } catch (x) {
      s.disabled = !1, alert(BLERR(x.message));
    }
  });
  // The time of voting right in the summary: a number of days, no limit, or end it now.
  const days = async (id, body) => {
    try {
      await BLAPI("days", { id, ...body }), reload();
    } catch (x) {
      alert(BLERR(x.message));
    }
  };
  box.querySelectorAll("[data-sd]").forEach((i) => i.onchange = () => days(+i.dataset.sd, { days: +i.value || 7 }));
  box.querySelectorAll("[data-su]").forEach((c) => c.onchange = () => (box.querySelector('[data-sd="' + c.dataset.su + '"]').disabled = c.checked, days(+c.dataset.su, c.checked ? { unlimited: !0 } : { days: +box.querySelector('[data-sd="' + c.dataset.su + '"]').value || 7 })));
  box.querySelectorAll("[data-sk]").forEach((h) => h.onclick = h.onkeydown = (e) => {
    if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
    const S = BL.sumSort || (BL.sumSort = { k: "", d: 1 });
    S.k === h.dataset.sk ? (S.d = -S.d) : (S.k = h.dataset.sk, S.d = h.dataset.sk === "name" || h.dataset.sk === "status" ? 1 : -1), reload();
  });
  box.querySelectorAll("[data-sum]").forEach((b) => b.onclick = () => (BL.summary = !BL.summary, BL.approved = BL.doneView = !1, reload()));
  box.querySelectorAll("[data-okview]").forEach((b) => b.onclick = () => (BL.approved = !BL.approved, BL.summary = BL.doneView = !1, reload()));
  box.querySelectorAll("[data-doneview]").forEach((b) => b.onclick = () => (BL.doneView = !BL.doneView, BL.summary = BL.approved = !1, reload()));
  box.querySelectorAll("[data-okcopy]").forEach((b) => b.onclick = async () => {
    const txt = okCopy();
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = Object.assign(document.createElement("textarea"), { value: txt });
      document.body.append(ta), ta.select(), document.execCommand("copy"), ta.remove();
    }
    b.textContent = t("bal.ok.copied"), setTimeout(() => b.textContent = t("bal.ok.copy"), 1500);
  });
  box.querySelectorAll("[data-goto]").forEach((a) => a.onclick = (e) => (e.preventDefault(), BL.summary = !1, BL.approved = !1, BL.doneView = fin(list.find((q) => q.id === +a.dataset.goto) || {}), BL.cat = "all", BL.state = "all", reload().then(() => { const el = document.getElementById("p" + a.dataset.goto); el && el.scrollIntoView({ block: "center" }); })));
  box.querySelectorAll("[data-gi]").forEach((b) => b.onclick = () => (BL.grp = groupList[+b.dataset.gi], reload()));
  box.querySelectorAll("[data-grn]").forEach((b) => b.onclick = async () => {
    const to = (prompt(t("bal.renamePrompt"), b.dataset.gname) || "").trim().replace(/\s+/g, " ");
    if (!to || to === b.dataset.gname) return;
    try {
      await BLAPI("rename", { ids: b.dataset.grn.split(",").map(Number), to });
      // The renamed group stays open when it was the chosen one.
      BL.grp && BL.grp.name.toLowerCase() === b.dataset.gname.toLowerCase() && (BL.grp = { ...BL.grp, name: to }), reload();
    } catch (x) {
      alert(BLERR(x.message));
    }
  });
  box.querySelectorAll("[data-gback]").forEach((b) => b.onclick = () => (BL.grp = null, reload()));
  // What the form holds: the edited card, the constructor's card, or the two text fields.
  const builder = $("#blbprev") && blBuilderWire(box, info), edit = $("#bledit"), plain = (el) => (el.value !== undefined ? el.value : blCardText(el.querySelector(".blprev"))).replace(/[\x00-\x08\x0b-\x1f\x7f]/g, " ").replace(/\u00a0/g, " ").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
  blToolsWire(box);
  box.querySelectorAll(".blgpick").forEach(blGroupWire);
  // The icon of an edited card: a click opens the icons of this race and its items.
  box.querySelectorAll(".blicon").forEach((b) => b.onclick = async () => {
    const art = b.closest(".blprev"), old = art.querySelector(".blpickp");
    if (old) return old.remove();
    const pop = document.createElement("div");
    const own = b.closest(".blcard"), pp = own && list.find((q) => q.id === +own.dataset.id), own2 = pp ? [...(itemMaps.get(blScopeOf(pp)) || new Map()).values()] : [], pool0 = own2.length ? own2 : items;
    const pool = pool0.length || !pp ? pool0 : await blScopeItems(blScopeOf(pp)).catch(() => []);
    pool.forEach((x) => BLICO.set(x.c, x));
    pop.className = "blpickp", pop.innerHTML = pool.map((x) => `<button type="button" data-c="${esc(x.c)}" title="${esc(x.name)}">${x.ico(36)}</button>`).join("");
    pop.onclick = (e) => { const c = e.target.closest("[data-c]"); if (!c) return; const x = pool.find((o) => o.c === c.dataset.c); BLICO.set(x.c, x), art.dataset.icon = x.c, b.innerHTML = x.ico(48), pop.remove(); };
    art.appendChild(pop);
  });
  $("#blsend") && ($("#blsend").onclick = async (e) => {
    const text = builder ? builder() : edit ? plain(edit) : $("#bltext").value.trim(), before = $("#blnowedit") ? plain($("#blnowedit")) : builder ? (item && mode !== "concept" ? item.now : "") : $("#blbefore").value.trim();
    if (!text) return $("#blerr").textContent = t("bal.err.bad_text");
    if (builder && !$("#blbname").value.trim()) return $("#blerr").textContent = t("bal.b.nameReq");
    e.target.disabled = !0;
    try {
      await BLAPI("propose", { ...(mode === "concept" && race ? { kind: "race", race, code: race } : subject), mode, before, text, reason: $("#blreason") ? $("#blreason").value.trim() : "", group: $("#blgroup") ? blGroupValue($("#blgroup")) : "" }), BL.state = "open", reload();
    } catch (x) {
      e.target.disabled = !1, $("#blerr").textContent = BLERR(x.message);
    }
  });
  box.querySelectorAll(".blcard").forEach((card) => {
    const id = +card.dataset.id, err = card.querySelector(".mgerr"), act = async (name, body) => {
      try {
        await BLAPI(name, { id, ...body }), reload();
      } catch (x) {
        err.textContent = BLERR(x.message);
      }
    };
    card.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => {
      const v = b.dataset.v, why = card.querySelector(".blwhy");
      if (v === "against") return why.hidden = !why.hidden, why.hidden || why.querySelector("textarea").focus();
      if (v === "against!") {
        const comment = why.querySelector("textarea").value.trim();
        return comment ? act("vote", { vote: "against", comment }) : err.textContent = t("bal.err.reason_required");
      }
      act("vote", { vote: v || null });
    });
    // Edit in place: the three texts, saved with one call.
    const ed = card.querySelector(".bledit");
    // Edit opens the text fields (while allowed) and the group of the proposal; nothing of it shows before.
    const gset = card.querySelector(".blgrpset"), eb = card.querySelector("[data-edit]");
    const editing = (on) => (ed && (ed.hidden = !on), gset && (gset.hidden = !on), card.classList.toggle("editing", on));
    eb && (eb.onclick = () => editing(!!ed && ed.hidden));
    ed && (ed.querySelector("[data-edit-cancel]").onclick = () => editing(!1),
      ed.querySelector("[data-edit-save]").onclick = () => {
        const v = (f) => { const el = ed.querySelector(`[data-f="${f}"]`); return el.classList.contains("blcardbox") ? blCardText(el.querySelector(".blprev")) : el.value.trim(); };
        v("text") ? act("edit", { before: v("before"), text: v("text"), reason: v("reason"), mode: v("mode"), ...(ed.querySelector("[data-unl]").checked ? { unlimited: true } : { days: +ed.querySelector("[data-days]").value || 7 }), ...(gset ? { group: blGroupValue(gset) } : {}) }) : err.textContent = t("bal.err.bad_text");
      });
    const unl = card.querySelector("[data-unl]");
    unl && (unl.onchange = () => (card.querySelector("[data-days]").disabled = unl.checked));
    const gs = card.querySelector("[data-gsave]");
    gs && (gs.onclick = () => act("group", { group: blGroupValue(card.querySelector(".blgrpset") ) }));
    card.querySelectorAll("[data-vbtn]").forEach((b) => b.onclick = () => { const q = list.find((x) => x.id === id); act("status", { status: q && q.status === b.dataset.vbtn ? null : b.dataset.vbtn }); });
    const done = card.querySelector("[data-done]");
    // The patch field in the head: saved when it changes (Enter or leaving it); Done is marked in it.
    const pf = card.querySelector(".blpatchtop"), patchNow = () => pf ? pf.value.trim().replace(/\s+/g, " ") : "";
    pf && (pf.onchange = () => act("patch", { patch: patchNow() }), pf.onkeydown = (e) => { e.key === "Enter" && pf.blur(); });
    done && (done.onclick = () => done.dataset.done === "1" ? act("done", { done: !1 }) : act("done", { done: !0, patch: patchNow() }));
    const wip = card.querySelector("[data-wip]");
    // Back to voting: the card leaves the Done tab, so the list follows it there.
    wip && (wip.onclick = async () => {
      try {
        await BLAPI("wip", { id });
        BL.doneView = BL.summary = BL.approved = !1, BL.state = "all";
        await reload();
        const el = document.getElementById("p" + id);
        el && el.scrollIntoView({ block: "center" });
      } catch (x) {
        err.textContent = BLERR(x.message);
      }
    });
    const mark = card.querySelector("[data-mark]");
    mark && (mark.onclick = () => act("verdict", { verdict: card.querySelector(".bldev select").value || null, note: card.querySelector(".blmarknote").value.trim() }));
    // ↩ answers a comment: the box above the field names whom, ✕ makes it a plain comment again.
    const rbox = card.querySelector(".blreplyto"), field = card.querySelector(".blnotef textarea");
    card.querySelectorAll("[data-reply]").forEach((b) => b.onclick = () => {
      rbox.dataset.to = b.dataset.reply, rbox.querySelector("span").textContent = t("bal.replyTo", { who: b.dataset.who }), rbox.hidden = !1, field.focus();
    });
    card.querySelector("[data-unreply]").onclick = () => (delete rbox.dataset.to, rbox.hidden = !0);
    card.querySelector("[data-note]").onclick = () => {
      const text = field.value.trim();
      text && act("comment", { text, ...(rbox.dataset.to ? { replyTo: rbox.dataset.to } : {}) });
    };
    card.querySelectorAll("[data-unnote]").forEach((b) => b.onclick = () => confirm(t("bal.noteDelConfirm")) && act("uncomment", { id: +b.dataset.unnote }));
    const del = card.querySelector("[data-del]");
    del && (del.onclick = () => confirm(t("bal.delConfirm")) && act("delete", {}));
  });
  blVerBox($("#blver"), () => blPage(scopeSlug, itemCode));
  $("#blhelp") && ($("#blhelp").onclick = () => blHelpers($("#blhelpers")));
  $("#bltrb") && ($("#bltrb").onclick = () => blTrello($("#bltrello"), reload));
  // A link to one proposal (#p123, as Trello's cards give): its tab, then the card.
  const want = /^#p(\d+)$/.exec(location.hash), wanted = want && list.find((q) => q.id === +want[1]);
  if (wanted && BL.hashed !== location.hash) {
    BL.hashed = location.hash;
    const el = document.getElementById("p" + wanted.id);
    if (el) el.scrollIntoView({ block: "center" });
    else BL.summary = BL.approved = !1, BL.doneView = fin(wanted), BL.cat = "all", BL.state = "all", reload().then(() => { const e = document.getElementById("p" + wanted.id); e && e.scrollIntoView({ block: "center" }); });
  }
}
// The developer's Trello board: connect it by its link, sync the cards again, or disconnect.
async function blTrello(el, reload) {
  if (el.hidden = !el.hidden) return;
  el.innerHTML = `<section class="panel bdsec">${loadingBox()}</section>`;
  let d;
  try {
    d = await BLAPI("trello");
  } catch {
    return el.innerHTML = `<section class="panel bdsec">${errorBox()}</section>`;
  }
  const b = d.board;
  el.innerHTML = `<section class="panel bdsec bltrello"><h2>${t("bal.trello.title")}</h2><p class="muted small">${t("bal.trello.hint")}</p>
    ${!d.ready ? `<p class="mgerr">${t("bal.trello.off")}</p>` : `
    <p>${b ? `<a href="${esc(b.url)}" target="_blank" rel="noopener"><b>${esc(b.name)}</b></a>${b.hooked ? "" : ` <span class="mgerr">${t("bal.trello.nohook")}</span>`}` : `<span class="muted">${t("bal.trello.none")}</span>`}</p>
    <div class="blformb"><input class="bdsn" id="bltrurl" maxlength="200" placeholder="https://trello.com/b/…" aria-label="${esc(t("bal.trello.board"))}" value="${b ? esc(b.url) : ""}">
      <button type="button" class="btn primary" id="bltrgo">${t("bal.trello.connect")}</button>
      ${b ? `<button type="button" class="btn ghost2" id="bltrsync">${t("bal.trello.sync")}</button><button type="button" class="btn ghost2 tldel" id="bltroff">${t("bal.trello.disconnect")}</button>` : ""}
      <span class="mgerr" role="alert" id="bltrerr"></span></div>`}</section>`;
  const err = $("#bltrerr"), run = async (name, body, btn) => {
    err.textContent = "", btn.disabled = !0;
    try {
      const r = await BLAPI(name, body);
      name === "trello-sync" ? err.textContent = t("bal.trello.synced", { n: r.synced }) : (el.hidden = !0, await reload(), blTrello($("#bltrello"), reload));
    } catch (e) {
      err.textContent = BLERR(e.message);
    } finally {
      btn.disabled = !1;
    }
  };
  $("#bltrgo") && ($("#bltrgo").onclick = (e) => run("trello", { board: $("#bltrurl").value.trim() }, e.currentTarget));
  $("#bltrsync") && ($("#bltrsync").onclick = (e) => run("trello-sync", {}, e.currentTarget));
  $("#bltroff") && ($("#bltroff").onclick = (e) => confirm(t("bal.trello.disconnectConfirm")) && run("trello", { board: null }, e.currentTarget));
}
// Helpers and developers; admins grant developers, developers grant helpers.
async function blHelpers(el) {
  if (!(el.hidden = !el.hidden)) {
    el.innerHTML = `<section class="panel bdsec">${loadingBox()}</section>`;
    let d;
    try {
      d = await BLAPI("helpers");
    } catch {
      return el.innerHTML = `<section class="panel bdsec">${errorBox()}</section>`;
    }
    const staff = (ROLE_RANK[AUTH.user.role] || 0) >= 2;
    el.innerHTML = `<section class="panel bdsec blhelpers"><h2>${t("bal.helpers")}</h2><p class="muted small">${t("bal.helpersHint")}</p>
      <ul>${d.helpers.map((h) => `<li>${h.pending ? esc(h.bt) : playerLabel(h.bt)}<span class="pill">${t("bal.role." + h.role)}</span><span class="muted small">${h.pending ? t("bal.pending") : esc(h.id)}</span>
        ${h.role === "helper" || staff ? `<button type="button" class="btn ghost2" data-rm="${esc(h.bt)}">${t("bal.remove")}</button>` : ""}</li>`).join("") || `<li class="muted">${t("bal.noHelpers")}</li>`}</ul>
      <div class="blformb"><input class="bdsn" id="blwho" maxlength="64" placeholder="${esc(t("bal.whoPh"))}">
        ${staff ? `<select class="bdsn" id="blrole"><option value="helper">${t("bal.role.helper")}</option><option value="developer">${t("bal.role.developer")}</option></select>` : ""}
        <button type="button" class="btn primary" id="bladd">${t("bal.add")}</button><span class="mgerr" role="alert" id="blherr"></span></div>
      <div class="blsugg" id="blsugg"></div></section>`;
    const role = () => $("#blrole") ? $("#blrole").value : "helper", sugg = $("#blsugg");
    // Registered players to pick from, so the BattleTag is the one the site knows.
    const pick = (users, lead) => sugg.innerHTML = users.length ? `${lead ? `<p class="muted small">${lead}</p>` : ""}<div class="blsuggl">${users.map((u) =>
      `<button type="button" class="btn ghost2" data-pick="${esc(u.bt)}">${esc(u.bt)} <span class="muted small">${esc(u.id)}${u.role ? " · " + t("bal.role." + u.role) : ""}</span></button>`).join("")}</div>` : "";
    const send = async (battletag, r, force) => {
      $("#blherr").textContent = "";
      try {
        const j = await BLAPI("helper", { battletag, role: r, ...(force ? { force: !0 } : {}) });
        if (j.similar) {
          pick(j.similar, t("bal.similar", { who: battletag }));
          return sugg.insertAdjacentHTML("beforeend", `<button type="button" class="btn ghost2" id="blforce">${t("bal.inviteAnyway", { who: esc(battletag) })}</button>`), $("#blforce").onclick = () => send(battletag, r, !0);
        }
        el.hidden = !0, blHelpers(el);
      } catch (x) {
        $("#blherr").textContent = BLERR(x.message);
      }
    };
    sugg.addEventListener("click", (e) => {
      const b = e.target.closest("[data-pick]");
      b && send(b.dataset.pick, role());
    });
    let timer = 0;
    $("#blwho").oninput = (e) => {
      clearTimeout(timer);
      const q = e.target.value.trim();
      timer = setTimeout(() => q.length < 2 ? pick([]) : BLAPI("users?q=" + encodeURIComponent(q)).then((d) => $("#blwho").value.trim() === q && pick(d.users, t("bal.found"))).catch(() => {}), 250);
    };
    $("#bladd").onclick = () => {
      const who = $("#blwho").value.trim();
      who && send(who, role());
    };
    el.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => send(b.dataset.rm, null));
  }
}
pages.balance = (a, b, c) => a === "comments" ? blComments() : a === "perks" ? bpPage(b || "", c || "") : a === "shrine-abilities" ? shPage(b || "") : a === "board" ? dvBoard() : a === "diff" ? kdPage() : a === "time" ? gtPage() : blPage(a || "", b || "");
