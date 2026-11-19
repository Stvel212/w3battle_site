let VFILT = store.get("vfilt") || "";
const vPass = (tag) => !VFILT || (VFILT === "ok" ? isReg(tag) : !isReg(tag));
function verifyBar(list) {
  if (!REG_OK) return "";
  const n = list.length, ok = list.filter((x) => isReg(x.tag)).length;
  return `<div class="vbar"><span class="vleg"><span class="vb ok">${VB_OK}</span>${t("reg.legOk")}<span class="vb no">${VB_NO}</span>${t("reg.legNo")}</span>
    <span class="vcount muted">${t("reg.count", { a: ok, b: n })}</span>
    <span class="seg" role="group" aria-label="${esc(t("reg.filter"))}">${[["", t("reg.fAll")], ["ok", t("reg.fOk")], ["no", t("reg.fNo")]].map(([v, l]) => `<button type="button" class="chipbtn" data-vf="${v}" aria-pressed="${VFILT === v}">${l}</button>`).join("")}</span>
    </div>`;
}
function bindVerify(root, rerender) {
  root.querySelectorAll("[data-vf]").forEach((b) => b.onclick = () => {
    VFILT = b.dataset.vf, store.set("vfilt", VFILT), rerender();
  });
}
function loginUrl() {
  const url=cleanPageUrl(new URL(location.pathname + location.search,location.origin));
  if(activeGame!==gameFromSearch(''))url.searchParams.set('game',activeGame);
  return "/auth/login?return=" + encodeURIComponent(url.pathname + url.search);
}
function bnetButton(big) {
  return AUTH.available ? `<a class="btn bnet${big ? " big" : ""}" href="${loginUrl()}">${t("cab.bnet")}</a>` : "";
}
