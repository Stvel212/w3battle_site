// The replay's chat on a report (src/web-moderation-replay.js): every message at the game's time it
// was said, its author with the colour of their slot, and to whom it went (a Flo game's replay does not say); the reported player's lines
// marked, with a switch to see only theirs. Loaded when its button under the replay is pressed.
const MOD_COLORS = ["#ff0303", "#0042ff", "#1ce6b9", "#540081", "#fffc00", "#fe8a0e", "#20c000", "#e55bb0", "#959697", "#7ebff1", "#106246", "#4a2a04",
  "#9b0000", "#0000c3", "#00eaff", "#be00fe", "#ebcd87", "#f8a48b", "#bfff80", "#dcb9eb", "#282828", "#ebf0ff", "#00781e", "#a46f33"];
const modClock = (ms) => {
  const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${x}` : `${m}:${x}`;
};
// A replay may name a player with their BattleTag or with the name alone.
const modSameName = (a, b) => {
  const x = String(a || "").toLowerCase(), y = String(b || "").toLowerCase();
  return x === y || ((!x.includes("#") || !y.includes("#")) && x.split("#")[0] === y.split("#")[0]);
};
const modShort = (name) => esc(String(name || "?").split("#")[0]);
// As W3Champions shows it: [time] Name (to whom): text, and the players' leaves among the messages.
// The time is the game's own, or the real one (Moscow) when the game's start is known.
function modChatHtml(d, only, real) {
  const by = new Map(d.players.map((p) => [p.id, p])), bySlot = new Map(d.players.map((p) => [p.slot, p]));
  const target = d.players.find((p) => modSameName(p.name, d.target)), theirs = target ? d.chat.filter((m) => m[1] === target.id).length : 0;
  const to = (n) => n === -2 ? modT("chatHidden") : n === 0 ? modT("chatAll") : n === 1 ? modT("chatAllies") : n === 2 ? modT("chatObs") : modT("chatTo", { p: modShort((bySlot.get(n - 3) || {}).name) });
  const clock = (ms) => real && d.start ? new Intl.DateTimeFormat(loc(), { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Europe/Moscow" }).format(new Date(d.start + ms)) : modClock(ms);
  const name = (p) => `<b class="modchat-who" style="--pc:${MOD_COLORS[p.color] || "#888"}">${esc(String(p.name || "?"))}</b>`;
  const said = d.chat.map(([ms, id, n, text]) => ({ ms, id, html: `${name(by.get(id) || {})}${n === -1 ? ":" : ` <span class="modchat-to">(${to(n)}):</span>`} <span class="modchat-x">${esc(text)}</span>` }));
  const left = d.players.filter((p) => p.left != null).map((p) => ({ ms: p.left, id: p.id, leave: !0,
    html: `<span class="modchat-left">⟵ ${esc(String(p.name || "?"))} ${modT("chatLeft")} (${modT("leave." + (p.leave || "left"))})</span>` }));
  const lines = [...said, ...left].sort((a, b) => a.ms - b.ms || !!a.leave - !!b.leave).filter((m) => !only || (target && m.id === target.id));
  return `<div class="modchat-bar"><div class="filters seg" role="group" aria-label="${esc(modT("chat"))}"><button type="button" data-chatonly="0" aria-pressed="${!only}">${modT("chatEvery", { n: d.chat.length })}</button>${target ? `<button type="button" data-chatonly="1" aria-pressed="${only}">${modT("chatOnly", { p: modShort(target.name), n: theirs })}</button>` : ""}</div>
      ${d.start ? `<div class="filters seg" role="group"><button type="button" data-chatreal="0" aria-pressed="${!real}">${modT("chatGameTime")}</button><button type="button" data-chatreal="1" aria-pressed="${!!real}">${modT("chatRealTime")}</button></div>` : ""}
      ${target ? "" : `<span class="small modwarn">${modT("chatNoTarget", { p: esc(d.target) })}</span>`}</div>
    <ol class="modchat-list">${lines.map((m) => `<li${target && m.id === target.id ? ' class="me"' : ""}><time>[${clock(m.ms)}]</time><span>${m.html}</span></li>`).join("") || `<li class="muted">${modT("chatNone")}</li>`}</ol>
    ${d.cut ? `<p class="small muted">${modT("chatCut")}</p>` : ""}`;
}
// The button opens the chat under the replay's line, and closes it again; it is loaded once.
document.addEventListener("click", async (e) => {
  const b = e.target.closest && e.target.closest("[data-chat]");
  if (!b) return;
  const host = b.closest("p") || b.parentElement, next = host.nextElementSibling;
  // A chat that did not load (W3Champions without the file yet) is asked for again.
  next && next.classList.contains("modchat") && next.dataset.failed && next.remove();
  if (next && next.isConnected && next.classList.contains("modchat")) {
    next.hidden = !next.hidden, b.setAttribute("aria-expanded", String(!next.hidden));
    return;
  }
  b.disabled = !0;
  const box = document.createElement("div");
  box.className = "modchat";
  try {
    const d = await MODAPI(`replay/${b.dataset.chat}/chat`);
    let only = !1, real = !1;
    const draw = () => {
      box.innerHTML = modChatHtml(d, only, real);
      box.querySelectorAll("[data-chatonly]").forEach((x) => x.onclick = () => {
        only = x.dataset.chatonly === "1", draw();
      });
      box.querySelectorAll("[data-chatreal]").forEach((x) => x.onclick = () => {
        real = x.dataset.chatreal === "1", draw();
      });
    };
    draw();
  } catch (err) {
    box.innerHTML = `<p class="small modwarn">${MODERR(err)}</p>`, box.dataset.failed = "1";
  }
  host.after(box), b.setAttribute("aria-expanded", "true"), b.disabled = !1;
});

// The reported game opened in the card: when and how long, the version and the status, and the players' table of its page.
document.addEventListener("click", async (e) => {
  const b = e.target.closest && e.target.closest("[data-modgame]");
  if (!b) return;
  const host = b.closest(".modsec") || b.parentElement, open = host.querySelector(".modgame");
  if (open) {
    open.hidden = !open.hidden, b.setAttribute("aria-expanded", String(!open.hidden)), b.textContent = modT(open.hidden ? "gameShow" : "gameHide");
    return;
  }
  b.disabled = !0;
  const box = document.createElement("div"), id = b.dataset.modgame;
  box.className = "modgame";
  try {
    await loadMatches();
    let m = MS.list.find((x) => x.id === id);
    !m && !MS.done && (await loadMatches(!0), m = MS.list.find((x) => x.id === id));
    const rc = m && m.status === "validated" ? await loadRating(m.id).catch(() => null) : null;
    box.innerHTML = m ? `<div class="modgame-kv small"><span>${fmtDate(m.start)}</span><span>${fmtDur(m.dur, m.durApprox)}</span><span>v${esc(verLabel(m.ver))}</span>${statusPill(m.status)}<a href="${href("match", m.id)}">${modT("gameOpen")}</a></div>
      ${m.hasStats ? "" : `<p class="small muted">${t("match.noStats")}</p>`}${matchPlayersTable(m, rc)}` : `<p class="small muted">${modT("gameMissing")}</p>`;
  } catch (err) {
    box.innerHTML = `<p class="small modwarn">${MODERR(err)}</p>`;
  }
  host.append(box), b.setAttribute("aria-expanded", "true"), b.textContent = modT("gameHide"), b.disabled = !1;
});
