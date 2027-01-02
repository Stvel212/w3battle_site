// The admin tab of the Map page (/admin/map, /admin/map/<id>, /admin/map/new): the
// changelogs with their state, and the editor: a version's sections as Markdown, a
// preview, a draft from what the knowledge base saw change between two map versions,
// Markdown to paste in (sections found by their headings), and the text for Discord
// split into messages of 2000 characters (4000 with Nitro).
const MP_LIMITS = [2000, 4000];
// The map's races, offered when a block is added (any other name works too).
const MP_RACE_NAMES = ["Arakkoa", "Blood Elf", "Demon", "Draconid", "Dwarf", "Fel Orc", "Gnoll", "Gnome", "Goblin", "Human", "Kul Tiras", "Murloc", "Naga",
  "Night Elf", "Orc", "Pandaren", "Rogue", "Satyr", "Scourge", "Tauren", "Troll", "Undead", "Venthyr", "Vulpera", "Item Merchant", "Items", "Ultimates"];

// The races a changelog names (### Race headings), for their emoji fields; the server
// (src/web-map-discord.js) lays the Discord messages out by them.
const MP_EMOJI = /^<a?:\w{2,32}:\d{5,25}>$/;
function mpRaces(c) {
  const races = new Map();
  for (const [key] of MP_DC.filter(([k]) => k !== "races")) {
    let race = "";
    for (const line of String(c.sections[key] || "").split("\n")) {
      const h = /^#{1,3}\s+(.+)$/.exec(line);
      if (h) {
        race = mpRaceName(h[1]);
        continue;
      }
      const kinds = races.get(race) || races.set(race, new Map()).get(race), ls = kinds.get(key) || kinds.set(key, []).get(key);
      (line.trim() || ls.length) && ls.push(line);
    }
  }
  for (const [race] of mpRaceBlocks(c.sections.races)) races.has(race) || races.set(race, new Map());
  return races;
}
// A message's text as Discord shows it: Markdown, server emojis as pictures, the
// role's mention as a pill, <https://…> as a link.
function mpDcText(s, role) {
  const emo = [];
  s = String(s || "").replace(/<(a?):(\w{2,32}):(\d{5,25})>/g, (_, a, n, id) => (emo.push([n, id, a]), `\u0002${emo.length - 1}\u0002`))
    .replace(/<@&(\d{5,25})>/g, "\u0003").replace(/<(https:\/\/[^\s>]+)>/g, "$1");
  return mdHtml(s).replace(/\u0002(\d+)\u0002/g, (_, i) => {
    const [n, id, a] = emo[+i];
    return `<img class="mpdc-emo" alt=":${esc(n)}:" title=":${esc(n)}:" src="https://cdn.discordapp.com/emojis/${id}.${a ? "gif" : "webp"}?size=48">`;
  }).replace(/:([A-Za-z0-9]{2,32}):/g, (m, n) => mpRaceImg(n) || m).replace(/\u0003/g, `<span class="mpdc-role">@${esc(role || "role")}</span>`);
}
// The text of a message to paste by hand: an embed's title and text as Markdown.
const mpDcPlain = (m) => [m.content || "", ...(m.embeds || []).map((e) => `## ${e.emoji || ""}${e.title}\n${e.description}`)].filter(Boolean).join("\n\n");
const mpDcSize = (m) => (m.content || "").length + (m.embeds || []).reduce((n, e) => n + e.title.length + e.description.length, 0);
function mpDcMsg(m, i, n, limit, role) {
  const size = mpDcSize(m), over = (m.content || "").length > limit;
  return `<div class="mppart"><div class="mppart-h"><b>${t("mp.adm.part", { i: i + 1, n })}</b>
      <span class="${over ? "mgerr" : "muted"} small">${m.embeds && m.embeds.length ? t("mp.adm.embeds", { n: m.embeds.length, c: size }) : `${size} / ${limit}`}</span>
      <button type="button" class="btn ghost2 small" data-copy="${i}">${t("mp.adm.copy")}</button></div>
    <div class="mpdc-msg"><div class="mpdc-av" aria-hidden="true">W3</div><div class="mpdc-b"><div class="mpdc-n"><b>W3Battle</b> <span class="mpdc-bot">${t("mp.adm.app")}</span></div>
      ${m.content ? `<div class="md mpdc-t">${mpDcText(m.content, role)}</div>` : ""}
      ${(m.embeds || []).map((e) => `<div class="mpdc-emb" style="--c:#${e.color.toString(16).padStart(6, "0")}"><b>${e.emoji ? mpRaceImg(e.race.replace(/[^A-Za-z0-9]/g, "")) : ""}${esc(e.title)}</b><div class="md">${mpDcText(e.description, role)}</div></div>`).join("")}</div></div></div>`;
}

