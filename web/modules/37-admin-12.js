// Ranked maps panel on the admin overview: the map names a bot may host ranked,
// the versions it may report with each, and what the lobby gets. Admins edit
// the rows and save the whole list.
async function adRanked(box) {
  if (!box || !AUTH.user || ROLE_RANK[AUTH.user.role] < ROLE_RANK.admin) return;
  let el = $("#mgranked");
  el || (el = document.createElement("section"), el.id = "mgranked", el.className = "panel mgbox", box.appendChild(el));
  let maps;
  try {
    maps = (await AAPI("ranked-maps")).maps || [];
  } catch {
    el.innerHTML = `<h2>${t("adm.ranked.title")}</h2>${errorBox()}`;
    return;
  }
  const kinds = ["mmr", "legacy", "list"];
  const row = (m) => `<div class="mgrk-row">
      <input class="mgrk-name" maxlength="100" placeholder="${esc(t("adm.ranked.name"))}" aria-label="${esc(t("adm.ranked.name"))}" value="${esc(m.name)}">
      <input class="mgrk-ver" maxlength="400" placeholder="${esc(t("adm.ranked.versions"))}" aria-label="${esc(t("adm.ranked.versions"))}" value="${esc(m.versions.join(", "))}">
      <select class="mgrk-kind" aria-label="${esc(t("adm.ranked.session"))}">${kinds.map((k) => `<option value="${k}"${k === m.session ? " selected" : ""}>${t("adm.ranked." + k)}</option>`).join("")}</select>
      <button type="button" class="btn ghost mgrk-del" title="${esc(t("adm.ranked.remove"))}" aria-label="${esc(t("adm.ranked.remove"))}">✕</button></div>`;
  el.innerHTML = `<div class="sec-h"><h2>${t("adm.ranked.title")}</h2></div>
    <p class="muted small">${t("adm.ranked.hint")}</p>
    <div class="mgrk">${maps.map(row).join("")}</div>
    <div class="mgpools-act"><button type="button" class="btn ghost" id="mgrkadd">${t("adm.ranked.add")}</button><button type="button" class="btn primary" id="mgrksave">${t("adm.ranked.save")}</button></div>`;
  const list = el.querySelector(".mgrk");
  list.onclick = (e) => e.target.closest(".mgrk-del") && e.target.closest(".mgrk-row").remove();
  $("#mgrkadd").onclick = () => {
    list.insertAdjacentHTML("beforeend", row({ name: "", versions: [], session: "mmr" }));
    list.lastElementChild.querySelector("input").focus();
  };
  $("#mgrksave").onclick = async (e) => {
    const rows = [...list.querySelectorAll(".mgrk-row")].map((r) => ({ name: r.querySelector(".mgrk-name").value.trim(),
      versions: r.querySelector(".mgrk-ver").value.split(",").map((v) => v.trim()).filter(Boolean), session: r.querySelector(".mgrk-kind").value }));
    const names = rows.map((r) => r.name.toLowerCase());
    if (names.some((n) => !n) || new Set(names).size !== names.length) return adminToast(t("adm.ranked.bad"));
    e.target.disabled = !0;
    try {
      await AAPI("ranked-maps", { maps: rows }), adminToast(t("adm.ranked.saved"));
    } catch (err) {
      adminToast(AERR(err));
    }
    adRanked(box);
  };
}
