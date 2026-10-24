async function streamsPanel(box) {
  if (!box) return;
  const d = await loadStreams(), list = (d.streams || []).filter(Boolean);
  if (!list.length) {
    box.innerHTML = `<div class="empty">${t("str.empty")}</div>`;
    return;
  }
  const tw = list.filter((s) => s.platform === "twitch" && s.channel), main = tw.find((s) => s.live) || tw[0] || null, player = () => {
    if (!main) return "";
    const canEmbed = !!location.hostname && location.protocol === "https:";
    if (canEmbed && (main.live || STR.play))
      return `<div class="strplayer"><iframe src="${`https://player.twitch.tv/?channel=${encodeURIComponent(main.channel)}&${twParents()}&muted=true&autoplay=${main.live ? "true" : "false"}`}" title="${esc(main.name)} — Twitch" allowfullscreen allow="autoplay; fullscreen" loading="lazy"></iframe></div>`;
    const bg = main.live && main.thumb && safeWebUrl(main.thumb) ? `style="background-image:url(${esc(JSON.stringify(safeWebUrl(main.thumb)))})"` : "";
    return `<div class="strplayer strcover${main.live ? " on" : ""}" ${bg}>
        <div class="strcov-in">
          ${strAva(main, "strava big")}
          <div class="strcov-t"><b>${esc(main.name)}</b>
            ${main.live ? `<span class="strlive">${t("str.liveLead")}${main.viewers != null ? " · " + t("str.viewers", { n: main.viewers }) : ""}</span>${main.title ? `<span class="strtitle">${esc(main.title)}</span>` : ""}` : `<span class="strtitle">${esc(main.note || t((main.unknown ?? d.unknown) ? "str.unknownLead" : "str.offlineLead"))}</span>`}</div>
          <div class="strbtns">${canEmbed ? `<button type="button" class="btn primary strplay" data-strplay><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>${t("str.watch")}</button>` : ""}
            <a class="btn ghost strtw" href="${esc(safeWebUrl(main.url))}" target="_blank" rel="noopener">${twIcon}${t("str.openTwitch")}</a></div>
        </div>
      </div>`;
  }, row = (s) => `<a class="strrow${s.live ? " on" : ""}${s === main ? " cur" : ""}" href="${esc(safeWebUrl(s.url))}" target="_blank" rel="noopener">
      ${strAva(s, "strava")}
      <span class="strn"><b>${esc(s.name)}</b><small>${s.live ? esc(s.title || "") : esc(s.note || (s.auto ? t("str.found") : s.platform === "twitch" ? "twitch.tv/" + s.channel : s.url.replace(/^https:\/\/(www\.)?/, "")))}</small></span>
      <span class="strst">${s.live ? `<span class="strdot"></span>${s.viewers != null ? t("str.viewers", { n: s.viewers }) : t("str.live")}` : `<span class="muted small">${t((s.unknown ?? d.unknown) ? "str.unknown" : "str.offline")}</span>`}</span>
      <span class="strpf ${esc(s.platform)}">${strIcon(s.platform)}</span>
    </a>`;
  box.innerHTML = `${player()}
    <div class="strlist">${list.map(row).join("")}</div>
    <p class="muted small strjoin">${t("str.join")}</p>`;
  const pb = box.querySelector("[data-strplay]");
  pb && (pb.onclick = () => {
    STR.play = !0, streamsPanel(box);
  });
}
