// The admin panel's Moderation tab (/admin/moderation): the queue of players' reports for every
// member of the staff, by status and platform, and the rules' editor (/admin/moderation/rules) for the admins.
// A report on a member of the staff is shown to the admins only, and never to the one reported.
// A report whose appeal waits shows the appeal in place of its own buttons (web/modules/47-moderation-02.js).
// Under a report stands what is known of the player from before (web/modules/47-moderation-03.js),
// and the term recommended for the punishment or the one given (web/modules/47-moderation-04.js).
function modQueueCard(r) {
  const b = (status, label, cls) => `<button type="button" class="btn ${cls}" data-set="${status}">${modT(label)}</button>`;
  const acts = { new: [b("work", "take", "primary"), b("resolved", "resolve", "ghost"), b("rejected", "reject", "ghost")],
    work: [b("resolved", "resolve", "primary"), b("rejected", "reject", "ghost"), b("new", "reopen", "ghost")],
    // A report punished on stays resolved until the punishment is taken back.
    resolved: [b("resolved", "saveAnswer", "ghost"), ...(r.punishment && !r.punishment.cancelled ? [] : [b("new", "reopen", "ghost")])],
    rejected: [b("rejected", "saveAnswer", "ghost"), b("new", "reopen", "ghost")] }[r.status];
  // The card in parts under small headings: the report, what proves it, the player's past, the decision.
  // A stripe on the left in the status' colour.
  const proof = `${r.match ? `<span>${modT("game")}: <a href="${href("match", r.match)}">${esc(r.match)}</a> <button type="button" class="btn ghost modchatbtn" data-modgame="${esc(r.match)}" aria-expanded="false">${modT("gameShow")}</button></span>` : ""}${modReplay(r)}${modW3cChat(r)}`;
  // Closed, a report is one line: what it is, the game, who reported whom, when; its button opens the rest.
  const open = MOD.opened.has(r.id), appeal = r.appeal && r.appeal.status === "open";
  const game = r.match ? `<a class="small modcard-g" href="${href("match", r.match)}" title="${esc(r.match)}">${modT("game")} ${esc(r.match.length > 14 ? r.match.slice(0, 12) + "…" : r.match)}</a>` : `<span class="small muted modcard-g">${modT("noGame")}</span>`;
  return `<article class="panel modcard mst-${esc(r.status)}${open ? " open" : ""}" data-id="${r.id}">
    <div class="modcard-h" data-toggle><span class="muted small">#${r.id}</span>${modStatus(r.status)}${appeal ? `<span class="pill modst ms-appeal">${modT("appealPill")}</span>` : ""}${modPlatform(r.platform)}${modReasons(r)}${modTermPill(r)}
      <span class="modcard-who">${modPlayer(r.by)}<span class="muted" aria-label="${esc(modT("reportedOn"))}">→</span>${modPlayer(r.target)}${r.platform === "w3c" ? modW3c(r.target) : ""}</span>${game}
      <span class="muted small modcard-d">${modDay(r.created)}</span>
      <button type="button" class="btn ghost modopen" data-open aria-expanded="${open}" aria-controls="modb${r.id}">${modT(open ? "cardClose" : "cardOpen")}</button></div>
    <div class="modcard-b" id="modb${r.id}"${open ? "" : " hidden"}>
    <p class="modtext">${esc(r.text)}</p>
    ${r.handler ? `<p class="small muted">${modT("s." + r.status)}: ${modT("handled", { who: esc(r.handler.split("#")[0]), d: esc(fdateFull(r.handled)) })}</p>` : ""}
    ${modSec("secProof", proof ? `<p class="small modmeta">${proof}</p>` : `<p class="small muted">${modT("noProof")}</p>`)}
    ${modSec("secPast", modPastLine(r))}
    <div class="modsec"><span class="modsec-h">${modT("secDecision")}</span>${modRecLine(r)}
    ${r.appeal && r.appeal.status === "open" ? `${r.answer ? `<p class="modanswer"><b>${modT("answer")}:</b> ${esc(r.answer)}</p>` : ""}${modJudgeBlock(r)}<p class="small muted">${modT("appealWaits")}</p>`
    : `${modJudgeBlock(r)}${modTplRow(r)}<label class="sr" for="modans${r.id}">${modT("answer")}</label>
    <textarea id="modans${r.id}" data-answer rows="2" maxlength="500" placeholder="${esc(modT("answerPh"))}">${esc(r.answer || "")}</textarea>
    <div class="modacts">${acts.join("")}</div>`}</div></div></article>`;
}
async function adModQueue(box) {
  const S = MOD.queue;
  // A moderator of one platform has its queue only.
  MOD.scope && (S.platform = MOD.scope);
  const d = await MODAPI(`queue?page=${S.page}&q=${encodeURIComponent(S.q)}${S.status ? "&status=" + S.status : ""}${S.platform ? "&platform=" + S.platform : ""}`);
  if ((d.scope || null) !== (MOD.scope || null)) return MOD.scope = d.scope, adModQueue(box);
  const all = MOD_STATUSES.reduce((n, k) => n + d.counts[k], 0), only = d.scope;
  box.innerHTML = `<div class="filters seg modkinds">${["", ...MOD_STATUSES, "appeal"].map((k) => `<button type="button" data-status="${k}" aria-pressed="${S.status === k}">${modT("s." + (k || "all"))} <span class="muted">${k ? d.counts[k] : all}</span></button>`).join("")}
      <span class="modtorules"><a class="btn ghost2" href="/admin/moderation/ignore">${uiText('Мут','Mute')}</a>${only === "w3c" ? "" : `<a class="btn ghost2" href="/admin/moderation/bans">${uiText('Баны в играх бота','Bot game bans')}</a>`}<a class="btn ghost2" href="/admin/moderation/stats">${modT("stats")}</a><a class="btn ghost2" href="/admin/moderation/history" data-hplatnow>${modT("past")}</a>${d.canRules ? `<a class="btn ghost2" href="/admin/moderation/rules">${modT("rulesEdit")}</a>` : ""}</span></div>
    ${only ? `<p class="small muted">${modT("modOnly", { p: MOD_PLATFORM_NAME[only] })}</p>` : modPlatformSwitch(S.platform, !0)}${modAutoSwitch(d.auto)}
    <div class="filters"><label class="sr" for="modq">${t("adm.search")}</label><input id="modq" type="search" placeholder="${esc(modT("search"))}" value="${esc(S.q)}"><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <div class="modlist">${d.reports.map(modQueueCard).join("") || `<div class="panel empty">${modT("queueNone")}</div>`}</div>${fpager(d.page, d.pages, (p) => "/admin/moderation/" + p)}`;
  box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adModQueue(box);
  });
  box.querySelectorAll("[data-status]").forEach((b) => b.onclick = () => {
    S.status = b.dataset.status, S.page = 1, adModQueue(box);
  });
  box.querySelectorAll("[data-platform]").forEach((b) => b.onclick = () => {
    S.platform = b.dataset.platform, S.page = 1, adModQueue(box);
  });
  // The history opens on the player of the report.
  box.querySelectorAll("[data-history]").forEach((a) => a.onclick = () => {
    MOD.history = { q: a.dataset.history, page: 1, platform: a.dataset.hplatform || "" };
  });
  // The history opens on the platform of the queue.
  box.querySelectorAll("[data-hplatnow]").forEach((a) => a.onclick = () => {
    MOD.history = { q: "", page: 1, platform: only || (S.platform === "bnet" || S.platform === "w3c" ? S.platform : "") };
  });
  // The Players tab opens on the reported player, where the mutes and bans are given.
  box.querySelectorAll("[data-punish]").forEach((a) => a.onclick = () => {
    AD.users = { q: a.dataset.punish, filter: "", sort: "seen", page: 1 };
  });
  modPunishWire(box, d, () => adModQueue(box).catch(() => {
  })), modTplWire(box);
  // A report opens and closes by its button or a click on its line; it stays open while the list is drawn again.
  box.querySelectorAll(".modcard").forEach((card) => {
    const id = +card.dataset.id, body = card.querySelector(".modcard-b"), btn = card.querySelector("[data-open]");
    const toggle = () => {
      const open = body.hidden;
      body.hidden = !open, card.classList.toggle("open", open), btn.setAttribute("aria-expanded", String(open)), btn.textContent = modT(open ? "cardClose" : "cardOpen");
      open ? MOD.opened.add(id) : MOD.opened.delete(id);
    };
    card.querySelector("[data-toggle]").onclick = (e) => {
      (e.target.closest("[data-open]") || !e.target.closest("a,button,input,select,textarea")) && toggle();
    };
  });
  box.querySelectorAll(".modcard").forEach((card) => {
    const r = d.reports.find((x) => x.id === +card.dataset.id);
    card.querySelectorAll("[data-set]").forEach((b) => b.onclick = async () => {
      card.querySelectorAll("button").forEach((x) => x.disabled = !0);
      try {
        await MODAPI("handle", { id: r.id, status: b.dataset.set, answer: card.querySelector("[data-answer]").value, updated: r.updated });
        // The list follows the report to its new status, so that it stays in front of whoever moved it.
        S.status && S.status !== "appeal" && S.status !== b.dataset.set && (S.status = b.dataset.set, S.page = 1);
        adminToast(modT("saved")), notifyLoad();
      } catch (e) {
        adminToast(MODERR(e));
      }
      adModQueue(box).catch(() => {
      });
    });
    card.querySelectorAll("[data-judge]").forEach((b) => b.onclick = async () => {
      card.querySelectorAll("button").forEach((x) => x.disabled = !0);
      try {
        await MODAPI("appeal/decide", { id: r.id, decision: b.dataset.judge, answer: card.querySelector("[data-judge-answer]").value, updated: r.updated });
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
// The rules' editor: one platform at a time, each saved on its own. What is typed for the other
// platform is kept while the switch is used, and is lost with the page like any unsaved text.
async function adModRules(box) {
  const d = await MODAPI("rules");
  if (!d.canEdit) {
    box.innerHTML = `<div class="sec-h"><h2>${modT("rules")}</h2><a href="/admin/moderation">← ${modT("toQueue")}</a></div><div class="panel empty">${modT("rulesAdmins")}</div>`;
    return;
  }
  const texts = d.platforms;
  const keep = () => box.querySelectorAll("[data-rules]").forEach((ta) => texts[MOD.platform][ta.dataset.rules] = ta.value);
  const draw = () => {
    const now = texts[MOD.platform];
    const side = (k, label) => `<div class="modedit"><label class="tf"><span>${modT(label)}</span><textarea data-rules="${k}" rows="18" maxlength="20000" spellcheck="true">${esc(now[k])}</textarea></label>
        <div class="modprev"><span class="muted small">${modT("preview")}</span><div class="md" data-prev="${k}">${mdHtml(now[k])}</div></div></div>`;
    box.innerHTML = `<div class="sec-h"><h2>${modT("rules")}</h2><a href="/admin/moderation">← ${modT("toQueue")}</a></div>
      ${modPlatformSwitch(MOD.platform)}
      <section class="panel mgbox modrules"><p class="muted small">${modT("rulesHint")}</p>
        ${side("ru", "rulesRu")}${side("en", "rulesEn")}
        <div class="mgsave"><span class="mgerr" role="alert"></span><span class="muted small">${now.by && now.updated ? modT("rulesBy", { who: esc(now.by.split("#")[0]), d: esc(fdateFull(now.updated)) }) : ""}</span>
          <a class="btn ghost2" href="/moderation/${MOD.platform}">${t("nav.moderation")} →</a><button type="button" class="btn primary" data-save>${modT("saveFor", { p: MOD_PLATFORM_NAME[MOD.platform] })}</button></div></section>`;
    box.querySelectorAll("[data-platform]").forEach((b) => b.onclick = () => {
      keep(), MOD.platform = b.dataset.platform, store.set("modpf", MOD.platform), draw();
    });
    box.querySelectorAll("[data-rules]").forEach((ta) => ta.oninput = () => {
      box.querySelector(`[data-prev="${ta.dataset.rules}"]`).innerHTML = mdHtml(ta.value);
    });
    const save = box.querySelector("[data-save]"), err = box.querySelector(".mgerr");
    save.onclick = async () => {
      const platform = MOD.platform;
      keep(), save.disabled = !0, err.textContent = "";
      try {
        const r = await MODAPI("rules", { platform, ru: now.ru, en: now.en, updated: now.updated });
        now.updated = r.platforms[platform].updated, now.by = r.platforms[platform].by, adminToast(modT("saved"));
      } catch (e) {
        err.textContent = MODERR(e);
      }
      save.disabled = !1;
    };
  };
  draw();
}
async function adModPersonalIgnore(box) {
  box.innerHTML = `<section class="panel modbox"><div class="modfoot"><h2>${uiText('Мут','Mute')}</h2><a class="btn ghost2" href="/admin/moderation">${modT("toQueue")}</a></div><div data-mod-personal-ignore></div></section>`;
  // The same account-owned list as in the profile, available to staff of either platform.
  return renderPersonalIgnore(box.querySelector('[data-mod-personal-ignore]'));
}
async function adModeration(box) {
  if (AD.sub === 'ignore') return adModPersonalIgnore(box);
  if (AD.sub === 'bans') return adModGameBans(box);
  if (AD.sub === "rules") return adModRules(box);
  if (AD.sub === "history") return adModHistory(box);
  if (AD.sub === "stats") return adModStats(box);
  /^[1-9]\d*$/.test(AD.sub) && (MOD.queue.page = +AD.sub);
  return adModQueue(box);
}
