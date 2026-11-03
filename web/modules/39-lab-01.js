// Changelogs between Reborn versions, laid out like the race pages: for each race the
// command cards hold only what changed, an icon split in halves when its picture
// changed too, and the tooltip puts the old and new text side by side. The data is
// the Survival Chaos wiki's (tools/kb-versions.mjs): /lab/changelog/<from>-<to>.
const CL_STATS = ["hp", "atk", "def", "cost", "bounty"];
function clTip(before, after) {
  const head = kbName(after || before), was = before && kbName(before), side = (o, k) => o ? `<div><div class="cllbl">${t("lab.cl." + k)}</div>${o.description ? `<div class="w3txt">${fmtW3(o.description)}</div>` : ""}</div>` : "";
  const fmt = (v) => Array.isArray(v) ? v.join(" / ") : v;
  const stats = CL_STATS.filter((k) => before && after && after[k] != null && JSON.stringify(before[k]) !== JSON.stringify(after[k]))
    .map((k) => `<li>${t("kb.s." + k)}: <span class="cl-removed">${esc(fmt(before[k]))}</span> → <span class="cl-added">${esc(fmt(after[k]))}</span></li>`).join("");
  return `<b>${esc(head)}</b>${was && was !== head ? ` <span class="muted">(${t("lab.cl.was")} ${esc(was)})</span>` : ""}
    ${stats ? `<ul class="clstats">${stats}</ul>` : ""}<div class="clcols">${side(before, "before")}${side(after, "after")}</div>`;
}
// One change: ["change"|"replace", before, after]. The icon shows both pictures when they differ.
function clIco(p, change, hotkey) {
  const [, before, after] = change, o = after || before;
  if (!o || !o.id) return "";
  const n = LAB.tips.push(clTip(before, after)) - 1, hk = String(hotkey ?? o.hotkey ?? "").replace(/<[^>]*>/g, "").trim().toUpperCase();
  const a = before && p.icons[before.iconId], b = after && p.icons[after.iconId], same = !a || !b || a.join() === b.join();
  const pic = same ? kbIcon(p, (after || before).iconId, 40, kbName(o)) : `<span class="clsplit">${kbIcon(p, before.iconId, 40, kbName(o))}${kbIcon(p, after.iconId, 40, kbName(o))}</span>`;
  return `<button type="button" class="labico" data-tip="${n}" data-id="${esc(o.id)}"${hk ? ` data-hk="${esc(hk)}"` : ""} aria-label="${esc(kbName(o))}">${pic}</button>`;
}
// A changelog's name: "<from>-<to>", "_" for a space in a version.
const clName = (c) => c.replace("-", " → ").replace(/_/g, " ");
const clList = (v) => !v ? [] : typeof v[0] === "string" ? [v] : Array.isArray(v) ? v : Object.entries(v).map(([k, c]) => Object.assign(c, { role: k }));
function clRace(p, key, r, code) {
  const unitKeys = { melee: "A", range: "S", mage: "D", siege: "F", air: "E", catapult: "R" }, ico = (c) => clIco(p, c);
  const desc = r.description ? `<div class="clcols cldesc"><div><div class="cllbl">${t("lab.cl.before")}</div><div class="w3txt">${fmtW3(r.description[1])}</div></div>
    <div><div class="cllbl">${t("lab.cl.after")}</div><div class="w3txt">${fmtW3(r.description[2])}</div></div></div>` : "";
  const panels = [
    labPanel(t("kb.tab.fort"), "", [[t("kb.h.auras"), clList(r.auras).map(ico)],
      [t("kb.h.upgrades"), [...clList(r.magic).map(ico), ...clList(r.upgrades).map(ico)]], [t("kb.h.skills"), [...clList(r.t1spell), ...clList(r.t2spell)].map(ico)]]),
    labPanel(t("kb.tab.towers"), "", [["", clList(r.towerUpgrades).map(ico)]]),
    labPanel(t("kb.tab.bonuses"), "", [["", clList(r.bonuses).map(ico)]]),
    labPanel(t("lab.barracks"), "", [[t("kb.h.units"), clList(r.units).map((c) => clIco(p, c, unitKeys[c.role]))], [t("kb.h.heroes"), clList(r.heroes).map(ico)]])
  ].join("");
  return `<section class="clrace" id="cl-${esc(key)}"><h2 class="labcard clhead">${code ? icon(code, 40) : ""}<span>${esc(r.name || key)}</span></h2>
    ${desc ? `<div class="labcard">${desc}</div>` : ""}<div class="labpanels clpanels">${panels}</div></section>`;
}
async function labChangelog(name) {
  const vers = await kbFetch("versions").catch(() => ({ changelogs: [] })), list = vers.changelogs || [];
  name = list.includes(name) ? name : list[0];
  const path = "/lab/changelog/" + (name || "");
  curPath() !== path && history.replaceState(history.state, "", path + location.search);
  const at = curPath(), here = () => route.current === "lab" && curPath() === at;
  app.innerHTML = `<div class="lab"><div class="wrap"><main class="page">
    <p class="labnote">${t("lab.note")} · <a href="/lab/race/">${t("nav.races")}</a> · <a href="/lab/stats">${t("nav.stats")}</a> · <a href="/lab/misc">${t("lab.misc")}</a> · <a href="/lab/artifacts">${t("kb.sec.artifacts")}</a></p>
    <section class="labcard"><h1 class="labh big">${t("lab.changelog")}</h1>
      <p class="clver">${name ? esc(clName(name)) : "—"}</p>
      <label class="lablbl" for="labcl">${t("lab.cl.compare")}</label> <select id="labcl">${list.map((c) => `<option value="${esc(c)}"${c === name ? " selected" : ""}>${esc(clName(c))}</option>`).join("")}</select>
      <p class="note">${t("lab.cl.note")}</p><nav class="clnav" id="clnav"></nav></section>
    <div id="clbody">${name ? loadingBox() : `<div class="panel empty">—</div>`}</div></main></div><div id="labtip" class="labtip cltip" role="tooltip" hidden></div></div>`;
  $("#labcl").onchange = (e) => {
    history.pushState(null, "", "/lab/changelog/" + e.target.value + location.search), dispatchEvent(new Event("w3l:route"));
  };
  if (!name) return;
  let d, idx;
  try {
    d = await kbFetch(name, "changelog"), idx = await kbFetch("index", d.to).catch(() => ({ races: {} }));
  } catch {
    here() && ($("#clbody").innerHTML = errorBox());
    return;
  }
  if (!here()) return;
  // The changelog sprite sits in changelog/img/<name>.webp next to its data (kbFetch set the base).
  const p = { ...d, key: name }, codeOf = {};
  Object.entries(idx.races || {}).forEach(([c, k]) => codeOf[k] = c);
  LAB.tips = [];
  const races = Object.entries(d.changes || {}).filter(([, r]) => Object.keys(r).some((k) => k !== "name"));
  const ult = clList(d.ultimates && d.ultimates.pickers);
  $("#clnav").innerHTML = races.map(([k, r]) => `<a href="#cl-${esc(k)}">${codeOf[k] ? icon(codeOf[k], 24) : ""}${esc(r.name || k)}</a>`).join("") + (ult.length ? `<a href="#cl-ultimates">${t("lab.cl.ult")}</a>` : "");
  $("#clbody").innerHTML = races.map(([k, r]) => clRace(p, k, r, codeOf[k])).join("") +
    (ult.length ? `<section class="clrace" id="cl-ultimates"><h2 class="labcard clhead"><span>${t("lab.cl.ult")}</span></h2><div class="labpanels clpanels">${labPanel(t("lab.cl.ult"), "", [["", ult.map((c) => clIco(p, c))]])}</div></section>` : "") ||
    `<div class="panel empty">${t("lab.cl.none")}</div>`;
  $("#clnav").querySelectorAll("a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), $(a.getAttribute("href")).scrollIntoView({ behavior: "smooth", block: "start" });
  });
  labTipWire($("#clbody"));
}
