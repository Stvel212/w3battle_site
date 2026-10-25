import { countryCodes } from "./player-country.js";

export const countryClient = String.raw`
const countryCodes = new Set(${JSON.stringify([...countryCodes])});
function countryFlag(player) {
  const code = player.country_code;
  const sources = { dns_ecs: "estimated connection country", w3champions: "country from W3Champions" };
  if (!countryCodes.has(code) || !sources[player.country_source]) return null;
  let name = code;
  try { name = new Intl.DisplayNames(["en"], { type: "region" }).of(code); } catch {}
  const flag = element("img", undefined, "country-flag");
  flag.src = "/assets/flags-v1/" + code.toLowerCase() + ".svg";
  flag.width = 20;
  flag.height = 15;
  flag.alt = name + " (" + sources[player.country_source] + ")";
  flag.title = flag.alt;
  return flag;
}
function addCountry(node, player) {
  const flag = countryFlag(player);
  if (flag) node.prepend(flag);
  return node;
}
`;
