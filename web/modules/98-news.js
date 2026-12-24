const NEWS = { list: [], open: !1, timer: 0 };
const NEWS_SEEN = "newsSeen", NEWS_FRESH_MS = 30 * 864e5;
const BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0-6 6v3.2L4.5 15.5h15L18 12.2V9a6 6 0 0 0-6-6z" fill="currentColor"/><path d="M9.5 18a2.5 2.5 0 0 0 5 0" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const newsSeen = () => +store.get(NEWS_SEEN) || 0;
const newsCanPost = () => !!(AUTH.user && ["admin", "owner"].includes(AUTH.user.role));
function newsUnread() {
  const seen = newsSeen(), now = Date.now();
  return NEWS.list.filter((n) => n.id > seen && now - n.at < NEWS_FRESH_MS).length;
}
function newsBadge() {
  const b = $("#newsbell");
  if (!b) return;
  const n = newsUnread();
  b.querySelector(".nbadge").textContent = n > 9 ? "9+" : n ? String(n) : "", b.classList.toggle("has", n > 0);
  b.setAttribute("aria-label", n ? t("news.unread", { n }) : t("news.title")), b.title = t("news.title"), $("#newspop")?.setAttribute("aria-label", t("news.title"));
}
function newsItem(n, fresh) {
  return `<article class="nitem${fresh ? " fresh" : ""}"><header><b>${esc(n.title)}</b>${newsCanPost() ? `<button type="button" class="cdel" data-ndel="${n.id}" title="${esc(t("news.delete"))}">✕</button>` : ""}</header>
    ${n.body ? `<p>${esc(n.body).replace(/\n/g, "<br>")}</p>` : ""}<footer class="muted small">${esc(fmtDate(new Date(n.at).toISOString()))}</footer></article>`;
}
function newsPanel() {
  const pop = $("#newspop");
  if (!pop) return;
  const seen = +pop.dataset.seen || 0;
  pop.innerHTML = `<div class="nhead"><b>${t("news.title")}</b><button type="button" class="cdel" data-nclose aria-label="${esc(t("news.close"))}">✕</button></div>
    ${newsCanPost() ? `<form class="nform"><input name="title" maxlength="120" required placeholder="${esc(t("news.newTitle"))}" aria-label="${esc(t("news.newTitle"))}"><textarea name="body" maxlength="4000" rows="3" placeholder="${esc(t("news.newBody"))}" aria-label="${esc(t("news.newBody"))}"></textarea><div class="nfrow"><span class="cherr small" role="status"></span><button class="btn primary" type="submit">${t("news.publish")}</button></div></form>` : ""}
    <div class="nlist">${NEWS.list.length ? NEWS.list.map((n) => newsItem(n, n.id > seen)).join("") : `<p class="muted small nempty">${t("news.empty")}</p>`}</div>`;
  pop.querySelector("[data-nclose]").onclick = () => newsToggle(!1);
  pop.querySelectorAll("[data-ndel]").forEach((b) => b.onclick = async () => {
    const r = await fetch("/chat/news/delete", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: +b.dataset.ndel }) }).catch(() => null);
    r && r.ok && (NEWS.list = (await r.json()).news || NEWS.list, newsPanel(), newsHome());
  });
  const f = pop.querySelector(".nform");
  f && (f.onsubmit = async (e) => {
    e.preventDefault();
    const err = f.querySelector(".cherr"), r = await fetch("/chat/news", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: f.title.value.trim(), body: f.body.value.trim() }) }).catch(() => null);
    if (r && r.ok) {
      NEWS.list = (await r.json()).news || [], store.set(NEWS_SEEN, String(NEWS.list[0]?.id || newsSeen())), newsPanel(), newsBadge(), newsHome();
    } else err.textContent = t("chat.err.other");
  });
}
function newsToggle(open) {
  const pop = $("#newspop"), b = $("#newsbell");
  if (!pop || !b) return;
  NEWS.open = open, pop.hidden = !open, b.setAttribute("aria-expanded", String(open));
  if (open) {
    pop.dataset.seen = String(newsSeen()), newsPanel();
    const top = NEWS.list[0];
    top && top.id > newsSeen() && store.set(NEWS_SEEN, String(top.id)), newsBadge(), newsHome();
  }
}
async function newsLoad() {
  try {
    const r = await fetch("/chat/news", { headers: { Accept: "application/json" } });
    if (!r.ok) return;
    NEWS.list = (await r.json()).news || [], newsBadge(), newsHome(), NEWS.open && newsPanel();
  } catch {
  }
}
function newsInit() {
  if ($("#newsbell")) return newsBadge(), newsHome();
  const b = document.createElement("button"), pop = document.createElement("div");
  b.type = "button", b.id = "newsbell", b.className = "newsbell", b.setAttribute("aria-haspopup", "dialog"), b.setAttribute("aria-controls", "newspop"), b.setAttribute("aria-expanded", "false");
  b.innerHTML = BELL + '<span class="nbadge"></span>';
  pop.id = "newspop", pop.className = "newspop", pop.hidden = !0, pop.setAttribute("role", "dialog"), pop.setAttribute("aria-label", t("news.title"));
  document.body.append(b, pop);
  b.onclick = () => newsToggle(!NEWS.open);
  document.addEventListener("pointerdown", (e) => {
    NEWS.open && !pop.contains(e.target) && !b.contains(e.target) && newsToggle(!1);
  }, !0);
  document.addEventListener("keydown", (e) => {
    NEWS.open && e.key === "Escape" && (newsToggle(!1), b.focus());
  });
  newsLoad(), clearInterval(NEWS.timer), NEWS.timer = setInterval(() => document.hidden || newsLoad(), 3e5);
}
function newsHome() {
  const box = $("#d2news");
  if (!box) return;
  const items = NEWS.list.slice(0, 3), seen = newsSeen(), now = Date.now(), admin = newsCanPost();
  box.hidden = !items.length && !admin;
  if (box.hidden) return void (box.innerHTML = "");
  box.innerHTML = `<div class="sec-h"><h2>${t("news.title")}</h2><button type="button" class="linkbtn" data-nall>${admin ? t("news.manage") : t("news.all")}</button></div>
    <div class="d2newsrow">${items.length ? items.map((n) => {
    const fresh = n.id > seen && now - n.at < NEWS_FRESH_MS, text = n.body.length > 160 ? n.body.slice(0, 157).trimEnd() + "…" : n.body;
    return `<article class="panel d2ncard${fresh ? " fresh" : ""}" data-nopen tabindex="0">${fresh ? `<span class="d2nnew">${t("news.new")}</span>` : ""}<h3>${esc(n.title)}</h3>${text ? `<p>${esc(text).replace(/\n/g, "<br>")}</p>` : ""}<time class="muted small">${esc(fmtDate(new Date(n.at).toISOString()))}</time></article>`;
  }).join("") : `<button type="button" class="panel d2ncard d2nadd" data-nall><b>＋</b><span>${t("news.addFirst")}</span></button>`}</div>`;
  box.querySelectorAll("[data-nall],[data-nopen]").forEach((el) => {
    el.onclick = (e) => (e.stopPropagation(), newsToggle(!0));
    el.onkeydown = (e) => { e.key === "Enter" && newsToggle(!0); };
  });
}
