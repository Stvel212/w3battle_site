async function ratingHistory(tag, ms, limit = 60) {
  const mine = ms.filter((m) => m.status === "validated" && m.players.some((p) => sameTag(p.tag, tag))).slice(0, limit);
  return (await Promise.all(mine.map((m) => loadRating(m.id).then((r) => ({ m, r }))))).map(({ m, r }) => {
    const p = m.players.find((x) => sameTag(x.tag, tag)), v = r && r[p.slot];
    return v ? { m, before: v[0], change: v[1], after: v[0] + v[1], win: p.result === "WIN" } : null;
  }).filter(Boolean).sort((a, b) => a.m.t - b.m.t);
}
