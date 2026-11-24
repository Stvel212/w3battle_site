// The moderator's answer templates by the report's reason; the rules' sections with a button that
// opens the report form on their reason; the staff's statistics (/admin/moderation/stats).
const MOD_TPL = {
  manipulation: ["§2 Манипуляция: игрок через чат подталкивал других к саботажу игры. Наказание по шкале правил.", "§2 Manipulation: the player used the chat to push others to sabotage the game. Punished by the rules' scale."],
  teaming: ["§3 Тиминг: сговор с другим игроком в игре. Наказание по шкале правил.", "§3 Preteaming: colluding with another player in the game. Punished by the rules' scale."],
  remake: ["§4 Ремейк: игрок отказался от обязательного ремейка после раннего лива. Наказание по шкале правил.", "§4 Remaking: the player refused the mandatory remake after an early leave. Punished by the rules' scale."],
  leave: ["§5 Лив: выход до поражения повлиял на исход игры. Наказание по шкале правил.", "§5 Leaving: leaving before defeat changed the game's outcome. Punished by the rules' scale."],
  insult: ["§6 Токсичность: оскорбления в игровом чате. Наказание по шкале правил.", "§6 Toxicity: insults in the game chat. Punished by the rules' scale."],
  smurf: ["§7 Смурф: игра на втором аккаунте во время бана или вместе с основным в одной игре. Наказание по шкале правил.", "§7 Smurfing: playing a second account during a ban, or with the main one in one game. Punished by the rules' scale."],
  pause: ["§8 Паузы: больше двух пауз или пауза дольше 5 минут без причины. Наказание по шкале правил.", "§8 Pausing: more than two pauses, or a pause over 5 minutes without reason. Punished by the rules' scale."],
  cheat: ["Читы: использование запрещённых программ или ошибок карты. Наказание по шкале правил.", "Cheats: forbidden programs or the map's bugs. Punished by the rules' scale."],
  noproof: ["Недостаточно доказательств: приложите реплей или ссылку на игру и подайте жалобу снова.", "Not enough evidence: attach a replay or the game's link and report again."],
  none: ["Нарушения правил не найдено.", "No breach of the rules was found."],
};
const modTplText = (k) => uiText(MOD_TPL[k][0], MOD_TPL[k][1]);
// Over the answer: the reason's own template, then the two every report may take.
const modTplRow = (r) => `<div class="modtpl small"><span class="muted">${modT("tpl")}:</span>${[...(MOD_TPL[r.reason] ? [r.reason] : []), "noproof", "none"]
  .map((k) => `<button type="button" class="modchip" data-tpl="${k}" title="${esc(modTplText(k))}">${modT(k === r.reason ? "tplRule" : "tpl." + k)}</button>`).join("")}</div>`;
// A template fills an empty answer, or goes on a new line after what is written.
function modTplWire(box) {
  box.querySelectorAll("[data-tpl]").forEach((b) => b.onclick = () => {
    const area = b.closest(".modcard").querySelector("[data-answer]");
    if (!area) return;
    const text = modTplText(b.dataset.tpl), now = area.value.trim();
    area.value = now ? now + "\n" + text : text, area.focus(), area.setSelectionRange(area.value.length, area.value.length);
  });
}
// The rules' sections by number, as the reasons name them.
const MOD_SECTION = { 2: "manipulation", 3: "teaming", 4: "remake", 5: "leave", 6: "insult", 7: "smurf", 8: "pause" };
// After each section of the rules that is a reason, a button to the form on it; drawn with the text, before it shows.
function modRulesReport(box, platform) {
  box.querySelectorAll(".md .mdh, .md h2, .md h3, .md h4, .md h5").forEach((h) => {
    const n = /§\s*(\d+)/.exec(h.textContent), reason = n && MOD_SECTION[n[1]];
    reason && h.insertAdjacentHTML("beforeend", ` <a class="modrulerep" href="/moderation/report" data-ask="${reason}">${MOD_FLAG}<span>${modT("ruleReport")}</span></a>`);
  });
  // The site's links keep no query: the button leaves its reason and platform for the form to take.
  box.querySelectorAll("[data-ask]").forEach((a) => a.onclick = () => {
    MOD.ask = { reason: a.dataset.ask, platform };
  });
}
// The report form's reason and platform, when a rule's button opened it; taken once.
const modAsked = (key, list) => {
  const v = MOD.ask && MOD.ask[key];
  return list.includes(v) ? v : "";
};
const modWait = (ms) => ms == null ? "—" : ms < 3600000 ? Math.max(1, Math.round(ms / 60000)) + " " + modT("min") : ms < 86400000 ? (ms / 3600000).toFixed(1) + " " + modT("hrs") : (ms / 86400000).toFixed(1) + " " + modT("dys");
async function adModStats(box) {
  const S = MOD.stats || (MOD.stats = { days: 30 }), d = await MODAPI(`stats?days=${S.days}`), n = (x) => x || 0;
  const head = ["statWho", "statResolved", "statRejected", "statGiven", "statJudged", "statOverturned", "statWait"].map((k) => `<th scope="col">${modT(k)}</th>`).join("");
  const line = (who, x) => `<tr><td>${who}</td><td>${n(x.resolved)}</td><td>${n(x.rejected)}</td><td>${n(x.given)}${x.cancelled ? ` <span class="muted">(${modT("statCancelled", { n: x.cancelled })})</span>` : ""}</td><td>${n(x.judged)}</td><td>${n(x.overturned)}</td><td>${modWait(x.wait)}</td></tr>`;
  box.innerHTML = `<div class="filters seg modkinds">${d.periods.map((p) => `<button type="button" data-days="${p}" aria-pressed="${S.days === p}">${p ? modT("statDays", { n: p }) : modT("statAll")}</button>`).join("")}
      <span class="modtorules"><a class="btn ghost2" href="/admin/moderation">${modT("toQueue")}</a></span></div>
    <section class="panel modbox"><p class="modstat-sum">${modT("statSum", { f: d.totals.filed, w: d.totals.waiting, a: d.totals.appeals, t: modWait(d.totals.wait) })}</p>
      <div class="tablewrap"><table class="modstat"><thead><tr>${head}</tr></thead><tbody>
        ${d.staff.map((x) => line(modPlayer(x.who), x)).join("")}
        ${d.auto.given ? line(`<i>${modT("punAuto")}</i>`, { ...d.auto, wait: null }) : ""}
        ${d.staff.length || d.auto.given ? "" : `<tr><td colspan="7" class="muted">${modT("statNone")}</td></tr>`}</tbody></table></div>
      <p class="small muted">${modT("statLead")}</p></section>`;
  box.querySelectorAll("[data-days]").forEach((b) => b.onclick = () => {
    S.days = +b.dataset.days, adModStats(box).catch(() => {
    });
  });
}
