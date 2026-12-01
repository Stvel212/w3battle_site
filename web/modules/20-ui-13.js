const REPLAYS = { base: "/replays/", files: null };
async function loadReplays() {
  try {
    const r = await fetch(REPLAYS.base, { headers: { Accept: "application/json" }, cache: "no-cache" });
    if (!r.ok) return;
    const list = await r.json(), map = /* @__PURE__ */ new Map();
    (Array.isArray(list) ? list : []).forEach((f) => {
      if (!f || f.type !== "file" || !/\.w3g$/i.test(f.name)) return;
      const url = REPLAYS.base + encodeURIComponent(f.name), meta = { url, size: f.size || 0 }, id = f.name.match(/[0-9a-f]{32}/i);
      id && map.set("i:" + id[0].toLowerCase(), meta);
      const n = f.name.replace(/\.w3g$/i, "").match(/(\d+)(?!.*\d)/);
      n && map.set("n:" + +n[1], meta);
    }), REPLAYS.files = map;
  } catch {
  }
}
function replayOf(m) {
  if (m.replay && safeWebUrl(m.replay)) return { url: safeWebUrl(m.replay) };
  const f = REPLAYS.files;
  // Numbered replay files belong to bot lobbies only.
  return f && (f.get("i:" + String(m.id).toLowerCase()) || !GAME_LABELS[m.src] && f.get("n:" + +m.num)) || null;
}
const RP_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v9m0 0-3.5-3.5M10 12l3.5-3.5M4 14.5V16h12v-1.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', fmtSize = (b) => b >= 1048576 ? (b / 1048576).toFixed(1).replace(".", lang === "ru" ? "," : ".") + " " + t("replay.mb") : Math.max(1, Math.round(b / 1024)) + " " + t("replay.kb");
function replayBtn(m, big) {
  if (!REPLAYS.files && !m.replay) return "";
  const r = replayOf(m);
  // A Battle.net game without a replay shows nothing: only a W3Champions one says its replay is not there (yet).
  if (!r && matchPool(m) !== "w3c") return "";
  if (!r) return `<span class="rpbtn off${big ? " big" : ""}" title="${esc(t("replay.none"))}">${RP_ICON}${big ? `<span>${t("replay.none")}</span>` : ""}</span>`;
  const name = `w3battle-${GAME_LABELS[m.src] ? m.src + "-" : ""}${m.num}.w3g`, tip = (GAME_LABELS[m.src] ? `${t("replay.dl")} · ${gameRef(m)}` : t("replay.get", { n: m.num })) + (r.size ? ` · ${fmtSize(r.size)}` : ""), attrs = `href="${esc(r.url)}" download="${esc(name)}"`;
  return `<a class="rpbtn${big ? " big" : ""}" ${attrs} title="${esc(tip)}" aria-label="${esc(tip)}">${RP_ICON}${big ? `<span>${t("replay.dl")}${r.size ? ` <small>${fmtSize(r.size)}</small>` : ""}</span>` : ""}</a>`;
}
