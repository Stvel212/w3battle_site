// Ratings panel on the admin overview: whether the W3Ladder and W3Champions
// ratings are separated, a two-step button for admins to recount them, and the
// rating formula with a two-step switch to the other one.
const mmrModelName = (id) => {
  const k = "adm.pools.m." + String(id).split("-").pop() + ".name";
  return t(k) !== k ? t(k) : esc(id);
};
async function adPools(box) {
  if (!box || !AUTH.user || ROLE_RANK[AUTH.user.role] < ROLE_RANK.admin) return;
  let el = $("#mgpools");
  el || (el = document.createElement("section"), el.id = "mgpools", el.className = "panel mgbox", box.appendChild(el));
  let d;
  try {
    d = await AAPI("mmr-pools");
  } catch {
    el.innerHTML = `<h2>${t("adm.pools.title")}</h2>${errorBox()}`;
    return;
  }
  const line = (name, m, r) => `<div><b>${name}</b><span class="muted small">${t("adm.pools.counts", { m, r })}</span></div>`;
  // The active model first when it is not one an admin can pick (the legacy one).
  const models = (d.models || []).includes(d.model) ? d.models : [d.model, ...(d.models || [])];
  const model = (id) => `<div class="mgmodel${id === d.model ? " on" : ""}"><div><b>${mmrModelName(id)}</b>${id === d.model ? `<span class="mgnow">${t("adm.pools.mactive")}</span>` : ""}
      <p class="muted small">${t("adm.pools.m." + id.split("-").pop() + ".hint")}</p></div>
      ${id === d.model ? "" : `<button type="button" class="btn ghost" data-mmodel="${esc(id)}">${t("adm.pools.mswitch")}</button>`}</div>`;
  el.innerHTML = `<div class="sec-h"><h2>${t("adm.pools.title")}</h2></div>
    <p class="${d.separated ? "mgok" : "mgwarn"}">${t(d.separated ? "adm.pools.ok" : "adm.pools.need")}</p>
    <div class="mgpools">${line(t("pool.ladder"), d.ladder_matches, d.ladder_ranked)}${line(t("pool.w3c"), d.w3c_matches, d.w3c_ranked)}</div>
    <p class="muted small">${t("adm.pools.hint")}</p>
    <div class="mgpools-act"><button type="button" class="btn ${d.separated ? "ghost" : "primary"}" id="mgpgo">${t("adm.pools.run")}</button></div>
    <h3 class="mgsub">${t("adm.pools.mtitle")}</h3>
    <div class="mgmodels">${models.map(model).join("")}</div>
    <p class="muted small">${t("adm.pools.mhint")}</p>
    <div class="mgpools-act" id="mgmact"></div>`;
  const done = () => {
    LB = null, POOL.lb = {};
    try { sessionStorage.removeItem("lb"); } catch {}
  };
  // One question at a time: while it is open the other buttons wait.
  const ask = (act, text, yes, run) => {
    for (const b of el.querySelectorAll("#mgpgo,[data-mmodel]")) b.disabled = !0;
    act.innerHTML = `<span>${text}</span><button type="button" class="btn primary" data-yes>${yes}</button><button type="button" class="btn ghost" data-no>${t("adm.pools.no")}</button>`;
    act.querySelector("[data-no]").onclick = () => adPools(box);
    act.querySelector("[data-yes]").onclick = async (e) => {
      for (const b of el.querySelectorAll("button")) b.disabled = !0;
      e.target.textContent = t("adm.pools.running");
      try {
        adminToast(await run()), done();
      } catch (err) {
        adminToast(AERR(err));
      }
      adPools(box);
    };
  };
  $("#mgpgo").onclick = () => ask($("#mgpgo").parentNode, t("adm.pools.sure"), t("adm.pools.yes"), async () => {
    const r = await AAPI("mmr-pools/rebuild", { confirm: !0 });
    return t("adm.pools.done", { n: r.matches });
  });
  for (const b of el.querySelectorAll("[data-mmodel]")) b.onclick = () => {
    const id = b.dataset.mmodel, name = mmrModelName(id);
    ask($("#mgmact"), t("adm.pools.msure", { name }), t("adm.pools.myes"), async () => {
      const r = await AAPI("mmr-pools/model", { model: id, confirm: !0 });
      return t("adm.pools.mdone", { name, n: r.matches });
    });
  };
}
