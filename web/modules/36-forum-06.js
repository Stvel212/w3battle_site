// The picture beside a post: the race its author picks most. Its place is empty until the races are here, which come after the
// posts (/v1/favourite-races), and without them it has the letters of the name.
function topicAvatar(bt) {
  const [top] = racesOf(bt);
  return top || RACES.held || RACES.failed || window.W3_NEW_DESIGN ? avatar(bt, top ? [{ c: top[0] }] : null) : `<div class="ava" data-author="${esc(bt)}"></div>`;
}
function topicRaces(here) {
  const write = () => here() && app.querySelectorAll("[data-author]").forEach((el) => { el.outerHTML = topicAvatar(el.dataset.author); });
  if (!app.querySelectorAll("[data-author]").length) return;
  heldCopy(RACES.held, RACES.at, readRaces).then(write, () => { RACES.failed = true, write(); });
}
async function forumTopic(id, pageArg) {
  const here = pageHere();
  app.innerHTML = `<div class="wrap"><main class="page forum">${loadingBox()}</main></div>`;
  const postId = /^p\d+$/.test(pageArg || "") ? +pageArg.slice(1) : 0, page = postId ? 1 : +pageArg || 1;
  let d;
  try {
    [d] = await Promise.all([FAPI(`topic?id=${id}&page=${page}${postId ? "&post=" + postId : ""}`), loadLadder().catch(() => null)]);
  } catch (e) {
    here() && ($("main").innerHTML = fcrumbs() + fNoService(e));
    return;
  }
  if (!here()) return;
  document.title = `${d.topic.title} — ${t("nav.forum")} — W3Battle`;
  const tp = d.topic, me_ = d.me, admin = me_ && me_.admin, mine = (bt) => me_ && sameTag(me_.battletag, bt), fresh = (at) => Date.now() - at < (d.editMinutes || 1440) * 6e4, author = (bt, a) => {
    const lb = LB && LB.find((x) => sameTag(x.tag, bt));
    return `<aside class="fauth">${topicAvatar(bt)}
      <div class="fauth-n">${fwho(bt)}</div>
      ${a && (a.role || a.admin) ? rolePill(a.role || "moderator") : ""}
      <dl>${lb ? `<div><dt>MMR</dt><dd class="num">${lb.mmr}</dd></div><div><dt>${t("ladder.rank")}</dt><dd class="num">#${lb.rank}</dd></div>` : ""}
        <div><dt>${t("forum.posts")}</dt><dd class="num">${a ? a.posts : "—"}</dd></div>
        ${a && a.since ? `<div><dt>${t("forum.since")}</dt><dd>${fmtDate(new Date(a.since).toISOString(), !1)}</dd></div>` : ""}</dl></aside>`;
  }, postHtml = (p) => `<article class="panel fpost${p.id === postId ? " fhl" : ""}" id="fp-${p.id}" data-pid="${p.id}">
      ${author(p.bt, d.authors[p.bt.toLowerCase()])}
      <div class="fmain"><header class="fph"><span class="muted small" title="${esc(fdateFull(p.at))}">${fdate(p.at)}</span>${p.edited ? `<span class="muted small">· ${t("forum.edited")}</span>` : ""}<a class="fpn muted small" href="${href("forum", "t", tp.id, "p" + p.id)}">#${p.n}</a></header>
        <div class="post-body">${bb(p.text, !0)}</div>
        ${(() => {
    const acts = [
      me_ && (!tp.locked || admin) ? `<button type="button" class="linkbtn" data-q="${p.id}">${t("forum.quote")}</button>` : "",
      me_ && (admin || mine(p.bt) && fresh(p.at)) ? `<button type="button" class="linkbtn" data-e="${p.id}">${t("forum.edit")}</button>` : "",
      me_ && (admin || mine(p.bt) && fresh(p.at) && p.id !== tp.first) ? `<button type="button" class="linkbtn danger" data-d="${p.id}">${p.id === tp.first ? t("forum.delTopic") : t("forum.delete")}</button>` : ""
    ].join("");
    return acts ? `<footer class="fpf">${acts}</footer>` : "";
  })()}</div></article>`, mk = (p) => href("forum", "t", tp.id, p), secs = admin ? (await FAPI("index").catch(() => ({ cats: [] }))).cats.flatMap((c) => c.sections) : [];
  if (!here()) return;
  // Where the races did not come once, they are asked for again: a picture without them has no place left for them.
  RACES.failed = false;
  $("main").innerHTML = `${fcrumbs([d.section.title, href("forum", "s", d.section.id)], [tp.title])}
    <header class="fhead ftop"><h1>${tp.pinned ? '<span class="fst pin" title="' + t("forum.pinned") + '">📌</span> ' : ""}${tp.locked ? '<span class="fst lock" title="' + t("forum.locked") + '">🔒</span> ' : ""}${esc(tp.title)}</h1>
      <span class="muted small">${t("forum.nPosts", { n: d.total })}</span></header>
    ${fPreviewNote()}
    ${admin ? `<div class="fmod panel"><b class="small">${t("forum.modTools")}</b>
      <button type="button" class="chipbtn" data-m="${tp.pinned ? "unpin" : "pin"}">${tp.pinned ? t("forum.unpin") : t("forum.pin")}</button>
      <button type="button" class="chipbtn" data-m="${tp.locked ? "unlock" : "lock"}">${tp.locked ? t("forum.unlock") : t("forum.lock")}</button>
      <label class="small">${t("forum.moveTo")} <select id="fmv">${secs.map((s) => `<option value="${s.id}"${s.id === tp.sec ? " selected" : ""}>${esc(s.title)}</option>`).join("")}</select></label>
      <button type="button" class="chipbtn danger" data-m="delete">${t("forum.delTopic")}</button></div>` : ""}
    ${fpager(d.page, d.pages, mk)}
    <div class="fposts">${d.posts.map(postHtml).join("")}</div>
    ${fpager(d.page, d.pages, mk)}
    <section id="freply">${tp.locked && !admin ? `<div class="panel empty">🔒 ${t("forum.lockedNote")}</div>` : me_ ? `<div class="panel"><h2 class="fr-h">${t("forum.reply")}</h2>${editor("fr", { submit: t("forum.send") })}</div>` : fLoginBox()}</section>`;
  topicRaces(here), gameLinks();
  const reload = (pid) => {
    pid ? nav(href("forum", "t", tp.id, "p" + pid)) : forumTopic(id, pageArg);
  }, ed = $("#freply [data-ed]") ? bindEditor($("#freply [data-ed]"), async (v) => {
    const r = await FAPI("reply", { topic: tp.id, text: v.text });
    curPath() === href("forum", "t", tp.id, "p" + r.post) ? forumTopic(id, "p" + r.post) : reload(r.post);
  }) : null;
  app.querySelectorAll("[data-q]").forEach((b) => b.onclick = () => {
    const p = d.posts.find((x) => x.id === +b.dataset.q);
    if (!ed) return;
    const sel = String(window.getSelection ? window.getSelection() : "").trim(), txt = sel && b.closest(".fpost").contains(window.getSelection().anchorNode) ? sel : p.text.replace(/\[quote(=[^\]]*)?\][\s\S]*?\[\/quote\]\s*/gi, "").trim().slice(0, 600);
    ed.insert(`[quote=${playerLabel(p.bt)}]${txt}[/quote]
`), $("#freply").scrollIntoView({ behavior: "smooth", block: "center" });
  }), app.querySelectorAll("[data-e]").forEach((b) => b.onclick = () => {
    const p = d.posts.find((x) => x.id === +b.dataset.e), box = b.closest(".fmain"), body = box.querySelector(".post-body"), foot = box.querySelector(".fpf");
    body.hidden = !0, foot.hidden = !0;
    const w = document.createElement("div");
    w.innerHTML = editor("fe" + p.id, { text: p.text, title: p.id === tp.first ? tp.title : void 0, submit: t("forum.save"), cancel: !0, rows: 8 }), box.appendChild(w), bindEditor(w.firstElementChild, async (v) => {
      await FAPI("edit", { post: p.id, text: v.text, title: v.title }), reload();
    }, () => {
      w.remove(), body.hidden = !1, foot.hidden = !1;
    });
  }), app.querySelectorAll("[data-d]").forEach((b) => b.onclick = async () => {
    const pid = +b.dataset.d, whole = pid === tp.first;
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("forum.sure"), setTimeout(() => {
        b.isConnected && (b.dataset.sure = "", b.textContent = whole ? t("forum.delTopic") : t("forum.delete"));
      }, 4e3);
      return;
    }
    try {
      (await FAPI("delete", { post: pid })).topicDeleted ? nav(href("forum", "s", tp.sec)) : reload();
    } catch (e) {
      b.textContent = FERR(e.message);
    }
  }), app.querySelectorAll("[data-m]").forEach((b) => b.onclick = async () => {
    const a = b.dataset.m;
    if (a === "delete" && b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("forum.sure");
      return;
    }
    try {
      await FAPI("mod", { topic: tp.id, action: a }), a === "delete" ? nav(href("forum", "s", tp.sec)) : reload();
    } catch (e) {
      b.textContent = FERR(e.message);
    }
  });
  const mv = $("#fmv");
  if (mv && (mv.onchange = async () => {
    try {
      await FAPI("mod", { topic: tp.id, action: "move", sec: mv.value }), reload();
    } catch {
    }
  }), postId) {
    const el = $("#fp-" + postId);
    el && setTimeout(() => el.scrollIntoView({ block: "start" }), 30);
  }
}
