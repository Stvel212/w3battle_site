const AUTH = { user: null, page: null, available: !1, checked: !1 };
// Who the header and the menu are drawn for. The page names the account from its start (src/web-page.js), so they are
// right from their first frame: drawn before the account was known, they got its button and a staff member's items
// later, and these pushed the rest of the menu down.
const visitor = () => AUTH.user || AUTH.page;
// The pages are given the account later (web/modules/99-boot-00.js): when the page is drawn a second time, with the
// rest of what the site asks for at its start, or by the visitor's first click on a link if that comes sooner. Drawn
// for the account both times, a page asked for the account's data twice.
function authFromPage() {
  AUTH.page && (AUTH.user = AUTH.page, AUTH.page = null, AUTH.available = AUTH.checked = !0);
}
async function checkAuth() {
  // The page says who has opened it: an account, or that nobody is signed in (asking again only brought a 401).
  // Only a page that could not learn it asks. The account is taken once, as it may be out of date later.
  const page = typeof document !== "undefined" && document.documentElement && document.documentElement.dataset || {};
  if (page.account) {
    AUTH.page = JSON.parse(page.account), delete page.account;
    return;
  }
  if ("signedOut" in page) {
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
