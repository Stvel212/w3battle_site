// The seasons of the rating, as src/seasons.js has them: season 0, the test one, is all
// history before 1 December 2026; each later season starts at midnight Moscow. After the last
// one listed it stays the current one.
const SEASONS = [
  { no: 0, from: null, to: Date.UTC(2026, 10, 30, 21), name: "test" },
  { no: 1, from: Date.UTC(2026, 10, 30, 21), to: Date.UTC(2027, 1, 28, 21), name: "winter" },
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
// Its name: "Season 0 «Test»", "Season 1 «Winter»".
function seasonTitle(no) {
  const name = SEASONS[no]?.name;
  return name ? t("season.titled", { q: no, name: t("season.names." + name) }) : t("season.name", { q: no });
}
const seasonKey = (no) => `S${no}`, SS = { cache: /* @__PURE__ */ new Map(), reading: /* @__PURE__ */ new Map() };
