async function adSeason(box) {
  await loadSeasonPrizes();
  // The prizes of the current season and the ones after it; season 0's were kept under 2026-Q4.
  const cur = seasonOf(nowRef()), keys = ["default", ...SEASONS.filter((s) => s.no >= cur).map((s) => seasonKey(s.no))];
  for (const k of Object.keys(SPZ.data || {})) keys.includes(k) || keys.push(k);
  AD.pkey = keys.includes(AD.pkey) ? AD.pkey : seasonKey(cur);
  const keyNo = (k) => /^S\d+$/.test(k) ? +k.slice(1) : k === "2026-Q4" ? 0 : null;
  const keyLabel = (k) => {
    if (k === "default") return t("adm.sp.default");
    const no = keyNo(k);
    return `${no == null ? k : seasonTitle(no) + (/^S/.test(k) ? "" : " (" + k + ")")}${no === cur && /^S/.test(k) ? " · " + t("season.now").toLowerCase() : ""}${SPZ.data && SPZ.data[k] ? " ✓" : ""}`;
  }, draw = () => {
    const k = AD.pkey, own = (SPZ.data || {})[k], base = own || k !== "default" && SPZ.data && SPZ.data.default || [], no = k === "default" ? null : keyNo(k);
    box.innerHTML = `<div class="sec-h"><h2>${t("adm.sp.title")}</h2></div><p class="muted small">${t("adm.sp.hint", { n: SEASON.MIN_GAMES })}</p>
      <section class="panel mgbox mgsp">
        <label class="tf"><span>${t("adm.sp.for")}</span><select id="spkey">${keys.map((x) => `<option value="${x}"${x === k ? " selected" : ""}>${esc(keyLabel(x))}</option>`).join("")}</select></label>
        ${k !== "default" && !own ? `<p class="muted small">${t("adm.sp.inherits")}</p>` : ""}
        ${[1, 2, 3].map((p) => {
      const v = base[p - 1] || {};
      return `<div class="sprow"><span class="medal m${p}">${p}</span>
          <label class="tf"><span>${t("adm.sp.text")}</span><input data-tx="${p - 1}" maxlength="80" value="${esc(v.text || "")}" placeholder="${t("adm.sp.textPh")}"></label>
          <label class="tf"><span>${t("adm.sp.note")}</span><input data-nt="${p - 1}" maxlength="160" value="${esc(v.note || "")}" placeholder="${t("adm.sp.notePh")}"></label></div>`;
    }).join("")}
        <div class="sppreview"><span class="small muted">${t("adm.sp.preview")}</span><div class="prizes" id="sppv"></div></div>
        <div class="mgsave"><span class="mgerr" role="alert"></span>${k !== "default" && own ? `<button type="button" class="btn ghost2" data-reset>${t("adm.sp.reset")}</button>` : ""}<button type="button" class="btn primary" data-save>${t("adm.save")}</button></div>
      </section>` + rewardsTestBox();
    const read = () => [0, 1, 2].map((i) => ({ text: box.querySelector(`[data-tx="${i}"]`).value.trim(), skin: '', note: box.querySelector(`[data-nt="${i}"]`).value.trim() })), pv = () => {
      const places = read(), keep = SPZ.data;
      SPZ.data = Object.assign({}, keep, { [k]: places }), $("#sppv").innerHTML = [1, 2, 3].map((p) => `<div class="prize p${p}"><span class="medal m${p}">${p}</span><div class="pbody"><span class="lbl">${t("season.place", { n: p })}</span>${prizeBody(p, no)}</div></div>`).join(""), SPZ.data = keep;
    };
    box.querySelectorAll("input, select").forEach((el) => el.addEventListener(el.tagName === "SELECT" ? "change" : "input", pv)), pv(), $("#spkey").onchange = (e) => {
      AD.pkey = e.target.value, draw();
    };
    const err = box.querySelector(".mgerr");
    box.querySelector("[data-save]").onclick = async () => {
      try {
        const r = await AAPI("season-prizes", { key: k, places: read() });
        SPZ.data = r.prizes, adminToast(t("adm.sp.saved")), draw();
      } catch (e) {
        err.textContent = AERR(e);
      }
    };
    const rs = box.querySelector("[data-reset]");
    rs && (rs.onclick = async () => {
      try {
        const r = await AAPI("season-prizes", { key: k, reset: !0 });
        SPZ.data = r.prizes, adminToast(t("adm.sp.saved")), draw();
      } catch (e) {
        err.textContent = AERR(e);
      }
    });
    bindRewardsTest(box);
  };
  draw();
}

// Season rewards, a test: the player's rewards file for the map (rewards.pld in
// CustomMapData/SurvivalChaos). The server signs it (REWARDS_KEY): the file holds
// the skins and a check code over the BattleTag, and the map computes the code
// again from its own player's name (map-patches/season-rewards-signed.patch).
function rewardsTestBox() {
  return `<section class="panel mgbox mgrw"><h3>${t("adm.rw.title")}</h3><p class="muted small">${t("adm.rw.hint")}</p>
    <label class="tf"><span>BattleTag</span><input id="rwtag" maxlength="40" placeholder="Name#1234" autocomplete="off"></label>
    <label class="tf"><span>${t("adm.rw.hero")}</span><input id="rwhero" type="number" min="0" max="99" value="1"></label>
    <label class="tf"><span>${t("adm.rw.super")}</span><input id="rwsuper" type="number" min="0" max="99" value="1"></label>
    <div class="mgsave"><span class="mgerr" role="alert" id="rwerr"></span><button type="button" class="btn primary" id="rwdl">${t("adm.rw.download")}</button></div>
  </section>`;
}
function bindRewardsTest(box) {
  const btn = box.querySelector("#rwdl");
  btn && (btn.onclick = async () => {
    const tag = box.querySelector("#rwtag").value.trim(), num = (id) => Math.trunc(Number(box.querySelector(id).value));
    const hero = num("#rwhero"), superUnit = num("#rwsuper"), err = box.querySelector("#rwerr");
    if (!/^[^#\s"\\|]{2,16}#\d{3,8}$/u.test(tag)) return void (err.textContent = t("adm.rw.badTag"));
    if (![hero, superUnit].every((n) => n >= 0 && n <= 99) || hero + superUnit === 0) return void (err.textContent = t("adm.rw.badSkin"));
    err.textContent = "", btn.disabled = !0;
    try {
      const r = await AAPI("season-rewards-file", { battletag: tag, hero, super: superUnit });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([r.file], { type: "text/plain" }));
      a.download = "rewards.pld", document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    } catch (e) {
      err.textContent = e.message === "rewards_key_missing" ? t("adm.rw.noKey") : e.message === "bad_skin" ? t("adm.rw.badSkin") : e.message === "bad_battletag" ? t("adm.rw.badTag") : AERR(e);
    } finally {
      btn.disabled = !1;
    }
  });
}
