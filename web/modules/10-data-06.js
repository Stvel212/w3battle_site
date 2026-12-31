// What the pages say of a pair of bonuses, a bonus, an aura or an ultimate, from its sums (web/stats-numbers.js).
const pickSums = ([picks, wins, placeSum, placeN]) => ({ picks, wins, wr: pct(wins, picks), place: placeN ? placeSum / placeN : null, ci: wilson(wins, picks) });
const bonusPairStats = (matches, sums = countPairs(matches)) => Object.entries(sums).map(([k, n]) => ({ a: k.split("|")[0], b: k.split("|")[1], ...pickSums(n) }));
const itemStats = (matches, kind, sums = countItems(matches, kind)) => Object.entries(sums).map(([c, n]) => ({ c, ...pickSums(n) }));
