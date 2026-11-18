async function adForum(box) {
  box.innerHTML = `<div class="mgsplit"><section id="mgsecs">${loadingBox()}</section><section id="mgposts">${loadingBox()}</section></div>`, adSections($("#mgsecs")).catch((e) => {
    $("#mgsecs").innerHTML = `<div class="panel empty">${AERR(e)}</div>`;
  }), adPosts($("#mgposts")).catch((e) => {
    $("#mgposts").innerHTML = `<div class="panel empty">${AERR(e)}</div>`;
  });
}
async function adSections(box) {
  const d = await AAPI("sections");
  if (!d.perms.sections) {
    box.innerHTML = `<div class="panel mgbox"><h2>${t("adm.sections")}</h2><p class="muted">${t("adm.sectionsNoRight")}</p>${d.cats.map((c) => `<h3>${esc(c.ru)}</h3><ul>${c.items.map((x) => `<li>${esc(x.ru[0])} <span class="muted small">${t("forum.nTopics", { n: x.topics || 0 })}</span></li>`).join("")}</ul>`).join("")}</div>`;
    return;
  }
  let cats = JSON.parse(JSON.stringify(d.cats));
  const orig = /* @__PURE__ */ new Map();
  d.cats.forEach((c) => c.items.forEach((x) => orig.set(x.id, x)));
  const icons = Object.keys(FI), slug = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 24) || "sec";
  function draw(errSec) {
    const allIds = cats.flatMap((c) => c.items.map((x) => x.id)), removed = [...orig.values()].filter((x) => !allIds.includes(x.id) && x.topics > 0);
    box.innerHTML = `<div class="panel mgbox mgsec"><div class="sec-h"><h2>${t("adm.sections")}</h2><button type="button" class="chipbtn" data-addcat>+ ${t("adm.addCat")}</button></div>
      <p class="muted small">${t("adm.sectionsHint")}</p>
      ${cats.map((c, ci) => `<fieldset class="mgcat" data-ci="${ci}"><legend class="sr">${esc(c.ru)}</legend>
        <div class="mgcath"><input data-f="cru" value="${esc(c.ru)}" aria-label="${t("adm.catName")}" placeholder="${t("adm.catName")}"><input data-f="cen" value="${esc(c.en || "")}" aria-label="${t("adm.catNameEn")}" placeholder="EN" class="mgen">
          <span class="mgmove"><button type="button" data-cu="${ci}" ${ci ? "" : "disabled"} aria-label="${t("adm.up")}">↑</button><button type="button" data-cd="${ci}" ${ci < cats.length - 1 ? "" : "disabled"} aria-label="${t("adm.down")}">↓</button>
          <button type="button" data-cdel="${ci}" ${c.items.length ? `disabled title="${t("adm.catNotEmpty")}"` : ""} aria-label="${t("adm.delete")}">✕</button></span></div>
        ${c.items.map((x, si) => `<div class="mgsrow${errSec === x.id ? " err" : ""}" data-si="${si}">
          <select data-f="icon" aria-label="${t("adm.icon")}" class="mgico">${icons.map((k) => `<option value="${k}"${x.icon === k ? " selected" : ""}>${t("adm.icons." + k)}</option>`).join("")}</select>${ficon(x.icon)}
          <div class="mgsf"><input data-f="t" value="${esc(x.ru[0] || "")}" placeholder="${t("adm.secTitle")}" aria-label="${t("adm.secTitle")}"><input data-f="d" value="${esc(x.ru[1] || "")}" placeholder="${t("adm.secDesc")}" aria-label="${t("adm.secDesc")}">
            <details><summary class="small muted">English · id: ${esc(x.id)}${orig.has(x.id) ? ` · ${t("forum.nTopics", { n: orig.get(x.id).topics })}` : ` · ${t("adm.new")}`}</summary><input data-f="te" value="${esc(x.en && x.en[0] || "")}" placeholder="${esc(uiText("Название","Title"))}"><input data-f="de" value="${esc(x.en && x.en[1] || "")}" placeholder="${esc(uiText("Описание","Description"))}"></details></div>
          <label class="small mgro"><input type="checkbox" data-f="ro"${x.ro ? " checked" : ""}> ${t("adm.ro")}</label>
          <span class="mgmove"><button type="button" data-su="${si}" aria-label="${t("adm.up")}">↑</button><button type="button" data-sd="${si}" aria-label="${t("adm.down")}">↓</button><button type="button" data-sdel="${si}" aria-label="${t("adm.delete")}">✕</button></span></div>`).join("")}
        <button type="button" class="linkbtn" data-addsec="${ci}">+ ${t("adm.addSec")}</button></fieldset>`).join("")}
      ${removed.length ? `<div class="mgmoves"><b class="small">${t("adm.moveTopics")}</b>${removed.map((x) => `<label class="small">«${esc(x.ru[0])}» (${t("forum.nTopics", { n: x.topics })}) → <select data-mv="${x.id}">${cats.flatMap((c) => c.items).map((y) => `<option value="${y.id}">${esc(y.ru[0] || y.id)}</option>`).join("")}</select></label>`).join("")}</div>` : ""}
      <div class="mgsave"><span class="mgerr" role="alert"></span><button type="button" class="btn ghost2" data-reset>${t("adm.reset")}</button><button type="button" class="btn primary" data-save>${t("adm.save")}</button></div></div>`, bind();
  }
  function read() {
    box.querySelectorAll(".mgcat").forEach((fs) => {
      const c = cats[+fs.dataset.ci];
      c.ru = fs.querySelector("[data-f=cru]").value, c.en = fs.querySelector("[data-f=cen]").value, fs.querySelectorAll(".mgsrow").forEach((r) => {
        const x = c.items[+r.dataset.si];
        x.icon = r.querySelector("[data-f=icon]").value, x.ru = [r.querySelector("[data-f=t]").value, r.querySelector("[data-f=d]").value], x.en = [r.querySelector("[data-f=te]").value, r.querySelector("[data-f=de]").value], x.ro = r.querySelector("[data-f=ro]").checked;
      });
    });
  }
  const swap = (a, i, j) => {
    [a[i], a[j]] = [a[j], a[i]];
  };
  function bind() {
    const on = (sel, fn) => box.querySelectorAll(sel).forEach((b) => b.onclick = () => {
      read(), fn(b), draw();
    });
    on("[data-addcat]", () => cats.push({ cat: "cat-" + Date.now().toString(36).slice(-4), ru: t("adm.newCat"), en: "", items: [] })), on("[data-cu]", (b) => swap(cats, +b.dataset.cu, +b.dataset.cu - 1)), on("[data-cd]", (b) => swap(cats, +b.dataset.cd, +b.dataset.cd + 1)), on("[data-cdel]", (b) => cats.splice(+b.dataset.cdel, 1)), on("[data-addsec]", (b) => {
      const title = t("adm.newSec");
      let id = slug("section-" + Date.now().toString(36).slice(-4));
      cats[+b.dataset.addsec].items.push({ id, icon: "talk", ro: !1, ru: [title, ""], en: ["", ""] });
    }), box.querySelectorAll(".mgcat").forEach((fs) => {
      const c = cats[+fs.dataset.ci];
      fs.querySelectorAll("[data-su]").forEach((b) => b.onclick = () => {
        read();
        const i = +b.dataset.su;
        if (i > 0) swap(c.items, i, i - 1);
        else {
          const ci = +fs.dataset.ci;
          ci > 0 && cats[ci - 1].items.push(c.items.shift());
        }
        draw();
      }), fs.querySelectorAll("[data-sd]").forEach((b) => b.onclick = () => {
        read();
        const i = +b.dataset.sd;
        if (i < c.items.length - 1) swap(c.items, i, i + 1);
        else {
          const ci = +fs.dataset.ci;
          ci < cats.length - 1 && cats[ci + 1].items.unshift(c.items.pop());
        }
        draw();
      }), fs.querySelectorAll("[data-sdel]").forEach((b) => b.onclick = () => {
        read(), c.items.splice(+b.dataset.sdel, 1), draw();
      });
    }), box.querySelectorAll("[data-f=icon]").forEach((s) => s.onchange = () => {
      s.nextElementSibling.outerHTML = ficon(s.value);
    }), box.querySelector("[data-reset]").onclick = () => {
      cats = JSON.parse(JSON.stringify(d.cats)), draw();
    }, box.querySelector("[data-save]").onclick = async () => {
      read();
      const err = box.querySelector(".mgerr");
      err.textContent = "";
      const moves = {};
      box.querySelectorAll("[data-mv]").forEach((s) => moves[s.dataset.mv] = s.value);
      const body = { cats: cats.map((c) => ({ cat: c.cat, ru: c.ru, en: c.en, items: c.items.map((x) => ({ id: x.id, icon: x.icon, ro: x.ro, ru: x.ru, en: x.en })) })), moves };
      try {
        const r = await AAPI("sections", body);
        adminToast(t("adm.done.sections")), d.cats = r.cats, cats = JSON.parse(JSON.stringify(r.cats)), orig.clear(), r.cats.forEach((c) => c.items.forEach((x) => orig.set(x.id, x))), draw();
      } catch (e) {
        err.textContent = AERR(e), e.data && e.data.section && (draw(e.data.section), box.querySelector(".mgerr").textContent = AERR(e));
      }
    };
  }
  draw();
}
async function adPosts(box) {
  const S = AD.posts, d = await AAPI(`posts?page=${S.page}&q=${encodeURIComponent(S.q)}`);
  box.innerHTML = `<div class="panel mgbox"><div class="sec-h"><h2>${t("adm.recentPosts")}</h2><span class="muted small">${t("adm.total", { n: d.total })}</span></div>
    <input id="apq" type="search" placeholder="${t("adm.postSearch")}" value="${esc(S.q)}" aria-label="${t("adm.postSearch")}">
    ${d.posts.length ? `<ul class="mgposts">${d.posts.map((p) => `<li><div class="mgph"><a href="${href("forum", "t", p.topic, "p" + p.id)}" class="ell"><b>${p.first ? "" : t("forum.re") + " "}${esc(p.title)}</b></a>${p.pinned ? " 📌" : ""}${p.locked ? " 🔒" : ""}</div>
      <div class="small muted">${adWho(p.bt)} · ${fdate(p.at)}</div><p class="small mgsnip">${esc(p.text.replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi, ""))}</p>
      <div class="mgpa"><a class="chipbtn" href="${href("forum", "t", p.topic, "p" + p.id)}">${t("adm.open")}</a><button type="button" class="chipbtn danger" data-pdel="${p.id}" data-first="${p.first ? 1 : 0}">${p.first ? t("forum.delTopic") : t("forum.delete")}</button></div></li>`).join("")}</ul>` : `<p class="muted">${t("forum.noPosts")}</p>`}
    ${fpager(d.page, d.pages, (p) => "/admin/forum/" + p)}</div>`, box.querySelectorAll(".fpager a").forEach((a) => a.onclick = (e) => {
    e.preventDefault(), S.page = +a.getAttribute("href").split("/").pop(), adPosts(box);
  });
  let tmr;
  $("#apq").oninput = (e) => {
    clearTimeout(tmr), tmr = setTimeout(() => {
      S.q = e.target.value.trim(), S.page = 1, adPosts(box).then(() => {
        const i = $("#apq");
        i.focus(), i.setSelectionRange(i.value.length, i.value.length);
      });
    }, 300);
  }, box.querySelectorAll("[data-pdel]").forEach((b) => b.onclick = async () => {
    if (b.dataset.sure !== "1") {
      b.dataset.sure = "1", b.textContent = t("forum.sure");
      return;
    }
    try {
      await FAPI("delete", { post: +b.dataset.pdel }), adminToast(t("adm.done.deleted")), adPosts(box);
    } catch (e) {
      adminToast(FERR(e.message));
    }
  });
}
