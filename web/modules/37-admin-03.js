async function adStaff(box) {
  const d = await AAPI("staff"), P = adPerms.p = d.perms, my = me(), canTouch = (x) => !x.fixed && !sameTag(x.bt, my) && (x.role === "admin" ? P.grantAdmin : P.grantMod);
  box.innerHTML = `<div class="mgroles">${["owner", "admin", "moderator"].map((r) => `<div class="panel mgrole r-${r}">${rolePill(r)}<p class="small">${t("adm.roleDesc." + r)}</p></div>`).join("")}</div>
    ${P.grantMod ? `<form class="panel mgadd" id="mgadd"><h2>${t("adm.addTitle")}</h2>
      <div class="mgrow"><label class="sr" for="mgbt">BattleTag</label><input id="mgbt" list="mgregs" placeholder="${t("adm.btPh")}" autocomplete="off" required>
        <datalist id="mgregs">${[...REG.values()].map((u) => `<option value="${esc(u.bt)}">`).join("")}</datalist>
        <label class="sr" for="mgrole">${t("adm.roleCol")}</label><select id="mgrole"><option value="moderator">${roleName("moderator")}</option>${P.grantAdmin ? `<option value="admin">${roleName("admin")}</option>` : ""}</select>
        <label class="sr" for="mgplat">${modT("modOn")}</label>${modPlatSelect("", 'id="mgplat"')}
        <button class="btn primary" type="submit">${t("adm.grant")}</button></div>
      <p class="muted small">${t("adm.addHint")}</p><p class="mgerr" role="alert"></p></form>` : ""}
    <section class="panel"><div class="tablewrap"><table class="mgt"><thead><tr><th>${t("adm.player")}</th><th>${t("adm.roleCol")}</th><th>${modT("modOn")}</th><th class="hide-sm">${t("adm.grantedBy")}</th><th class="hide-sm">${t("adm.seen")}</th><th></th></tr></thead><tbody>
      ${d.staff.map((x) => `<tr><td>${adWho(x.bt)}${x.registered ? "" : ` <span class="pill">${t("adm.notRegistered")}</span>`}</td><td>${rolePill(x.role)}${x.fixed ? `<div class="muted small">${t("adm.fixed")}</div>` : ""}</td>
        <td>${canTouch(x) ? modPlatSelect(x.modPlatform, `data-mplat="${esc(x.bt)}" aria-label="${esc(modT("modOn"))}"`) : modPlatName(x.modPlatform)}</td>
        <td class="hide-sm small">${x.by ? `${adWho(x.by)} · ${fdate(x.at)}` : '<span class="muted">—</span>'}</td><td class="hide-sm small">${adTime(x.seen)}</td>
        <td class="mgacts">${canTouch(x) ? `${P.grantAdmin ? `<select data-rch="${esc(x.bt)}" aria-label="${t("adm.roleCol")}"><option value="moderator"${x.role === "moderator" ? " selected" : ""}>${roleName("moderator")}</option><option value="admin"${x.role === "admin" ? " selected" : ""}>${roleName("admin")}</option></select>` : ""}<button type="button" class="chipbtn danger" data-rm="${esc(x.bt)}">${t("adm.remove")}</button>` : ""}</td></tr>`).join("")}
    </tbody></table></div></section>`;
  const setRole = async (bt, role, errEl, plat) => {
    try {
      await AAPI("role", { battletag: bt, role }), plat && await AAPI("mod-platform", { battletag: bt, platform: plat }), adminToast(role ? t("adm.done.role", { n: nameOf(bt), r: roleName(role) }) : t("adm.done.removed", { n: nameOf(bt) })), adStaff(box);
    } catch (e) {
      errEl ? errEl.textContent = AERR(e) : adminToast(AERR(e));
    }
  }, f = $("#mgadd");
  f && (f.onsubmit = (e) => {
    e.preventDefault();
    const bt = $("#mgbt").value.trim(), er = f.querySelector(".mgerr");
    if (er.textContent = "", !/^[^\s#]{2,24}#\d{3,7}$/u.test(bt)) {
      er.textContent = t("adm.err.bad_battletag");
      return;
    }
    // The platform chosen goes with the role: both platforms need nothing more.
    const plat = $("#mgplat").value;
    setRole(bt, $("#mgrole").value, er, plat);
  }), box.querySelectorAll("[data-rch]").forEach((s) => s.onchange = () => setRole(s.dataset.rch, s.value)), box.querySelectorAll("[data-mplat]").forEach((s) => s.onchange = async () => {
    try {
      await AAPI("mod-platform", { battletag: s.dataset.mplat, platform: s.value || null }), adminToast(modT("modOnSet", { n: nameOf(s.dataset.mplat), p: modPlatName(s.value) })), adStaff(box);
    } catch (e) {
      adminToast(AERR(e));
    }
  }), box.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => {
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("adm.sure");
      return;
    }
    setRole(b.dataset.rm, null);
  });
}
