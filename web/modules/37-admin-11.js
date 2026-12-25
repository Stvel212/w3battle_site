// Annulled games. Moderators and admins annul a game on its match page (with a reason) and
// restore it there or from the list on the admin overview. The server replays
// both ratings without the game, so cached ratings and match lists reload.
const isAdmin = () => !!(AUTH.user && ROLE_RANK[AUTH.user.role] >= ROLE_RANK.admin), canAnnul = () => !!(AUTH.user && ROLE_RANK[AUTH.user.role] >= ROLE_RANK.moderator);
// The games and the ratings are read again when a page next asks for them. What is in memory stays until then: the page
// open now may stand on it (the list of games does, at every press of its filters).
function annulRefresh() {
  try {
    sessionStorage.removeItem("lb");
  } catch {
  }
  ladderAt = 0, POOL.at = {};
  // The next reading of the history asks for every day as it is now (web/modules/10-data-03.js). A page that shows newer
  // games as they come, the list of games, has them read at once.
  MS.exact = true, MS.onUpdate && refreshMatches().catch(() => {});
}
async function annulAct(what, matchId, reason) {
  const r = await AAPI("matches/" + what, { match_id: matchId, reason: reason || "", confirm: !0 });
  return annulRefresh(), r;
}
// Whether the answer to a button may draw the page again. A page that was itself drawn again meanwhile may show the game as it
// was before the answer: by the address it is still the visitor's page, where pageHere() tells the drawings apart.
function annulHere() {
  const at = curPath();
  return () => curPath() === at;
}
function annulRow(a, withLink) {
  return `<div class="anrow">
      <div class="anmain">${withLink ? `<a href="${href("match", a.match_id)}"><b>${esc(a.map_name || a.match_id)}</b></a>` : `<b>${t("adm.annul.state")}</b>`}
        <span class="anreason">${esc(a.reason || "—")}</span>
        <span class="muted small">${t("adm.annul.by", { who: esc(a.actor || t("adm.annul.admin")), when: fmtDate(new Date(a.created_at).toISOString()) })}</span></div>
      <div class="anact" data-anact="${esc(a.match_id)}"><button type="button" class="btn ghost" data-anrestore>${t("adm.annul.restore")}</button></div>
    </div>`;
}
function annulRestoreWire(root, done) {
  root.querySelectorAll("[data-anact]").forEach((box) => {
    const b = box.querySelector("[data-anrestore]");
    b && (b.onclick = () => {
      box.innerHTML = `<span class="small">${t("adm.annul.restoreSure")}</span><button type="button" class="btn primary" data-yes>${t("adm.annul.restoreYes")}</button><button type="button" class="btn ghost" data-no>${t("adm.annul.no")}</button>`;
      box.querySelector("[data-no]").onclick = done;
      box.querySelector("[data-yes]").onclick = async (e) => {
        const here = annulHere();
        e.target.disabled = !0, e.target.textContent = t("adm.annul.restoring");
        try {
          await annulAct("restore", box.dataset.anact), adminToast(t("adm.annul.restored"));
        } catch (err) {
          adminToast(AERR(err));
        }
        here() && done();
      };
    });
  });
}
// Match page: the annulment state of this game and the admin's buttons.
async function matchAnnulPanel(m) {
  const el = $("#mannul");
  if (!el || !canAnnul() || m.src === "w3c") return;
  let list;
  try {
    list = (await AAPI("annulments")).matches || [];
  } catch {
    return;
  }
  if (!el.isConnected) return;
  const a = list.find((x) => x.match_id === m.id), again = () => matchAnnulPanel(m);
  if (a) {
    el.className = "panel anbox on", el.innerHTML = annulRow(a, !1);
    annulRestoreWire(el, () => pages.match(m.id));
    return;
  }
  if (m.status === "void") return el.className = "", el.innerHTML = "";
  el.className = "panel anbox", el.innerHTML = `<div class="anrow"><div class="anmain"><b>${t("adm.annul.title")}</b><span class="muted small">${t("adm.annul.hint")}</span></div>
    <div class="anact"><button type="button" class="btn ghost danger" id="ango">${t("adm.annul.btn")}</button></div></div>`;
  $("#ango").onclick = () => {
    el.innerHTML = `<label class="anform"><span class="lbl">${t("adm.annul.reason")}</span>
        <input id="anreason" maxlength="300" placeholder="${esc(t("adm.annul.reasonPh"))}"></label>
      <p class="small">${t("adm.annul.sure")}</p>
      <div class="anact"><button type="button" class="btn primary danger" id="anyes">${t("adm.annul.yes")}</button><button type="button" class="btn ghost" id="anno">${t("adm.annul.no")}</button></div>`;
    const input = $("#anreason");
    input.focus(), $("#anno").onclick = again;
    $("#anyes").onclick = async (e) => {
      const reason = input.value.trim(), here = annulHere();
      if (!reason) return input.focus(), adminToast(t("adm.err.reason_required"));
      e.target.disabled = !0, e.target.textContent = t("adm.annul.running");
      try {
        const r = await annulAct("annul", m.id, reason);
        adminToast(t(r.rated ? "adm.annul.done" : "adm.annul.doneUnrated")), here() && pages.match(m.id);
      } catch (err) {
        adminToast(AERR(err)), e.target.disabled = !1, e.target.textContent = t("adm.annul.yes");
      }
    };
  };
}
// Admin overview: every annulled game, with a restore button.
async function adAnnuls(box) {
  if (!box || !canAnnul()) return;
  let el = $("#mgannul");
  el || (el = document.createElement("section"), el.id = "mgannul", el.className = "panel mgbox", box.appendChild(el));
  let list;
  try {
    list = (await AAPI("annulments")).matches || [];
  } catch {
    el.innerHTML = `<h2>${t("adm.annul.title")}</h2>${errorBox()}`;
    return;
  }
  el.innerHTML = `<div class="sec-h"><h2>${t("adm.annul.title")}</h2></div><p class="muted small">${t("adm.annul.hint")}</p>
    ${list.length ? `<div class="anlist">${list.map((a) => annulRow(a, !0)).join("")}</div>` : `<div class="empty">${t("adm.annul.empty")}</div>`}`;
  annulRestoreWire(el, () => adAnnuls(box));
}
