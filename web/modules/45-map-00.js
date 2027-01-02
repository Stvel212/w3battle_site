// The Map page (/map, /map/<version>): the map's changelogs by version, section by
// section (global changes, bug fixes, a block per race), and the map's files. Admins
// write the changelogs in the admin panel (/admin/map).
const MP = { data: null, filter: "", open: new Set() };
// "races" holds a block per race ("## Race", inside it "### Bug Fixes", "### Balance
// Changes", "### Heroes"); buffs, nerfs, reworks and other are older versions' sections.
const MP_SECTIONS = [["global", "🌐"], ["fixes", "🛠️"], ["races", "🏰"], ["buffs", "⬆️"], ["nerfs", "⬇️"], ["reworks", "🔄"], ["other", "📝"], ["tech", "🧰"]];
const MP_LEGACY = ["buffs", "nerfs", "reworks", "other"];
// A race heading's name without a leading emoji (:Murloc: or a server emoji), and the emoji by the race's name.
const mpRaceName = (h) => String(h || "").replace(/\*\*/g, "").trim().replace(/^(?:<a?:\w{2,32}:\d{5,25}>|:\w{2,32}:)\s*/, "").trim(), mpRaceEmo = (r) => { const n = String(r || "").replace(/[^A-Za-z0-9]/g, ""); return n && !/^ultimates?$/i.test(n) ?`:${n}: ` : ""; };
// The race icons the site holds (web/img/<Name>.png, the names of the community's emojis): shown in place of the emoji.
const MP_RACE_ICO = ["Arakkoa", "BloodElf", "Demon", "Draconid", "Dwarf", "FelOrc", "Gnoll", "Goblin", "Human", "KulTiras", "Murloc", "Naga", "NightElf", "Orc", "Pandaren", "Rogue", "Satyr", "Tauren", "Troll", "Undead", "Venthyr", "Vulpera"];
// The Scourge (Undead until 1.6) keeps the picture of the Undead, as in Discord (src/web-map-emoji.js).
const mpRaceImg = (name) => name === "Scourge" || MP_RACE_ICO.includes(name) ? `<img class="mpdc-emo" alt=":${name}:" title=":${name}:" src="__SITE_ASSETS__/img/${name === "Scourge" ? "Undead" : name}.png">` : "";
// The races section's blocks, [race, text] in order (src/web-map-discord.js reads it alike).
function mpRaceBlocks(text) {
  const out = [];
  let cur = null;
  for (const line of String(text || "").replace(/\r\n?/g, "\n").split("\n")) {
    const h = /^#{1,2}\s+(.+)$/.exec(line);
    if (h) {
      const race = mpRaceName(h[1]);
      cur = out.find((b) => b[0] === race) || (out.push([race, []]), out[out.length - 1]);
      continue;
    }
    cur || (cur = ["", []], out.push(cur));
    (line.trim() || cur[1].length) && cur[1].push(line);
  }
  return out.map(([r, ls]) => [r, ls.join("\n").trim()]).filter(([, s]) => s);
}
// The emoji of a heading: the server emoji given for the race, none for "-", else the race's name (:Murloc:).
const mpHeadEmo = (r, emojis) => { const own = (emojis && emojis[r]) || ""; return own === "-" ? "" : /^<a?:\w{2,32}:\d{5,25}>$/.test(own) ? own + " " : mpRaceEmo(r); };
const mpRacesText = (blocks, emojis) => blocks.filter(([r, s]) => r.trim() && s.trim()).map(([r, s]) => `## ${mpHeadEmo(r.trim(), emojis)}**${r.trim()}**\n\n${s.trim()}`).join("\n\n");
// The technical list (from the map's git history) stays on the site: Discord gets the rest.
const MP_DC = MP_SECTIONS.filter(([k]) => k !== "tech");
// The map's files on the site, one per platform.
const MP_PLATFORMS = [["w3c", "W3Champions"], ["bnet", "Battle.net"], ["bot", "Bot (Deadnoobs)"]];
const mpMb = (n) => t("mp.mb", { n: (n / 1048576).toFixed(n < 10485760 ? 1 : 0) });
const mpHasFiles = (c) => !!(c.files && MP_PLATFORMS.some(([k]) => c.files[k]));
// Download buttons: the files of the version, else the post that carries it.
function mpDlButtons(c, cls, withVersion) {
  const files = MP_PLATFORMS.filter(([k]) => c.files && c.files[k]);
  return files.map(([k, label]) => `<a class="${cls}" href="${esc(c.files[k].url)}" download title="${esc(c.files[k].name)}">⬇ ${withVersion ? t("mp.dlFor", { v: esc(c.version), p: label }) : label}<span class="mpsz">${mpMb(c.files[k].size)}</span></a>`).join("")
    + (c.download ? `<a class="btn ghost2${cls.includes("small") ? " small" : ""}" href="${esc(c.download)}" target="_blank" rel="noopener nofollow">${files.length ? t("mp.post") : "⬇ " + (withVersion ? t("mp.downloadV", { v: esc(c.version) }) : t("mp.download"))}</a>` : "");
}
const mpSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/></svg>';
const MPERR = (e) => t("mp.err." + e) !== "mp.err." + e ? t("mp.err." + e) : t("tl.err.other");
async function MPAPI(pathq, body) {
  const r = await fetch("/map/" + pathq, body ? { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) } : { headers: { Accept: "application/json" }, cache: "no-store" });
  let j = null;
  try {
    j = await r.json();
  } catch {
  }
  if (!r.ok || !j) {
    const err = new Error(j && j.error || "other");
    throw err.status = r.status, err;
  }
  return j;
}
async function mpLoad(force) {
  return (!MP.data || force) && (MP.data = await MPAPI("changelogs")), MP.data;
}
const mpSecLabel = (k, l) => ((I18N[l] || I18N.en).mp || I18N.en.mp).sec[k];
const mpDay = (ms) => new Date(ms).toLocaleDateString(loc(), { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const mpSlug = (v) => encodeURIComponent(v.replace(/ /g, "_"));
const mpFind = (list, slug) => list.find((c) => c.version.replace(/ /g, "_").toLowerCase() === String(slug || "").replace(/ /g, "_").toLowerCase());

// Markdown as Discord writes it, made safe: the text is escaped first, then headings
// (#, ##, ###, -# for small text), lists nested by indent, quotes, code blocks, and
// inline bold, italics, underline, strike, spoilers, code and https links.
function mdInline(s) {
  const code = [];
  s = esc(s).replace(/`([^`\n]+)`/g, (_, c) => (code.push(c), `\u0000${code.length - 1}\u0000`));
  s = s.replace(/\[([^\]\n]+)\]\((https:\/\/[^\s)]+)\)/g, (_, a, u) => `<a href="${u}" target="_blank" rel="noopener nofollow">${a}</a>`)
    .replace(/(^|[\s(])(https:\/\/[^\s<]+[^\s<.,;:!?)])/g, (_, p, u) => `${p}<a href="${u}" target="_blank" rel="noopener nofollow">${u}</a>`)
    .replace(/\*\*\*(.+?)\*\*\*/g, "<b><i>$1</i></b>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/__(.+?)__/g, "<u>$1</u>")
    .replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>").replace(/(^|[^\w])_(?!\s)(.+?)_(?!\w)/g, "$1<i>$2</i>")
    .replace(/~~(.+?)~~/g, "<s>$1</s>").replace(/\|\|(.+?)\|\|/g, '<span class="mdspoil" tabindex="0">$1</span>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${code[+i]}</code>`);
}
function mdHtml(src) {
  const lines = String(src || "").replace(/\r\n?/g, "\n").split("\n"), out = [];
  let para = [], lists = [], quote = [];
  const flushPara = () => para.length && (out.push(`<p>${para.map(mdInline).join("<br>")}</p>`), para = []);
  const flushLists = (to = 0) => {
    for (; lists.length > to; ) out.push(`</li></${lists.pop().tag}>`);
  };
  const flushQuote = () => quote.length && (out.push(`<blockquote>${mdHtml(quote.join("\n"))}</blockquote>`), quote = []);
  const flush = () => (flushPara(), flushLists(), flushQuote());
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^\s*```/.test(line)) {
      flush();
      const body = [];
      for (i++; i < lines.length && !/^\s*```/.test(lines[i]); i++) body.push(lines[i]);
      out.push(`<pre><code>${esc(body.join("\n"))}</code></pre>`);
      continue;
    }
    const q = /^>\s?(.*)$/.exec(line);
    if (q) {
      flushPara(), flushLists(), quote.push(q[1]);
      continue;
    }
    flushQuote();
    const h = /^(#{1,3})\s+(.+)$/.exec(line), sub = /^-#\s+(.+)$/.exec(line), li = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/.exec(line);
    if (h) {
      flush(), out.push(`<h${h[1].length + 2} class="mdh">${mdInline(h[2])}</h${h[1].length + 2}>`);
    } else if (sub) {
      flush(), out.push(`<p class="mdsub">${mdInline(sub[1])}</p>`);
    } else if (li) {
      flushPara();
      const indent = li[1].replace(/\t/g, "  ").length, tag = /\d/.test(li[2]) ? "ol" : "ul";
      for (; lists.length && indent < lists[lists.length - 1].indent; ) out.push(`</li></${lists.pop().tag}>`);
      let top = lists[lists.length - 1];
      top && indent === top.indent && top.tag !== tag && (out.push(`</li></${lists.pop().tag}>`), top = lists[lists.length - 1]);
      if (!top || indent > top.indent) lists.push({ indent, tag }), out.push(`<${tag}><li>`);
      else out.push("</li><li>");
      out.push(mdInline(li[3]));
    } else if (!line.trim()) {
      flushPara(), lists.length && i + 1 < lines.length && /^\s*([-*+]|\d+[.)])\s/.test(lines[i + 1]) || flushLists();
    } else if (lists.length && /^\s+\S/.test(line)) {
      out.push("<br>" + mdInline(line.trim()));
    } else flushLists(), para.push(line);
  }
  return flush(), out.join("");
}

