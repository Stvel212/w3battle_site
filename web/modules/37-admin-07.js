async function adLog(box) {
  const S = AD.log, d = await AAPI(`log?page=${S.page}&q=${encodeURIComponent(S.q)}`);
  box.innerHTML = `<div class="filters"><label class="sr" for="alq">${t("adm.search")}</label><input id="alq" type="search" placeholder="${t("adm.logSearch")}" value="${esc(S.q)}"><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <section class="panel">${logTable(d.log)}</section>${fpager(d.page, d.pages, (p) => "#/admin/log/" + p)}`, box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adLog(box);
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
