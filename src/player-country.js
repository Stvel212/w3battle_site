// ISO 3166-1 plus XK (used by the country database). No address or subnet fields.
export const countryCodes = new Set(("AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW").split(" "));

export function countryObservation(value, now = Math.floor(Date.now() / 1000)) {
  if (!value || value.source !== "dns_ecs" || !countryCodes.has(value.code) ||
      !Number.isSafeInteger(value.observed_at) || value.observed_at > now + 60 ||
      value.observed_at < now - 90000) return null;
  return { code: value.code, source: "dns_ecs", observed_at: value.observed_at };
}

export async function recordCountry(db, collector, receipt, country) {
  if (!country) return;
  // The sender's slot identifies the emitting client. A departure/ballot can
  // describe other players; never assign this country to those other slots.
  await db.batch([db.prepare(`INSERT INTO player_countries
    (player_id,country_code,country_source,country_observed_at)
    SELECT mp.player_id,?,?,? FROM ladder_sessions s
    JOIN matches m ON m.id=s.match_id
    JOIN match_players mp ON mp.match_id=m.id AND mp.slot=?
    WHERE s.ticket=? AND m.collector_id=? AND m.ranked=1 AND s.expires_at>?
    ON CONFLICT(player_id) DO UPDATE SET country_code=excluded.country_code,
      country_source=excluded.country_source,country_observed_at=excluded.country_observed_at
    WHERE excluded.country_observed_at>player_countries.country_observed_at`)
    .bind(country.code, country.source, country.observed_at, receipt.slot, receipt.ticket,
      collector, Math.floor(Date.now() / 1000))]);
}

export const countryColumns = (id) => ["country_code", "country_source", "country_observed_at"]
  .map(column => `(SELECT ${column} FROM player_countries WHERE player_id=${id}) AS ${column}`).join(",");
