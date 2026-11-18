function avatar(tag, raceList) {
  if(window.W3_NEW_DESIGN)return '<div class="ava custom-avatar"><img class="custom-profile-photo" src="/assets/chaos/w3-avatar-v1.svg" alt="W3Battle"></div>';
  const top = raceList && raceList[0];
  if (top) return `<div class="ava">${icon(top.c, 96, codeName(top.c))}</div>`;
  let h = 0;
  for (const ch of String(tag)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return `<div class="ava ini" style="--h:${h}"><span>${esc(initials(String(tag).split("#")[0]))}</span></div>`;
}
const PF = { tab: "history", q: "", per: +(store.get("pper") || 10), page: 1 };
