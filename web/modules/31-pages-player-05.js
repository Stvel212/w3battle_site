pages.me = async function() {
  if (AUTH.user) {
    location.replace("#/player/" + encodeURIComponent(AUTH.user.battletag));
    return;
  }
  app.innerHTML = `<div class="wrap"><main class="page narrow">
    <header><span class="eyebrow">Battle.net</span><h1>${t("cab.setupT")}</h1><p>${t("cab.loginP")}</p></header>
    <div class="panel pad stack login">${bnetButton(!0) || `<p class="note">${t("cab.noService")}</p>`}<p class="muted small">${t("cab.bnetWhy")}</p></div>
  </main></div>`;
};
