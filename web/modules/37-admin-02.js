async function adOverview(box) {
  const d = await AAPI("overview");
  adPerms.p = d.perms;
  const card = (ic, n, label, sub, go) => `<a class="panel adstat" href="/admin/${go}"><span class="adsi">${adIcon(ic)}</span><b class="num">${n}</b><span>${label}</span>${sub ? `<small class="muted">${sub}</small>` : ""}</a>`;
  box.innerHTML = `<div class="adstats">
      ${card("users", d.users.total, t("adm.ov.users"), t("adm.ov.usersSub", { a: d.users.today, b: d.users.newToday }), "users")}
      ${card("overview", d.online.users.length + d.online.guests, t("adm.ov.online"), t("adm.ov.onlineSub", { a: d.online.users.length, b: d.online.guests }), "users")}
      ${card("forum", d.forum.topics, t("adm.ov.topics"), t("adm.ov.posts", { n: d.forum.posts }), "forum")}
      ${card("chat", d.chat.today, t("adm.ov.chat"), "", "chat")}
      ${card("staff", d.staff.length, t("adm.ov.staff"), "", "staff")}
      ${card("log", d.mutes, t("adm.ov.mutes"), "", "users")}
    </div>
    <div class="grid2">
      <section class="panel adbox"><div class="sec-h"><h2>${t("adm.tabs.staff")}</h2><a href="/admin/staff">${t("adm.manage")} →</a></div>
        <ul class="adteam">${d.staff.map((x) => `<li>${adWho(x.bt)}${rolePill(x.role)}<span class="muted small">${x.seen ? fdate(x.seen) : ""}</span></li>`).join("")}</ul></section>
      <section class="panel adbox"><div class="sec-h"><h2>${t("adm.lastActions")}</h2><a href="/admin/log">${t("adm.tabs.log")} →</a></div>
        ${d.log.length ? `<ul class="adfeed">${d.log.map((e) => {
    const k = "adm.act." + e.action.replace(".", "_");
    return `<li><span>${adWho(e.by)} <b class="adact a-${esc(e.action.split(".")[0])}">${esc(t(k) !== k ? t(k) : e.action)}</b> ${e.target ? adTarget(e) : ""}</span><span class="muted small">${fdate(e.at)}${e.details ? " · " + esc(e.details) : ""}</span></li>`;
  }).join("")}</ul>` : `<p class="muted">${t("adm.logEmpty")}</p>`}</section>
    </div>`, adPools(box), adRanked(box), adAnnuls(box);
}
