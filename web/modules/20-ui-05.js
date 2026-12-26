const AUTH = { user: null, available: !1, checked: !1 };
async function checkAuth() {
  // The page says who has opened it (src/web-page.js): an account, or that nobody is signed in (asking again only brought
  // a 401). Only a page that could not learn it asks. So the header, the menu and the page itself are right from their
  // first frame: drawn before the account was known, the menu got a staff member's items later, which pushed the rest of
  // it down, and /me asked to sign in. The account is taken once, as it may be out of date later.
  const page = typeof document !== "undefined" && document.documentElement && document.documentElement.dataset || {};
  if (page.account) AUTH.user = JSON.parse(page.account), delete page.account;
  if (AUTH.user || "signedOut" in page) {
    AUTH.available = AUTH.checked = !0;
    return;
  }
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