// Pasted Markdown (the repository's PATCHNOTES_*.md, say) into the sections: a
// second-level heading that names no section is a race, what follows it (its own
// "### Bug Fixes", "### Heroes" and the like) its block; "## General Bug Fixes" and
// the like go to their sections. The older layout, races under a section ("## Buffs",
// "### Human"), goes to the race's block under the section's name. A first-level
// heading with a version number gives the version.
const MP_HEADS = { tech: /техни|technical/i, fixes: /фикс|исправ|баг|bug|fix/i, buffs: /баф|buff|усил/i, nerfs: /нерф|nerf|ослаб/i,
  reworks: /ревор|перераб|rework|redesign/i, balance: /баланс|balance/i, global: /глобал|общ|global|general|system|систем/i, other: /проч|друг|other|misc/i };
function mpImport(md) {
  const r = { sections: {} }, buf = {}, races = [];
  let sec = "global", race = null, under = "", gap = !1;
  const block = (name) => races.find((b) => b[0] === name) || (races.push([name, []]), races[races.length - 1]);
  const push = (line) => {
    const ls = race ? race[1] : buf[sec] || (buf[sec] = []);
    // A category's heading goes in before its first line in the block.
    race && race.want && race.cat !== race.want && (ls.length && ls.push(""), ls.push(`### ${race.want}`, ""), race.cat = race.want);
    gap && ls.length && ls[ls.length - 1] !== "" && ls.push("");
    ls.push(line), gap = !1;
  };
  for (const raw of String(md || "").replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.replace(/\s+$/, ""), h = /^(#{1,4})\s+(.*?)\s*#*$/.exec(line);
    if (!h) {
      line.trim() ? push(line) : gap = !0;
      continue;
    }
    const text = h[2].replace(/[*_~`]/g, "").trim(), level = h[1].length;
    const k = Object.keys(MP_HEADS).find((x) => MP_HEADS[x].test(text)), v = /(\d+\.\d+[a-z]?)(?:[ _]*(fix)\s*(\d+))?/i.exec(text);
    gap = !1;
    if (level === 1) {
      v && !r.version && (r.version = v[1] + (v[2] ? " fix" + v[3] : ""));
      continue;
    }
    if (level === 2) {
      k ? (sec = k === "balance" ? "global" : k, race = null) : (race = block(mpRaceName(text)), race.want = "", under = "");
      continue;
    }
    // A race's own category; a section with no race; a race under a section.
    if (race && !under) race.want = text;
    else if (k) sec = k === "balance" ? "global" : k, race = null, under = "";
    else if (sec !== "global" && sec !== "tech") race = block(mpRaceName(text)), under = sec, race.want = t("mp.sec." + sec);
    else push(`**${text}**`);
  }
  for (const [k, ls] of Object.entries(buf)) {
    const text = ls.join("\n").trim();
    text && (r.sections[k] = text);
  }
  const text = mpRacesText(races.map(([n, ls]) => [n, ls.join("\n")]));
  text && (r.sections.races = text);
  return r;
}

// A draft from the knowledge base's comparison of two versions, by race: heroes'
// changes under "Heroes", the rest (bonuses, upgrades, units) under "Balance Changes":
// what was added or removed, the stats that changed, the descriptions' changed words.
const MP_GROUPS = [["auras", "Aura"], ["magic", "Upgrade"], ["upgrades", "Upgrade"], ["t1spell", "Spell"], ["t2spell", "Spell"],
  ["towerUpgrades", "Tower"], ["bonuses", "Bonus"], ["units", "Unit"], ["heroes", "Hero"]];
const mpText = (html) => {
  const d = document.createElement("div");
  return d.innerHTML = String(html || "").replace(/<br\s*\/?>/gi, " "), d.textContent.replace(/\s+/g, " ").trim();
};
const mpShow = (v) => Array.isArray(v) ? v.join("/") : String(v);
async function mpFromKb(name) {
  const d = await kbFetch(name, "changelog"), out = new Map(), add = (race, cat, line) => {
    // An object listed in two groups (an upgrade among magic and upgrades) shows once.
    const cats = out.get(race) || out.set(race, { balance: [], heroes: [] }).get(race);
    cats[cat].includes(line) || cats[cat].push(line);
  };
  const stats = { hp: "HP", atk: "Damage", def: "Armor", cost: "Cost", bounty: "Bounty" };
  const differs = (a, b, s) => a[s] != null && b[s] != null && JSON.stringify(a[s]) !== JSON.stringify(b[s]);
  for (const [key, r] of Object.entries(d.changes || {})) {
    const race = r.name || key;
    for (const [g, label] of MP_GROUPS) for (const [kind, before, after] of clList(r[g])) {
      const o = after || before, cat = g === "heroes" ? "heroes" : "balance";
      if (!o) continue;
      const name = `[${label}] **${kbName(o)}**`;
      if (!before || !after) {
        add(race, cat, `- **${t(before ? "mp.kb.removed" : "mp.kb.added")}:** ${name}`);
        continue;
      }
      const ch = Object.entries(stats).filter(([s]) => differs(before, after, s)).map(([s, n]) => `${n} ${mpShow(before[s])} -> ${mpShow(after[s])}`);
      ch.length && add(race, cat, `- ${name}: ${ch.join("; ")}`);
      const was = [...String(before.description || "").matchAll(/<span class="diff removed">(.*?)<\/span>/g)].map((m) => mpText(m[1])).filter(Boolean);
      const now = [...String(after.description || "").matchAll(/<span class="diff added">(.*?)<\/span>/g)].map((m) => mpText(m[1])).filter(Boolean);
      // A few changed words are shown old -> new; a description written anew, as it is now.
      const whole = mpText(after.description);
      was.length + now.length > 4 ? add(race, cat, `- ${name}: ${t("mp.kb.newText")} ${whole.length > 300 ? whole.slice(0, 299) + "…" : whole}`)
        : (was.length || now.length) && add(race, cat, `- ${name}: ${was.length ? `~~${was.join(" … ")}~~ ` : ""}${now.length ? `-> ${now.join(" … ")}` : ""}`.trim());
      kind === "replace" && kbName(before) !== kbName(after) && add(race, cat, `- ${name}: ${t("mp.kb.replaces", { n: kbName(before) })}`);
    }
  }
  // The races section stops short of what the site keeps, saying how many lines did not fit.
  const blocks = [], cut = {};
  let size = 0, left = 0;
  for (const [race, cats] of out) {
    const ls = [];
    for (const k of ["balance", "heroes"]) {
      const take = cats[k].filter((l) => (size + l.length + 1 < 54000 ? (size += l.length + 1, !0) : (left++, !1)));
      take.length && ls.push(...(ls.length ? [""] : []), `### ${t("mp.cat." + k)}`, "", ...take);
    }
    ls.length && blocks.push([race, ls.join("\n")]);
  }
  left && (cut.races = left, blocks.push([t("mp.sec.other"), t("mp.kb.more", { n: left })]));
  const races = mpRacesText(blocks);
  return { from: d.from, to: d.to, sections: races ? { races } : {}, cut };
}

async function adMap(box) {
  if (!AUTH.user || (ROLE_RANK[AUTH.user.role] || 0) < 2) {
    box.innerHTML = `<div class="panel empty">${t("adm.noAccess")}</div>`;
    return;
  }
  const d = await mpLoad(!0);
  if (AD.sub) return adMapEdit(box, AD.sub === "new" ? null : d.changelogs.find((c) => String(c.id) === AD.sub));
  box.innerHTML = `<div class="sec-h"><h2>${t("mp.adm.title")}</h2><a class="btn primary" href="/admin/map/new">+ ${t("mp.new")}</a></div>
    <p class="muted small">${t("mp.adm.hint")}</p><div id="host-bot-panel"></div>`;
  // Fill the upper panel before showing the rows below it, so a slow response cannot move them.
  await adHostBot(box.querySelector('#host-bot-panel'));
  box.insertAdjacentHTML('beforeend', `${d.changelogs.length ? `<div class="tablewrap"><table class="mgt"><thead><tr><th>${t("mp.version")}</th><th>${t("mp.date")}</th><th>${t("mp.state")}</th><th>${t("mp.adm.sections")}</th><th></th></tr></thead><tbody>
      ${d.changelogs.map((c) => `<tr><td><b>${esc(c.version)}</b>${c.title ? ` <span class="muted">${esc(c.title)}</span>` : ""}</td><td class="nowrap">${mpDay(c.released)}</td>
        <td>${c.published ? `<span class="pill mppub">${t("mp.published")}</span>` : `<span class="pill mpdraft">${t("mp.draft")}</span>`}</td>
        <td>${MP_SECTIONS.filter(([k]) => c.sections[k]).map(([k, e]) => `<span title="${esc(t("mp.sec." + k))}">${e}</span>`).join(" ")}</td>
        <td class="nowrap"><a class="btn ghost2 small" href="/admin/map/${c.id}">${t("tl.edit")}</a> <a class="btn ghost2 small" href="/map/${mpSlug(c.version)}">${t("mp.adm.open")}</a></td></tr>`).join("")}
    </tbody></table></div>` : `<div class="panel empty">${t("mp.noneYet")}</div>`}`);
}
