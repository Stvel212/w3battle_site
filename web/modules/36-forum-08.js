async function forumSearch(q) {
  const here = pageHere();
  app.innerHTML = `<div class="wrap"><main class="page forum">${fcrumbs([t("forum.search")])}
    <header class="fhead"><h1>${t("forum.searchT")}</h1><form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${t("forum.search")}</label><input id="fq" type="search" value="${esc(q || "")}" autocomplete="off"><button class="btn ghost2" type="submit">${t("forum.find")}</button></form></header>
    <div id="fres">${loadingBox()}</div></main></div>`, $("#fsf").onsubmit = (e) => {
    e.preventDefault();
    const v = $("#fq").value.trim();
    v && nav(href("forum", "search", v));
  };
  let d;
  try {
    d = await FAPI("search?q=" + encodeURIComponent(q || ""));
  } catch (e) {
    here() && ($("#fres").innerHTML = fNoService(e));
    return;
  }
  if (!here()) return;
  $("#fres").innerHTML = d.results.length ? `<p class="muted small">${t("forum.found", { n: d.results.length })}</p><div class="fresults">${d.results.map((r) => `<a class="panel fres" href="${href("forum", "t", r.topic, "p" + r.post)}"><b>${esc(r.title)}</b><span class="muted small">${esc(r.secTitle)} · ${playerLabel(r.bt)} · ${fdate(r.at)}</span><span class="small">${esc(r.snip)}</span></a>`).join("")}</div>` : `<div class="panel empty">${t("forum.nothing")}</div>`;
}
pages.forum = function(kind, a, b) {
  return kind === "s" && a ? forumSection(a, +b || 1) : kind === "t" && a ? forumTopic(+a, b) : kind === "new" ? forumNew(a) : kind === "search" ? forumSearch(a) : forumIndex();
};
