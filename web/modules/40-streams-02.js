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
const strPlays = (cur, d) => STR.play === strKey(cur) || cur.live && !d.asked && STR.awake && STR.high;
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
// The panel stands on the page in its whole height from the first frame, and what an answer brings later moves nothing below
// it. So the page brings the streamers and what the server last knew of them (data-streams, src/web-page.js), and is drawn
// with that: how high the panel is goes by their number and by whether a stream is on.
try {
  const told = JSON.parse(document.documentElement.dataset.streams);
  if (Array.isArray(told.streams)) STR.data = told, STR.at = performance.timeOrigin - told.age;
} catch {
  // The page was told nothing.
}
// What was learned longer ago than the server would still say it is not said here either. The streamers stand in their
// places, and a faint bar in that of what is asked for now (d.asked).
const strKnown = () => {
  if (STR.data) STR.data.asked = !(Date.now() - STR.at < 600000);
  return STR.data;
};
const strList = (d) => (d && d.streams || []).filter(Boolean);
// The viewer's pick; otherwise the first live channel (the server lists them first).
const strChosen = (list) => list.find((s) => strKey(s) === STR.sel) || list.find((s) => s.live) || list[0];
const strEmbeds = (s) => !!location.hostname && location.protocol === "https:" && s.platform === "twitch" && !!s.channel;
// The stage is one of two boxes, the player's or the low one of the card. In the old design the panel stands beside the title
// from 1001 px on, narrow enough for the player's box to be there always; wider than 1950 px that box is so high that the list
// has not all its room under it. There, and where the panel is as wide as the page, a stream that is on has the high box, and
// a channel whose player was opened. The visitor's press takes the box it needs, and an answer that comes by itself keeps the
// one it finds, or what stands below would move: a stream that has ended is told of in the high box, and one that has begun
// in the low one, with the button that plays it.
const strHigh = (cur) => !window.W3_NEW_DESIGN && matchMedia("(min-width: 1001px) and (max-width: 1950px)").matches || !!cur && strEmbeds(cur) && (cur.live || STR.play === strKey(cur));
// The low card has one height whatever it says: all that it may come to say lies in its place unseen.
function strSays(cur, d) {
  const lead = (key) => cur.note || t(key), said = (text, more = "") => `<span class="strtitle"${more}>${text}</span>`;
  const place = [lead("str.offlineLead"), lead("str.unknownLead")].map((text) => said(esc(text), ' aria-hidden="true"')).join("");
  return `<span class="strsay">${place}${cur.live && !d.asked ? strLive(cur) : said(d.asked ? toCome(lead("str.offlineLead")) : esc(lead((cur.unknown ?? d.unknown) ? "str.unknownLead" : "str.offlineLead")))}</span>`;
}
const strLive = (cur) => `<span class="strlive">${t("str.liveLead")}${cur.viewers != null ? " · " + t("str.viewers", { n: cur.viewers }) : ""}</span>`;
function strPlayerHtml(cur, d) {
  const canEmbed = strEmbeds(cur), live = cur.live && !d.asked;
  if (canEmbed && strPlays(cur, d))
    return `<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(cur.channel)}&${twParents()}&muted=true&autoplay=true`}" title="${esc(strName(cur))} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;
  // The new design opens the stage at a press, and then it plays. Its picture, never seen, was asked for before the design's
  // styles were there to hide the stage.
  const bg = live && !window.W3_NEW_DESIGN && cur.thumb && safeWebUrl(cur.thumb) ? `style="background-image:url(${esc(JSON.stringify(safeWebUrl(cur.thumb)))})"` : "";
  const waits = live && canEmbed && STR.high, label = esc(t(live ? "str.watch" : "str.watchOffline"));
  return `<div class="strplayer strcover${live ? " on" : ""}${waits ? " strwait" : ""}" ${bg}>
      <div class="strcov-in">
        ${strAva(cur, "strava big")}
        <div class="strcov-t"><b>${esc(strName(cur))}</b>
          ${waits ? strLive(cur) : strSays(cur, d)}</div>
        <div class="strbtns">${canEmbed ? `<button type="button" class="btn primary strplay" data-strplay aria-label="${label}" title="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>` : ""}
          <a class="btn ghost strtw" href="${esc(safeWebUrl(cur.url))}" target="_blank" rel="noopener">${strIcon(cur.platform)}${t(cur.platform === "twitch" ? "str.openTwitch" : "str.openChannel")}</a></div>
      </div>
    </div>`;
}
function strRow(s, cur, d) {
  const status = d.asked ? `<span class="muted small">${toCome(t("str.offline"))}</span>` : s.live ? `<span class="strdot"></span>${s.viewers != null ? t("str.viewers", { n: s.viewers }) : t("str.live")}` : `<span class="muted small">${t((s.unknown ?? d.unknown) ? "str.unknown" : "str.offline")}</span>`;
  return `<div class="strrow${s.live && !d.asked ? " on" : ""}${s === cur ? " cur" : ""}">
      <button type="button" class="strsel" data-strsel="${esc(strKey(s))}" aria-pressed="${s === cur}">
        ${strAva(s, "strava")}
        <span class="strn"><b>${esc(strName(s))}</b></span>
        <span class="strst">${status}</span>
      </button>
    </div>`;
}
const strRows = (list, cur, d) => list.map((s) => strRow(s, cur, d)).join("");
const strInside = (stage, rows) => `<div class="strstage${STR.high ? " strhigh" : ""}">${stage}</div>
      <div class="strmore"><div class="strlist"${STR.room ? ` style="height:${STR.room};overflow-y:auto"` : ""}>${rows}</div><p class="muted small strjoin">${t("str.join")}</p></div>`;
// For a page that was told nothing (the home page opened from another page of the site, or a server that did not know in
// time) empty shapes hold the place: the low card and as many rows as there are streamers (25 December 2026).
const STR_ROWS = 6;
const strBlank = () => strInside(`<div class="strplayer strcover"><div class="strcov-in"><span class="strava big strini"></span>
        <div class="strcov-t"><b>${toCome("streamer")}</b>${strSays({}, { asked: true })}</div><div class="strbtns"></div></div></div>`,
  `<div class="strrow"><div class="strsel"><span class="strava strini"></span><span class="strn"><b>${toCome("streamer")}</b></span><span class="strst"><span class="muted small">${toCome(t("str.offline"))}</span></span></div></div>`.repeat(STR_ROWS));
const strEmpty = () => `<div class="empty">${t("str.empty")}</div>`;
// What the stage shows. A stream that plays is not taken away by an answer that does not know whether it is on.
function strShows(cur, d, stands) {
  const unknown = !cur.live && (cur.unknown ?? d.unknown), playing = strKey(cur) + "|play";
  return strPlays(cur, d) || stands && unknown && STR.shown === playing ? playing
    : [strKey(cur), d.asked ? "asked" : cur.live ? "live" : unknown ? "unknown" : "off", STR.high].join("|");
}
// The inside of the panel for a page that is being drawn (web/modules/39-design2-03.js), with what is known by then.
function strPanel() {
  const d = strKnown(), list = strList(d), cur = strChosen(list);
  // The page drawn once more as it stands (web/modules/99-boot-00.js) has the boxes it had: the answer may have come before
  // that and been fitted into them.
  if (!app.classList.contains("drawn-again")) STR.high = strHigh(cur), STR.room = STR.tall = null;
  STR.drawn = d, STR.cur = cur;
  if (!cur) return d ? strEmpty() : strBlank();
  STR.shown = strShows(cur, d);
  return strInside(strPlayerHtml(cur, d), strRows(list, cur, d));
}
// The buttons of what the panel shows. A streamer pressed is drawn at once from the same answer: a list older than a minute
// was asked for anew first, and until the answer came the new design showed the player of another streamer.
function strWire(box) {
  const { drawn: d, cur } = STR, press = () => streamsPanel(box, "press", d);
  if (!cur || !box.querySelectorAll) return;
  box.querySelectorAll("[data-strsel]").forEach((b) => b.onclick = () => {
    const s = strList(d).find((x) => strKey(x) === b.dataset.strsel);
    // The chosen one has something to show as well when its stream began or ended in the other box.
    s && (s !== cur || STR.high !== strHigh(cur)) && (STR.sel = strKey(s), press());
  });
  const pb = box.querySelector("[data-strplay]");
  pb && (pb.onclick = () => {
    STR.play = strKey(cur), press();
  });
}
// The answer, or what can be said without one: what was learned a moment ago stands, and what waited for it is not known.
async function strAnswer(anew) {
  try {
    return await loadStreams(anew);
  } catch {
    return STR.data && STR.data.asked ? { unknown: true, streams: strList(STR.data).map((s) => ({ ...s, live: false, unknown: true })) } : STR.data;
  }
}
// In place of the list: there is none, or nobody could say. The box stays as high as it is shown.
function strTell(box, html) {
  if (box.innerHTML !== html) STR.tall = getComputedStyle(box).height, box.innerHTML = html;
  if (STR.tall) box.style.minHeight = STR.tall;
}
// Brings the panel of a page up to date. `why`: nothing when the page has just been drawn, "poll" when it is time to ask
// again, "stage" at the visitor's first action, "press" with `known`, the answer the panel shows. Only what says something
// else is written: the card, and the rows, so a list that is scrolled stays where it is.
async function streamsPanel(box, why, known) {
  if (!box) return;
  // What the page was drawn with can be pressed before any answer.
  if (!why) strWire(box);
  const d = known || await strAnswer(why === "poll");
  if (box.isConnected === false) return;
  // A press asks for nothing, so it does not put off the next question either.
  if (!known) {
    clearInterval(STR.timer);
    const poll = () => {
      if (box.isConnected === false) return clearInterval(timer);
      // Nobody looks: asked when the visitor is back.
      if (document.hidden) return document.addEventListener("visibilitychange", poll, { once: true });
      STR.loading = null, streamsPanel(box, "poll").catch(() => {
      });
    }, timer = STR.timer = setInterval(poll, 90000);
  }
  const list = strList(d), cur = strChosen(list), stage = box.querySelector(".strstage"), rows = box.querySelector(".strlist");
  if (!cur) return strTell(box, d ? strEmpty() : errorBox());
  STR.sel = strKey(cur);
  if (known) STR.high = strHigh(cur);
  const shown = strShows(cur, d, stage), same = d === STR.drawn && cur === STR.cur;
  STR.drawn = d, STR.cur = cur;
  if (!stage) box.innerHTML = strInside(strPlayerHtml(cur, d), strRows(list, cur, d));
  else {
    // A playing stream is never reloaded by a status refresh; a card that says something else now is drawn anew.
    if (STR.shown !== shown) stage.classList.toggle("strhigh", STR.high), stage.innerHTML = strPlayerHtml(cur, d);
    // At the visitor's first action the player takes the place of the stream's picture, and the list stays the
    // elements it was. Drawn anew at the press, it would lose the click that follows it - a first tap on a
    // streamer would do nothing.
    if (why !== "stage" && !same) {
      // One streamer more than the page was drawn with is found by scrolling.
      if (rows.children.length !== list.length) STR.room = getComputedStyle(rows).height, Object.assign(rows.style, { height: STR.room, overflowY: "auto" });
      rows.innerHTML = strRows(list, cur, d);
    }
  }
  STR.shown = shown;
  strWire(box);
}
