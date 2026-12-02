// The report form's other players (web/modules/47-moderation-00.js): "+ Another player" adds a block
// with the player, the reason and what happened; the platform, the game and the replay stay the
// form's own, shared. Each player becomes a report of its own (src/web-moderation.js, `reports`).
const MOD_MORE_MAX = 3;
function modMoreBlock(n, others) {
  const player = others.length
    ? `<select data-k="battletag" required><option value="">${modT("choosePlayer")}</option>${others.map((x) => `<option value="${esc(x.tag)}">${esc(x.tag)}</option>`).join("")}</select>`
    : `<input data-k="battletag" maxlength="64" required autocomplete="off" placeholder="${esc(modT("playerPh"))}">`;
  return `<fieldset class="moditem modwide" data-item><legend>${modT("moreTitle", { n })}</legend>
    <label class="tf"><span>${modT("player")}</span>${player}</label>
    <label class="tf"><span>${modT("reason")}</span><select data-k="reason" required><option value="">${modT("choose")}</option>${MOD_REASONS.map((k) => `<option value="${k}">${modT("r." + k)}</option>`).join("")}</select></label>
    <label class="tf modwide"><span>${modT("text")}</span><textarea data-k="text" rows="3" minlength="10" maxlength="2000" required placeholder="${esc(modT("textPh"))}"></textarea></label>
    <button type="button" class="linkbtn danger moditem-x" data-less>${modT("moreRemove")}</button></fieldset>`;
}
function modMoreWire(form, others) {
  const add = form.querySelector("[data-more]"), row = add.closest(".modmore");
  // No more blocks than the game has other players to report, nor than the form takes.
  const room = () => Math.min(MOD_MORE_MAX, others.length ? others.length - 1 : MOD_MORE_MAX);
  const sync = () => {
    const items = form.querySelectorAll("[data-item]");
    items.forEach((b, i) => b.querySelector("legend").textContent = modT("moreTitle", { n: i + 2 }));
    add.hidden = items.length >= room();
  };
  add.onclick = () => {
    row.insertAdjacentHTML("beforebegin", modMoreBlock(form.querySelectorAll("[data-item]").length + 2, others));
    const block = row.previousElementSibling;
    block.querySelector("[data-less]").onclick = () => (block.remove(), sync());
    sync(), block.querySelector("[data-k=battletag]").focus();
  };
  sync();
}
const modMoreItems = (form) => [...form.querySelectorAll("[data-item]")].map((b) => ({
  battletag: b.querySelector("[data-k=battletag]").value.trim(), reason: b.querySelector("[data-k=reason]").value, text: b.querySelector("[data-k=text]").value }));
const modMoreClear = (form) => {
  form.querySelectorAll("[data-item]").forEach((b) => b.remove());
  const add = form.querySelector("[data-more]");
  add && (add.hidden = !1);
};
