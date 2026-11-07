async function adSeason(box) {
  await loadSeasonPrizes();
  const cur = seasonOf(nowRef()), keys = ["default"];
  for (let y = cur.y; y <= cur.y + 1; y++) for (let q = 1; q <= 4; q++) (y > cur.y || q >= cur.q) && keys.push(seasonKey(y, q));
  for (const k of Object.keys(SPZ.data || {})) keys.includes(k) || keys.push(k);
  AD.pkey = keys.includes(AD.pkey) ? AD.pkey : seasonKey(cur.y, cur.q);
  const keyLabel = (k) => {
    if (k === "default") return t("adm.sp.default");
    const [y, q] = k.split("-Q");
    return `${t("season.name", { q: seasonNo(y, q) })} · ${y}${k === seasonKey(cur.y, cur.q) ? " · " + t("season.now").toLowerCase() : ""}${SPZ.data && SPZ.data[k] ? " ✓" : ""}`;
  }, draw = () => {
    const k = AD.pkey, own = (SPZ.data || {})[k], base = own || k !== "default" && SPZ.data && SPZ.data.default || [], [y, q] = k === "default" ? [null, null] : k.split("-Q").map(Number);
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
      SPZ.data = Object.assign({}, keep, { [k]: places }), $("#sppv").innerHTML = [1, 2, 3].map((p) => `<div class="prize p${p}"><span class="medal m${p}">${p}</span><div class="pbody"><span class="lbl">${t("season.place", { n: p })}</span>${prizeBody(p, k === "default" ? null : y, q)}</div></div>`).join(""), SPZ.data = keep;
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
// CustomMapData/SurvivalChaos). Warcraft runs it with Preloader: the map reads the
// line into an ability tooltip, checks the BattleTag against its own player and
// shares the skins (map-patches/season-rewards.patch). Not signed yet.
const RW_CARRIER = 1097690227; // 'Amls', the map's carrier ability
function rewardsTestBox() {
  return `<section class="panel mgbox mgrw"><h3>${t("adm.rw.title")}</h3><p class="muted small">${t("adm.rw.hint")}</p>
    <label class="tf"><span>BattleTag</span><input id="rwtag" maxlength="40" placeholder="Name#1234" autocomplete="off"></label>
    <label class="tf"><span>${t("adm.rw.hero")}</span><input id="rwhero" type="number" min="0" max="99" value="1"></label>
    <label class="tf"><span>${t("adm.rw.super")}</span><input id="rwsuper" type="number" min="0" max="99" value="1"></label>
    <div class="mgsave"><span class="mgerr" role="alert" id="rwerr"></span><button type="button" class="btn primary" id="rwdl">${t("adm.rw.download")}</button></div>
  </section>`;
}
function rewardsFile(tag, hero, superUnit) {
  const line = `v1|${tag}|${hero}|${superUnit}`;
  return `function PreloadFiles takes nothing returns nothing

	call PreloadStart()
	call Preload( "")
call BlzSetAbilityTooltip(${RW_CARRIER}, "${line}", 0)
//" )
	call PreloadEnd( 0.0 )

endfunction

`;
}
function bindRewardsTest(box) {
  const btn = box.querySelector("#rwdl");
  btn && (btn.onclick = () => {
    const tag = box.querySelector("#rwtag").value.trim(), num = (id) => Math.trunc(Number(box.querySelector(id).value));
    const hero = num("#rwhero"), superUnit = num("#rwsuper"), err = box.querySelector("#rwerr");
    // A BattleTag never holds a quote, backslash or bar: nothing can break out of the file's string.
    if (!/^[^#\s"\\|]{2,16}#\d{3,8}$/u.test(tag)) return void (err.textContent = t("adm.rw.badTag"));
    if (![hero, superUnit].every((n) => n >= 0 && n <= 99)) return void (err.textContent = t("adm.rw.badSkin"));
    err.textContent = "";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([rewardsFile(tag, hero, superUnit)], { type: "text/plain" }));
    a.download = "rewards.pld", document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
}
