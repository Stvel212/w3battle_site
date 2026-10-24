async function adStaff(box) {
  const d = await AAPI("staff"), P = adPerms.p = d.perms, my = me(), canTouch = (x) => !x.fixed && !sameTag(x.bt, my) && (x.role === "admin" ? P.grantAdmin : P.grantMod);
  box.innerHTML = `<div class="adroles">${["owner", "admin", "moderator"].map((r) => `<div class="panel adrole r-${r}">${rolePill(r)}<p class="small">${t("adm.roleDesc." + r)}</p></div>`).join("")}</div>
    ${P.grantMod ? `<form class="panel adadd" id="adadd"><h2>${t("adm.addTitle")}</h2>
      <div class="adrow"><label class="sr" for="adbt">BattleTag</label><input id="adbt" list="adregs" placeholder="${t("adm.btPh")}" autocomplete="off" required>
        <datalist id="adregs">${[...REG.values()].map((u) => `<option value="${esc(u.bt)}">`).join("")}</datalist>
        <label class="sr" for="adrole">${t("adm.roleCol")}</label><select id="adrole"><option value="moderator">${roleName("moderator")}</option>${P.grantAdmin ? `<option value="admin">${roleName("admin")}</option>` : ""}</select>
        <button class="btn primary" type="submit">${t("adm.grant")}</button></div>
      <p class="muted small">${t("adm.addHint")}</p><p class="aderr" role="alert"></p></form>` : ""}
    <section class="panel"><div class="tablewrap"><table class="adt"><thead><tr><th>${t("adm.player")}</th><th>${t("adm.roleCol")}</th><th class="hide-sm">${t("adm.grantedBy")}</th><th class="hide-sm">${t("adm.seen")}</th><th></th></tr></thead><tbody>
      ${d.staff.map((x) => `<tr><td>${adWho(x.bt)}${x.registered ? "" : ` <span class="pill">${t("adm.notRegistered")}</span>`}</td><td>${rolePill(x.role)}${x.fixed ? `<div class="muted small">${t("adm.fixed")}</div>` : ""}</td>
        <td class="hide-sm small">${x.by ? `${adWho(x.by)} · ${fdate(x.at)}` : '<span class="muted">—</span>'}</td><td class="hide-sm small">${adTime(x.seen)}</td>
        <td class="adacts">${canTouch(x) ? `${P.grantAdmin ? `<select data-rch="${esc(x.bt)}" aria-label="${t("adm.roleCol")}"><option value="moderator"${x.role === "moderator" ? " selected" : ""}>${roleName("moderator")}</option><option value="admin"${x.role === "admin" ? " selected" : ""}>${roleName("admin")}</option></select>` : ""}<button type="button" class="chipbtn danger" data-rm="${esc(x.bt)}">${t("adm.remove")}</button>` : ""}</td></tr>`).join("")}
    </tbody></table></div></section>`;
  const setRole = async (bt, role, errEl) => {
    try {
      await AAPI("role", { battletag: bt, role }), adminToast(role ? t("adm.done.role", { n: nameOf(bt), r: roleName(role) }) : t("adm.done.removed", { n: nameOf(bt) })), adStaff(box);
    } catch (e) {
      errEl ? errEl.textContent = AERR(e) : adminToast(AERR(e));
    }
  }, f = $("#adadd");
  f && (f.onsubmit = (e) => {
    e.preventDefault();
    const bt = $("#adbt").value.trim(), er = f.querySelector(".aderr");
    if (er.textContent = "", !/^[^\s#]{2,24}#\d{3,7}$/u.test(bt)) {
      er.textContent = t("adm.err.bad_battletag");
      return;
    }
    setRole(bt, $("#adrole").value, er);
  }), box.querySelectorAll("[data-rch]").forEach((s) => s.onchange = () => setRole(s.dataset.rch, s.value)), box.querySelectorAll("[data-rm]").forEach((b) => b.onclick = () => {
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("adm.sure");
      return;
    }
    setRole(b.dataset.rm, null);
  });
}
