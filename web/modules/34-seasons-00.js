// The seasons of the rating, as src/seasons.js has them: season 0 is all history before
// the first reset; at each later season's start (midnight UTC) every rating goes back to
// the initial one with placement games again. After the last one listed it stays current.
const SEASONS = [
  { no: 0, from: null, to: Date.UTC(2026, 11, 1) },
  { no: 1, from: Date.UTC(2026, 11, 1), to: Date.UTC(2027, 2, 1), name: "winter" },
];
function seasonOf(ts) {
  let no = 0;
  for (const s of SEASONS) if (s.from !== null && ts >= s.from) no = s.no;
  return no;
}
function seasonRange(no) {
  const s = SEASONS[no];
  return { from: s.from ?? 0, to: s.to };
}
// Its name: "Season 1 «Winter»", or "Season 0".
function seasonTitle(no) {
  const name = SEASONS[no]?.name;
  return name ? t("season.titled", { q: no, name: t("season.names." + name) }) : t("season.name", { q: no });
}
const seasonKey = (no) => `S${no}`, SS = { cache: /* @__PURE__ */ new Map(), reading: /* @__PURE__ */ new Map() };
