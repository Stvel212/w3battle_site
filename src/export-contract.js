export const exportRoot = "https://w3ladder.net/exports/daily/";

export const exportContract = {
  schema_version: 1,
  index: exportRoot + "index.json",
  daily: exportRoot + "YYYY-MM-DD.json",
  timezone: "UTC",
  date_basis: "Confirmed game start, falling back to registration when the start time is unknown.",
  authentication: "None. Public GET and HEAD; cross-origin reads are allowed.",
  response: "One complete JSON document per UTC day, with every game. No pagination. An empty day returns matches: [].",
  crawling: [
    "Store games by id and upsert them: pending results can arrive on an earlier day.",
    "Re-read the index periodically. Its revision changes when source data changes, including late results.",
    "After a revision change, revalidate daily JSON documents with their ETag in If-None-Match; unchanged documents return 304.",
    "A late bot start may correct a game's date. Replace each day's complete set and reconcile by id across days.",
    "Each daily document is a consistent database snapshot. If the index revision changes while fetching several days, refresh the index.",
  ],
  scope: "Started public Survival Chaos games, admitted W3Champion and Custom games, and public ranked matches with start/results evidence. Test games and prepared lobbies are excluded.",
  source: "bot for a hosting-bot lobby, w3c for a W3Champions game (imported hourly from the W3Champions match API once finished, with its start time), custom for a Battle.net custom game. Bot game_number and game_name are the lobby's own; W3Champion and Custom games are numbered separately (\"W3Champion game #N\", \"Custom Game #N\"), so a number identifies a game only together with its source. A map-declared game is listed once at least two participants declared the identical roster within 60 seconds and nobody declared a different one; it then follows the same result rules. Its start time is the server time of the first valid declaration. W3Champions games have their own MMR: a w3c game moves only the W3Champions rating (/v1/leaderboard?pool=w3c), every other source moves the ladder rating (the default pool).",
  statistics: {
    transport: "r4 DNS: WIN and the complete card in one question, sent immediately at victory. The receiver stores it durably and retries API delivery even after the player leaves. Legacy r3 fragments remain supported.",
    fields: "race, two bonuses, aura, ultimate, place, time alive, rerolls, initial race and rerolled races; match duration and winner slot.",
    source: "Map-reported data; a shared match ticket is not cryptographic player authentication. Conflicting full reports suppress the card.",
    units: "JSON duration and timeAlive are milliseconds with one-second measurement precision. endAt is the server's receipt time for WIN.",
    survivalchaos: "The survivalchaos object mirrors the public match-card field names. Platform is W3Ladder; ids are local match IDs and BattleTags. Quantile is null because W3Champions quantiles are not available here. Player events are included only when timeline.complete is true.",
    compatibility: "SurvivalChaos.uk still needs to add this API as a source and map platform/player IDs. Publishing the JSON does not automatically import it into their site.",
  },
  timeline: {
    transport: "r6 fragments start after the unchanged immediate r4 WIN/card packet. No timeline network calls during gameplay. Two passes, one fragment per timer callback, starting at different quarters for each sender. Legacy r5 remains readable; r6 also preserves punctuation in generated object IDs.",
    coverage: "Player race selections, rerolls and race bans; bonus, aura and ultimate selections; unit/hero purchases; research starts/cancellations; completed fort/barracks/bonus-building upgrades; ultimate casts. Automatic bans and automatic ally grants are not player purchases.",
    integrity: "Numbered fragments, immutable per sender, merged only with identical manifests. Full stream checksum is checked. Status is missing, partial, truncated, conflicting or complete. Checksum is error detection, not authentication.",
    capacity: "4095 events maximum; overflow or unsupported rawcodes mark the stream truncated, never complete. The primary WIN/card is unaffected.",
    units: "Event time is elapsed milliseconds on the same clock as the match card, started at map initialization and rounded down to 10 ms; it includes the selection phase. Research purchases are recorded at start and reversed by CANCEL_UPGRADE; building upgrades are recorded at completion.",
    incomplete: "Partial timeline.events contains received events with global sequence numbers and missing_parts. It must not be treated as a complete progression. Complete events also appear in survivalchaos.players[].events.",
  },
  recovery: "recovery_method=three_confirmed_losses identifies an audited historical winner inferred from three confirmed losses. No fourth MMD ballot is manufactured. Missing statistics remain missing.",
  mmd: {
    format: "w3mmd",
    version: 1,
    messages: "Exact ordered strings from the first accepted terminal ballot for each sender; use MMD escaping, not whitespace splitting. NULL means the original messages were not retained.",
    sources: {
      collector_mmd: "Messages submitted by the authenticated collector; variables, settings and events are retained verbatim when supplied.",
      dns_result: "FlagP messages constructed from compact DNS results, not a full MMD stream.",
      derived_result: "Earlier or peer-derived ballot; original MMD messages are unavailable.",
    },
    outcome: "reported_result is a ballot, result is the recorded score. Pending/disputed/void matches must not be treated as validated wins.",
    limitation: "Legacy r1/r2 DNS carries starts, departures, wins/losses and voids. r4 adds the match card; r5/r6 add a separately verified event timeline. These compact streams are not raw MMD messages. Missing values are not reconstructed.",
  },
};
