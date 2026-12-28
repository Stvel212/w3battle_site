// The punishment on a report in the queue (src/web-moderation-punish.js): the term the site recommends
// from the player's earlier offences (warning, 1 day, 3, 7, 14 days, 1, 3, 6 months, a year, permanent;
// W3Battle at most 7 days), chosen and given in one press, the report resolved with it; the punishment
// given shown with its taking back. On W3Battle it is a mute on the site; on W3Champions the moderator
// gives it there and the site records it. The admins' switch of the W3Battle auto-moderation.
const MOD_TERMS = { 0: ["предупреждение", "a warning"], 1: ["1 день", "1 day"], 3: ["3 дня", "3 days"], 7: ["7 дней", "7 days"], 14: ["14 дней", "14 days"],
  30: ["1 месяц", "1 month"], 90: ["3 месяца", "3 months"], 180: ["6 месяцев", "6 months"], 365: ["1 год", "1 year"], "-1": ["навсегда", "permanent"] };
const modTerm = (days) => MOD_TERMS[days] ? uiText(MOD_TERMS[days][0], MOD_TERMS[days][1]) : esc(String(days));
// A chat offence is punished with a mute, an offence in the game with a ban (the rules' §1): the term says
// which, so a player muted is not taken for banned. A warning, and "other", say only the term. For
// manipulation (§2) the rules say "a mute or a ban": on W3Champions the moderator chooses, and it is kept.
const MOD_MUTE = new Set(["insult", "manipulation"]), MOD_BAN = new Set(["leave", "teaming", "remake", "smurf", "pause", "cheat"]), MOD_EITHER = new Set(["manipulation"]);
const modKind = (reason, kind) => kind === "mute" || kind === "ban" ? kind : MOD_MUTE.has(reason) ? "mute" : MOD_BAN.has(reason) ? "ban" : "";
// A report naming both a chat offence and one in the game gets both, a mute and a ban, each on its own
// scale (the rules' §1) and given in one press.
const modAll = (r) => r.reasons && r.reasons.length ? r.reasons : [r.reason];
const modBoth = (r) => modAll(r).some((x) => MOD_MUTE.has(x)) && modAll(r).some((x) => MOD_BAN.has(x));
const modChooses = (r) => r.platform === "w3c" && !modBoth(r) && modAll(r).some((x) => MOD_EITHER.has(x));
// Manipulation given as a ban, in a report naming another chat offence too (§2 and §6): that one is
// muted beside it, in the same decision.
const modPlusMute = (r) => modChooses(r) && modAll(r).some((x) => MOD_MUTE.has(x) && !MOD_EITHER.has(x));
// A punishment given: its term, and the second of a decision that gave two. Two warnings are one to the player.
const modGivenTerm = (p, reason) => modTermFor(p.days, reason, p.kind) + (p.second && (p.days || p.second.days) ? " + " + modTermFor(p.second.days, "", p.second.kind) : "");
// The term's place in the phrase is each language's own: "3 days mute", "Sperre: 3 Tage".
const MOD_KIND_TERM = { mute: [["мут навсегда", "permanent mute"], ["мут на {t}", "{t} mute"]], ban: [["бан навсегда", "permanent ban"], ["бан на {t}", "{t} ban"]] };
function modTermFor(days, reason, kind) {
  const k = days ? modKind(reason, kind) : "";
  if (!k) return modTerm(days);
  const [ever, term] = MOD_KIND_TERM[k];
  return days === -1 ? uiText(...ever) : uiText(...term).replace("{t}", modTerm(days));
}
// An earlier offence is a day, not a moment: its date, never "4 hours ago".
const modOnDay = (d) => esc(new Date(d + "T12:00:00Z").toLocaleDateString(lang === "ru" ? "ru-RU" : "en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }));
// A part of a report's card under its small heading; nothing when it has nothing to show.
const modSec = (key, html) => html ? `<div class="modsec"><span class="modsec-h">${modT(key)}</span>${html}</div>` : "";
// The scale of terms as steps: those the player's earlier offences climbed filled, the term chosen lit,
// those the platform does not have (W3Battle: over 7 days) dimmed. It follows the term chosen.
const MOD_LADDER = [0, 1, 3, 7, 14, 30, 90, 180, 365, -1];
const MOD_STEP = [["пред.", "warn"], ["1д", "1d"], ["3д", "3d"], ["7д", "7d"], ["14д", "14d"], ["1м", "1m"], ["3м", "3m"], ["6м", "6m"], ["1г", "1y"], ["∞", "∞"]];
const modLadder = (c) => `<ol class="modladder" aria-label="${esc(modT("punScale"))}">${MOD_LADDER.map((d, i) => `<li class="${[i < c.count ? "past" : "", c.terms.includes(d) ? "" : "off", d === c.days ? "on" : ""].filter(Boolean).join(" ")}" data-d="${d}" title="${esc(modTerm(d))}">${uiText(MOD_STEP[i][0], MOD_STEP[i][1])}</li>`).join("")}</ol>`;
function modRecLine(r) {
  const p = r.punishment;
  if (p) {
    const who = p.auto ? modT("punAuto") : esc(String(p.by || "").split("#")[0]);
    return `<p class="small modgiven${p.cancelled ? " modrec-off" : ""}"><b>${modT("punGiven")}:</b> ${modGivenTerm(p, r.reason)} · ${who}, ${modDay(p.at)}
      ${p.muted ? ` · ${modT("punMuted", { d: esc(fdateFull(p.muted)) })}` : ""}
      ${p.cancelled ? ` · <span class="muted">${modT("punCancelled", { who: esc(String(p.cancelledBy || "").split("#")[0]), d: esc(fdate(p.cancelled)) })}</span>`
      : p.lock ? ` · <span class="muted">${modT("punLocked", { r: roleName(p.lock) })}</span>` : ` <button type="button" class="btn ghost" data-uncancel="${p.id}">${modT("punCancel")}</button>`}</p>`;
  }
  const c = r.rec;
  if (!c || (r.appeal && r.appeal.status === "open")) return "";
  const note = r.platform === "w3c" ? modT("punW3c") : c.account ? modT("punBnet") : modT("punNoAccount");
  // The player's other reports waiting on the platform: those on the same game or of the same day ticked.
  const also = (c.also || []).length ? `<fieldset class="modalso small"><legend>${modT("punAlso")}</legend>${c.also.map((o) => `<label><input type="checkbox" data-also="${o.id}"${o.same ? " checked" : ""}> #${o.id}${o.match ? ` · ${modT("game")} ${esc(o.match)}` : ""} · ${modDay(o.created)}${o.same ? ` <span class="muted">(${modT(o.match ? "punSameGame" : "punSameDay")})</span>` : ""}</label>`).join("")}</fieldset>` : "";
  const muted = r.muted ? `<p class="small modmuted">${modT(r.muted >= 8e15 ? "punMutedNowEver" : "punMutedNow", { d: esc(fdateFull(r.muted)) })}</p>` : "";
  // One scale: what it recommends, its steps and the term chosen; `kind` names it when there are two.
  const scale = (s, kind, attr, head) => {
    const word = (d) => kind ? modTermFor(d, "", kind) : modChooses(r) ? modTerm(d) : modTermFor(d, r.reason);
    return `<div class="modscale" data-scale>${kind ? `<p class="small modscale-h"><b>${head || uiText(kind === "mute" ? "Мут — нарушения в чате" : "Бан — нарушения в игре", kind === "mute" ? "Mute — offences in the chat" : "Ban — offences in the game")}</b></p>` : ""}<p class="small"><b>${modT("punRec")}:</b> ${word(s.days)} — ${modT("punNth", { n: s.count + 1 })}${s.before.length ? ` (${modT("punBefore")}: ${s.before.map(modOnDay).join(", ")}${s.count > s.before.length ? ", …" : ""})` : ""}</p>${modLadder(s)}
      <label class="sr" for="mod${attr}${r.id}">${modT("punTerm")}</label><select id="mod${attr}${r.id}" data-${attr}>${s.terms.map((d) => `<option value="${d}"${d === s.days ? " selected" : ""}>${word(d)}${d === s.days ? " ★" : ""}</option>`).join("")}</select></div>`;
  };
  const both = c.both && c.scales;
  // Mute or ban chosen (§2): each kind's own scale, the one chosen shown; with §6 beside it, a ban
  // brings a mute's scale under it.
  const plus = modPlusMute(r) && c.scales, chosen = modChooses(r) && c.scales
    ? `<div data-forkind="mute">${scale(c.scales.mute, "", "term")}</div><div data-forkind="ban" hidden>${plus ? scale(c.scales.ban, "ban", "termban", uiText("Бан — §2 манипуляция", "Ban — §2 manipulation")) + scale(c.scales.mute, "mute", "termmute", uiText("Мут — §6 токсичность", "Mute — §6 toxicity")) : scale(c.scales.ban, "", "termban")}</div>` : "";
  return `<div class="modrec">${muted}${both ? scale(c.scales.mute, "mute", "term") + scale(c.scales.ban, "ban", "term2") : chosen || scale(c, "", "term")}${also}
    <div class="modrecform">${modChooses(r) ? `<label class="sr" for="modkind${r.id}">${modT("punKind")}</label><select id="modkind${r.id}" data-kind><option value="mute">${uiText("мут", "mute")}</option><option value="ban">${uiText("бан", "ban")}</option></select>` : ""}
      <button type="button" class="btn primary" data-give>${modT("punGive")}</button>${r.platform === "w3c" ? modW3c(r.target, "btn ghost") : ""}<span class="muted small">${note}</span></div></div>`;
}
// The switch above the queue: the admins turn it; to the others it says whether it is on.
const modAutoSwitch = (a) => !a ? "" : a.canSwitch
  ? `<label class="modauto small"><input type="checkbox" data-auto${a.bnet ? " checked" : ""}> <span><b>${modT("autoTitle")}</b> — ${modT("autoHint")}</span></label>`
  : a.bnet ? `<p class="modauto small muted">${modT("autoOn")}</p>` : "";
function modPunishWire(box, d, reload) {
  const sw = box.querySelector("[data-auto]");
  sw && (sw.onchange = async () => {
    sw.disabled = !0;
    try {
      await MODAPI("auto", { bnet: sw.checked }), adminToast(modT(sw.checked ? "autoTurnedOn" : "autoTurnedOff"));
    } catch (e) {
      adminToast(MODERR(e));
    }
    reload();
  });
  box.querySelectorAll(".modcard").forEach((card) => {
    const r = d.reports.find((x) => x.id === +card.dataset.id), give = card.querySelector("[data-give]"), undo = card.querySelector("[data-uncancel]");
    // Each scale's steps follow its own term.
    card.querySelectorAll("[data-scale]").forEach((s) => {
      const term = s.querySelector("select");
      term.onchange = () => s.querySelectorAll(".modladder li").forEach((li) => li.classList.toggle("on", li.dataset.d === term.value));
    });
    // Mute or ban (§2): the scale of the kind chosen.
    const kindSel = card.querySelector("[data-kind]");
    kindSel && (kindSel.onchange = () => card.querySelectorAll("[data-forkind]").forEach((x) => x.hidden = x.dataset.forkind !== kindSel.value));
    const send = async (path, body) => {
      card.querySelectorAll("button,select").forEach((x) => x.disabled = !0);
      try {
        await MODAPI(path, body), adminToast(modT("saved")), notifyLoad();
        // As the status' buttons do, the list follows a punished report to the resolved ones.
        const S = MOD.queue;
        path === "punish" && S.status && S.status !== "appeal" && S.status !== "resolved" && (S.status = "resolved", S.page = 1);
      } catch (e) {
        adminToast(MODERR(e));
      }
      reload();
    };
    give && (give.onclick = () => {
      const answer = card.querySelector("[data-answer]");
      const also = [...card.querySelectorAll("[data-also]:checked")].map((x) => +x.dataset.also);
      const kind = card.querySelector("[data-kind]"), ban = card.querySelector("[data-term2]"), v = (a) => +card.querySelector(`[data-${a}]`).value;
      // A ban chosen: its own scale's term; with a mute beside it, the mute first and the ban second, as a report naming both.
      const banned = kind && kind.value === "ban" && card.querySelector("[data-termban]"), plus = banned && card.querySelector("[data-termmute]");
      const days = plus ? { days: v("termmute"), days2: v("termban") } : banned ? { days: v("termban") } : { days: v("term"), ...(ban ? { days2: +ban.value } : {}) };
      send("punish", { id: r.id, ...days, ...(kind ? { kind: kind.value } : {}), answer: answer ? answer.value : "", updated: r.updated, also });
    });
    undo && (undo.onclick = () => confirm(modT("punCancelAsk")) && send("punish/cancel", { id: +undo.dataset.uncancel }));
  });
}
// The replay a report brings (src/web-moderation-replay.js): a link to the game on W3Champions,
// or the .w3g uploaded with a Battle.net report, downloaded from the site.
const MOD_REPLAY_MAX = 16 * 1024 * 1024;
const modSize = (n) => n >= 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB";
function modReplay(r, tag = "span") {
  const p = r.replay;
  if (!p) return "";
  const what = p.file ? p.file.gone ? `${esc(p.file.name)} <span class="muted">(${modT("replayGone")})</span>` : `<a href="/moderation/replay/${r.id}" download>${esc(p.file.name)}</a> <span class="muted">(${modSize(p.file.size)})</span>`
    : `<a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer nofollow">${esc(p.link.replace(/^https:\/\//, "").slice(0, 60))}</a>`;
  // The chat read from the file: a button to it, or a word that it is empty.
  const chat = p.file && p.chat != null ? p.chat ? ` <button type="button" class="btn ghost modchatbtn" data-chat="${r.id}" aria-expanded="false">${modT("chatShow", { n: p.chat })}</button>` : ` <span class="muted">· ${modT("chatNone")}</span>` : "";
  return `<${tag} class="small modreplay">${modT("replay")}: ${what}${chat}</${tag}>`;
}
// A W3Champions game keeps its replay there: its chat is read from it when the button asks (a Battle.net
// report brings its own file, whose chat stands by the file).
const modW3cChat = (r) => r.platform === "w3c" && !(r.replay && r.replay.file) && (r.match || r.replay && r.replay.link)
  ? `<span class="small">${modT("chat")}: <button type="button" class="btn ghost modchatbtn" data-chat="${r.id}" aria-expanded="false">${modT("chatW3c")}</button> <a class="btn ghost modchatbtn" href="/moderation/replay/${r.id}" target="_blank" rel="noopener">${modT("replayGet")}</a></span>` : "";
// The form's replay field follows the platform chosen: a link for W3Champions, a file for Battle.net, which it needs.
function modReplayField(form) {
  const show = () => form.querySelectorAll("[data-rp]").forEach((l) => {
    l.hidden = l.dataset.rp !== form.elements.platform.value;
    l.dataset.rp === "bnet" && (form.elements.replayfile.required = !l.hidden);
  });
  // The chosen file's name in the site's language, in place of the browser's own words.
  const file = form.elements.replayfile, name = form.querySelector(".modfile-name"), named = () => {
    const chosen = file.files[0];
    name.textContent = chosen ? chosen.name : modT("noFile"), name.classList.toggle("muted", !chosen);
  };
  file.addEventListener("change", named);
  form.elements.platform.addEventListener("change", show), form.addEventListener("reset", () => setTimeout(() => (show(), named()))), show();
}
// Before a Battle.net report is filed: its .w3g goes up, and the report names what came back.
async function modReplayStage(form) {
  const file = form.elements.replayfile.files[0], fail = (code) => {
    throw new Error(code);
  };
  if (!file) fail("replay_required");
  if (file.size > MOD_REPLAY_MAX) fail("replay_too_large");
  let r, j = null;
  try {
    r = await fetch(`/moderation/replay/stage?name=${encodeURIComponent(file.name)}`, { method: "POST", headers: { "Content-Type": "application/octet-stream", Accept: "application/json" }, body: file });
    j = await r.json().catch(() => null);
  } catch {
    fail("other");
  }
  if (!r.ok || !j) fail(j && j.error || "other");
  return j.stage;
}
// The admin panel's Moderation tab carries the number of reports waiting: new ones and appeals.
// A badge over the tab's corner, so nothing moves when it comes.
async function modTabCount() {
  const tab = document.querySelector('.mgtabs [data-at="moderation"]');
  if (!tab) return;
  try {
    const c = await MODAPI("count"), n = c.new + c.appeal;
    if (!n || !tab.isConnected) return;
    const b = document.createElement("span");
    b.className = "mgbadge", b.textContent = n > 99 ? "99+" : String(n), b.title = modT("tabCount", { n: c.new, a: c.appeal });
    tab.append(b);
  } catch {
  }
}
