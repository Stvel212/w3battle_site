// The Map page's changelog editor (/admin/map/<id>), split from 45-map-01.js.
async function adMapEdit(box, c) {
  const blank = { version: "", title: "", released: Date.UTC(...(() => {
    const n = new Date();
    return [n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()];
  })()), sections: {}, download: "", published: !1 };
  const x = JSON.parse(JSON.stringify(c || blank)), S = { limit: +(store.get("mplimit") || 2000), lang: store.get("mplang") || lang,
    fmt: store.get("mpfmt") || "race", view: store.get("mpview") === "text" ? "text" : "dc", tech: store.get("mptech") === "1", role: "", emojis: (() => {
      try {
        return JSON.parse(store.get("mpemoji") || "{}") || {};
      } catch {
        return {};
      }
    })() };
  // The Discord channel to post to: the players' or the testers' (a draft starts at the testers'), each with a role of its own.
  const can = { main: !!(MP.data && MP.data.canPost), test: !!(MP.data && MP.data.canPostTest) }, roleKey = () => S.to === "test" ? "mproletest" : "mprole";
  S.to = c && !c.published && can.test ? "test" : "main", S.role = store.get(roleKey()) || "";
  const vers = await kbFetch("versions").catch(() => ({ changelogs: [] }));
  const secField = (k) => `<label class="tf mpsecf mps-${k}"><span>${(MP_SECTIONS.find((s) => s[0] === k) || [])[1]} ${t("mp.sec." + k)} <i class="muted small" data-n="${k}"></i></span><textarea data-s="${k}" rows="${k === "other" ? 3 : 5}" maxlength="20000">${esc(x.sections[k] || "")}</textarea></label>`;
  box.innerHTML = `<div class="sec-h"><h2>${c ? t("mp.adm.edit", { v: esc(c.version) }) : t("mp.new")}</h2><a href="/admin/map" class="back">${t("mp.adm.back")}</a></div>
    <section class="panel mgbox mped">
      <div class="mprow">
        <label class="tf"><span>${t("mp.version")}</span><input id="mpver" maxlength="40" placeholder="1.59b" value="${esc(x.version)}"></label>
        <label class="tf mpgrow"><span>${t("mp.adm.titleF")}</span><input id="mptitle" maxlength="120" placeholder="${t("mp.adm.titlePh")}" value="${esc(x.title)}"></label>
        <label class="tf"><span>${t("mp.date")}</span><input id="mpdate" type="date" value="${new Date(x.released).toISOString().slice(0, 10)}"></label>
      </div>
      <div class="mpfiles"><b>${t("mp.adm.files")}</b>${c ? MP_PLATFORMS.map(([k, label]) => `<div class="mpfrow" data-pf="${k}"><span class="mpfname">${label}</span>
        <span class="muted small mpgrow" data-cur></span>
        <label class="btn ghost2 small mppick">${t("mp.adm.pick")}<input type="file" accept=".w3x,.w3m" hidden></label>
        <button type="button" class="btn ghost2 small tldel" data-fdel hidden>${t("tl.delete")}</button>
        <progress max="1" value="0" hidden></progress><span class="small" data-note role="status"></span></div>`).join("") + `<p class="muted small">${t("mp.adm.filesHint")}</p>` : `<p class="muted small">${t("mp.adm.filesSave")}</p>`}</div>
      <details class="mptools"><summary>${t("mp.adm.tools")}</summary>
        <div class="mprow"><label class="tf mpgrow"><span>${t("mp.adm.kb")}</span><select id="mpkb"><option value="">—</option>${(vers.changelogs || []).map((n) => `<option value="${esc(n)}">${esc(n.replace("-", " → ").replace(/_/g, " "))}</option>`).join("")}</select></label>
          <button type="button" class="btn ghost2" id="mpkbgo">${t("mp.adm.kbGo")}</button></div>
        <p class="muted small">${t("mp.adm.kbHint")}</p>
        <label class="tf"><span>${t("mp.adm.import")}</span><textarea id="mpimp" rows="6" placeholder="## Buffs&#10;* …&#10;## Bug Fixes&#10;* …"></textarea></label>
        <div class="mprow"><button type="button" class="btn ghost2" id="mpimpgo">${t("mp.adm.importGo")}</button><span class="muted small">${t("mp.adm.importHint")}</span></div>
      </details>
      <details class="mptools mpgit" id="mpgit"><summary>🧰 ${t("mp.adm.git")}</summary>
        <p class="muted small">${t("mp.adm.gitHint")}</p>
        <div class="mprow"><label class="tf"><span>${t("mp.adm.branch")}</span><select id="mpbr"><option value="">…</option></select></label>
          <label class="tf mpgrow"><span>${t("mp.adm.from")}</span><select id="mpfrom"></select></label>
          <label class="tf mpgrow"><span>${t("mp.adm.to")}</span><select id="mpto"></select></label>
          <button type="button" class="btn ghost2" id="mpgitgo" disabled>${t("mp.adm.gitGo")}</button></div>
        <p class="small" id="mpgitn" role="status"></p>
      </details>
      <div class="mprow mpclear"><b>${t("mp.adm.clear")}</b>
        <button type="button" class="btn ghost2 small tldel" data-clear="all">${t("mp.adm.clearAll")}</button>
        <button type="button" class="btn ghost2 small" data-clear="git">🧰 ${t("mp.adm.clearGit")}</button>
        <button type="button" class="btn ghost2 small" data-clear="kb">${t("mp.adm.clearKb")}</button>
        <span class="muted small mpgrow" id="mpclearn" role="status">${t("mp.adm.clearHint")}</span></div>
      <div class="mpsecs">${["global", "fixes"].map(secField).join("")}</div>
      <div class="mpraces"><div class="mpraces-h"><b>🏰 ${t("mp.sec.races")}</b> <i class="muted small" data-n="races"></i><span class="muted small">${t("mp.adm.racesHint")}</span></div>
        <div class="mprlist" id="mprlist"></div>
        <div class="mprow"><label class="tf"><span>${t("mp.adm.raceName")}</span><input id="mpracenew" list="mpracelist" maxlength="60" placeholder="Dwarf"></label>
          <datalist id="mpracelist">${MP_RACE_NAMES.map((n) => `<option value="${esc(n)}">`).join("")}</datalist>
          <button type="button" class="btn ghost2" id="mpraceadd">+ ${t("mp.adm.raceAdd")}</button></div></div>
      <details class="mptools mplegacy" id="mplegacy"${MP_LEGACY.some((k) => x.sections[k]) ? " open" : ""}><summary>${t("mp.adm.legacy")}</summary>
        <p class="muted small">${t("mp.adm.legacyHint")}</p><div class="mpsecs">${MP_LEGACY.map(secField).join("")}</div></details>
      <div class="mpsecs">${secField("tech")}</div>
      <div class="mgsave"><label class="mpcheck"><input type="checkbox" id="mppub"${x.published ? " checked" : ""}> ${t("mp.adm.pub")}</label>
        <span class="mgerr" role="alert" id="mperr"></span>
        ${c ? `<button type="button" class="btn ghost2 tldel" id="mpdel">${t("tl.delete")}</button>` : ""}
        <button type="button" class="btn primary" id="mpsave">${t("adm.save")}</button></div>
    </section>
    <section class="panel mgbox mpdc"><div class="sec-h"><h3>${t("mp.adm.discord")}</h3>
      <div class="mprow"><label class="tf"><span>${t("mp.adm.limit")}</span><select id="mplimit">${MP_LIMITS.map((n) => `<option value="${n}"${n === S.limit ? " selected" : ""}>${t(n > 2000 ? "mp.adm.nitro" : "mp.adm.plain", { n })}</option>`).join("")}</select></label>
        <label class="tf"><span>${t("mp.adm.heads")}</span><select id="mplang">${["ru", "en"].map((l) => `<option value="${l}"${l === S.lang ? " selected" : ""}>${l.toUpperCase()}</option>`).join("")}</select></label>
        <label class="tf"><span>${t("mp.adm.fmt")}</span><select id="mpfmt">${["race", "kind"].map((f) => `<option value="${f}"${f === S.fmt ? " selected" : ""}>${t("mp.adm.fmt_" + f)}</option>`).join("")}</select></label>
        <button type="button" class="btn ghost2" id="mpcopyall">${t("mp.adm.copyAll")}</button><button type="button" class="btn ghost2" id="mpmd">${t("mp.adm.saveMd")}</button></div></div>
      <div class="mprow"><label class="tf"><span>${t("mp.adm.role")}</span><input id="mprole" inputmode="numeric" maxlength="25" placeholder="123456789012345678" value="${esc(S.role)}"></label>
        <span class="muted small mpgrow">${t("mp.adm.roleHint")}</span></div>
      <label class="mpcheck mptech"><input type="checkbox" id="mptech"${S.tech ? " checked" : ""}> 🧰 ${t("mp.adm.techDc")}</label>
      <details class="mptools mpemo"><summary>${t("mp.adm.emoji")}</summary><p class="muted small">${t("mp.adm.emojiHint")}</p><div class="mpemos" id="mpemos"></div></details>
      ${c ? `<div class="mprow mphook"><label class="tf"><span>${t("mp.adm.hookTo")}</span><select id="mpchan">${["main", "test"].map((k) => `<option value="${k}"${k === S.to ? " selected" : ""}>${t("mp.adm.hookTo_" + k)}</option>`).join("")}</select></label>
        <button type="button" class="btn primary" id="mphook">${t("mp.adm.hook")}</button>
        <span class="muted small mpgrow" id="mphookn" role="status"></span></div>` : ""}
    </section>
    <div class="mpprevs">
      <section class="panel mgbox"><h3>${t("mp.adm.preview")}</h3><div id="mpprev"></div></section>
      <section class="panel mgbox"><div class="sec-h"><h3>${t("mp.adm.dcPrev")}</h3>
        <div class="mpchips" role="group">${["dc", "text"].map((v) => `<button type="button" class="mpchip" data-view="${v}" aria-pressed="${S.view === v}">${t("mp.adm.view_" + v)}</button>`).join("")}</div></div>
        <div id="mpparts"></div></section>
    </div>`;
  const $$ = (s) => box.querySelector(s), err = $$("#mperr");
  const read = () => {
    x.version = $$("#mpver").value.trim(), x.title = $$("#mptitle").value.trim(), x.published = $$("#mppub").checked;
    const day = $$("#mpdate").value;
    day && (x.released = Date.parse(day + "T00:00:00Z"));
    box.querySelectorAll("[data-s]").forEach((el) => {
      const v = el.value.trim();
      v ? x.sections[el.dataset.s] = v : delete x.sections[el.dataset.s];
    });
    const races = mpRacesText([...box.querySelectorAll(".mprace")].map((r) => [r.querySelector("[data-race]").value, r.querySelector("[data-rbody]").value]), S.emojis);
    races ? x.sections.races = races : delete x.sections.races;
    return x;
  };
  // A block per race: its name, its text; a race named again adds to its block.
  const raceRow = (name, body) => {
    const old = [...box.querySelectorAll(".mprace")].find((r) => r.querySelector("[data-race]").value.trim().toLowerCase() === name.trim().toLowerCase());
    if (old) {
      const ta = old.querySelector("[data-rbody]");
      return ta.value = ta.value.trim() ? ta.value.trim() + "\n\n" + body : body, old;
    }
    const row = document.createElement("div");
    row.className = "mpsecf mps-races mprace";
    row.innerHTML = `<div class="mprace-h"><input data-race maxlength="60" aria-label="${t("mp.adm.raceName")}" value="${esc(name)}">
      <button type="button" class="btn ghost2 small tldel" data-rdel>${t("tl.delete")}</button></div>
      <textarea data-rbody rows="${Math.min(18, Math.max(5, body.split("\n").length + 1))}" maxlength="20000" placeholder="${esc(t("mp.adm.racePh"))}">${esc(body)}</textarea>`;
    row.querySelectorAll("input,textarea").forEach((el) => el.addEventListener("input", update));
    row.querySelector("[data-rdel]").onclick = () => {
      const v = row.querySelector("[data-rbody]").value.trim();
      (!v || confirm(t("mp.adm.raceDelSure", { r: row.querySelector("[data-race]").value || "?" }))) && (row.remove(), update());
    };
    return $$("#mprlist").append(row), row;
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
    emos.dataset.names !== names.join("|") && (emos.dataset.names = names.join("|"), emos.innerHTML = names.map((n) => `<label class="tf"><span>${esc(n)}</span><input data-emo="${esc(n)}" maxlength="60" placeholder=":${esc(n.replace(/[^A-Za-z0-9]/g, ""))}:" value="${esc(S.emojis[n] || "")}"></label>`).join("") || `<p class="muted small">${t("mp.adm.emojiNone")}</p>`,
      emos.querySelectorAll("[data-emo]").forEach((el) => el.oninput = () => {
        const v = el.value.trim();
        v ? S.emojis[el.dataset.emo] = v : delete S.emojis[el.dataset.emo], el.classList.toggle("bad", !!v && !MP_EMOJI.test(v)), store.set("mpemoji", JSON.stringify(S.emojis)), update();
      }));
    clearTimeout(timer), timer = setTimeout(() => messages().catch(() => {}), 350);
  };
  // The Discord messages come from the server, the same code the webhook posts with,
  // split where Discord's limit splits them.
  let msgs = [], seq = 0, timer = 0;
  const opts = () => ({ tech: S.tech, lang: S.lang, format: S.fmt === "kind" ? "embeds" : "plain", role: /^\d{5,25}$/.test(S.role) ? S.role : "",
    emojis: Object.fromEntries(Object.entries(S.emojis).filter(([, v]) => MP_EMOJI.test(v))) });
  // The messages' text in pieces of at most the limit, broken between lines (a longer line between words).
  const textParts = () => {
    const max = (S.fmt === "kind" ? 2000 : S.limit) - 10, out = [];
    for (const s of msgs.map(mpDcPlain)) {
      if (s.length <= max) { out.push(s); continue; }
      let cur = "";
      for (let line of s.split("\n")) {
        for (; line.length > max;) {
          const cut = line.lastIndexOf(" ", max), at = cut > max / 2 ? cut : max;
          cur && (out.push(cur), cur = ""), out.push(line.slice(0, at)), line = line.slice(at).trimStart();
        }
        cur && cur.length + 1 + line.length > max ? (out.push(cur), cur = line) : cur = cur ? cur + "\n" + line : line;
      }
      cur.trim() && out.push(cur);
    }
    return out.map((p) => p.trim()).filter(Boolean);
  };
  const draw = () => {
    const el = $$("#mpparts"), lim = S.fmt === "kind" ? 2000 : S.limit, role = /^\d{5,25}$/.test(S.role) ? "Reborn enjoyer" : "";
    if (!Object.keys(x.sections).filter((k) => S.tech || k !== "tech").length) return el.innerHTML = `<p class="muted">${t("mp.adm.empty")}</p>`;
    const total = msgs.reduce((n, m) => n + mpDcSize(m), 0);
    // The text to paste by hand is cut into messages of the limit (an embed layout's message is longer: 6000 characters of embeds).
    const texts = textParts();
    el.innerHTML = `<p class="muted small">${t("mp.adm.total", { n: S.view === "text" ? texts.reduce((n, s) => n + s.length, 0) : total, p: S.view === "text" ? texts.length : msgs.length })}${x.sections.tech && !S.tech ? " " + t("mp.adm.noTech") : ""}</p>` + (S.view === "text" ? texts.map((s, i) =>
      `<div class="mppart"><div class="mppart-h"><b>${t("mp.adm.part", { i: i + 1, n: texts.length })}</b><span class="muted small">${s.length} / ${lim}</span>
        <button type="button" class="btn ghost2 small" data-copy="${i}">${t("mp.adm.copy")}</button></div><pre class="mppre">${esc(s)}</pre></div>`)
      : msgs.map((m, i) => mpDcMsg(m, i, msgs.length, lim, role))).join("");
    el.querySelectorAll("[data-copy]").forEach((b) => b.onclick = () => copy(texts[+b.dataset.copy], b));
  };
  const messages = async () => {
    const n = ++seq;
    try {
      const r = await MPAPI("discord/preview", { id: c ? c.id : 0, version: x.version || "X.XX", title: x.title, released: x.released, sections: x.sections, download: x.download, limit: S.limit, ...opts() });
      if (n !== seq) return msgs;
      msgs = r.messages, draw();
    } catch (ex) {
      if (n === seq) $$("#mpparts").innerHTML = `<p class="mgerr">${esc(MPERR(ex.message))}</p>`;
      throw ex;
    }
    return msgs;
  };
  const allText = async () => (await messages()).map(mpDcPlain).join("\n\n");
  box.querySelectorAll("input,textarea,select").forEach((el) => !["mpimp", "mpkb", "mpbr", "mpfrom", "mpto", "mpracenew", "mpchan"].includes(el.id) && el.addEventListener("input", update));
  $$("#mplimit").onchange = (e) => (S.limit = +e.target.value, store.set("mplimit", String(S.limit)), update());
  $$("#mplang").onchange = (e) => (S.lang = e.target.value, store.set("mplang", S.lang), update());
  $$("#mpfmt").onchange = (e) => (S.fmt = e.target.value, store.set("mpfmt", S.fmt), update());
  $$("#mprole").oninput = (e) => (S.role = e.target.value.trim(), store.set(roleKey(), S.role), e.target.classList.toggle("bad", !!S.role && !/^\d{5,25}$/.test(S.role)), update());
  $$("#mptech").onchange = (e) => (S.tech = e.target.checked, store.set("mptech", S.tech ? "1" : ""), update());
  $$("#mpcopyall").onclick = async (e) => copy(await allText(), e.target);
  box.querySelectorAll("[data-view]").forEach((b) => b.onclick = () => {
    S.view = b.dataset.view, store.set("mpview", S.view), box.querySelectorAll("[data-view]").forEach((o) => o.setAttribute("aria-pressed", String(o === b))), draw();
  });
  // The webhook posts the saved version, its headings in the language chosen.
  const hookState = () => {
    $$("#mphook").disabled = !can[S.to];
    $$("#mphookn").textContent = !can[S.to] ? t(S.to === "test" ? "mp.adm.hookNoneTest" : "mp.adm.hookNone") : t("mp.adm.hookHint") + (c.published ? "" : " " + t("mp.adm.hookDraft"));
  };
  $$("#mpchan") && (hookState(), $$("#mpchan").onchange = (e) => {
    S.to = e.target.value, S.role = $$("#mprole").value = store.get(roleKey()) || "", $$("#mprole").classList.toggle("bad", !!S.role && !/^\d{5,25}$/.test(S.role)), hookState(), update();
  });
  $$("#mphook") && ($$("#mphook").onclick = async (e) => {
    const note = $$("#mphookn"), to = S.to, test = to === "test" ? "Test" : "", post = (again) => MPAPI("discord", { id: c.id, channel: to, again, ...opts() });
    if (!confirm(t("mp.adm.hookSure" + test, { v: c.version }))) return;
    e.target.disabled = $$("#mpchan").disabled = !0, note.textContent = t("mp.adm.hookSending");
    try {
      let r;
      try {
        r = await post(!1);
      } catch (ex) {
        if (ex.message !== "already_posted" || !confirm(t("mp.adm.hookAgain" + test, { v: c.version }))) throw ex;
        r = await post(!0);
      }
      note.innerHTML = r.link ? `${t("mp.adm.hookDone")} <a href="${esc(r.link)}" target="_blank" rel="noopener">${t("mp.adm.hookOpen")}</a>` : esc(t("mp.adm.hookDone"));
    } catch (ex) {
      note.textContent = MPERR(ex.message);
    }
    e.target.disabled = $$("#mpchan").disabled = !1;
  });
  $$("#mpmd").onclick = async () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([await allText()], { type: "text/markdown" })), a.download = `changelog-${(x.version || "draft").replace(/\s+/g, "_")}.md`, a.click(), setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // Pasted or generated text goes into the sections it names; a section that has text
  // already keeps it, the new text below.
  const fill = (sections) => {
    for (const [k, v] of Object.entries(sections)) {
      if (k === "races") {
        mpRaceBlocks(v).forEach(([race, body]) => raceRow(race || t("mp.sec.other"), body));
        continue;
      }
      const el = box.querySelector(`[data-s="${k}"]`);
      el && (el.value = el.value.trim() ? el.value.trim() + "\n\n" + v : v);
      MP_LEGACY.includes(k) && ($$("#mplegacy").open = !0);
    }
    update();
  };
  mpRaceBlocks(x.sections.races).forEach(([race, body]) => raceRow(race || t("mp.sec.other"), body));
  // What the git and the knowledge-base comparisons wrote, line by line, kept in this
  // browser for this changelog, so either can be taken out again; a line edited since
  // is the admin's own and stays.
  const srcKey = (id) => "mpsrc:" + (id || "new"), src = (() => {
    try {
      const v = JSON.parse(store.get(srcKey(c && c.id)) || "{}");
      return { git: new Set(v.git || []), kb: new Set(v.kb || []) };
    } catch {
      return { git: new Set(), kb: new Set() };
    }
  })();
  const srcSave = (id) => {
    store.set(srcKey(id), JSON.stringify({ git: [...src.git], kb: [...src.kb] }));
    box.querySelectorAll("[data-clear]").forEach((b) => b.dataset.clear !== "all" && (b.disabled = !src[b.dataset.clear].size));
  };
  const srcAdd = (k, text) => String(text || "").split("\n").forEach((l) => (l = l.trim()) && !/^#{1,6}\s/.test(l) && src[k].add(l));
  // A text without the given lines; headings left with nothing under them go too.
  const strip = (text, lines) => {
    const ls = String(text || "").split("\n").filter((l) => !lines.has(l.trim()) || /^#{1,6}\s/.test(l.trim()));
    const keep = ls.filter((l, i) => {
      const h = /^(#{1,6})\s/.exec(l.trim());
      if (!h) return !0;
      for (const n of ls.slice(i + 1)) {
        const m = /^(#{1,6})\s/.exec(n.trim());
        if (m && m[1].length <= h[1].length) return !1;
        if (n.trim() && !m) return !0;
      }
      return !1;
    });
    return keep.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  };
  const clearNote = $$("#mpclearn");
  box.querySelectorAll("[data-clear]").forEach((b) => b.onclick = () => {
    const k = b.dataset.clear;
    if (!confirm(t("mp.adm.clearSure_" + k))) return;
    const lines = k === "all" ? null : src[k];
    let n = 0;
    box.querySelectorAll("[data-s]").forEach((el) => {
      if (!el.value.trim() || lines && (el.dataset.s === "tech")) return;
      const v = lines ? strip(el.value, lines) : "";
      v !== el.value.trim() && (n++, el.value = v);
    });
    box.querySelectorAll(".mprace").forEach((row) => {
      const ta = row.querySelector("[data-rbody]"), v = lines ? strip(ta.value, lines) : "";
      v !== ta.value.trim() && n++, v ? ta.value = v : row.remove();
    });
    k === "all" ? (src.git.clear(), src.kb.clear()) : src[k].clear();
    srcSave(c && c.id), update(), clearNote.textContent = n ? t("mp.adm.cleared", { n }) : t("mp.adm.clearNone");
  });
  srcSave(c && c.id);
  $$("#mpraceadd").onclick = () => {
    const input = $$("#mpracenew"), name = input.value.trim();
    if (!name) return input.focus();
    const row = raceRow(name, "");
    input.value = "", update(), row.querySelector("[data-rbody]").focus();
  };
  $$("#mpracenew").onkeydown = (e) => { e.key === "Enter" && (e.preventDefault(), $$("#mpraceadd").click()); };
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
      $$("#mpver").value.trim() || ($$("#mpver").value = r.to), srcAdd("kb", r.sections.races), srcSave(c && c.id), fill(r.sections), err.textContent = !Object.keys(r.sections).length ? t("mp.adm.kbNone")
        : Object.keys(r.cut).length ? t("mp.adm.kbCut", { s: Object.keys(r.cut).map((k) => t("mp.sec." + k)).join(", ") }) : "";
    } catch {
      err.textContent = t("tl.err.other");
    }
    e.target.disabled = !1;
  };
  $$("#mpsave").onclick = async (e) => {
    // Before saving, every race heading is checked once more: the stored text is compared with the headings as they should be
    // (the emoji by the race's name or its server emoji); a race with no picture to show asks first.
    read();
    const odd = [...box.querySelectorAll(".mprace")].map((r) => r.querySelector("[data-race]").value.trim()).filter((n) => n && !S.emojis[n] && !/^ultimates?$/i.test(n.replace(/[^A-Za-z0-9]/g, "")) && !MP_RACE_ICO.includes(n.replace(/[^A-Za-z0-9]/g, "")));
    if (odd.length && !confirm(t("mp.adm.emoSure", { r: odd.join(", ") }))) return;
    err.textContent = "", e.target.disabled = !0;
    try {
      const body = { version: x.version, title: x.title, released: x.released, sections: x.sections, download: x.download, published: x.published };
      c && (body.id = c.id, body.updated = c.updated);
      const r = await MPAPI("save", body);
      c || (srcSave(r.changelog.id), store.set(srcKey(), "{}")), MP.data = null, adminToast(t("mp.adm.saved")), nav("/admin/map/" + r.changelog.id, !0);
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
  // The map files: the chosen file goes up in the parts the server asks for, each
  // tried again twice; the server keeps one file per platform.
  const files = c ? (c.files = c.files || {}) : {};
  const fileRow = (pf) => {
    const row = box.querySelector(`[data-pf="${pf}"]`), f = files[pf];
    row.querySelector("[data-cur]").innerHTML = f ? `<a href="${esc(f.url)}" download>${esc(f.name)}</a> · ${mpMb(f.size)} · ${t("mp.adm.dls", { n: f.downloads })}` : t("mp.adm.noFile");
    row.querySelector("[data-fdel]").hidden = !f;
  };
  const sendPart = async (st, n, blob) => {
    for (let tries = 1; ; tries++) {
      try {
        const r = await fetch(`/map/upload/part?upload=${st.upload}&n=${n}`, { method: "POST", headers: { "Content-Type": "application/octet-stream", Accept: "application/json" }, body: blob });
        const j = await r.json().catch(() => null);
        if (!r.ok || !j) throw Object.assign(new Error(j && j.error || "other"), { status: r.status });
        return j;
      } catch (ex) {
        if (tries >= 3 || ex.status && ex.status < 500 && ex.status !== 429) throw ex;
        await new Promise((ok) => setTimeout(ok, 1500 * tries));
      }
    }
  };
  c && MP_PLATFORMS.forEach(([pf, label]) => {
    const row = box.querySelector(`[data-pf="${pf}"]`), input = row.querySelector("input"), bar = row.querySelector("progress"), note = row.querySelector("[data-note]");
    fileRow(pf);
    input.onchange = async () => {
      const file = input.files[0];
      if (input.value = "", !file) return;
      if (!/\.w3[xm]$/i.test(file.name)) return note.className = "small mgerr", note.textContent = t("mp.err.bad_map_name");
      if (files[pf] && !confirm(t("mp.adm.replace", { p: label, n: files[pf].name }))) return;
      let st = null;
      row.classList.add("busy"), bar.hidden = !1, bar.value = 0, note.className = "small muted", note.textContent = "0%";
      try {
        st = await MPAPI("upload/start", { id: c.id, platform: pf, name: file.name, size: file.size });
        const parts = [];
        for (let n = 1; n <= st.parts; n++) {
          parts.push(await sendPart(st, n, file.slice((n - 1) * st.part, n * st.part)));
          bar.value = n / st.parts, note.textContent = `${Math.round(n / st.parts * 100)}% · ${mpMb(Math.min(file.size, n * st.part))} / ${mpMb(file.size)}`;
        }
        const d = await MPAPI("upload/done", { upload: st.upload, parts });
        files[pf] = d.file, MP.data = null, fileRow(pf), note.textContent = t("mp.adm.uploaded"), update();
      } catch (ex) {
        st && MPAPI("upload/abort", { upload: st.upload }).catch(() => {});
        note.className = "small mgerr", note.textContent = MPERR(ex.message);
      }
      row.classList.remove("busy"), bar.hidden = !0;
    };
    row.querySelector("[data-fdel]").onclick = async () => {
      if (!confirm(t("mp.adm.fileDelSure", { p: label, n: files[pf].name }))) return;
      try {
        await MPAPI("file/delete", { id: c.id, platform: pf }), delete files[pf], MP.data = null, fileRow(pf), note.textContent = "", update();
      } catch (ex) {
        note.className = "small mgerr", note.textContent = MPERR(ex.message);
      }
    };
  });
  // The technical list: the map repository's commits on a branch (GitHub, read by the
  // server), the admin picks the first and the last, the server digests the changes
  // between them into the technical section. "From" starts at the last commit before
  // the previous version came out.
  const gitNote = $$("#mpgitn"), gitGo = $$("#mpgitgo");
  const gitLoad = async (branch) => {
    gitNote.className = "small muted", gitNote.textContent = t("mp.adm.gitLoading"), gitGo.disabled = !0;
    try {
      const r = await MPAPI("git/commits?branch=" + encodeURIComponent(branch || ""));
      $$("#mpbr").innerHTML = r.branches.map((b) => `<option value="${esc(b)}"${b === r.branch ? " selected" : ""}>${esc(b)}</option>`).join("");
      const opt = (m) => `<option value="${m.sha}">${m.sha.slice(0, 7)} · ${new Date(m.date).toISOString().slice(0, 10)} · ${esc(m.message.split("\n")[0].slice(0, 70))}</option>`;
      const prev = (MP.data ? MP.data.changelogs : []).filter((o) => o.published && (!c || o.id !== c.id) && o.released < x.released).sort((a, b) => b.released - a.released)[0];
      const at = prev ? r.commits.findIndex((m) => Date.parse(m.date) < prev.released + 864e5) : -1;
      $$("#mpto").innerHTML = r.commits.map(opt).join(""), $$("#mpfrom").innerHTML = r.commits.map(opt).join("");
      $$("#mpfrom").selectedIndex = at > 0 ? at : Math.min(r.commits.length - 1, 20);
      gitNote.textContent = r.commits.length ? t("mp.adm.gitCount", { n: r.commits.length }) : t("mp.adm.gitNone"), gitGo.disabled = r.commits.length < 2;
    } catch (ex) {
      gitNote.className = "small mgerr", gitNote.textContent = MPERR(ex.message);
    }
  };
  $$("#mpgit").ontoggle = (e) => e.target.open && !$$("#mpto").options.length && gitLoad("");
  $$("#mpbr").onchange = (e) => gitLoad(e.target.value);
  gitGo.onclick = async () => {
    const from = $$("#mpfrom"), to = $$("#mpto");
    if (from.selectedIndex <= to.selectedIndex) return gitNote.className = "small mgerr", gitNote.textContent = t("mp.adm.gitOrder");
    // The draft goes into the race blocks, what belongs to no race into global changes.
    const global = box.querySelector('[data-s="global"]');
    if ((global.value.trim() || box.querySelector(".mprace")) && !confirm(t("mp.adm.gitReplace"))) return;
    gitGo.disabled = !0, gitNote.className = "small muted", gitNote.textContent = t("mp.adm.gitLoading");
    try {
      const r = await MPAPI(`git/compare?from=${from.value}&to=${to.value}&lang=${S.lang}`);
      const blocks = mpRaceBlocks(r.markdown), general = blocks.find(([n]) => n === r.general);
      box.querySelectorAll(".mprace").forEach((row) => row.remove());
      global.value = general ? general[1] : "";
      blocks.filter((b) => b !== general).forEach(([race, body]) => raceRow(race, body));
      src.git.clear(), src.kb.clear(), srcAdd("git", r.markdown), srcSave(c && c.id);
      update(), gitNote.textContent = `${r.info || ""} ${t("mp.adm.gitDone")}`.trim(), $$(".mpraces").scrollIntoView({ block: "start", behavior: "smooth" });
      // Patch notes the repository keeps, changed in the range: into the sections.
      (r.patchnotes || []).forEach((n) => {
        const b = document.createElement("button");
        b.type = "button", b.className = "btn ghost2 small mpnotes", b.textContent = t("mp.adm.notesGo", { f: n.name });
        b.onclick = () => {
          const m = mpImport(n.text);
          m.version && !$$("#mpver").value.trim() && ($$("#mpver").value = m.version);
          fill(m.sections), b.disabled = !0, b.textContent = t("mp.adm.notesDone", { f: n.name });
        };
        gitNote.append(" ", b);
      });
    } catch (ex) {
      gitNote.className = "small mgerr", gitNote.textContent = MPERR(ex.message);
    }
    gitGo.disabled = !1;
  };
  update();
}
