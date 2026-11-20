const ROLE_RANK = { owner: 3, admin: 2, moderator: 1 }, isStaff = () => !!(AUTH.user && ROLE_RANK[AUTH.user.role]), roleName = (r) => t("adm.role." + r), rolePill = (r) => r ? `<span class="pill rp-${r}">${roleName(r)}</span>` : "", AD = { tab: "overview", users: { q: "", filter: "", sort: "seen", page: 1 }, posts: { q: "", page: 1 }, log: { q: "", page: 1, kind: "" } };
function adminToast(msg) {
  let n = document.getElementById("toast");
  n || (n = document.createElement("div"), n.id = "toast", n.setAttribute("role", "status"), document.body.appendChild(n)), n.textContent = msg, n.className = "show", clearTimeout(n._t), n._t = setTimeout(() => n.className = "", 2600);
}
async function AAPI(pathq, body) {
  body = withRevision(pathq.split('?')[0], body);
  const r = await fetch("/admin/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const e = new Error(j && j.error || (r.status === 404 && !j ? "no_service" : "other"));
    throw e.status = r.status, e.data = j, e;
  }
  rememberRevision(pathq.split('?')[0], j);
  // An admin action may have changed games of any day: the page's next reading of the history asks for
  // every day as it is now, once (web/modules/10-data-03.js).
  if (body) MS.exact = true;
  return j;
}
const AERR = (e) => {
  if (revisionError(e)) return revisionError(e);
  const k = "adm.err." + (e && e.message);
  return t(k) !== k ? t(k) : t("adm.err.other");
};
