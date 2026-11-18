pages.guide = async function() {
  const ids = ["about", "start", "modes", "gold", "cmd", "rating", "credits"], names = [['Об игре','About'],['Как начать','Getting started'],['Режимы','Modes'],['Золото и здания','Gold and buildings'],['Команды','Commands'],['Рейтинг','Rating'],['Авторы','Credits']].map(pair=>uiText(...pair));
  app.innerHTML = `<div class="wrap"><main class="page">
    <header><h1>${t("guide.title")}</h1><p>${t("guide.sub")}</p></header>
    <div class="guide"><nav aria-label="${t("guide.title")}">${ids.map((id, i) => `<a href="#g-${id}" data-jump="g-${id}">${names[i]}</a>`).join("")}</nav>
    <article class="prose">${window.GUIDE[lang] ?? window.GUIDE.en}</article></div>
  </main></div>`, app.querySelectorAll("[data-jump]").forEach((a) => a.onclick = (e) => {
    e.preventDefault();
    const el = document.getElementById(a.dataset.jump);
    el && el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
};
