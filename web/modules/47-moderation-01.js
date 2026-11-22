// The admin panel's Moderation tab (/admin/moderation): the queue of players' reports for every
// member of the staff, and the rules' editor (/admin/moderation/rules) for the admins.
// A report on a member of the staff is shown to the admins only, and never to the one reported.
function modQueueCard(r) {
  const b = (status, label, cls) => `<button type="button" class="btn ${cls}" data-set="${status}">${modT(label)}</button>`;
  const acts = { new: [b("work", "take", "primary"), b("resolved", "resolve", "ghost"), b("rejected", "reject", "ghost")],
    work: [b("resolved", "resolve", "primary"), b("rejected", "reject", "ghost"), b("new", "reopen", "ghost")],
    resolved: [b("resolved", "saveAnswer", "ghost"), b("new", "reopen", "ghost")],
    rejected: [b("rejected", "saveAnswer", "ghost"), b("new", "reopen", "ghost")] }[r.status];
  return `<article class="panel modcard" data-id="${r.id}">
    <div class="modcard-h"><span class="muted small">#${r.id}</span>${modStatus(r.status)}<span>${modT("on", { who: modPlayer(r.target) })}</span>
      <span class="pill">${modT("r." + r.reason)}</span><span class="small">${modT("from", { who: modPlayer(r.by) })}</span><span class="muted small modcard-d">${modDay(r.created)}</span></div>
    <p class="modtext">${esc(r.text)}</p>
    <p class="small modmeta">${r.match ? `${modT("game")}: <a href="${href("match", r.match)}">${esc(r.match)}</a>` : ""}
      ${r.handler ? `<span class="muted">${modT("s." + r.status)}: ${modT("handled", { who: esc(r.handler.split("#")[0]), d: esc(fdateFull(r.handled)) })}</span>` : ""}</p>
    <label class="sr" for="modans${r.id}">${modT("answer")}</label>
    <textarea id="modans${r.id}" rows="2" maxlength="500" placeholder="${esc(modT("answerPh"))}">${esc(r.answer || "")}</textarea>
    <div class="modacts">${acts.join("")}<a class="btn ghost2" href="/admin/users" data-punish="${esc(r.target)}">${modT("punish")}</a></div></article>`;
}
async function adModQueue(box) {
  const S = MOD.queue, d = await MODAPI(`queue?page=${S.page}&q=${encodeURIComponent(S.q)}${S.status ? "&status=" + S.status : ""}`);
  const all = MOD_STATUSES.reduce((n, k) => n + d.counts[k], 0);
  box.innerHTML = `<div class="filters seg modkinds">${["", ...MOD_STATUSES].map((k) => `<button type="button" data-status="${k}" aria-pressed="${S.status === k}">${modT("s." + (k || "all"))} <span class="muted">${k ? d.counts[k] : all}</span></button>`).join("")}
      ${d.canRules ? `<a class="btn ghost2 modtorules" href="/admin/moderation/rules">${modT("rulesEdit")}</a>` : ""}</div>
    <div class="filters"><label class="sr" for="modq">${t("adm.search")}</label><input id="modq" type="search" placeholder="${esc(modT("search"))}" value="${esc(S.q)}"><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <div class="modlist">${d.reports.map(modQueueCard).join("") || `<div class="panel empty">${modT("queueNone")}</div>`}</div>${fpager(d.page, d.pages, (p) => "/admin/moderation/" + p)}`;
  box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adModQueue(box);
  });
  box.querySelectorAll("[data-status]").forEach((b) => b.onclick = () => {
    S.status = b.dataset.status, S.page = 1, adModQueue(box);
  });
  // The Players tab opens on the reported player, where the mutes and bans are given.
  box.querySelectorAll("[data-punish]").forEach((a) => a.onclick = () => {
    AD.users = { q: a.dataset.punish, filter: "", sort: "seen", page: 1 };
  });
  box.querySelectorAll(".modcard").forEach((card) => {
    const r = d.reports.find((x) => x.id === +card.dataset.id);
    card.querySelectorAll("[data-set]").forEach((b) => b.onclick = async () => {
      card.querySelectorAll("button").forEach((x) => x.disabled = !0);
      try {
        await MODAPI("handle", { id: r.id, status: b.dataset.set, answer: card.querySelector("textarea").value, updated: r.updated });
        // The list follows the report to its new status, so that it stays in front of whoever moved it.
        S.status && S.status !== b.dataset.set && (S.status = b.dataset.set, S.page = 1);
        adminToast(modT("saved")), notifyLoad();
      } catch (e) {
        adminToast(MODERR(e));
      }
      adModQueue(box).catch(() => {
      });
    });
  });
  let tmr;
  $("#modq").oninput = (e) => {
    clearTimeout(tmr), tmr = setTimeout(() => {
      S.q = e.target.value.trim(), S.page = 1, adModQueue(box).then(() => {
        const i = $("#modq");
        i.focus(), i.setSelectionRange(i.value.length, i.value.length);
      });
    }, 300);
  };
}
async function adModRules(box) {
  const d = await MODAPI("rules");
  if (!d.canEdit) {
    box.innerHTML = `<div class="sec-h"><h2>${modT("rules")}</h2><a href="/admin/moderation">← ${modT("toQueue")}</a></div><div class="panel empty">${modT("rulesAdmins")}</div>`;
    return;
  }
  const side = (k, label) => `<div class="modedit"><label class="tf"><span>${modT(label)}</span><textarea data-rules="${k}" rows="18" maxlength="20000" spellcheck="true">${esc(d.rules[k])}</textarea></label>
      <div class="modprev"><span class="muted small">${modT("preview")}</span><div class="md" data-prev="${k}">${mdHtml(d.rules[k])}</div></div></div>`;
  box.innerHTML = `<div class="sec-h"><h2>${modT("rules")}</h2><a href="/admin/moderation">← ${modT("toQueue")}</a></div>
    <section class="panel mgbox modrules"><p class="muted small">${modT("rulesHint")}</p>
      ${side("ru", "rulesRu")}${side("en", "rulesEn")}
      <div class="mgsave"><span class="mgerr" role="alert"></span><span class="muted small">${d.by && d.updated ? modT("rulesBy", { who: esc(d.by.split("#")[0]), d: esc(fdateFull(d.updated)) }) : ""}</span>
        <a class="btn ghost2" href="/moderation">${t("nav.moderation")} →</a><button type="button" class="btn primary" data-save>${modT("save")}</button></div></section>`;
  box.querySelectorAll("[data-rules]").forEach((ta) => ta.oninput = () => {
    box.querySelector(`[data-prev="${ta.dataset.rules}"]`).innerHTML = mdHtml(ta.value);
  });
  const save = box.querySelector("[data-save]"), err = box.querySelector(".mgerr");
  save.onclick = async () => {
    save.disabled = !0, err.textContent = "";
    try {
      const r = await MODAPI("rules", { ru: box.querySelector('[data-rules="ru"]').value, en: box.querySelector('[data-rules="en"]').value, updated: d.updated });
      d.updated = r.updated, adminToast(modT("saved"));
    } catch (e) {
      err.textContent = MODERR(e);
    }
    save.disabled = !1;
  };
}
async function adModeration(box) {
  if (AD.sub === "rules") return adModRules(box);
  /^[1-9]\d*$/.test(AD.sub) && (MOD.queue.page = +AD.sub);
  return adModQueue(box);
}
