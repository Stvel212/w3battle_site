async function adChat(box) {
  const d = await AAPI("chat"), P = adPerms.p || {};
  box.innerHTML = `<section class="panel adbox"><div class="sec-h"><h2>${t("adm.chatTitle")}</h2><span class="muted small">${t("adm.chatHint")}</span></div>
    ${d.messages.length ? `<ul class="adchat">${d.messages.map((m) => `<li><span class="small muted nowrap">${fdate(m.at)}</span>${adWho(m.bt)}<span class="adct">${esc(m.text)}</span>
      <span class="adpa"><button type="button" class="chipbtn danger" data-cdel="${m.id}">${t("forum.delete")}</button>${P.ban ? `<button type="button" class="chipbtn" data-cclr="${esc(m.bt)}" title="${t("adm.clearHint")}">${t("adm.clearAll")}</button>` : ""}<a class="chipbtn" href="#/admin/users" data-cmute="${esc(m.bt)}">${t("adm.muteBtn")}</a></span></li>`).join("")}</ul>` : `<p class="muted">${t("chat.empty")}</p>`}</section>`, box.querySelectorAll("[data-cdel]").forEach((b) => b.onclick = async () => {
    const r = await fetch("/chat/delete", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: +b.dataset.cdel }) }).catch(() => null);
    r && r.ok ? (b.closest("li").remove(), adminToast(t("adm.done.deleted"))) : adminToast(t("adm.err.other"));
  }), box.querySelectorAll("[data-cclr]").forEach((b) => b.onclick = async () => {
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("adm.sure");
      return;
    }
    try {
      const r = await AAPI("chat/clear", { battletag: b.dataset.cclr });
      adminToast(t("adm.done.cleared", { n: r.deleted })), adChat(box);
    } catch (e) {
      adminToast(AERR(e));
    }
  }), box.querySelectorAll("[data-cmute]").forEach((a) => a.onclick = () => {
    AD.users.q = a.dataset.cmute.split("#")[0], AD.users.filter = "", AD.users.page = 1;
  });
}
