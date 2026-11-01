// The maps whose games count for the ladder, by the name the bot reports (the
// map's own name in war3map.w3i). A new ranked build is added here.
export const rankedMaps = ["Survival Chaos Reforged Rank", "Survival Chaos Reborn",
  "Survival Chaos Reforged 1.59a Ranked", "Survival Chaos Reborn 1.59a_fix5 Ranked"];
export const rankedMapsSql = `(${rankedMaps.map((n) => `'${n}'`).join(",")})`;
