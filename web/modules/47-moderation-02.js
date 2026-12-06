// Appeals (the Moderation page and the staff's queue): the player a report was resolved against sees
// it under "Reports on me" (what it said, who filed it, the punishment and the staff's answer, never who decided it) and
// appeals once. Another member of the staff than the one who decided the report answers the appeal.
const modAppealStatus = (s) => `<span class="pill modst ma-${esc(s)}">${modT("a." + s)}</span>`;
// An appeal under its report: its text, where it stands, the answer; `judge` for the staff only.
function modAppealBlock(a) {
  return `<div class="modappeal"><div class="modcard-h"><b>${modT("appeal")}</b>${modAppealStatus(a.status)}<span class="muted small modcard-d">${modDay(a.at)}</span></div>
    <p class="modtext">${esc(a.text)}</p>
    ${a.answer ? `<p class="modanswer"><b>${modT("appealAnswer")}:</b> ${esc(a.answer)}</p>` : ""}
    ${a.judge ? `<p class="small muted">${modT("a." + a.status)}: ${modT("handled", { who: esc(a.judge.split("#")[0]), d: esc(fdateFull(a.decided)) })}</p>` : ""}</div>`;
}
// A report resolved against the player, with their appeal or the form for one.
function modAgainstCard(r) {
  return `<article class="modcard" data-against="${r.id}"><div class="modcard-h"><span class="muted small">#${r.id}</span>${modPlatform(r.platform)}${modReason(r.reason)}<span class="muted small modcard-d">${modDay(r.decided)}</span></div>
    ${r.by ? `<p class="small muted">${modT("filedBy", { who: esc(r.by) })}</p>` : ""}
    <p class="modtext">${esc(r.text)}</p>
    ${r.match ? `<p class="small">${modT("game")}: <a href="${href("match", r.match)}">${esc(r.match)}</a></p>` : ""}
    ${r.punishment ? `<p class="small${r.punishment.cancelled ? " modrec-off" : ""}"><b>${modT("punGiven")}:</b> ${modTermFor(r.punishment.days, r.reason, r.punishment.kind)}${r.punishment.cancelled ? ` · ${modT("punTakenBack")}` : ""}</p>` : ""}
    ${r.answer ? `<p class="modanswer"><b>${modT("answer")}:</b> ${esc(r.answer)}</p>` : ""}
    ${r.appeal ? modAppealBlock(r.appeal) : `<form class="modappealform"><label class="sr" for="modap${r.id}">${modT("appeal")}</label>
      <textarea id="modap${r.id}" name="text" rows="3" minlength="10" maxlength="2000" required placeholder="${esc(modT("appealPh"))}"></textarea>
      <div class="modsend"><span class="muted small">${modT("appealOnce")}</span><p class="modmsg" role="status"></p><button type="submit" class="btn primary">${modT("appealSend")}</button></div></form>`}</article>`;
}
// The "Reports on me" list: an appeal sent takes the place of its form.
function modAgainst(box, list) {
  const draw = () => {
    box.innerHTML = list.map(modAgainstCard).join("");
    box.querySelectorAll(".modappealform").forEach((form) => form.onsubmit = async (e) => {
      e.preventDefault();
      const id = +form.closest("[data-against]").dataset.against, button = form.querySelector("[type=submit]"), msg = form.querySelector(".modmsg");
      button.disabled = !0, msg.textContent = "";
      try {
        const r = await MODAPI("appeal", { id, text: form.elements.text.value });
        list[list.findIndex((x) => x.id === id)] = r.report, draw(), notifyLoad();
      } catch (err) {
        msg.textContent = MODERR(err), button.disabled = !1;
      }
    });
  };
  draw();
}
// In the staff's queue: the appeal under the report and, for one who may answer it, the answer's field
// and the two decisions; the one who decided or filed the report is told that another answers.
function modJudgeBlock(r) {
  if (!r.appeal) return "";
  return modAppealBlock(r.appeal) + (r.appeal.status !== "open" ? "" : r.canJudge
    ? `<label class="sr" for="modja${r.id}">${modT("appealAnswer")}</label><textarea id="modja${r.id}" data-judge-answer rows="2" maxlength="500" placeholder="${esc(modT("appealAnswerPh"))}"></textarea>
      <div class="modacts">${r.punishment && !r.punishment.cancelled && r.punishment.lock ? `<button type="button" class="btn primary" disabled title="${esc(modT("punLocked", { r: roleName(r.punishment.lock) }))}">${modT("appealGrant")}</button>` : `<button type="button" class="btn primary" data-judge="granted">${modT("appealGrant")}</button>`}<button type="button" class="btn ghost" data-judge="denied">${modT("appealDeny")}</button>
        <a class="btn ghost2" href="/admin/users" data-punish="${esc(r.target)}">${modT("punish")}</a></div>`
    : `<p class="small muted">${modT("appealOther")}</p>`);
}
