// Streamers panel: live channels first, the selected one plays right here
// (muted until the viewer turns the sound on), and arrows or a click on the
// list switch between streamers. Statuses refresh every 90 seconds without
// interrupting a playing stream.
const strKey = (s) => s.platform + ":" + (s.channel || s.url);
// A live stream is played once the visitor has done something on the page: moved the pointer, touched it,
// turned the wheel or pressed a key. Put in as the page opened, Twitch's player took 2 MB and two seconds of
// the processor from every visitor of the home page whenever a streamer was live, wanted or not (in a
// PageSpeed run: 1,938 KiB, every long task of the page, five cookies of another site and an error of the
// player in the console). Until then the stream is its picture in the player's own box, with the button
// that plays it.
const strPlays = (cur) => cur.live && STR.awake || STR.play === strKey(cur);
function strWake() {
  if (STR.awake) return;
  STR.awake = true;
  const box = typeof document !== "undefined" && document.querySelector && document.querySelector("#h-streams");
  box && box.querySelector && box.querySelector(".strwait") && streamsPanel(box, "stage").catch(() => {
  });
}
if (typeof addEventListener === "function") {
  // A pointer that only lies on the page is not the visitor's action: it has to move.
  let lay = null;
  const moved = (e) => {
    lay ? Math.abs(e.clientX - lay[0]) + Math.abs(e.clientY - lay[1]) > 4 && strWake() : lay = [e.clientX, e.clientY];
    STR.awake && removeEventListener("pointermove", moved, true);
  };
  addEventListener("pointermove", moved, { passive: true, capture: true });
  for (const type of ["pointerdown", "keydown", "wheel", "touchstart"]) addEventListener(type, strWake, { once: true, passive: true, capture: true });
}
function strPlayerHtml(cur, d) {
  const canEmbed = !!location.hostname && location.protocol === "https:" && cur.platform === "twitch" && !!cur.channel;
  if (canEmbed && strPlays(cur))
    return `<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(cur.channel)}&${twParents()}&muted=true&autoplay=true`}" title="${esc(strName(cur))} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;
  const bg = cur.live && cur.thumb && safeWebUrl(cur.thumb) ? `style="background-image:url(${esc(JSON.stringify(safeWebUrl(cur.thumb)))})"` : "";
  const unknown = cur.unknown ?? d.unknown;
  return `<div class="strplayer strcover${cur.live ? " on" : ""}${canEmbed && cur.live ? " strwait" : ""}" ${bg}>
      <div class="strcov-in">
        ${strAva(cur, "strava big")}
        <div class="strcov-t"><b>${esc(strName(cur))}</b>
          ${cur.live ? `<span class="strlive">${t("str.liveLead")}${cur.viewers != null ? " · " + t("str.viewers", { n: cur.viewers }) : ""}</span>${cur.title ? `<span class="strtitle">${esc(cur.title)}</span>` : ""}` : `<span class="strtitle">${esc(cur.note || t(unknown ? "str.unknownLead" : "str.offlineLead"))}</span>`}</div>
        <div class="strbtns">${canEmbed ? `<button type="button" class="btn primary strplay" data-strplay aria-label="${esc(t(cur.live ? "str.watch" : "str.watchOffline"))}" title="${esc(t(cur.live ? "str.watch" : "str.watchOffline"))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>` : ""}
          <a class="btn ghost strtw" href="${esc(safeWebUrl(cur.url))}" target="_blank" rel="noopener">${strIcon(cur.platform)}${t(cur.platform === "twitch" ? "str.openTwitch" : "str.openChannel")}</a></div>
      </div>
    </div>`;
}
function strRow(s, cur, d) {
  const status = s.live ? `<span class="strdot"></span>${s.viewers != null ? t("str.viewers", { n: s.viewers }) : t("str.live")}` : `<span class="muted small">${t((s.unknown ?? d.unknown) ? "str.unknown" : "str.offline")}</span>`;
  return `<div class="strrow${s.live ? " on" : ""}${s === cur ? " cur" : ""}">
      <button type="button" class="strsel" data-strsel="${esc(strKey(s))}" aria-pressed="${s === cur}">
        ${strAva(s, "strava")}
        <span class="strn"><b>${esc(strName(s))}</b><small>${s.live ? esc(s.title || t("str.liveLead")) : esc(s.note || (s.auto ? t("str.found") : s.platform === "twitch" ? "twitch.tv/" + s.channel : s.url.replace(/^https:\/\/(www\.)?/, "")))}</small></span>
        <span class="strst">${status}</span>
      </button>
      <a class="strpf ${esc(s.platform)}" href="${esc(safeWebUrl(s.url))}" target="_blank" rel="noopener" title="${esc(t(s.platform === "twitch" ? "str.openTwitch" : "str.openChannel"))}" aria-label="${esc(strName(s))} — ${esc(t(s.platform === "twitch" ? "str.openTwitch" : "str.openChannel"))}">${strIcon(s.platform)}</a>
    </div>`;
}
async function streamsPanel(box, refresh) {
  if (!box) return;
  const d = await loadStreams(), list = (d.streams || []).filter(Boolean);
  if (box.isConnected === false) return;
  if (!list.length) {
    box.innerHTML = `<div class="empty">${t("str.empty")}</div>`;
    return;
  }
  // The viewer's pick stays; otherwise the first live channel (the server lists them first).
  let cur = list.find((s) => strKey(s) === STR.sel);
  cur || (cur = list.find((s) => s.live) || list[0], STR.sel = strKey(cur));
  const i = list.indexOf(cur), shown = strKey(cur) + "|" + (strPlays(cur) ? "play" : "cover");
  const nav = list.length > 1 ? `<div class="strnav">
      <button type="button" class="chipbtn" data-strnav="-1" aria-label="${esc(t("str.prev"))}">‹</button>
      <span class="strnav-t">${cur.live ? '<span class="strdot"></span>' : ""}<b>${esc(strName(cur))}</b><span class="muted small">${t("str.of", { a: i + 1, b: list.length })}</span></span>
      <button type="button" class="chipbtn" data-strnav="1" aria-label="${esc(t("str.next"))}">›</button></div>` : "";
  const rows = list.map((s) => strRow(s, cur, d)).join(""), holder = box.querySelector(".strstage");
  if (refresh === "stage" && holder) {
    // The visitor's first action: the player takes the place of the stream's picture, and the arrows and the
    // list stay the elements they were. Drawn anew at the press, they would lose the click that follows it -
    // a first tap on an arrow or on a streamer would do nothing.
    holder.innerHTML = strPlayerHtml(cur, d), STR.shown = shown;
  } else if (refresh && holder && STR.shown === shown) {
    // A playing stream is never reloaded by a status refresh.
    box.querySelector(".strnavwrap").innerHTML = nav, box.querySelector(".strlist").innerHTML = rows;
  } else {
    box.innerHTML = `<div class="strnavwrap">${nav}</div><div class="strstage">${strPlayerHtml(cur, d)}</div>
      <div class="strlist">${rows}</div><p class="muted small strjoin">${t("str.join")}</p>`;
    STR.shown = shown;
  }
  if (!box.querySelectorAll) return;
  const pick = (s) => {
    STR.sel = strKey(s), streamsPanel(box);
  };
  box.querySelectorAll("[data-strnav]").forEach((b) => b.onclick = () => pick(list[(i + +b.dataset.strnav + list.length) % list.length]));
  box.querySelectorAll("[data-strsel]").forEach((b) => b.onclick = () => {
    const s = list.find((x) => strKey(x) === b.dataset.strsel);
    s && s !== cur && pick(s);
  });
  const pb = box.querySelector("[data-strplay]");
  pb && (pb.onclick = () => {
    STR.play = strKey(cur), streamsPanel(box);
  });
  clearInterval(STR.timer), STR.timer = setInterval(() => {
    if (box.isConnected === false) return clearInterval(STR.timer);
    STR.at = 0, streamsPanel(box, !0).catch(() => {
    });
  }, 90000);
}
