const CH = { last: 0, msgs: [], me: null, online: null, avail: null, timer: null, busy: !1, polling: false, presenceAt: 0 };
function chatPanel() {
  return `<section class="chat"><div class="sec-h"><h2>${t("chat.title")}</h2><span class="muted small" id="chon"></span></div>
    <div class="panel chatbox">
      <div class="chonline" id="chusers"></div>
      <div class="chlist" id="chlist" aria-live="polite">${loadingBox()}</div>
      <form class="chform" id="chform" autocomplete="off"></form>
    </div></section>`;
}
function chatMsg(m) {
  const lb = LB && LB.find((x) => sameTag(x.tag, m.bt)), d = new Date(m.at), z = (n) => String(n).padStart(2, "0");
  return `<div class="cm${me() && sameTag(me(), m.bt) ? " mine" : ""}" data-id="${m.id}">
    <span class="ct num" title="${esc(fmtDate(d.toISOString()))}">${z(d.getHours())}:${z(d.getMinutes())}</span>
    <span class="cb"><a class="cn" href="${href("player", m.bt)}">${lb && lb.rank <= 3 ? rankBadge(lb.rank) : ""}${playerLabel(m.bt)}</a>${lb ? `<span class="cr num">#${lb.rank} · ${lb.mmr}</span>` : ""}
      ${CH.me && CH.me.admin ? `<button type="button" class="cdel" data-del="${m.id}" title="${esc(t("chat.del"))}">✕</button><button type="button" class="cdel" data-mute="${esc(m.bt)}" title="${esc(t("chat.mute"))}">🔇</button>` : ""}
      <span class="cx">${esc(m.text)}</span></span></div>`;
}
function chatRender(scroll) {
  const list = $("#chlist");
  if (!list) return;
  const atBottom = list.scrollHeight - list.scrollTop - list.clientHeight < 40;
  list.innerHTML = CH.msgs.length ? CH.msgs.map(chatMsg).join("") : `<div class="empty">${t("chat.empty")}</div>`, (scroll || atBottom) && (list.scrollTop = list.scrollHeight), list.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => chatAdmin("/chat/delete", { id: +b.dataset.del })), list.querySelectorAll("[data-mute]").forEach((b) => b.onclick = () => chatAdmin("/chat/mute", { battletag: b.dataset.mute, minutes: 60 }));
  const on = CH.online;
  on && ($("#chon").textContent = t("chat.online", { u: on.users.length, g: on.guests }), $("#chusers").innerHTML = on.users.length ? `<span class="lbl">${t("chat.here")}</span>${on.users.map((u) => `<a class="uchip" href="${href("player", u)}"><span class="dot-me on"></span>${playerLabel(u)}</a>`).join("")}${on.guests ? `<span class="muted small">+ ${t("chat.guests", { n: on.guests })}</span>` : ""}` : `<span class="muted small">${t("chat.noneHere", { n: on.guests })}</span>`);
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
    f.innerHTML = `<label class="sr" for="chin">${t("chat.ph")}</label><input id="chin" type="text" maxlength="300" placeholder="${t("chat.ph")}" autocomplete="off"><button class="btn primary" type="submit">${t("chat.send")}</button><span class="cherr small" id="cherr" role="status"></span>`, f.onsubmit = async (e) => {
      e.preventDefault();
      const inp = $("#chin"), text = inp.value.trim();
      if (!text || CH.busy) return;
      CH.busy = !0, $("#cherr").textContent = "";
      try {
        const r = await fetch("/chat/send", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) }), j = await r.json().catch(() => ({}));
        r.ok ? (inp.value = "", await chatPoll(!0)) : $("#cherr").textContent = t("chat.err." + (j.error || "other")) === "chat.err." + j.error ? t("chat.err.other") : t("chat.err." + j.error);
      } catch {
        $("#cherr").textContent = t("chat.err.other");
      }
      CH.busy = !1;
      const i2 = $("#chin");
      i2 && i2.focus();
    };
  }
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
      l && (l.innerHTML = `<div class="empty">${t("chat.noService")}</div>`);
      return;
    }
    if (!r.ok) throw new Error('chat_unavailable');
    const j = await r.json();
    if (!Array.isArray(j.messages)) throw new Error('invalid_chat_response');
    CH.avail !== !0 && (CH.avail = !0, chatForm());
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
function chatStart() {
  clearInterval(CH.timer), CH.last = 0, CH.msgs = [], chatForm(), chatPoll(!0), CH.timer = setInterval(() => {
    if (route.current !== "home") {
      clearInterval(CH.timer);
      return;
    }
    document.hidden || chatPoll();
  }, 4e3);
}
