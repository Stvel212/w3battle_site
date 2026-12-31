const fcrumbs = (...parts) => `<nav class="fcrumbs" aria-label="${t("forum.crumbs")}"><a href="/forum">${t("nav.forum")}</a>${parts.map(([txt, h]) => `<span aria-hidden="true">›</span>${h ? `<a href="${h}">${esc(txt)}</a>` : `<span>${esc(txt)}</span>`}`).join("")}</nav>`, fwho = (bt) => `<a class="fwho" href="${href("player", bt)}">${playerLabel(bt)}</a>${regBadge(bt)}`;
function fpager(page, pages, mk) {
  if (pages <= 1) return "";
  const set = [...new Set([1, pages, page - 2, page - 1, page, page + 1, page + 2].filter((x) => x >= 1 && x <= pages))].sort((a, b) => a - b);
  let out = "", prev = 0;
  return set.forEach((x) => {
    x - prev > 1 && (out += '<span class="muted">…</span>'), out += x === page ? `<span class="on" aria-current="page">${x}</span>` : `<a href="${mk(x)}">${x}</a>`, prev = x;
  }), `<div class="pager fpager">${page > 1 ? `<a href="${mk(page - 1)}" aria-label="${t("ladder.prev")}">‹</a>` : ""}${out}${page < pages ? `<a href="${mk(page + 1)}" aria-label="${t("ladder.next")}">›</a>` : ""}</div>`;
}
function fNoService(e) {
  return e && e.message === "no_service" ? `<div class="panel empty">${t("forum.noService")}</div>` : e && e.status === 404 ? `<div class="panel empty">${t("forum.notFound")} <a href="/forum">${t("forum.toIndex")}</a></div>` : errorBox();
}
const fPreviewNote = () => "";
function fLoginBox(reason) {
  return AUTH.available ? `<div class="panel flogin"><p>${reason || t("forum.loginToWrite")}</p>${bnetButton()}</div>` : "";
}
function editor(id, opts = {}) {
  const tools = [["b", "B", t("forum.tb.b")], ["i", "I", t("forum.tb.i")], ["u", "U", t("forum.tb.u")], ["s", "S", t("forum.tb.s")], ["quote", "❝", t("forum.tb.quote")], ["spoiler", "▸", t("forum.tb.spoiler")], ["url", "🔗", t("forum.tb.url")], ["code", "{ }", t("forum.tb.code")]];
  return `<div class="fed" data-ed="${id}">
    ${opts.title != null ? `<label class="sr" for="${id}-t">${t("forum.title")}</label><input id="${id}-t" class="ftitle" maxlength="100" placeholder="${t("forum.titlePh")}" value="${esc(opts.title)}">` : ""}
    <div class="fbar" role="toolbar" aria-label="${t("forum.format")}">${tools.map(([k, l, tip]) => `<button type="button" data-tag="${k}" title="${esc(tip)}" aria-label="${esc(tip)}" class="tb-${k}">${l}</button>`).join("")}
      <span class="sp"></span><button type="button" class="chipbtn" data-prev aria-pressed="false">${t("forum.preview")}</button></div>
    <label class="sr" for="${id}-x">${t("forum.text")}</label><textarea id="${id}-x" rows="${opts.rows || 7}" maxlength="8000" placeholder="${t("forum.textPh")}">${esc(opts.text || "")}</textarea>
    <div class="fpv post-body" hidden></div>
    <div class="fedf"><span class="muted small" data-cnt></span><span class="ferr" role="alert"></span>${opts.cancel ? `<button type="button" class="btn ghost2" data-cancel>${t("forum.cancel")}</button>` : ""}<button type="button" class="btn primary" data-send>${opts.submit || t("forum.send")}</button></div>
  </div>`;
}
function bindEditor(root, onSend, onCancel) {
  const ta = root.querySelector("textarea"), pv = root.querySelector(".fpv"), cnt = root.querySelector("[data-cnt]"), err = root.querySelector(".ferr"), ti = root.querySelector(".ftitle"), upd = () => {
    cnt.textContent = `${ta.value.length} / 8000`;
  };
  ta.addEventListener("input", upd), upd(), root.querySelectorAll("[data-tag]").forEach((b) => b.onclick = () => {
    const k = b.dataset.tag, a = ta.selectionStart, z = ta.selectionEnd, sel = ta.value.slice(a, z);
    let open = `[${k}]`, close = `[/${k}]`, mid = sel;
    k === "url" && (open = `[url=${sel && /^https?:\/\//.test(sel) ? sel : "https://"}]`, mid = sel && !/^https?:\/\//.test(sel) ? sel : t("forum.linkText")), ta.setRangeText(open + mid + close, a, z, "select"), ta.setSelectionRange(a + open.length, a + open.length + mid.length), ta.focus(), upd();
  }), ta.addEventListener("keydown", (e) => {
    (e.ctrlKey || e.metaKey) && e.key === "Enter" && root.querySelector("[data-send]").click(), (e.ctrlKey || e.metaKey) && /^[biu]$/i.test(e.key) && (e.preventDefault(), root.querySelector(`[data-tag="${e.key.toLowerCase()}"]`).click());
  });
  const pb = root.querySelector("[data-prev]");
  pb.onclick = () => {
    const on = pb.getAttribute("aria-pressed") !== "true";
    pb.setAttribute("aria-pressed", on), pv.hidden = !on, ta.hidden = on, on && (pv.innerHTML = ta.value.trim() ? bb(ta.value, !0) : `<span class="muted">${t("forum.empty")}</span>`, gameLinks());
  };
  const send = root.querySelector("[data-send]");
  send.onclick = async () => {
    if (err.textContent = "", ti && ti.value.trim().length < 3) {
      err.textContent = FERR("short_title"), ti.focus();
      return;
    }
    if (ta.value.trim().length < 2) {
      err.textContent = FERR("empty"), ta.focus();
      return;
    }
    send.disabled = !0;
    try {
      await onSend({ title: ti ? ti.value : void 0, text: ta.value });
    } catch (e) {
      err.textContent = FERR(e.message);
    } finally {
      send.disabled = !1;
    }
  };
  const c = root.querySelector("[data-cancel]");
  return c && onCancel && (c.onclick = onCancel), { ta, insert(txt) {
    const pre = ta.value && !ta.value.endsWith(`
`) ? `
` : "";
    ta.value += pre + txt, ta.focus(), ta.setSelectionRange(ta.value.length, ta.value.length), upd();
  } };
}