// One version's changelog: its sections, those the filter leaves. On the page a card
// opens and closes (`open` given); in the editor's preview it is always open.
function mpCard(c, open) {
  const secs = MP_SECTIONS.filter(([k]) => c.sections[k] && (!MP.filter || MP.filter === k));
  return `<article class="panel mpcard" id="mp-${esc(c.version.replace(/ /g, "_"))}">
    <header class="mpcard-h"><div><h2><a href="/map/${mpSlug(c.version)}">${esc(c.version)}</a>${c.title ? ` <span class="mpttl">${esc(c.title)}</span>` : ""}${c.published ? "" : ` <span class="pill mpdraft">${t("mp.draft")}</span>`}</h2>
      <p class="muted small">${mpDay(c.released)}</p></div>
      <div class="mpacts">${mpDlButtons(c, "btn ghost2 small mpfile", !1)}
      ${open != null ? `<button type="button" class="btn ghost2 small" data-tog="${c.id}" aria-expanded="${open}">${t(open ? "mp.hide" : "mp.show")}</button>` : ""}
      ${MP.data && MP.data.canEdit && c.id ? `<a class="btn ghost2 small" href="/admin/map/${c.id}">${t("tl.edit")}</a>` : ""}</div></header>
    <div class="mpbody"${open === !1 ? " hidden" : ""}>${secs.length ? secs.map(([k, e]) => k === "races" ? mpRaceBlocks(c.sections.races).map(([race, s]) => `<section class="mpsec mps-races"><h3>${race ? (mpRaceImg(race.replace(/[^A-Za-z0-9]/g, "")) && mpRaceImg(race.replace(/[^A-Za-z0-9]/g, "")) + " ") + esc(race) : t("mp.sec.races")}</h3><div class="md">${mdHtml(s)}</div></section>`).join("")
      : k === "tech" && MP.filter !== "tech" ? `<details class="mpsec mps-tech"><summary><h3><span aria-hidden="true">${e}</span> ${t("mp.sec.tech")}</h3></summary><div class="md">${mdHtml(c.sections[k])}</div></details>`
      : `<section class="mpsec mps-${k}"><h3><span aria-hidden="true">${e}</span> ${t("mp.sec." + k)}</h3><div class="md">${mdHtml(c.sections[k])}</div></section>`).join("") : `<p class="muted">${t("mp.noneInFilter")}</p>`}</div>
  </article>`;
}
pages.map = async function(slug) {
  app.innerHTML = `<div class="wrap"><main class="page mppage"><div id="mpv">${loadingBox()}</div></main></div>`;
  const at = curPath(), here = () => route.current === "map" && curPath() === at;
  let d;
  try {
    d = await mpLoad(!0);
  } catch {
    here() && ($("#mpv").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  const list = d.changelogs, live = list.filter((c) => c.published), latest = live[0], dl = live.find((c) => mpHasFiles(c) || c.download);
  const one = slug ? mpFind(list, slug) : null;
  one && (document.title = `${one.version} — ${t("nav.map")} — W3Battle`);
  MP.open = new Set(one ? [one.id] : list.slice(0, 1).map((c) => c.id));
  const used = MP_SECTIONS.filter(([k]) => list.some((c) => c.sections[k]));
  const draw = () => {
    const shown = one ? [one] : list;
    $("#mpv").innerHTML = `<section class="panel mphero">
        <div class="mphero-t"><span class="eyebrow">${mpSvg}${t("mp.eyebrow")}</span><h1>${t("mp.title")}</h1>
          <p class="muted">${latest ? t("mp.latest", { v: `<b>${esc(latest.version)}</b>`, d: mpDay(latest.released) }) : t("mp.noneYet")}</p></div>
        <div class="mphero-a">${dl ? mpDlButtons(dl, "btn primary mpdl", !0) : ""}
          <a class="btn ghost2" href="${DISCORD_URL}" target="_blank" rel="noopener">${t("mp.discord")}</a>
          ${d.canEdit ? `<a class="btn ghost2" href="/admin/map/new">+ ${t("mp.new")}</a>` : ""}</div>
        <p class="muted small mphint">${t(dl && mpHasFiles(dl) ? "mp.hintFiles" : "mp.hint")}</p></section>
      ${slug && !one ? `<div class="panel empty">${t("mp.notFound")}</div>` : ""}
      ${one ? `<a href="/map" class="back">${t("mp.all")}</a>` : ""}
      ${list.length ? `<div class="mpbar">${!one && list.length > 1 ? `<label class="tf mpjump"><span>${t("mp.version")}</span><select id="mpjump"><option value="">—</option>${list.map((c) => `<option value="${esc(c.version)}">${esc(c.version)}</option>`).join("")}</select></label>` : ""}
        <div class="mpchips" role="group" aria-label="${t("mp.filter")}">${[["", "✳️"], ...used].map(([k, e]) => `<button type="button" class="mpchip${k ? " mps-" + k : ""}" data-f="${k}" aria-pressed="${MP.filter === k}">${e} ${k ? t("mp.sec." + k) : t("mp.allSec")}</button>`).join("")}</div></div>` : ""}
      <div class="mplist">${shown.map((c) => mpCard(c, MP.open.has(c.id))).join("") || (slug ? "" : `<div class="panel empty">${t("mp.noneYet")}</div>`)}</div>`;
    $("#mpv").querySelectorAll("[data-f]").forEach((b) => b.onclick = () => (MP.filter = b.dataset.f, draw()));
    $("#mpv").querySelectorAll("[data-tog]").forEach((b) => b.onclick = () => {
      const id = +b.dataset.tog, on = !MP.open.has(id);
      on ? MP.open.add(id) : MP.open.delete(id), b.setAttribute("aria-expanded", String(on)), b.textContent = t(on ? "mp.hide" : "mp.show");
      b.closest(".mpcard").querySelector(".mpbody").hidden = !on;
    });
    const j = $("#mpjump");
    j && (j.onchange = () => {
      const el = j.value && document.getElementById("mp-" + j.value.replace(/ /g, "_")), tog = el && el.querySelector("[data-tog][aria-expanded=false]");
      tog && tog.click();
      el && el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };
  draw();
};
