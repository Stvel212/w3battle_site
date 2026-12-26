const CH = { last: 0, msgs: [], me: null, online: null, avail: null, timer: null, busy: !1, polling: false, presenceAt: 0, features: {}, styles: {}, roles: {}, attach: null };
// How many are here stands beside the title, or under it where both do not fit. Which of the two is settled before the count
// comes: its place is as wide as the widest there is likely to be (data-widest) and as high as its line (&nbsp;). It took a
// line of its own when it came, on phones in six languages of ten, and the chat went down by 22-32 px.
function chatPanel() {
  return `<section class="chat"><div class="sec-h"><h2>${t("chat.title")}</h2><span class="muted small" id="chon" data-widest="${esc(t("chat.online", { u: 44, g: 444 }))}">&nbsp;</span></div>
    <div class="chwrap">
      <div class="panel chatbox">
        <div class="chlist" id="chlist" aria-live="polite">${loadingBox()}</div>
        <form class="chform" id="chform" autocomplete="off"></form>
      </div>
      <aside class="panel chside" id="chusers" aria-label="${esc(t("chat.here"))}" aria-busy="true">${chatHere()}</aside>
    </div></section>`;
}
function chatMsg(m) {
  const lb = LB && LB.find((x) => sameTag(x.tag, m.bt)), d = new Date(m.at), z = (n) => String(n).padStart(2, "0");
  return `<div class="cm${me() && sameTag(me(), m.bt) ? " mine" : ""}" data-id="${m.id}">
    <span class="ct num" title="${esc(fmtDate(d.toISOString()))}">${z(d.getHours())}:${z(d.getMinutes())}</span>
    <span class="cb"><span class="chat-heading"><a class="cn" href="${href("player", m.bt)}">${lb && lb.rank <= 3 ? rankBadge(lb.rank) : ""}${styledName(m.bt)}</a>${nameTags(m.bt)}${lb ? `<span class="cr num">#${lb.rank} · ${lb.mmr}</span>` : ""}
      ${CH.me && CH.me.admin ? `<button type="button" class="cdel" data-del="${m.id}" title="${esc(t("chat.del"))}">✕</button><button type="button" class="cdel" data-mute="${esc(m.bt)}" title="${esc(t("chat.mute"))}">🔇</button><button type="button" class="cdel" data-fx="${esc(m.bt)}" title="${esc(t("chat.fx.edit"))}">✨</button>` : ""}
      </span>${chatQuote(m.media?.reply)}${m.text ? `<span class="cx${emojiOnly(m.text) ? " cx-emoji" : ""}">${esc(m.text)}</span>` : ""}${chatMedia(m)}${socialMedia(m.media)}${me()? `<button type="button" data-chat-reply="${m.id}" title="${chatWords(uiText("Ответить"),"Reply")}">↩</button>`:""}</span></div>`;
}
// Reading or setting the scroll position right after the page was written makes the browser lay all of it
// out on the spot, and again for the frame once the rest is written: the position is read only when it
// decides something, and set in the frame, which lays the page out anyway.
// A list filled for the first time goes to its end at once (`jump`), not by the smooth scroll its style asks
// for: the browser counts that animated scroll as the visitor's own and stops looking for the page's
// largest picture or text at its first step. The chat began it as the home page appeared, so a measured
// load ended with the site's name in the header as the largest thing found, or, on a slow phone, where the
// scroll began before anything was drawn, with nothing found at all (PageSpeed's NO_LCP). It also ran
// through all sixty messages before the visitor's eyes on every opening of the page.
function chatToEnd(list, jump) {
  const go = () => {
    if (jump && typeof list.scrollTo === "function") list.scrollTo({ top: list.scrollHeight, behavior: "instant" });
    else list.scrollTop = list.scrollHeight;
  };
  typeof requestAnimationFrame === "function" ? requestAnimationFrame(go) : go();
}
function chatRender(scroll) {
  const list = $("#chlist");
  if (!list) return;
  const atBottom = !scroll && list.scrollHeight - list.scrollTop - list.clientHeight < 40, jump = !list.chatFilled;
  CH.msgs.length && (list.chatFilled = true);
  // The poll brings the same messages nearly every time: the list is built again only when what it shows changed.
  if (!chatDraw(list, CH.msgs.length ? CH.msgs.map(chatMsg).join("") : `<div class="empty">${t("chat.empty")}</div>`)) { scroll && chatToEnd(list, jump); chatOnlineDraw(); return; }
  (scroll || atBottom) && chatToEnd(list, jump), list.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => chatAdmin("/chat/delete", { id: +b.dataset.del })), list.querySelectorAll("[data-mute]").forEach((b) => b.onclick = () => chatAdmin("/chat/mute", { battletag: b.dataset.mute, minutes: 60 })), list.querySelectorAll("[data-fx]").forEach((b) => b.onclick = () => nameFxEditor(b.dataset.fx, b));
  chatOnlineDraw();
}
function chatOnlineDraw() {
  const on = CH.online;
  on && ($("#chon").textContent = t("chat.online", { u: on.users.length, g: on.guests }), chatOnlineSide(on));
}
// Writes the markup into the element unless it is what the element already shows; true when it wrote.
function chatDraw(el, html) {
  if (el.chatDrawn === html) return false;
  return el.innerHTML = html, el.chatDrawn = html, true;
}
function chatForm() {
  const f = $("#chform");
  if (f) {
    if (CH.avail === !1) {
      f.innerHTML = `<p class="note">${t("chat.noService")}</p>`;
      return;
    }
    if (!AUTH.user) {
      f.innerHTML = `<span class="muted small">${t("chat.loginToWrite")}</span>${bnetButton(!1)}`;
      return;
    }
    f.innerHTML = `<div id="chreply" class="reply-draft" hidden></div><div id="chready" class="attachment-draft" hidden></div><label class="sr" for="chin">${t("chat.ph")}</label><div class="chattach" id="chattach" hidden></div><span class="chtools" id="chtools"></span><span class="chemo" id="chemo"><button type="button" class="chemobtn" id="chemobtn" aria-haspopup="dialog" aria-controls="chemopop" title="${esc(t("chat.emoji.title"))}" aria-label="${esc(t("chat.emoji.title"))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M7.5 14a5 5 0 0 0 9 0"/><circle cx="8.5" cy="9" r=".8" fill="currentColor"/><circle cx="15.5" cy="9" r=".8" fill="currentColor"/></svg></button></span><input id="chin" type="text" maxlength="300" placeholder="${t("chat.ph")}" autocomplete="off"><button class="btn primary" type="submit">${t("chat.send")}</button><span class="cherr small" id="cherr" role="status"></span>`, emojiPicker($("#chin")), emojiShortcodes($("#chin")), chatMediaControls(f, $("#chin")), chatAttachView(), socialControls(), f.onsubmit = async (e) => {
      e.preventDefault(), await chatSend(null);
    };
  }
}
function chatError(code) {
  const key = "chat.err." + (code || "other"), msg = t(key);
  return msg === key ? t("chat.err.other") : msg;
}
async function chatSend(media) {
  media = media || CH.extraMedia;
  const inp = $("#chin"), err = $("#cherr"), text = inp ? inp.value.trim() : "";
  if (CH.busy || !media && !text && !CH.attach) return;
  CH.busy = !0, err && (err.textContent = "");
  try {
    if (!media && CH.attach) media = { image: await chatUpload() };
    const r = await fetch("/chat/send", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({text,media,replyTo:CH.reply?.id}) }), j = await r.json().catch(() => ({}));
    if (r.ok) {
      CH.reply=null, chatReplyView(), CH.extraMedia=null, chatReadyView(), inp && (inp.value = ""), media && media.image && CH.attach && (URL.revokeObjectURL(CH.attach.url), CH.attach = null, chatAttachView()), await chatPoll(!0);
    } else err && (err.textContent = chatError(j.error));
  } catch (x) {
    err && (err.textContent = chatError(x && x.code));
  }
  CH.busy = !1;
  const i2 = $("#chin");
  i2 && i2.focus();
}
async function chatAdmin(url, body) {
  await fetch(url, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null), CH.last = 0, CH.msgs = [], chatPoll(!0);
}
async function chatPoll(scroll) {
  if (CH.polling) return;
  CH.polling = true;
  try {
    if (Date.now() - CH.presenceAt >= 60000) {
      CH.presenceAt = Date.now();
      // Presence is best-effort and must never block message reconciliation.
      void fetch('/chat/presence', {method: 'POST', credentials: 'same-origin',
        signal: AbortSignal.timeout(5000)}).catch(() => {});
    }
    // Refresh the bounded snapshot so other users also see moderation removals.
    const r = await fetch("/chat/messages", { credentials: "same-origin", headers: { Accept: "application/json" }, cache: "no-store" });
    if (r.status === 404) {
      CH.avail = !1, chatForm();
      const l = $("#chlist");
      l && chatDraw(l, `<div class="empty">${t("chat.noService")}</div>`), $("#chusers")?.remove();
      return;
    }
    if (!r.ok) throw new Error('chat_unavailable');
    const j = await r.json();
    if (!Array.isArray(j.messages)) throw new Error('invalid_chat_response');
    const feats = JSON.stringify(j.features || {}), changed = feats !== JSON.stringify(CH.features || {});
    CH.features = j.features || {}, CH.styles = j.styles || {}, CH.roles = j.roles || {};
    (CH.avail !== !0 || changed) && (CH.avail = !0, chatForm());
    CH.msgs = j.messages;
    CH.last = CH.msgs.at(-1)?.id || 0;
    CH.me = j.me;
    CH.online = j.online;
    chatRender(scroll === true);
  } catch {
  } finally {
    CH.polling = false;
  }
}
// Drawn once more, the home page has the chat it holds in the same frame. Emptied until the next answer, the messages and the
// list of who is here blinked at every opening.
function chatStart() {
  clearInterval(CH.timer), chatForm(), CH.online && chatRender(!0), chatPoll(!0), CH.timer = setInterval(() => {
    if (route.current !== "home") {
      clearInterval(CH.timer);
      return;
    }
    document.hidden || chatPoll();
  }, 4e3);
}
