function playerAgg(tag, ms) {
  const mine = ms.filter((m) => m.players.some((x) => sameTag(x.tag, tag))), me = (m) => m.players.find((x) => sameTag(x.tag, tag)), rows = mine.map((m) => ({ m, p: me(m) })), placed = rows.filter((x) => x.p.place && x.m.hasStats), places = [0, 0, 0, 0];
  placed.forEach((x) => places[x.p.place - 1]++);
  const avgPlace = placed.length ? placed.reduce((a, x) => a + x.p.place, 0) / placed.length : null, alive = placed.filter((x) => x.p.alive), avgAlive = alive.length ? alive.reduce((a, x) => a + x.p.alive, 0) / alive.length : null, races = {};
  placed.forEach((x) => {
    const r = races[x.p.race] || (races[x.p.race] = { n: 0, w: 0, ps: 0 });
    r.n++, x.p.place === 1 && r.w++, r.ps += x.p.place;
  });
  const raceList = Object.entries(races).map(([c, r]) => ({ c, n: r.n, w: r.w, wr: pct(r.w, r.n), place: r.ps / r.n })).sort((a, b) => b.n - a.n || a.place - b.place), bonus = {};
  placed.forEach((x) => x.p.bonus.forEach((b) => {
    const r = bonus[b] || (bonus[b] = { n: 0, w: 0, ps: 0 });
    r.n++, x.p.place === 1 && r.w++, r.ps += x.p.place;
  }));
  const bonusList = Object.entries(bonus).map(([c, r]) => ({ c, n: r.n, w: r.w, wr: pct(r.w, r.n), place: r.ps / r.n })).sort((a, b) => b.n - a.n || a.place - b.place), riv = {};
  rows.forEach(({ m, p }) => m.players.forEach((o) => {
    if (sameTag(o.tag, tag)) return;
    const r = riv[o.tag] || (riv[o.tag] = { tag: o.tag, n: 0, up: 0, down: 0 });
    r.n++;
    const a = p.place || (p.result === "WIN" ? 1 : null), b = o.place || (o.result === "WIN" ? 1 : null);
    a && b ? a < b ? r.up++ : b < a && r.down++ : p.result === "WIN" ? r.up++ : o.result === "WIN" && r.down++;
  }));
  const rivals = Object.values(riv).sort((a, b) => b.n - a.n || b.up - b.down - (a.up - a.down)), form = rows.filter((x) => x.p.result === "WIN" || x.p.result === "LOSS").slice(0, 10);
  return { mine, rows, placed, places, avgPlace, avgAlive, raceList, bonusList, rivals, form, realTag: rows.length ? rows[0].p.tag : tag };
}
