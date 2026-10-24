const AUTH = { user: null, available: !1, checked: !1 };
async function checkAuth() {
  try {
    const r = await fetch("/auth/me", { credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
    if (r.status === 200) {
      const j = await r.json();
      j && j.battletag && (AUTH.user = j, AUTH.available = !0);
    } else r.status === 401 && (AUTH.available = !0);
  } catch {
  }
  AUTH.checked = !0;
}
const me = () => AUTH.user ? AUTH.user.battletag : null;
