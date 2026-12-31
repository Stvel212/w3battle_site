async function forumIndex() {
  const here = pageHere();
  app.innerHTML = `<div class="wrap"><main class="page forum">
    <header class="fhead"><div><h1>${t("forum.title")}</h1><p>${t("forum.sub")}</p></div>
      <form class="fsearch" id="fsf" role="search"><label class="sr" for="fq">${t("forum.search")}</label><input id="fq" type="search" placeholder="${t("forum.search")}" autocomplete="off"><button class="btn ghost2" type="submit">${t("forum.find")}</button></form></header>
    ${fPreviewNote()}<div id="fbody">${loadingBox()}</div></main></div>`, $("#fsf").onsubmit = (e) => {
    e.preventDefault();
    const q = $("#fq").value.trim();
    q && nav(href("forum", "search", q));
  };
  let d;
  try {
    [d] = await Promise.all([FAPI("index"), loadLadder().catch(() => null)]);
  } catch (e) {
    here() && ($("#fbody").innerHTML = fNoService(e));
    return;
  }
  if (!here()) return;
  const secRow = (s) => `<tr data-go="${href("forum", "s", s.id)}" tabindex="0">
      <td class="fic">${ficon(s.icon)}</td>
      <td><a class="fsec" href="${href("forum", "s", s.id)}">${esc(s.title)}</a>${s.ro ? ` <span class="pill">${t("forum.ro")}</span>` : ""}<div class="muted small">${esc(s.desc)}</div>
        <div class="muted small show-sm">${t("forum.nTopics", { n: s.topics })} · ${t("forum.nPosts", { n: s.posts })}</div></td>
      <td class="n hide-sm"><b class="num">${s.topics}</b><div class="muted small">${t("forum.topics")}</div></td>
      <td class="n hide-sm"><b class="num">${s.posts}</b><div class="muted small">${t("forum.posts")}</div></td>
      <td class="flast hide-sm">${s.last ? `<a href="${href("forum", "t", s.last.topic, "p" + s.last.post)}" class="ell">${esc(s.last.title)}</a><div class="muted small">${fwho(s.last.bt)} · ${fdate(s.last.at)}</div>` : `<span class="muted small">${t("forum.noTopics")}</span>`}</td></tr>`, on = d.online || { users: [], guests: 0 };
  $("#fbody").innerHTML = `${d.cats.map((c) => `<section class="panel fcat"><h2 class="fcat-h">${esc(c.title)}</h2><div class="tablewrap"><table class="ftable">${c.sections.map(secRow).join("")}</table></div></section>`).join("")}
    <div class="grid2 fside">
      <section class="panel fbox"><h2>${t("forum.latest")}</h2>${d.latest.length ? `<ol class="flatest">${d.latest.map((x) => `<li><a href="${href("forum", "t", x.topic, "p" + x.post)}" class="ell">${x.first ? "" : `<span class="muted">${t("forum.re")}</span> `}${esc(x.title)}</a><span class="muted small">${fwho(x.bt)} · ${fdate(x.at)}</span></li>`).join("")}</ol>` : `<p class="muted">${t("forum.noPosts")}</p>`}</section>
      <section class="panel fbox"><h2>${t("forum.stats")}</h2>
        <div class="fstats"><div><b class="num">${d.stats.topics}</b><span>${t("forum.topics")}</span></div><div><b class="num">${d.stats.posts}</b><span>${t("forum.posts")}</span></div><div><b class="num">${d.stats.members}</b><span>${t("forum.members")}</span></div></div>
        <h3>${t("forum.onlineNow")}</h3><p class="fonline">${on.users.length ? on.users.map(fwho).join(", ") : `<span class="muted">${t("forum.nobody")}</span>`}${on.guests ? ` <span class="muted">${t("forum.andGuests", { n: on.guests })}</span>` : ""}</p>
        ${d.me ? "" : fLoginBox()}</section>
    </div>`;
}
