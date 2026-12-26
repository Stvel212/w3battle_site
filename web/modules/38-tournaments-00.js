async function TAPI(pathq, body) {
  const id = body?.id ?? new URLSearchParams(pathq.split('?')[1] || '').get('id');
  const key = 'tournament:' + id;
  body = withRevision(key, body);
  const r = await fetch("/tournaments/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const e = new Error(j && j.error || (r.status === 404 && !j ? "no_service" : "other"));
    throw e.status = r.status, e;
  }
  if (id !== null && id !== undefined) rememberRevision(key, j);
  return j;
}
// What a button of a tournament sends, and then the tab its answer leads to (tback, web/modules/38-tournaments-01.js). A refusal
// is thrown for the button to show beside itself; once its page was left it is told by the notice, and nothing is returned.
async function tact(x, path, body, tab) {
  const here = pageHere();
  let r;
  try {
    r = await TAPI(path, { id: x.id, ...body });
  } catch (e) {
    if (here()) throw e;
    return void adminToast(TERR(e));
  }
  r.deleted ? topen(x.id) && nav("/tournaments") : tback(x.id, tab, here);
  return r;
}
const TERR = (e) => {
  if (revisionError(e)) return revisionError(e);
  const k = "tour.err." + (e && e.message);
  return t(k) !== k ? t(k) : t("tour.err.other");
}, TF = { filter: "" }, tourIco = (k, cls = "") => `<svg class="tico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${{
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5v1.5A3.5 3.5 0 0 0 8 11M16 6h3.5v1.5A3.5 3.5 0 0 1 16 11M12 13v4M8.5 20h7M10 17h4v3h-4z"/>',
  bracket: '<path d="M3 5h5v4H3zM3 15h5v4H3zM16 10h5v4h-5zM8 7h3v10H8M11 12h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  table: '<path d="M4 5h16v14H4zM4 10h16M4 15h16M10 5v14"/>',
  log: '<path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4M12 8v4l3 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  play: '<path d="M7 5v14l11-7z"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0M19 8v6M16 11h6"/>',
  flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  hash: '<path d="M9 4 7 20M17 4l-2 16M4 9h16M3 15h16"/>',
  money: '<path d="M3 7h18v10H3z"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>'
}[k] || ""}</svg>`, tshown = (x) => (x.status === "registration" && x.regEnd && Date.now() >= x.regEnd || x.status === "upcoming" && x.count > 0) && x.startAt && Date.now() < x.startAt ? "soon" : x.status, tstatus = (s) => (s = typeof s === "object" ? tshown(s) : s, `<span class="tpill ts-${s}">${t("tour.st." + s)}</span>`), tdate = (ms) => ms ? fmtWhen(ms, { year: true }) : "—", tdateLong = (ms) => ms ? new Intl.DateTimeFormat(loc(), { day: "numeric", month: "long", timeZone: "Europe/Moscow" }).format(new Date(ms)) : "", tfmtName = (x) => t("tour.fmt." + (x.mode === "team" ? "team" : x.format || "se")), tformat = (x) => {
  const k = x.lobbySize || 4, f = x.format || "se";
  if (x.mode === "team") return `${tfmtName(x)} · ${t("tour.team.teamsN", { n: x.teamCount || 4 })}`;
  return f === "swiss" ? `${tfmtName(x)} · ${t("tour.toursN", { n: x.swissRounds })} · ${t("tour.lobbyK", { k })}${x.finalTop ? " · " + t("tour.finalTopK", { k }) : ""}` : f === "groups" ? `${tfmtName(x)} · ${t("tour.groupsOf", { k })} · ${t("tour.gamesN", { n: x.groupGames })} · ${t("tour.qualN", { n: x.groupAdvance })}` : `${tfmtName(x)} · ${t("tour.lobbyK", { k })} · ${t("tour.advN", { n: x.advance })}`;
}, GL = (i) => String.fromCharCode(65 + i);

// A timer to a moment: ticks every second while it is on the page.
// With `bare` the timer is only the number ("5d 05:01:54"), no word after it.
const tcdBare = (ms) => {
  const s = Math.floor(ms / 1e3), d = Math.floor(s / 86400), z = (n) => String(n).padStart(2, "0");
  const time = `${z(Math.floor(s % 86400 / 3600))}:${z(Math.floor(s % 3600 / 60))}:${z(s % 60)}`;
  return d ? t("tour.timerDays", { d, time }) : time;
};
const tcd = (ms, bare) => ms ? `<span class="tcd"${bare ? " data-bare=\"1\"" : ""} data-end="${ms}">${ms > Date.now() ? (bare ? tcdBare(ms - Date.now()) : countdown(ms - Date.now())) : "0"}</span>` : "";
setInterval(() => document.querySelectorAll(".tcd").forEach((el) => {
  const left = +el.dataset.end - Date.now();
  el.textContent = left > 0 ? (el.dataset.bare ? tcdBare(left) : countdown(left)) : "0";
}), 1e3);
// Players by BattleTag from the site: a field with suggestions among the registered; onPick gets the tag.
function tourPicker(host, { taken = () => [], onPick }) {
  host.innerHTML = `<div class="tpick"><input type="text" class="tpickin" autocomplete="off" maxlength="40" placeholder="${esc(t("tour.u_search"))}"><ul class="tpicklist" hidden></ul></div>`;
  const input = host.querySelector("input"), list = host.querySelector("ul"), BT = /^[^\s\x00-\x1f\x7f#]{1,32}#\d{3,12}$/u;
  typeof REG_OK !== "undefined" && !REG_OK && loadRegistered();
  const pick = (bt) => (input.value = "", list.hidden = !0, onPick(bt)), draw = () => {
    const q = input.value.trim().toLowerCase(), have = new Set(taken().map((x) => x.toLowerCase()));
    const hits = q ? [...REG.values()].filter((u) => u.bt.toLowerCase().includes(q) && !have.has(u.bt.toLowerCase())).slice(0, 8) : [];
    list.innerHTML = hits.map((u) => `<li><button type="button" data-bt="${esc(u.bt)}">${tdot(u.bt)}${esc(u.bt.split("#")[0])}<span class="muted small">#${esc(u.bt.split("#")[1] || "")}</span></button></li>`).join(""), list.hidden = !hits.length;
  };
  input.oninput = draw, input.onfocus = draw;
  input.onkeydown = (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const v = input.value.trim(), hit = [...REG.values()].find((u) => u.bt.toLowerCase() === v.toLowerCase());
    hit ? pick(hit.bt) : BT.test(v) || v && typeof isAdmin === "function" && isAdmin() && /^[^\s#]{1,32}$/u.test(v) ? pick(v) : list.querySelector("button") && pick(list.querySelector("button").dataset.bt);
  };
  list.onclick = (e) => {
    const b = e.target.closest("[data-bt]");
    b && pick(b.dataset.bt);
  };
  document.addEventListener("click", (e) => host.contains(e.target) || (list.hidden = !0));
}
