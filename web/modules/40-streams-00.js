// A streamer is shown by the name of the channel, not by a custom name.
function strName(s) {
  const url = String(s.url || "").replace(/[?#].*$/, "").replace(/\/+$/, "");
  return s.channel || url.split("/").pop() || s.name || "?";
}
const STR = { data: null, play: !1, awake: !1 }, twIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.3 3 3 6.4v13.3h4.6V22h2.6l2.4-2.3h3.7l5-4.9V3zm15.4 11.1-2.9 2.8h-4.6l-2.4 2.3v-2.3H5.9V4.7h13.8z"/><path d="M16.9 7.6h-1.7v4.9h1.7zm-4.6 0h-1.7v4.9h1.7z"/></svg>', ytIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4a2.5 2.5 0 0 0-1.8 1.8C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/></svg>', strIcon = (p) => p === "youtube" ? ytIcon : twIcon;
// Avatars downloaded from Twitch (web/img/streamer-<channel>.webp, 128 px: they are shown at 32-58 px and
// the 300 px PNG files were 70-150 KB each), used when the live status brings none.
const STR_AVA = new Set(["pavelsergeevitch", "agenie_vt", "kolman_74", "snupild"]);
function strAva(s, cls) {
  const own = s.platform === "twitch" && STR_AVA.has(String(s.channel || "").toLowerCase()) ? `__SITE_ASSETS__/img/streamer-${String(s.channel).toLowerCase()}.webp` : "";
  const src = s.avatar && safeWebUrl(s.avatar) || own;
  return src ? `<img class="${cls}" src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<span class="${cls} strini">${esc(strName(s).slice(0, 1).toUpperCase())}</span>`;
}
