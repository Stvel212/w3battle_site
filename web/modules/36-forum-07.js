async function forumNew(secId) {
  const here = pageHere();
  app.innerHTML = `<div class="wrap"><main class="page forum">${loadingBox()}</main></div>`;
  let d;
  try {
    d = await FAPI("index");
  } catch (e) {
    here() && ($("main").innerHTML = fcrumbs() + fNoService(e));
    return;
  }
  if (!here()) return;
  const all = d.cats.flatMap((c) => c.sections), admin = d.me && d.me.admin, s = all.find((x) => x.id === secId), ok = all.filter((x) => !x.ro || admin);
  $("main").innerHTML = `${fcrumbs(...s ? [[s.title, href("forum", "s", s.id)]] : [], [t("forum.newTopic")])}
    <header class="fhead"><h1>${t("forum.newTopic")}</h1></header>${fPreviewNote()}
    ${d.me ? `<div class="panel fnew"><label class="small" for="fsec">${t("forum.section")}</label>
      <select id="fsec">${ok.map((x) => `<option value="${x.id}"${x.id === secId ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</select>
      ${editor("fn", { title: "", rows: 12, submit: t("forum.create") })}
      <p class="muted small">${t("forum.hint")}</p></div>` : fLoginBox(t("forum.loginToTopic"))}`;
  const box = $("main [data-ed]");
  box && bindEditor(box, async (v) => {
    const r = await FAPI("new", { sec: $("#fsec").value, title: v.title, text: v.text });
    nav(href("forum", "t", r.topic));
  });
}
