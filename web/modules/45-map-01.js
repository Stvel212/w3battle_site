// The admin tab of the Map page (/admin/map, /admin/map/<id>, /admin/map/new): the
// changelogs with their state, and the editor: a version's sections as Markdown, a
// preview, a draft from what the knowledge base saw change between two map versions,
// Markdown to paste in (sections found by their headings), and the text for Discord
// split into messages of 2000 characters (4000 with Nitro).
const MP_LIMITS = [2000, 4000];

// The changelog as one Markdown post: the version, the date, the sections, the link.
function mpDiscord(c, l) {
  const L = (I18N[l] || I18N.en).mp || I18N.en.mp, out = [`# Survival Chaos Reborn ${c.version}${c.title ? " — " + c.title : ""}`];
  c.released && out.push(`-# ${new Date(c.released).toISOString().slice(0, 10)}`);
  for (const [k, e] of MP_SECTIONS) c.sections[k] && out.push("", `## ${e} ${L.sec[k]}`, c.sections[k]);
  c.download && out.push("", `📥 **${L.download}:** <${c.download}>`);
  return out.join("\n");
}
// The same changelog as the community posts it by hand (src/web-map-discord.js
// writes it alike for the webhook): by race, each race's heading with its server
// emoji and a sub-heading per kind of change; what belongs to no race first.
const MP_EMOJI = /^<a?:\w{2,32}:\d{5,25}>$/;
function mpRaces(c) {
  const races = new Map();
  for (const [key] of MP_SECTIONS) {
    let race = "";
    for (const line of String(c.sections[key] || "").split("\n")) {
      const h = /^#{1,3}\s+(.+)$/.exec(line);
      if (h) {
        race = h[1].replace(/\*\*/g, "").trim();
        continue;
      }
      const kinds = races.get(race) || races.set(race, new Map()).get(race), ls = kinds.get(key) || kinds.set(key, []).get(key);
      (line.trim() || ls.length) && ls.push(line);
    }
  }
  return races;
}
function mpByRace(c, l, { role = "", emojis = {} } = {}) {
  const L = (I18N[l] || I18N.en).mp || I18N.en.mp, races = mpRaces(c);
  const out = [`# Survival Chaos Reborn ${c.version}${c.title ? " — " + c.title : ""}`, ...(/^\d{5,25}$/.test(role) ? [`<@&${role}>`] : []),
    ...(c.download ? [`📥 **${L.download}:** <${c.download}>`] : [])];
  for (const race of [...races.keys()].sort((a, b) => a === "" ? -1 : b === "" ? 1 : 0)) {
    const kinds = races.get(race), body = [];
    for (const [key] of MP_SECTIONS) {
      const ls = (kinds.get(key) || []).join("\n").trim();
      ls && body.push(race ? `### ${L.kind[key]}` : `## **${L.kind[key]}**`, ls, "");
    }
    body.length && out.push("", ...(race ? [`## ${MP_EMOJI.test(emojis[race] || "") ? emojis[race] + " " : ""}**${race}**`] : []), ...body);
  }
  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
// Messages of at most `limit` characters, broken between lines; a part that starts
// inside a section repeats its heading, marked as continued. A line longer than a
// message is broken between words.
function mpSplit(md, limit, cont) {
  const parts = [], lines = [];
  for (const line of md.split("\n")) {
    if (line.length <= limit - 80) {
      lines.push(line);
      continue;
    }
    let rest = line;
    for (; rest.length > limit - 80; ) {
      const cut = rest.lastIndexOf(" ", limit - 80);
      const at = cut > limit / 2 ? cut : limit - 80;
      lines.push(rest.slice(0, at)), rest = rest.slice(at).replace(/^ /, "");
    }
    lines.push(rest);
  }
  let cur = "", head = "", sub = "";
  for (const line of lines) {
    const next = cur ? cur + "\n" + line : line;
    if (next.length > limit && cur.trim()) {
      parts.push(cur.trim());
      // The section's heading, and the race's under it, carry over.
      const carry = /^##\s/.test(line) ? "" : (head ? `${head} (${cont})\n` : "") + (sub && !/^###\s/.test(line) ? sub + "\n" : "");
      cur = carry + line;
    } else cur = next;
    /^##\s/.test(line) ? (head = line, sub = "") : /^###\s/.test(line) && (sub = line);
  }
  return cur.trim() && parts.push(cur.trim()), parts;
}

// Sections of pasted Markdown by their headings ("## Buffs", "### Bug Fixes", ...).
// A heading that names no section (a race, say) stays in the text, under the section
// it falls in; the text before any section goes to "other". A first-level heading
// with a version number gives the version.
const MP_HEADS = { global: /глобал|общ|global|general/i, buffs: /баф|buff|усил/i, nerfs: /нерф|nerf|ослаб/i,
  reworks: /ревор|перераб|rework|redesign/i, fixes: /фикс|исправ|баг|bug|fix/i, other: /проч|друг|other|misc/i, balance: /баланс|balance/i };
// A balance line "… 3000 -> 2000" is a buff when the number goes up, a nerf when it
// goes down, the other way for costs, cooldowns and times; without numbers a rework.
const MP_LOWER = /cost|cooldown|mana\s?cost|price|time|delay|стоим|цен|кд|перезаряд|врем/i;
function mpBalance(line) {
  const m = /(-?\d+(?:\.\d+)?)\s*%?\s*(?:->|→|=>)\s*(-?\d+(?:\.\d+)?)/.exec(line);
  if (!m || +m[1] === +m[2]) return "reworks";
  const before = line.slice(0, m.index).split(/[,;(]/).pop();
  return (+m[2] > +m[1]) !== MP_LOWER.test(before) ? "buffs" : "nerfs";
}
function mpImport(md) {
  const r = { sections: {} }, buf = {}, ctx = {};
  let sec = "other", race = "", last = "reworks", gap = !1;
  // A blank line is kept only between lines of one section; a race's heading goes in
  // before its first line there.
  const push = (k, line) => {
    if (k === "balance") k = /^[-*+]\s/.test(line) ? last = mpBalance(line) : last;
    const out = buf[k] || (buf[k] = []);
    race && ctx[k] !== race ? (out.length && out.push(""), out.push(`### ${race}`), ctx[k] = race) : gap && out.length && out.push("");
    out.push(line), gap = !1;
  };
  for (const raw of String(md || "").replace(/\r\n?/g, "\n").split("\n")) {
    const line = raw.replace(/^ {2}(?=\S|\s*[-*+])/, "").replace(/\s+$/, "");
    const h = /^\s*(#{1,4})\s+(.*?)\s*#*$/.exec(line);
    if (!h) {
      line.trim() ? push(sec, line) : gap = !0;
      continue;
    }
    const text = h[2].replace(/[*_~`]/g, "").trim(), level = h[1].length;
    const k = ["fixes", "buffs", "nerfs", "reworks", "balance", "global", "other"].find((x) => MP_HEADS[x].test(text));
    const v = /(\d+\.\d+[a-z]?)(?:[ _]*(fix)\s*(\d+))?/i.exec(text);
    if (level === 1 && v && !r.version) r.version = v[1] + (v[2] ? " fix" + v[3] : "");
    else if (k && level > 1) sec = k, level === 2 && (race = "");
    // A race or group heading: what follows is about it, in the section it falls in.
    else if (level <= 2) race = text, sec = "other";
    else push(sec, race ? `**${text}:**` : line.trim());
    gap = !1;
  }
  for (const [k, ls] of Object.entries(buf)) {
    const text = ls.join("\n").trim();
    text && (r.sections[k] = text);
  }
  return r;
}

// A draft from the knowledge base's comparison of two versions: a stat that went up is
// a buff (a cost or bounty that went up a nerf), down the other way, both ways a
// rework; something added or removed is a rework; a changed description is "other",
// to be read and sorted by hand.
const MP_GROUPS = [["auras", "Aura"], ["magic", "Upgrade"], ["upgrades", "Upgrade"], ["t1spell", "Spell"], ["t2spell", "Spell"],
  ["towerUpgrades", "Tower"], ["bonuses", "Bonus"], ["units", "Unit"], ["heroes", "Hero"]];
const mpText = (html) => {
  const d = document.createElement("div");
  return d.innerHTML = String(html || "").replace(/<br\s*\/?>/gi, " "), d.textContent.replace(/\s+/g, " ").trim();
};
const mpNum = (v) => {
  const a = Array.isArray(v) ? v[v.length - 1] : v, m = String(a ?? "").match(/-?\d+(?:\.\d+)?/g);
  return m ? m.map(Number).reduce((x, y) => x + y, 0) / m.length : null;
};
const mpShow = (v) => Array.isArray(v) ? v.join("/") : String(v);
async function mpFromKb(name) {
  const d = await kbFetch(name, "changelog"), out = {}, add = (k, race, line) => {
    // An object listed in two groups (an upgrade among magic and upgrades) shows once.
    const ls = (out[k] || (out[k] = {}))[race] || (out[k][race] = []);
    ls.includes(line) || ls.push(line);
  };
  // The bounty (gold for the kill) says nothing of a unit's strength: it goes to "other".
  const stats = { hp: ["HP", 1], atk: ["Damage", 1], def: ["Armor", 1], cost: ["Cost", -1] };
  const differs = (a, b, s) => a[s] != null && b[s] != null && JSON.stringify(a[s]) !== JSON.stringify(b[s]);
  for (const [key, r] of Object.entries(d.changes || {})) {
    const race = r.name || key;
    for (const [g, label] of MP_GROUPS) for (const [kind, before, after] of clList(r[g])) {
      const o = after || before;
      if (!o) continue;
      const name = `[${label}] **${kbName(o)}**`;
      if (!before || !after) {
        add("reworks", race, `* ${name}: ${t(before ? "mp.kb.removed" : "mp.kb.added")}`);
        continue;
      }
      let up = 0, down = 0;
      differs(before, after, "bounty") && add("other", race, `* ${name}: Bounty ${mpShow(before.bounty)} -> ${mpShow(after.bounty)}`);
      const ch = Object.entries(stats).filter(([s]) => differs(before, after, s)).map(([s, [n, dir]]) => {
        const a = mpNum(before[s]), b = mpNum(after[s]);
        a != null && b != null && b !== a && ((b - a) * dir > 0 ? up++ : down++);
        return `${n} ${mpShow(before[s])} -> ${mpShow(after[s])}`;
      });
      if (ch.length) add(up && down ? "reworks" : down ? "nerfs" : "buffs", race, `* ${name}: ${ch.join(", ")}`);
      const was = [...String(before.description || "").matchAll(/<span class="diff removed">(.*?)<\/span>/g)].map((m) => mpText(m[1])).filter(Boolean);
      const now = [...String(after.description || "").matchAll(/<span class="diff added">(.*?)<\/span>/g)].map((m) => mpText(m[1])).filter(Boolean);
      // A few changed words are shown old -> new; a description written anew, as it is now.
      const whole = mpText(after.description);
      was.length + now.length > 4 ? add("other", race, `* ${name}: ${t("mp.kb.newText")} ${whole.length > 300 ? whole.slice(0, 299) + "…" : whole}`)
        : (was.length || now.length) && add("other", race, `* ${name}: ${was.length ? `~~${was.join(" … ")}~~ ` : ""}${now.length ? `-> ${now.join(" … ")}` : ""}`.trim());
      kind === "replace" && kbName(before) !== kbName(after) && add("reworks", race, `* ${name}: ${t("mp.kb.replaces", { n: kbName(before) })}`);
    }
  }
  // A section stops short of the 20000 characters the site keeps, saying how many
  // lines did not fit.
  const sections = {}, cut = {};
  for (const [k, races] of Object.entries(out)) {
    const lines = Object.entries(races).flatMap(([race, ls], i) => [...(i ? [""] : []), `### ${race}`, ...ls]);
    let text = "", n = 0;
    for (const l of lines) {
      if (text.length + l.length + 120 > 19000) break;
      text += (text ? "\n" : "") + l, n++;
    }
    const left = lines.slice(n).filter((l) => l.startsWith("*")).length;
    left && (text += "\n\n" + t("mp.kb.more", { n: left }), cut[k] = left);
    sections[k] = text;
  }
  return { from: d.from, to: d.to, sections, cut };
}

async function adMap(box) {
  if (!AUTH.user || (ROLE_RANK[AUTH.user.role] || 0) < 2) {
    box.innerHTML = `<div class="panel empty">${t("adm.noAccess")}</div>`;
    return;
  }
  const d = await mpLoad(!0);
  if (AD.sub) return adMapEdit(box, AD.sub === "new" ? null : d.changelogs.find((c) => String(c.id) === AD.sub));
  box.innerHTML = `<div class="sec-h"><h2>${t("mp.adm.title")}</h2><a class="btn primary" href="/admin/map/new">+ ${t("mp.new")}</a></div>
    <p class="muted small">${t("mp.adm.hint")}</p>
    ${d.changelogs.length ? `<div class="tablewrap"><table class="mgt"><thead><tr><th>${t("mp.version")}</th><th>${t("mp.date")}</th><th>${t("mp.state")}</th><th>${t("mp.adm.sections")}</th><th></th></tr></thead><tbody>
      ${d.changelogs.map((c) => `<tr><td><b>${esc(c.version)}</b>${c.title ? ` <span class="muted">${esc(c.title)}</span>` : ""}</td><td class="nowrap">${mpDay(c.released)}</td>
        <td>${c.published ? `<span class="pill mppub">${t("mp.published")}</span>` : `<span class="pill mpdraft">${t("mp.draft")}</span>`}</td>
        <td>${MP_SECTIONS.filter(([k]) => c.sections[k]).map(([k, e]) => `<span title="${esc(t("mp.sec." + k))}">${e}</span>`).join(" ")}</td>
        <td class="nowrap"><a class="btn ghost2 small" href="/admin/map/${c.id}">${t("tl.edit")}</a> <a class="btn ghost2 small" href="/map/${mpSlug(c.version)}">${t("mp.adm.open")}</a></td></tr>`).join("")}
    </tbody></table></div>` : `<div class="panel empty">${t("mp.noneYet")}</div>`}`;
}

async function adMapEdit(box, c) {
  const blank = { version: "", title: "", released: Date.UTC(...(() => {
    const n = new Date();
    return [n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()];
  })()), sections: {}, download: "", published: !1 };
  const x = JSON.parse(JSON.stringify(c || blank)), S = { limit: +(store.get("mplimit") || 2000), lang: store.get("mplang") || lang,
    fmt: store.get("mpfmt") || "race", role: store.get("mprole") || "", emojis: (() => {
      try {
        return JSON.parse(store.get("mpemoji") || "{}") || {};
      } catch {
        return {};
      }
    })() };
  const vers = await kbFetch("versions").catch(() => ({ changelogs: [] }));
  box.innerHTML = `<div class="sec-h"><h2>${c ? t("mp.adm.edit", { v: esc(c.version) }) : t("mp.new")}</h2><a href="/admin/map" class="back">${t("mp.adm.back")}</a></div>
    <section class="panel mgbox mped">
      <div class="mprow">
        <label class="tf"><span>${t("mp.version")}</span><input id="mpver" maxlength="40" placeholder="1.59b" value="${esc(x.version)}"></label>
        <label class="tf mpgrow"><span>${t("mp.adm.titleF")}</span><input id="mptitle" maxlength="120" placeholder="${t("mp.adm.titlePh")}" value="${esc(x.title)}"></label>
        <label class="tf"><span>${t("mp.date")}</span><input id="mpdate" type="date" value="${new Date(x.released).toISOString().slice(0, 10)}"></label>
      </div>
      <label class="tf"><span>${t("mp.adm.dl")}</span><input id="mpdl" maxlength="300" placeholder="https://discord.com/channels/…" value="${esc(x.download)}"></label>
      <p class="muted small">${t("mp.adm.dlHint")}</p>
      <details class="mptools"><summary>${t("mp.adm.tools")}</summary>
        <div class="mprow"><label class="tf mpgrow"><span>${t("mp.adm.kb")}</span><select id="mpkb"><option value="">—</option>${(vers.changelogs || []).map((n) => `<option value="${esc(n)}">${esc(n.replace("-", " → ").replace(/_/g, " "))}</option>`).join("")}</select></label>
          <button type="button" class="btn ghost2" id="mpkbgo">${t("mp.adm.kbGo")}</button></div>
        <p class="muted small">${t("mp.adm.kbHint")}</p>
        <label class="tf"><span>${t("mp.adm.import")}</span><textarea id="mpimp" rows="6" placeholder="## Buffs&#10;* …&#10;## Bug Fixes&#10;* …"></textarea></label>
        <div class="mprow"><button type="button" class="btn ghost2" id="mpimpgo">${t("mp.adm.importGo")}</button><span class="muted small">${t("mp.adm.importHint")}</span></div>
      </details>
      <div class="mpsecs">${MP_SECTIONS.map(([k, e]) => `<label class="tf mpsecf mps-${k}"><span>${e} ${t("mp.sec." + k)} <i class="muted small" data-n="${k}"></i></span><textarea data-s="${k}" rows="${k === "other" ? 3 : 5}" maxlength="20000">${esc(x.sections[k] || "")}</textarea></label>`).join("")}</div>
      <div class="mgsave"><label class="mpcheck"><input type="checkbox" id="mppub"${x.published ? " checked" : ""}> ${t("mp.adm.pub")}</label>
        <span class="mgerr" role="alert" id="mperr"></span>
        ${c ? `<button type="button" class="btn ghost2 tldel" id="mpdel">${t("tl.delete")}</button>` : ""}
        <button type="button" class="btn primary" id="mpsave">${t("adm.save")}</button></div>
    </section>
    <section class="panel mgbox"><h3>${t("mp.adm.preview")}</h3><div id="mpprev"></div></section>
    <section class="panel mgbox mpdc"><div class="sec-h"><h3>${t("mp.adm.discord")}</h3>
      <div class="mprow"><label class="tf"><span>${t("mp.adm.limit")}</span><select id="mplimit">${MP_LIMITS.map((n) => `<option value="${n}"${n === S.limit ? " selected" : ""}>${t(n > 2000 ? "mp.adm.nitro" : "mp.adm.plain", { n })}</option>`).join("")}</select></label>
        <label class="tf"><span>${t("mp.adm.heads")}</span><select id="mplang">${["ru", "en"].map((l) => `<option value="${l}"${l === S.lang ? " selected" : ""}>${l.toUpperCase()}</option>`).join("")}</select></label>
        <label class="tf"><span>${t("mp.adm.fmt")}</span><select id="mpfmt">${["race", "kind"].map((f) => `<option value="${f}"${f === S.fmt ? " selected" : ""}>${t("mp.adm.fmt_" + f)}</option>`).join("")}</select></label>
        <button type="button" class="btn ghost2" id="mpcopyall">${t("mp.adm.copyAll")}</button><button type="button" class="btn ghost2" id="mpmd">${t("mp.adm.saveMd")}</button></div></div>
      <div class="mprow"><label class="tf"><span>${t("mp.adm.role")}</span><input id="mprole" inputmode="numeric" maxlength="25" placeholder="123456789012345678" value="${esc(S.role)}"></label>
        <span class="muted small mpgrow">${t("mp.adm.roleHint")}</span></div>
      <details class="mptools mpemo"><summary>${t("mp.adm.emoji")}</summary><p class="muted small">${t("mp.adm.emojiHint")}</p><div class="mpemos" id="mpemos"></div></details>
      ${c ? `<div class="mprow mphook"><button type="button" class="btn primary" id="mphook"${MP.data && MP.data.canPost ? "" : " disabled"}>${t("mp.adm.hook")}</button>
        <span class="muted small" id="mphookn">${MP.data && MP.data.canPost ? t(c.published ? "mp.adm.hookHint" : "mp.adm.hookPub") : t("mp.adm.hookNone")}</span></div>` : ""}
      <div id="mpparts"></div></section>`;
  const $$ = (s) => box.querySelector(s), err = $$("#mperr");
  const read = () => {
    x.version = $$("#mpver").value.trim(), x.title = $$("#mptitle").value.trim(), x.download = $$("#mpdl").value.trim(), x.published = $$("#mppub").checked;
    const day = $$("#mpdate").value;
    day && (x.released = Date.parse(day + "T00:00:00Z"));
    box.querySelectorAll("[data-s]").forEach((el) => {
      const v = el.value.trim();
      v ? x.sections[el.dataset.s] = v : delete x.sections[el.dataset.s];
    });
    return x;
  };
  const copy = async (text, btn) => {
    try {
      await navigator.clipboard.writeText(text);
      const was = btn.textContent;
      btn.textContent = t("tl.copied"), setTimeout(() => btn.textContent = was, 1500);
    } catch {
      err.textContent = t("mp.adm.noCopy");
    }
  };
  const update = () => {
    read(), box.querySelectorAll("[data-n]").forEach((n) => {
      const v = x.sections[n.dataset.n];
      n.textContent = v ? `· ${v.length}` : "";
    });
    $$("#mpprev").innerHTML = Object.keys(x.sections).length ? mpCard(Object.assign({}, x, { published: !0, version: x.version || "?" })) : `<p class="muted">${t("mp.adm.empty")}</p>`;
    // One emoji field per race the changelog names, kept while typing in them.
    const emos = $$("#mpemos"), names = [...mpRaces(x).keys()].filter(Boolean);
    emos.dataset.names !== names.join("|") && (emos.dataset.names = names.join("|"), emos.innerHTML = names.map((n) => `<label class="tf"><span>${esc(n)}</span><input data-emo="${esc(n)}" maxlength="60" placeholder="<:name:123…>" value="${esc(S.emojis[n] || "")}"></label>`).join("") || `<p class="muted small">${t("mp.adm.emojiNone")}</p>`,
      emos.querySelectorAll("[data-emo]").forEach((el) => el.oninput = () => {
        const v = el.value.trim();
        v ? S.emojis[el.dataset.emo] = v : delete S.emojis[el.dataset.emo], el.classList.toggle("bad", !!v && !MP_EMOJI.test(v)), store.set("mpemoji", JSON.stringify(S.emojis)), update();
      }));
    const md = S.fmt === "kind" ? mpDiscord(x, S.lang) : mpByRace(x, S.lang, S), parts = mpSplit(md, S.limit, ((I18N[S.lang] || I18N.en).mp || I18N.en.mp).cont);
    $$("#mpparts").innerHTML = `<p class="muted small">${t("mp.adm.total", { n: md.length, p: parts.length })}</p>` + parts.map((p, i) => `<div class="mppart"><div class="mppart-h"><b>${t("mp.adm.part", { i: i + 1, n: parts.length })}</b>
      <span class="${p.length > S.limit ? "mgerr" : "muted"} small">${p.length} / ${S.limit}</span><button type="button" class="btn ghost2 small" data-copy="${i}">${t("mp.adm.copy")}</button></div><pre class="mppre">${esc(p)}</pre></div>`).join("");
    $$("#mpparts").querySelectorAll("[data-copy]").forEach((b) => b.onclick = () => copy(parts[+b.dataset.copy], b));
    return md;
  };
  box.querySelectorAll("input,textarea,select").forEach((el) => el.id !== "mpimp" && el.id !== "mpkb" && el.addEventListener("input", update));
  $$("#mplimit").onchange = (e) => (S.limit = +e.target.value, store.set("mplimit", String(S.limit)), update());
  $$("#mplang").onchange = (e) => (S.lang = e.target.value, store.set("mplang", S.lang), update());
  $$("#mpfmt").onchange = (e) => (S.fmt = e.target.value, store.set("mpfmt", S.fmt), update());
  $$("#mprole").oninput = (e) => (S.role = e.target.value.trim(), store.set("mprole", S.role), e.target.classList.toggle("bad", !!S.role && !/^\d{5,25}$/.test(S.role)), update());
  $$("#mpcopyall").onclick = (e) => copy(update(), e.target);
  // The webhook posts the saved, published version, its headings in the language chosen.
  $$("#mphook") && ($$("#mphook").onclick = async (e) => {
    const note = $$("#mphookn"), post = (again) => MPAPI("discord", { id: c.id, lang: S.lang, again,
      format: S.fmt === "kind" ? "embeds" : "plain", role: /^\d{5,25}$/.test(S.role) ? S.role : "", emojis: Object.fromEntries(Object.entries(S.emojis).filter(([, v]) => MP_EMOJI.test(v))) });
    if (!confirm(t("mp.adm.hookSure", { v: c.version }))) return;
    e.target.disabled = !0, note.textContent = t("mp.adm.hookSending");
    try {
      let r;
      try {
        r = await post(!1);
      } catch (ex) {
        if (ex.message !== "already_posted" || !confirm(t("mp.adm.hookAgain", { v: c.version }))) throw ex;
        r = await post(!0);
      }
      note.innerHTML = r.link ? `${t("mp.adm.hookDone")} <a href="${esc(r.link)}" target="_blank" rel="noopener">${t("mp.adm.hookOpen")}</a>` : esc(t("mp.adm.hookDone"));
    } catch (ex) {
      note.textContent = MPERR(ex.message);
    }
    e.target.disabled = !1;
  });
  $$("#mpmd").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([update()], { type: "text/markdown" })), a.download = `changelog-${(x.version || "draft").replace(/\s+/g, "_")}.md`, a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // Pasted or generated text goes into the sections it names; a section that has text
  // already keeps it, the new text below.
  const fill = (sections) => {
    for (const [k, v] of Object.entries(sections)) {
      const el = box.querySelector(`[data-s="${k}"]`);
      el && (el.value = el.value.trim() ? el.value.trim() + "\n\n" + v : v);
    }
    update();
  };
  $$("#mpimpgo").onclick = () => {
    const r = mpImport($$("#mpimp").value);
    r.version && !$$("#mpver").value.trim() && ($$("#mpver").value = r.version);
    fill(r.sections), $$("#mpimp").value = "", err.textContent = "";
  };
  $$("#mpkbgo").onclick = async (e) => {
    const name = $$("#mpkb").value;
    if (!name) return;
    e.target.disabled = !0;
    try {
      const r = await mpFromKb(name);
      $$("#mpver").value.trim() || ($$("#mpver").value = r.to), fill(r.sections), err.textContent = !Object.keys(r.sections).length ? t("mp.adm.kbNone")
        : Object.keys(r.cut).length ? t("mp.adm.kbCut", { s: Object.keys(r.cut).map((k) => t("mp.sec." + k)).join(", ") }) : "";
    } catch {
      err.textContent = t("tl.err.other");
    }
    e.target.disabled = !1;
  };
  $$("#mpsave").onclick = async (e) => {
    read(), err.textContent = "", e.target.disabled = !0;
    try {
      const body = { version: x.version, title: x.title, released: x.released, sections: x.sections, download: x.download, published: x.published };
      c && (body.id = c.id, body.updated = c.updated);
      const r = await MPAPI("save", body);
      MP.data = null, adminToast(t("mp.adm.saved")), nav("/admin/map/" + r.changelog.id, !0);
    } catch (ex) {
      err.textContent = MPERR(ex.message);
    }
    e.target.disabled = !1;
  };
  $$("#mpdel") && ($$("#mpdel").onclick = async () => {
    if (!confirm(t("mp.adm.delSure", { v: c.version }))) return;
    try {
      await MPAPI("delete", { id: c.id }), MP.data = null, nav("/admin/map");
    } catch (ex) {
      err.textContent = MPERR(ex.message);
    }
  });
  update();
}
