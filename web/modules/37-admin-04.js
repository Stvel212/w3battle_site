const MUTE_OPTS = [[15, "15m"], [60, "1h"], [1440, "1d"], [10080, "7d"], [43200, "30d"], [-1, "forever"]];
// A mute given on a report says which and for how long in English (src/web-moderation-punish.js); a moderator's own words stay as written.
const muteWhy = (s) => {
  const m = /^(#\d+|W3Battle auto-moderation): (.+)$/.exec(s);
  return m ? (m[1][0] === "#" ? m[1] : esc(modT("autoTitle"))) + ": " + logTerm(m[2]) : esc(s);
};
async function adUsers(box) {
  const U = AD.users, qs = `users?q=${encodeURIComponent(U.q)}&filter=${U.filter}&sort=${U.sort}&page=${U.page}`, d = await AAPI(qs), P = adPerms.p = d.perms, my = me(), myRank = P.role === "admin" ? ROLE_RANK.owner : ROLE_RANK[P.role] || 0, status = (u) => u.mute ? `<span class="pill ${u.mute.forever ? "st-ban" : "st-mute"}">${u.mute.forever ? t("adm.banned") : t("adm.mutedUntil", { d: fdateFull(u.mute.until) })}</span>${u.mute.reason ? `<div class="small muted">${muteWhy(u.mute.reason)}</div>` : ""}${u.mute.by ? `<div class="small muted">${t("adm.by")} ${playerLabel(u.mute.by)}</div>` : ""}` : '<span class="muted small">—</span>';
  box.innerHTML = `<div class="filters mgfilters">
      <label class="sr" for="auq">${t("adm.search")}</label><input id="auq" type="search" placeholder="${t("adm.search")}" value="${esc(U.q)}" autocomplete="off">
      <span class="seg">${[["", "all"], ["online", "online"], ["staff", "staff"], ["muted", "muted"]].map(([v, k]) => `<button type="button" class="chipbtn" data-uf="${v}" aria-pressed="${U.filter === v}">${t("adm.uf." + k)}</button>`).join("")}</span>
      <label class="sr" for="aus">${t("adm.sort")}</label><select id="aus">${["seen", "since", "posts", "name"].map((k) => `<option value="${k}"${U.sort === k ? " selected" : ""}>${t("adm.us." + k)}</option>`).join("")}</select>
      <span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <section class="panel"><div class="tablewrap"><table class="mgt adusers"><thead><tr><th>${t("adm.player")}</th><th class="hide-sm">${t("adm.since")}</th><th class="hide-sm">${t("adm.seen")}</th><th class="n hide-sm">${t("adm.forumPosts")}</th><th class="n hide-sm">${t("adm.chatMsgs")}</th><th>${t("adm.status")}</th><th></th></tr></thead><tbody>
      ${d.users.length ? d.users.map((u) => {
    const can = !sameTag(u.bt, my) && (ROLE_RANK[u.role] || 0) < myRank;
    return `<tr data-u="${esc(u.bt)}"><td>${adWho(u.bt)} ${rolePill(u.role)}</td><td class="hide-sm small">${adTime(u.since)}</td><td class="hide-sm small">${adTime(u.seen)}</td><td class="n hide-sm">${u.posts}</td><td class="n hide-sm">${u.chat}</td><td>${status(u)}</td>
        <td class="mgacts"><button type="button" class="chipbtn" data-streamer="${esc(u.bt)}" aria-pressed="${u.streamer}">${u.streamer?uiText('Снять стримера','Remove streamer'):uiText('Назначить стримером','Grant streamer')}</button><button type="button" class="chipbtn" data-fx="${esc(u.bt)}" title="${esc(t("chat.fx.edit"))}">✨</button>${can ? u.mute ? `<button type="button" class="chipbtn" data-unmute="${esc(u.bt)}">${t("adm.unmute")}</button>` : `<button type="button" class="chipbtn danger" data-mute="${esc(u.bt)}">${t("adm.muteBtn")}</button>` : ""}</td></tr>`;
  }).join("") : `<tr><td colspan="7" class="empty">${t("adm.noUsers")}</td></tr>`}
    </tbody></table></div></section>${fpager(d.page, d.pages, (p) => "/admin/users/" + p)}`, box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), U.page = +a.getAttribute("href").split("/").pop(), adUsers(box);
  });
  box.querySelectorAll('[data-streamer]').forEach(button => button.onclick = async () => {
    button.disabled = true;
    try {
      await AAPI('streamer', {battletag: button.dataset.streamer, enabled: button.getAttribute('aria-pressed') !== 'true'});
      await loadRegistered();
      await adUsers(box);
    } catch (error) { adminToast(AERR(error)); button.disabled = false; }
  });
  let tmr;
  $("#auq").oninput = (e) => {
    clearTimeout(tmr), tmr = setTimeout(() => {
      U.q = e.target.value.trim(), U.page = 1, adUsers(box).then(() => {
        const i = $("#auq");
        i.focus(), i.setSelectionRange(i.value.length, i.value.length);
      });
    }, 300);
  }, box.querySelectorAll("[data-uf]").forEach((b) => b.onclick = () => {
    U.filter = b.dataset.uf, U.page = 1, adUsers(box);
  }), $("#aus").onchange = (e) => {
    U.sort = e.target.value, adUsers(box);
  }, box.querySelectorAll("[data-unmute]").forEach((b) => b.onclick = async () => {
    try {
      await AAPI("mute", { battletag: b.dataset.unmute, minutes: 0 }), adminToast(t("adm.done.unmuted", { n: nameOf(b.dataset.unmute) })), adUsers(box);
    } catch (e) {
      adminToast(AERR(e));
    }
  }), box.querySelectorAll("[data-fx]").forEach((b) => b.onclick = () => nameFxEditor(b.dataset.fx, b)), box.querySelectorAll("[data-mute]").forEach((b) => b.onclick = () => {
    const tr = b.closest("tr");
    if (tr.nextElementSibling && tr.nextElementSibling.classList.contains("mgmute")) {
      tr.nextElementSibling.remove();
      return;
    }
    const bt = b.dataset.mute, row = document.createElement("tr");
    row.className = "mgmute", row.innerHTML = `<td colspan="7"><div class="mgmuteform"><b>${t("adm.muteFor", { n: playerLabel(bt) })}</b>
      <span class="seg">${MUTE_OPTS.filter(([m]) => m > 0 || P.ban).map(([m, k], i) => `<label class="chipbtn"><input type="radio" name="mdur" value="${m}"${i === 1 ? " checked" : ""}> ${t("adm.dur." + k)}</label>`).join("")}</span>
      <label class="sr" for="mreason">${t("adm.reason")}</label><input id="mreason" maxlength="200" placeholder="${t("adm.reasonPh")}">
      <button type="button" class="btn primary" data-go>${t("adm.apply")}</button><span class="mgerr" role="alert"></span></div><p class="muted small">${t("adm.muteHint")}</p></td>`, tr.after(row), row.querySelector("[data-go]").onclick = async () => {
      const m = +row.querySelector("input[name=mdur]:checked").value;
      try {
        await AAPI("mute", { battletag: bt, minutes: m, reason: row.querySelector("#mreason").value }), adminToast(m < 0 ? t("adm.done.banned", { n: nameOf(bt) }) : t("adm.done.muted", { n: nameOf(bt) })), adUsers(box);
      } catch (e) {
        row.querySelector(".mgerr").textContent = AERR(e);
      }
    };
  });
}
