import { countryCodes } from "./player-country.js";

export const countryClient = String.raw`
const countryCodes = new Set(${JSON.stringify([...countryCodes])});
function countryFlag(player) {
  const code = player.country_code;
  if (!countryCodes.has(code) || player.country_source !== "dns_ecs") return null;
  let name = code;
  try { name = new Intl.DisplayNames(["en"], { type: "region" }).of(code); } catch {}
  const flag = element("img", undefined, "country-flag");
  flag.src = "/assets/flags-v1/" + code.toLowerCase() + ".svg";
  flag.width = 20;
  flag.height = 15;
  flag.alt = name + " (estimated connection country)";
  flag.title = flag.alt;
  return flag;
}
function addCountry(node, player) {
  const flag = countryFlag(player);
  if (flag) node.prepend(flag);
  return node;
}
`;
