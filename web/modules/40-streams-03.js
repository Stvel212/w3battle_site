async function adStreams(box) {
  let list = ((await AAPI("streamers")).list || []).map((x) => Object.assign({}, x));
  const P = ["twitch", "youtube", "kick"], draw = () => {
    box.innerHTML = `<div class="sec-h"><h2>${t("adm.st.title")}</h2></div><p class="muted small">${t("adm.st.hint")}</p>
      <section class="panel mgbox mgst">
        ${list.map((x, i) => `<div class="strow" data-i="${i}"><span class="strnum">${i + 1}</span>
          <label class="tf"><span>${t("adm.st.platform")}</span><select data-f="platform">${P.map((p) => `<option value="${p}"${p === x.platform ? " selected" : ""}>${p === "other" ? "—" : p[0].toUpperCase() + p.slice(1)}</option>`).join("")}</select></label>
          <label class="tf"><span>${t("adm.st.channel")}</span><input data-f="channel" maxlength="60" value="${esc(x.channel || x.url || "")}" placeholder="${t("adm.st.channelPh")}"></label>
          <label class="tf"><span>${t("adm.st.name")}</span><input data-f="name" maxlength="40" value="${esc(x.name || "")}"></label>
          <label class="tf"><span>${t("adm.st.note")}</span><input data-f="note" maxlength="120" value="${esc(x.note || "")}" placeholder="${t("adm.st.notePh")}"></label>
          <span class="stbtn">${i ? `<button type="button" class="btn ghost2 small" data-up title="${t("adm.st.up")}">↑</button>` : ""}<button type="button" class="btn ghost2 small" data-del title="${t("adm.st.del")}">✕</button></span></div>`).join("") || `<p class="muted">${t("str.empty")}</p>`}
        <div class="mgsave"><button type="button" class="btn ghost2" data-add>+ ${t("adm.st.add")}</button><span class="mgerr" role="alert"></span><button type="button" class="btn primary" data-save>${t("adm.save")}</button></div>
      </section>`;
    const sync = () => box.querySelectorAll(".strow").forEach((r) => {
      const x = list[+r.dataset.i];
      r.querySelectorAll("[data-f]").forEach((el) => {
        x[el.dataset.f] = el.value.trim();
      });
    });
    box.querySelectorAll(".strow").forEach((r) => {
      const i = +r.dataset.i, del = r.querySelector("[data-del]");
      del && (del.onclick = () => {
        sync(), list.splice(i, 1), draw();
      });
      const up = r.querySelector("[data-up]");
      up && (up.onclick = () => {
        sync(), [list[i - 1], list[i]] = [list[i], list[i - 1]], draw();
      });
    }), box.querySelector("[data-add]").onclick = () => {
      sync(), list.push({ platform: "twitch", channel: "", name: "", note: "" }), draw();
    }, box.querySelector("[data-save]").onclick = async () => {
      sync();
      const out = list.map((x) => /^https:\/\//i.test(x.channel) && !/twitch\.tv|kick\.com|youtube\.com/i.test(x.channel) ? Object.assign({}, x, { url: x.channel, channel: "" }) : x);
      try {
        list = (await AAPI("streamers", { list: out })).list.map((x) => Object.assign({}, x)), STR.data = null, adminToast(t("adm.st.saved")), draw();
      } catch (e) {
        box.querySelector(".mgerr").textContent = AERR(e);
      }
    };
  };
  draw();
}
