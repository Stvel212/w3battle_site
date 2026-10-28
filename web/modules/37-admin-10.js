// Ratings panel on the admin overview: whether the W3Ladder and W3Champions
// ratings are separated, and a two-step button for admins to recount them.
async function adPools(box) {
  if (!box || !AUTH.user || ROLE_RANK[AUTH.user.role] < ROLE_RANK.admin) return;
  let el = $("#adpools");
  el || (el = document.createElement("section"), el.id = "adpools", el.className = "panel adbox", box.appendChild(el));
  let d;
  try {
    d = await AAPI("mmr-pools");
  } catch {
    el.innerHTML = `<h2>${t("adm.pools.title")}</h2>${errorBox()}`;
    return;
  }
  const line = (name, m, r) => `<div><b>${name}</b><span class="muted small">${t("adm.pools.counts", { m, r })}</span></div>`;
  el.innerHTML = `<div class="sec-h"><h2>${t("adm.pools.title")}</h2></div>
    <p class="${d.separated ? "adok" : "adwarn"}">${t(d.separated ? "adm.pools.ok" : "adm.pools.need")}</p>
    <div class="adpools">${line(t("pool.ladder"), d.ladder_matches, d.ladder_ranked)}${line(t("pool.w3c"), d.w3c_matches, d.w3c_ranked)}</div>
    <p class="muted small">${t("adm.pools.hint")}</p>
    <div class="adpools-act"><button type="button" class="btn ${d.separated ? "ghost" : "primary"}" id="adpgo">${t("adm.pools.run")}</button></div>`;
  $("#adpgo").onclick = () => {
    const act = el.querySelector(".adpools-act");
    act.innerHTML = `<span>${t("adm.pools.sure")}</span><button type="button" class="btn primary" id="adpyes">${t("adm.pools.yes")}</button><button type="button" class="btn ghost" id="adpno">${t("adm.pools.no")}</button>`;
    $("#adpno").onclick = () => adPools(box);
    $("#adpyes").onclick = async (e) => {
      e.target.disabled = !0, e.target.textContent = t("adm.pools.running");
      try {
        const r = await AAPI("mmr-pools/rebuild", { confirm: !0 });
        adminToast(t("adm.pools.done", { n: r.matches })), LB = null, POOL.lb = {};
        try { sessionStorage.removeItem("lb"); } catch {}
      } catch (err) {
        adminToast(AERR(err));
      }
      adPools(box);
    };
  };
}
