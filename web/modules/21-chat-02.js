const NAME_FX = ["glow", "neon", "rainbow", "fire", "ice", "gold", "pulse", "shadow"];
const NAME_TAGS = { streamer: "🎥", caster: "🎙️", champion: "🏆", vip: "💎", veteran: "🛡️", mapmaker: "🗺️", tester: "🧪", helper: "🤝" };
const NAME_COLORS = ["#ff4d4d", "#ff9f1a", "#ffd84d", "#5cff7a", "#33ccff", "#4d7bff", "#b84dff", "#ff4dd2", "#ffffff"];
const ROLE_FX = { owner: "owner", admin: "admin", moderator: "mod" };
function nameStyle(tag) {
  const s = CH.styles && CH.styles[tag], role = CH.roles && CH.roles[tag];
  if ((!s || !s.c && !s.fx) && ROLE_FX[role]) return { cls: " nfx nfx-role nfx-" + ROLE_FX[role], css: "" };
  if (!s) return { cls: "", css: "" };
  const color = /^#[0-9a-f]{6}$/.test(s.c || "") ? s.c : "";
  const fx = NAME_FX.includes(s.fx) ? s.fx : "";
  return { cls: " nfx" + (fx ? " nfx-" + fx : ""), css: color ? ` style="--nc:${color}"` : "" };
}
function nameTags(tag) {
  const s = CH.styles && CH.styles[tag];
  if (!s) return "";
  const list = (s.tags || []).filter((x) => NAME_TAGS[x]).map((x) => `<span class="ntag ntag-${x}" title="${esc(t("chat.tag." + x))}">${NAME_TAGS[x]}<b>${esc(t("chat.tag." + x))}</b></span>`);
  s.label && list.push(`<span class="ntag ntag-custom">${esc(s.label)}</span>`);
  return list.length ? `<span class="ntags">${list.join("")}</span>` : "";
}
function styledName(tag) {
  const s = nameStyle(tag);
  return s.cls ? `<span class="${s.cls.trim()}"${s.css}>${playerLabel(tag)}</span>` : playerLabel(tag);
}
function chatMedia(m) {
  const md = m.media;
  if (!md) return "";
  const w = Math.max(1, +md.w || 1), h = Math.max(1, +md.h || 1), box = `width="${w}" height="${h}" style="aspect-ratio:${w}/${h}"`;
  if (md.t === "img" && /^chat\/[0-9a-f]{32}\.(jpg|png|webp|gif)$/.test(md.k || ""))
    return `<a class="cmedia" href="/chat/media/${md.k}" target="_blank" rel="noopener"><img src="/chat/media/${md.k}" alt="${esc(t("chat.media.photo"))}" loading="lazy" decoding="async" ${box}></a>`;
  if (md.t === "gif" && /^[A-Za-z0-9]{5,40}$/.test(md.id || ""))
    return `<span class="cmedia cgif"><img src="https://i.giphy.com/media/${md.id}/giphy.webp" alt="GIF" loading="lazy" decoding="async" referrerpolicy="no-referrer" ${box}></span>`;
  return "";
}
// Who is here. Without `on`, while the answer is on its way, only the title and a place for the number: beside the chat it
// is not shown yet, and above it, on a phone, the list has its whole height from the first frame (.chside, integration.css).
function chatHere(on) {
  const roles = CH.roles || {};
  return `<h3 class="chside-h">${t("chat.here")} <span class="num">${on ? on.users.length : toCome(8)}</span></h3>
    <ul class="chside-list">${(on ? on.users : []).map((u) => `<li><a class="chside-n${roles[u] ? " role-" + roles[u] : ""}" href="${href("player", u)}">${styledName(u)}</a>${nameTags(u)}${CH.me && CH.me.admin ? `<button type="button" class="cfx" data-fx="${esc(u)}" title="${esc(t("chat.fx.edit"))}">✨</button>` : ""}</li>`).join("")}</ul>
    ${on?.guests ? `<p class="muted small chside-g">+ ${t("chat.guests", { n: on.guests })}</p>` : ""}`;
}
function chatOnlineSide(on) {
  const box = $("#chusers");
  if (!box || !on || !chatDraw(box, chatHere(on))) return;
  box.removeAttribute("aria-busy");
  // On a phone the names are one row that goes sideways: it stays where it was moved to when somebody comes or leaves.
  const names = box.querySelector(".chside-list");
  names.onscroll = () => { box.namesAt = names.scrollLeft; };
  if (box.namesAt) names.scrollLeft = box.namesAt;
  box.querySelectorAll("[data-fx]").forEach((b) => b.onclick = () => nameFxEditor(b.dataset.fx, b));
}
async function nameFxEditor(tag, anchor) {
  document.querySelector(".fxpop")?.remove();
  let cur = CH.styles && CH.styles[tag], lobbyAdmin = !1;
  const canGrant = !!(CH.me && ["admin", "owner"].includes(CH.me.role));
  if (!cur || canGrant) {
    const r = await fetch("/chat/style?battletag=" + encodeURIComponent(tag), { credentials: "same-origin", headers: { Accept: "application/json" } }).catch(() => null);
    const j = r && r.ok ? await r.json() : {};
    cur = cur || j.style || {}, lobbyAdmin = !!j.lobby_admin;
  }
  let color = cur.c || "", fx = cur.fx || "", tags = new Set(cur.tags || []), label = cur.label || "";
  const pop = document.createElement("div");
  pop.className = "fxpop", pop.setAttribute("role", "dialog"), pop.setAttribute("aria-label", t("chat.fx.edit"));
  const draw = () => {
    pop.innerHTML = `<div class="fxprev"><span class="nfx${fx ? " nfx-" + fx : ""}"${color ? ` style="--nc:${color}"` : ""}>${esc(tag.split("#")[0])}</span></div>
      <div class="fxlbl">${t("chat.fx.color")}</div>
      <div class="fxcolors">${NAME_COLORS.map((c) => `<button type="button" class="fxc${c === color ? " on" : ""}" data-c="${c}" style="background:${c}" aria-label="${c}"></button>`).join("")}<label class="fxc fxcustom" title="${esc(t("chat.fx.custom"))}"><input type="color" value="${color || "#ffffff"}" aria-label="${esc(t("chat.fx.custom"))}"></label><button type="button" class="fxc fxnone${color ? "" : " on"}" data-c="" aria-label="${esc(t("chat.fx.noColor"))}">∅</button></div>
      <div class="fxlbl">${t("chat.fx.effect")}</div>
      <div class="fxlist">${["", ...NAME_FX].map((f) => `<button type="button" class="fxe${f === fx ? " on" : ""}" data-e="${f}"><span class="nfx${f ? " nfx-" + f : ""}"${color ? ` style="--nc:${color}"` : ""}>${esc(t("chat.fx.e." + (f || "none")))}</span></button>`).join("")}</div>
      <div class="fxlbl">${t("chat.tag.title")}</div>
      <div class="fxtags">${Object.keys(NAME_TAGS).map((x) => `<button type="button" class="fxt${tags.has(x) ? " on" : ""}" data-t="${x}">${NAME_TAGS[x]} ${esc(t("chat.tag." + x))}</button>`).join("")}</div>
      ${canGrant ? `<div class="fxtags"><button type="button" class="fxt${lobbyAdmin ? " on" : ""}" data-la title="${esc(t("chat.tag.lobbyAdminHint"))}">🎮 ${esc(t("chat.tag.lobbyAdmin"))}</button></div>` : ""}
      <input class="fxlabel" maxlength="16" placeholder="${esc(t("chat.tag.custom"))}" aria-label="${esc(t("chat.tag.custom"))}" value="${esc(label)}">
      <div class="fxact"><button type="button" class="btn ghost" data-act="cancel">${t("chat.fx.cancel")}</button><button type="button" class="btn primary" data-act="save">${t("chat.fx.save")}</button></div>
      <p class="cherr small" role="status"></p>`;
  };
  draw();
  pop.onclick = async (e) => {
    const c = e.target.closest("[data-c]"), f = e.target.closest("[data-e]"), tg = e.target.closest("[data-t]"), act = e.target.closest("[data-act]"), la = e.target.closest("[data-la]");
    if (la) {
      const r = await fetch("/chat/lobby-admin", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ battletag: tag, enabled: !lobbyAdmin }) }).catch(() => null);
      if (r && r.ok) lobbyAdmin = !lobbyAdmin, draw();
      else {
        const j = r ? await r.json().catch(() => ({})) : {};
        pop.querySelector(".cherr").textContent = j.error === "user_not_found" ? t("chat.fx.noAccount") : j.error === "forbidden" ? t("chat.fx.forbidden") : t("chat.err.other");
      }
    } else if (tg) tags.has(tg.dataset.t) ? tags.delete(tg.dataset.t) : tags.add(tg.dataset.t), draw();
    else if (c) color = c.dataset.c, draw();
    else if (f) fx = f.dataset.e, draw();
    else if (act && act.dataset.act === "cancel") pop.remove();
    else if (act) {
      const r = await fetch("/chat/style", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ battletag: tag, color: color || null, effect: fx || null, tags: [...tags], label: label.trim() || null }) }).catch(() => null);
      if (r && r.ok) {
        const st = { ...(color ? { c: color } : {}), ...(fx ? { fx } : {}), ...(tags.size ? { tags: [...tags] } : {}), ...(label.trim() ? { label: label.trim() } : {}) };
        CH.styles = { ...CH.styles, [tag]: st }, pop.remove(), typeof adminToast == "function" && route.current === "admin" && adminToast(t("chat.fx.saved")), chatPoll();
      }
      else {
        const j = r ? await r.json().catch(() => ({})) : {};
        pop.querySelector(".cherr").textContent = j.error === "forbidden" ? t("chat.fx.forbidden") : t("chat.err.other");
      }
    }
  };
  pop.oninput = (e) => {
    e.target.type === "color" ? (color = e.target.value.toLowerCase(), draw()) : e.target.classList.contains("fxlabel") && (label = e.target.value);
  };
  pop.onkeydown = (e) => { e.key === "Escape" && pop.remove(); };
  document.body.appendChild(pop);
  const r = zRect(anchor), pw = pop.offsetWidth, ph = pop.offsetHeight;
  pop.style.left = Math.max(8, Math.min(zW() - pw - 8, r.right - pw)) + "px";
  pop.style.top = Math.max(8, Math.min(zH() - ph - 8, r.bottom + 6)) + "px";
  const away = (e) => {
    pop.isConnected ? pop.contains(e.target) || e.target === anchor || (pop.remove(), document.removeEventListener("pointerdown", away, !0)) : document.removeEventListener("pointerdown", away, !0);
  };
  document.addEventListener("pointerdown", away, !0);
}
const CHAT_IMAGE_MAX = 4 * 1024 * 1024;
async function chatPrepareImage(file) {
  if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) throw new Error("type");
  if (file.type === "image/gif") {
    if (file.size > CHAT_IMAGE_MAX) throw new Error("size");
    return { blob: file, type: file.type };
  }
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const cv = document.createElement("canvas");
  cv.width = w, cv.height = h, cv.getContext("2d").drawImage(bmp, 0, 0, w, h), bmp.close?.();
  for (const [type, q] of [["image/webp", 0.85], ["image/jpeg", 0.85], ["image/jpeg", 0.7]]) {
    const blob = await new Promise((ok) => cv.toBlob(ok, type, q));
    if (blob && blob.type === type && blob.size <= CHAT_IMAGE_MAX) return { blob, type };
  }
  throw new Error("size");
}
function chatAttach(file) {
  const err = $("#cherr");
  chatPrepareImage(file).then((img) => {
    CH.attach && URL.revokeObjectURL(CH.attach.url), CH.attach = { ...img, url: URL.createObjectURL(img.blob) }, chatAttachView();
  }).catch((e) => {
    err && (err.textContent = t(e.message === "size" ? "chat.media.tooBig" : "chat.media.badType"));
  });
}
function chatAttachView() {
  const box = $("#chattach");
  if (!box) return;
  const a = CH.attach;
  box.hidden = !a, box.innerHTML = a ? `<img src="${a.url}" alt=""><span class="muted small">${t("chat.media.ready")}</span><button type="button" class="cdel" data-unattach aria-label="${esc(t("chat.media.remove"))}">✕</button>` : "";
  a && (box.querySelector("[data-unattach]").onclick = () => {
    URL.revokeObjectURL(a.url), CH.attach = null, chatAttachView();
  });
}
async function chatUpload() {
  const a = CH.attach;
  const r = await fetch("/chat/upload", { method: "POST", credentials: "same-origin", headers: { "Content-Type": a.type }, body: a.blob });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw Object.assign(new Error("upload"), { code: j.error || "other" });
  return j.key;
}
function chatMediaControls(f, input) {
  const feats = {...CH.features, images:false};
  const bar = f.querySelector("#chtools");
  if (!bar) return;
  bar.innerHTML = `${feats.images ? `<label class="chtool" title="${esc(t("chat.media.photo"))}"><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" hidden id="chfile">📎</label>` : ""}${feats.gifs ? `<span class="chgifw"><button type="button" class="chtool chgifbtn" id="chgifbtn" aria-haspopup="dialog" title="GIF">GIF</button></span>` : ""}`;
  const file = $("#chfile");
  file && (file.onchange = () => {
    file.files[0] && chatAttach(file.files[0]), file.value = "";
  });
  if (feats.images) {
    input.onpaste = (e) => {
      const it = [...(e.clipboardData?.items || [])].find((i) => i.kind === "file" && i.type.startsWith("image/"));
      it && (e.preventDefault(), chatAttach(it.getAsFile()));
    };
    const box = f.closest(".chatbox");
    box && (box.ondragover = (e) => {
      [...e.dataTransfer.items].some((i) => i.kind === "file") && (e.preventDefault(), box.classList.add("drop"));
    }, box.ondragleave = (e) => e.target === box && box.classList.remove("drop"), box.ondrop = (e) => {
      box.classList.remove("drop");
      const fl = [...e.dataTransfer.files].find((x) => x.type.startsWith("image/"));
      fl && (e.preventDefault(), chatAttach(fl));
    });
  }
  feats.gifs && gifPicker($("#chgifbtn"));
}
function gifPicker(btn) {
  const wrap = btn.parentElement, pop = document.createElement("div");
  pop.className = "emopop gifpop", pop.hidden = !0, pop.setAttribute("role", "dialog"), pop.setAttribute("aria-label", "GIF");
  pop.innerHTML = `<input type="search" class="emosearch" placeholder="${esc(t("chat.gif.search"))}" aria-label="${esc(t("chat.gif.search"))}"><div class="gifbody"></div><div class="gifby">Powered by GIPHY</div>`;
  wrap.appendChild(pop);
  const search = pop.querySelector(".emosearch"), body = pop.querySelector(".gifbody");
  let timer = 0, seq = 0;
  const load = async () => {
    const my = ++seq;
    body.innerHTML = loadingBox();
    try {
      const r = await fetch("/chat/gifs?lang=" + lang + "&q=" + encodeURIComponent(search.value.trim()), { credentials: "same-origin", headers: { Accept: "application/json" } });
      const j = await r.json();
      if (my !== seq) return;
      body.innerHTML = j.gifs && j.gifs.length ? j.gifs.map((g) => `<button type="button" class="gifitem" data-gif="${esc(g.id)}"><img src="https://i.giphy.com/media/${esc(g.id)}/200w.webp" alt="GIF" loading="lazy" referrerpolicy="no-referrer" width="${g.width}" height="${g.height}"></button>`).join("") : `<p class="muted small emonone">${t("chat.emoji.none")}</p>`;
    } catch {
      my === seq && (body.innerHTML = `<p class="muted small emonone">${t("chat.err.other")}</p>`);
    }
  };
  const close = () => {
    pop.hidden = !0, document.removeEventListener("pointerdown", away, !0);
  };
  const away = (e) => wrap.contains(e.target) || close();
  btn.onclick = () => {
    if (!pop.hidden) return close();
    pop.hidden = !1, document.addEventListener("pointerdown", away, !0), search.focus(), body.childElementCount || load();
  };
  search.oninput = () => {
    clearTimeout(timer), timer = setTimeout(load, 350);
  };
  pop.onkeydown = (e) => { e.key === "Escape" && close(); };
  body.onclick = async (e) => {
    const b = e.target.closest("[data-gif]");
    if (!b || CH.busy) return;
    close(), await chatSend({ gif: b.dataset.gif });
  };
}
