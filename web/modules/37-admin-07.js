async function adLog(box) {
  const S = AD.log, d = await AAPI(`log?page=${S.page}&q=${encodeURIComponent(S.q)}${S.kind ? "&kind=" + S.kind : ""}${S.by ? "&by=" + S.by : ""}`);
  box.innerHTML = `<div class="filters seg mglogkinds">${["", ...LOG_KINDS].map((k) => `<button type="button" data-kind="${k}" aria-pressed="${S.kind === k}">${t("adm.logKind." + (k || "all"))}</button>`).join("")}</div>
    <div class="filters"><span class="seg" role="group" aria-label="${logT("byLabel")}">${LOG_BY.map((k) => `<button type="button" data-by="${k}" aria-pressed="${S.by === k}">${logT("by." + k)}</button>`).join("")}</span><label class="sr" for="alq">${t("adm.search")}</label><input id="alq" type="search" placeholder="${t("adm.logSearch")}" value="${esc(S.q)}"><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <section class="panel">${logTable(d.log)}</section>${fpager(d.page, d.pages, (p) => "/admin/log/" + p)}`, box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adLog(box);
  });
  box.querySelectorAll("[data-kind]").forEach((b) => b.onclick = () => {
    S.kind = b.dataset.kind, S.page = 1, adLog(box);
  });
  box.querySelectorAll("[data-by]").forEach((b) => b.onclick = () => {
    S.by = b.dataset.by, S.page = 1, adLog(box);
  });
  let tmr;
  $("#alq").oninput = (e) => {
    clearTimeout(tmr), tmr = setTimeout(() => {
      S.q = e.target.value.trim(), S.page = 1, adLog(box).then(() => {
        const i = $("#alq");
        i.focus(), i.setSelectionRange(i.value.length, i.value.length);
      });
    }, 300);
  };
}
