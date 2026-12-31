async function forumSection(id, page) {
  const here = pageHere();
  app.innerHTML = `<div class="wrap"><main class="page forum">${loadingBox()}</main></div>`;
  let d;
  try {
    [d] = await Promise.all([FAPI(`section?id=${encodeURIComponent(id)}&page=${page}`), loadLadder().catch(() => null)]);
  } catch (e) {
    here() && ($("main").innerHTML = fcrumbs() + fNoService(e));
    return;
  }
  if (!here()) return;
  const canNew = d.me && (!d.section.ro || d.me.admin), mk = (p) => href("forum", "s", id, p), row = (tp) => {
    const pages = Math.ceil((tp.replies + 1) / 20);
    return `<tr data-go="${href("forum", "t", tp.id)}" tabindex="0" class="${tp.pinned ? "fpin" : ""}">
      <td class="fic">${tp.pinned ? '<span class="fst pin" title="' + t("forum.pinned") + '">📌</span>' : tp.locked ? '<span class="fst lock" title="' + t("forum.locked") + '">🔒</span>' : '<span class="fst"></span>'}</td>
      <td><a class="ftopic" href="${href("forum", "t", tp.id)}">${esc(tp.title)}</a>${tp.locked && tp.pinned ? ' <span class="fst lock" title="' + t("forum.locked") + '">🔒</span>' : ""}
        <div class="muted small">${fwho(tp.bt)} · ${fdate(tp.at)}${pages > 1 ? ` · ${t("forum.pages")}: ${Array.from({ length: Math.min(pages, 4) }, (_, i) => `<a href="${href("forum", "t", tp.id, i + 1)}">${i + 1}</a>`).join(" ")}${pages > 4 ? ` … <a href="${href("forum", "t", tp.id, pages)}">${pages}</a>` : ""}` : ""}</div></td>
      <td class="n"><b class="num">${tp.replies}</b><div class="muted small hide-sm">${t("forum.replies")}</div></td>
      <td class="flast hide-sm">${tp.last ? `<span class="small">${fwho(tp.last.bt)}</span><div class="muted small"><a href="${href("forum", "t", tp.id, "p" + tp.last.id)}">${fdate(tp.last.at)}</a></div>` : ""}</td></tr>`;
  };
  $("main").innerHTML = `${fcrumbs([d.section.title])}
    <header class="fhead"><div class="fsech">${ficon(d.section.icon)}<div><h1>${esc(d.section.title)}</h1><p>${esc(d.section.desc)}</p></div></div>
      ${canNew ? `<a class="btn primary" href="${href("forum", "new", id)}">+ ${t("forum.newTopic")}</a>` : ""}</header>
    ${fPreviewNote()}
    ${!d.me && !d.section.ro ? fLoginBox(t("forum.loginToTopic")) : ""}
    ${d.section.ro && !(d.me && d.me.admin) ? `<p class="muted small">${t("forum.roNote")}</p>` : ""}
    <div class="panel tablewrap">${d.topics.length ? `<table class="ftable ftopics"><thead><tr><th></th><th>${t("forum.topic")}</th><th class="n">${t("forum.replies")}</th><th class="hide-sm">${t("forum.lastPost")}</th></tr></thead><tbody>${d.topics.map(row).join("")}</tbody></table>` : `<div class="empty">${t("forum.noTopicsYet")}</div>`}</div>
    ${fpager(d.page, d.pages, mk)}`;
}
