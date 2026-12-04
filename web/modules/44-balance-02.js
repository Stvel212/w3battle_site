// All the helpers' comments, with their votes or in the discussion, on one page, newest first, for every helper:
// /balance/comments. Each shows what it is about and opens that subject.
async function blComments() {
  app.innerHTML = `<div class="wrap"><main class="page tlpage blpage"><a href="/balance" class="back">‹ ${t("bal.title")}</a><div id="blbox">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "balance" && curPath() === at, box = $("#blbox");
  if (!me()) return box.innerHTML = `<div class="panel empty tlsign"><p>${t("bal.signIn")}</p>${bnetButton(!0)}</div>`;
  if (!blAccess()) return box.innerHTML = `<div class="panel empty">${t("bal.noAccess")}</div>`;
  box.innerHTML = `<header class="panel thead"><span class="thead-i tlhico">${blSvg}</span><div><h1>${t("bal.comments")}</h1><p>${t("bal.commentsSub")}</p></div></header>
    <div class="blcards" id="blclist"></div><div class="tlmore" id="blcmore"></div>`;
  const maps = new Map(), list = $("#blclist");
  let page = 1;
  const load = async () => {
    const d = await BLAPI("comments?page=" + page);
    await Promise.all([...new Set(d.comments.filter((c) => c.proposal.kind !== "race").map((c) => blScopeOf(c.proposal)))].filter((s) => !maps.has(s))
      .map((s) => blScopeItems(s).then((bs) => maps.set(s, new Map(bs.map((b) => [b.c, b])))).catch(() => maps.set(s, new Map()))));
    if (!here()) return;
    const html = d.comments.map((c) => {
      const p = c.proposal, item = p.kind === "race" ? null : (maps.get(blScopeOf(p)) || new Map()).get(p.code);
      const href = p.perks ? bpPath(p) : p.shrine ? blLink(p) : p.race ? "/balance/" + raceSlug(p.race) + (item ? "/" + item.slug : p.kind === "race" ? "" : "/" + p.code) : "/balance/" + p.kind + "s/" + (item ? item.slug : p.code);
      const subj = p.kind === "race" ? `${icon(p.race, 28)}<b>${esc(codeName(p.race))}</b>`
        : `${item ? item.ico(28) : p.race ? icon(p.race, 28) : ""}<b>${esc(item ? item.name : p.code)}</b><span class="muted small">${p.race ? esc(codeName(p.race)) + " · " : ""}${t("bal.kind." + (item && item.group || p.kind))}</span>`;
      const state = p.open ? `<span class="blstate open">${t("bal.voting")}</span>` : `<span class="blstate ${p.result}">${t("bal.result." + p.result)}</span>`;
      return `<article class="panel blcard blcomment${p.open ? "" : " " + p.result}">
        <div class="blhead"><a class="blsubj" href="${href}">${subj}</a>${state}</div>
        <p class="blquote muted small">${playerLabel(p.by)}: ${esc(p.text.length > 240 ? p.text.slice(0, 240) + "…" : p.text)}</p>
        <ul class="blballots"><li class="bl-${c.vote || "note"}"><span class="blv">${c.vote ? c.vote === "for" ? "▲" : "▼" : "💬"}</span>${playerLabel(c.by)}<span class="muted small">${fdate(c.at)}</span><p>${esc(c.comment)}</p></li></ul>
        ${p.verdict ? `<div class="blverdict v-${p.verdict}"><b>${t("bal.verdict." + p.verdict)}</b></div>` : ""}</article>`;
    }).join("");
    page === 1 ? list.innerHTML = html || `<div class="panel empty">${t("bal.noComments")}</div>` : list.insertAdjacentHTML("beforeend", html);
    $("#blcmore").innerHTML = d.more ? `<button type="button" class="btn ghost2" id="blcmorebtn">${t("tl.more")}</button>` : "";
    d.more && ($("#blcmorebtn").onclick = (e) => (e.target.disabled = !0, page++, load().catch(() => e.target.disabled = !1)));
  };
  await load().catch(() => here() && (list.innerHTML = errorBox()));
}
