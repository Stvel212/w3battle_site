import {backfillStoreTranslations} from './web-store-translations.js';
import { sweepReportReplays } from "./web-moderation-replay.js";
import {
  ApiError,
  VERSION,
  isMatchId,
  json,
  jsonText,
  readJson,
  security,
} from "./http.js";
import {
  authenticate,
  matchRatings,
  matchView,
  registerMatch,
  reportingContract,
  submitReport,
} from "./reporting.js";
import { ladderPage, ladderPlayers, ladderRequest, leaderboard, profile, profiles, recentMatches, summary } from "./queries.js";
import { activityAnswer, refreshActivity } from "./game-activity.js";
import { hostStatusAnswer } from "./bot-status.js";
import { client } from "./site-client.js";
import { webPage } from "./web-page.js";
import { webRoute } from "./web-router.js";
import { launcherRoute } from "./launcher.js";
import { lobbyAdmins } from "./web-name-style.js";
import { banList, refuseBanned } from "./game-bans.js";
import { recordBotGame } from "./bot-ingest.js";
import { botGame, botPlayer, botPlayers } from "./bot-queries.js";
import { botContract } from "./bot-contract.js";
import { canaryRoute } from "./canarytokens.js";
import { createSession } from "./ladder-sessions.js";
import { relinkBotGames, routeReceipt, settleCustomGames } from "./custom-games.js";
import { closeStaleBotGames } from "./stale-bot-games.js";
import { sweepCorroboratedResults } from "./corroborated-results.js";
import { lookOverKeptTables } from "./kept-tables.js";
import { importW3Champions } from "./w3champions.js";
import { checkIntake } from "./data-health.js";
import { sendDiscordNotifications } from "./discord-notify.js";
import { fillW3cCountries } from "./w3c-countries.js";
import { fillScrebornStatistics } from "./screborn.js";
import { mirrorRequest } from "./mirror.js";
import { backupDatabase } from "./backups.js";
import { exportRoute, refreshExports, refreshFacts } from "./daily-exports.js";
import { countedAnswer } from "./day-counts.js";
import { homeFactsCount } from "./home-facts.js";
import { favouriteRacesCount } from "./favourite-races.js";
import { raceNumbersCount } from "./race-numbers.js";
import { raceStatistics } from "./race-pages.js";
import { statistics } from "./statistics.js";
import { settleMmr } from "./mmr.js";
import { advanceSeason } from "./mmr-season.js";
import { SEASONS, seasonAt } from "./seasons.js";
import { shared } from "./edge-cache.js";
import { parsePendingReplays, replayFile, replayView, uploadReplay } from "./replays.js";
import { receiverStatus } from "./receiver-probe.js";
import { hostBotAgent } from "./host-bot-maps.js";

export const w3cImportCron = "0 * * * *";
// Site pages have clean addresses (/ladder, /player/Name%231234). A browser navigation to
// one gets the page; API calls under the same first segment (/forum/…, /admin/…) keep the API.
const PAGE_ROOTS = new Set(["store", "members", "tree", "ladder", "matches", "match", "player", "races", "race", "stats", "guide",
  "me", "forum", "admin", "tournaments", "tournament", "lab", "tiers", "builds", "balance", "map", "prices", "moderation"]);
export function isPageRequest(request, url) {
  if (url.pathname === "/") return true;
  if (!PAGE_ROOTS.has(url.pathname.split("/")[1])) return false;
  // The map's files download under /map/.
  if (url.pathname.startsWith("/map/file/")) return false;
  // A report's replay downloads under /moderation/replay/: a link opened in the browser asks for HTML first.
  if (/^\/moderation\/replay\/\d/.test(url.pathname)) return false;
  const dest = request.headers.get("Sec-Fetch-Dest"), mode = request.headers.get("Sec-Fetch-Mode");
  if (dest || mode) return dest === "document" && mode === "navigate";
  return /\btext\/html\b/.test(request.headers.get("Accept") || "");
}
const primary = (env) => env.DB?.withSession ? env.DB.withSession("first-primary") : env.DB;

// What the search for unrated matches last found, by database binding (src/mmr.js).
const settledAt = new WeakMap();
const settledFor = (binding) => settledAt.get(binding) ?? settledAt.set(binding, {}).get(binding);
const advancedAt = new WeakMap();

export async function handle(request, env, ctx) {
  const url = new URL(request.url);
  if (
    url.protocol !== "https:" &&
    !["localhost", "127.0.0.1"].includes(url.hostname)
  ) {
    url.protocol = "https:";
    return Response.redirect(url.toString(), 308);
  }
  if (url.hostname === "www.w3battle.net") {
    url.hostname = "w3battle.net";
    return Response.redirect(url.toString(), 308);
  }
  if (url.pathname.startsWith("/assets/") && ["GET", "HEAD"].includes(request.method)) {
    if (!env.ASSETS) return json({ error: "not_found" }, 404);
    const asset = await env.ASSETS.fetch(request);
    const response = new Response(asset.body, asset);
    for (const [name, value] of Object.entries(security)) response.headers.set(name, value);
    if (url.pathname === "/assets/launcher/release.txt")
      response.headers.set("Cache-Control", "no-store");
    else if (asset.status === 200)
      response.headers.set("Cache-Control", "public, max-age=31536000, immutable");
    return response;
  }
  if (url.pathname === "/launcher" || url.pathname.startsWith("/launcher/"))
    return launcherRoute(request, env, primary(env), url);
  if (!url.hostname.startsWith("api.") && ["GET", "HEAD"].includes(request.method) && isPageRequest(request, url))
    return webPage(request, env, ctx);
  // Reads after a mutation must observe the primary's committed state.
  const db = primary(env);
  // Requests at the boundary must see the reset even before the minute cron.
  // Keep the existing no-read cached routes: each worker checks once per season,
  // and a failed check remains retryable on the next request.
  const currentSeason=seasonAt(Date.now());
  if(currentSeason>0&&advancedAt.get(env.DB)!==currentSeason){
    await advanceSeason(db, Date.now());
    advancedAt.set(env.DB,currentSeason);
  }
  const hostBot = await hostBotAgent(request, env, db, url);
  if (hostBot) return hostBot;
  const replay = await replayFile(request, env, db, url);
  if (replay) return replay;
  const community = await webRoute(request, env, db, url, ctx);
  if (community) return community;
  const reading = ["GET", "HEAD"].includes(request.method);
  // A request that writes waits for nobody else's search.
  const rate = () => settleMmr(db, env.DB && settledFor(env.DB),
    reading && ((name, search) => shared(name, 60, search, ctx)));
  const settle = async () => {
    await settleCustomGames(db);
    await rate();
  };
  // A frequently refreshed read-only snapshot does not need to settle ratings.
  if (url.pathname === "/v1/bots") {
    if (!reading) return json({ error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
    return jsonText(await hostStatusAnswer(db), { "Cache-Control": "no-store" });
  }
  if (url.pathname === "/v1/activity" && reading)
    return jsonText(await activityAnswer(db, env.REPLAYS, ctx), { "Cache-Control": "public, max-age=15" });
  // The numbers at the top of the home page, each player's favourite races and the numbers of the races, counted by the
  // minute's sweep: no database read.
  const count = reading && [homeFactsCount, favouriteRacesCount, raceNumbersCount].find(({ path }) => path === url.pathname);
  if (count) return jsonText(await countedAnswer(count, env.REPLAYS, ctx), { "Cache-Control": "public, max-age=60" });
  if (url.pathname === "/v1/statistics" && reading) return jsonText(await statistics(url, env.REPLAYS, ctx), { "Cache-Control": "public, max-age=60" });
  if (url.pathname === "/v1/race-statistics") return json(await raceStatistics(url, env.REPLAYS, ctx), 200, { "Cache-Control": "public, max-age=60" });
  // The ladder is asked for page by page by every visitor: the whole ranking of a rating is read once and
  // kept for the seconds its answer was public already, and every page and region is cut from it.
  if (url.pathname === "/v1/leaderboard" && reading) {
    const asked = ladderRequest(url);
    const season = seasonAt(Date.now());
    const players = JSON.parse(await shared("/v1/leaderboard?pool=" + asked.pool + '&season=' + season, 15, async (alone) => {
      await settle();
      await alone();
      return JSON.stringify(await ladderPlayers(db, asked.pool));
    }, ctx));
    const nextBoundary=SEASONS.find(s=>s.from!==null&&s.from>Date.now())?.from;
    const maxAge=nextBoundary==null?15:Math.min(15,Math.max(0,Math.floor((nextBoundary-Date.now())/1000)));
    return json(ladderPage(players, asked), 200, { "Cache-Control": `public, max-age=${maxAge}` });
  }
  if (url.pathname.startsWith("/v1/")) await settle();
  // An export settles when it reads the database; an older day's kept document does not.
  const exported = await exportRoute(request, db, url, settle, env.REPLAYS, ctx);
  if (exported) return exported;
  const canaryResponse = await canaryRoute(request, db, url, ctx);
  if (canaryResponse) return canaryResponse;
  if (request.method === "POST" &&
      ["/v1/ladder/sessions", "/v1/ladder/receipts"].includes(url.pathname)) {
    const collector = await authenticate(request, db);
    const result = await (url.pathname.endsWith("/sessions") ? createSession : routeReceipt)(
      db, collector, await readJson(request));
    return json(result, result.duplicate || result.dropped ? 200 : result.staged ? 202 : 201);
  }
  const replayGame = /^\/v1\/bot\/games\/([^/]+)\/replay$/.exec(url.pathname)?.[1];
  if (replayGame && request.method === "POST") {
    const collector = await authenticate(request, db);
    const result = await uploadReplay(request, env, db, collector, replayGame, ctx);
    return json(result, result.duplicate ? 200 : 201);
  }
  if (replayGame && ["GET", "HEAD"].includes(request.method))
    return json(await replayView(db, replayGame));
  if (request.method === "POST" && url.pathname === "/v1/bot/games") {
    const collector = await authenticate(request, db);
    const result = await recordBotGame(db, collector, await readJson(request));
    return json(result, result.duplicate ? 200 : 201);
  }
  if (
    request.method === "POST" &&
    ["/v1/reports", "/v1/matches"].includes(url.pathname)
  ) {
    const collector = await authenticate(request, db),
      data = await readJson(request);
    if (url.pathname === "/v1/matches") await refuseBanned(db, data);
    const result = await (url.pathname === "/v1/matches"
      ? registerMatch(db, collector, data)
      : submitReport(db, collector, data));
    return json(result, result.duplicate ? 200 : 201);
  }
  if (!["GET", "HEAD"].includes(request.method))
    return json({ error: "method_not_allowed" }, 405, { Allow: "GET, HEAD" });
  if (url.pathname === "/v1/bot") return json(botContract);
  if (
    ["/v1/bot/player", "/v1/bot/players"].includes(url.pathname) ||
    url.pathname.startsWith("/v1/bot/games/")
  ) {
    const collector =
      url.searchParams.get("mode") === "test"
        ? await authenticate(request, db)
        : null;
    if (url.pathname === "/v1/bot/player")
      return json(await botPlayer(db, url, collector));
    if (url.pathname === "/v1/bot/players")
      return json(await botPlayers(db, url, collector));
    return json(
      await botGame(
        db,
        url,
        collector,
        url.pathname.slice("/v1/bot/games/".length),
      ),
    );
  }
  if (url.pathname === "/health") {
    try {
      const row = await db
        .prepare("SELECT MAX(version) AS version FROM schema_versions")
        .first();
      if (row?.version !== 26) throw new Error("schema");
      const policy = await db.prepare("SELECT model,initial FROM mmr_policy WHERE id=1").first();
      return json({
        service: "w3ladder",
        version: VERSION,
        status: "ok",
        database: "ok",
        schema: 26,
        mmr_model: policy.model,
        initial_mmr: policy.initial,
        bot_reporting: "collector_ready",
        ranked_reporting: "collector_ready",
        map_transport: await receiverStatus(env),
      });
    } catch {
      return json(
        { service: "w3ladder", status: "unavailable", database: "unavailable" },
        503,
      );
    }
  }
  if (url.pathname === "/v1/reporting") {
    const policy = await db.prepare("SELECT model FROM mmr_policy WHERE id=1").first();
    return json(reportingContract(policy.model, seasonAt(Date.now())));
  }
  if (url.pathname === "/v1/leaderboard")
    return json(await leaderboard(db, url), 200, {
      "Cache-Control": "public, max-age=15",
    });
  if (url.pathname === "/v1/bans") {
    await authenticate(request, db);
    return json(await banList(db), 200, { "Cache-Control": "private, no-store" });
  }
  if (url.pathname === "/v1/lobby-admins")
    return json(await lobbyAdmins(db, env), 200, { "Cache-Control": "public, max-age=60" });
  if (url.pathname === "/v1/players") return json(await profile(db, url));
  if (url.pathname === "/v1/profiles") return json(await profiles(db, url));
  if (url.pathname === "/v1/matches") return json(await recentMatches(db, url));
  if (url.pathname === "/v1/summary") return json(await summary(db));
  if (url.pathname === "/v1/ratings") return json(await matchRatings(db, (url.searchParams.get("matches") ?? "").split(",")));
  if (url.pathname.startsWith("/v1/matches/")) {
    const id = url.pathname.slice("/v1/matches/".length);
    if (!isMatchId(id)) throw new ApiError(404, "match_not_found");
    const match = await db
      .prepare("SELECT ranked,collector_id,status FROM matches WHERE id=?")
      .bind(id)
      .first();
    if (!match) throw new ApiError(404, "match_not_found");
    if (!match.ranked) {
      const collector = await authenticate(request, db);
      if (collector !== match.collector_id)
        throw new ApiError(404, "match_not_found");
    }
    return json(await matchView(db, id, rate, match.status));
  }
  if (url.pathname === "/robots.txt")
    return new Response("User-agent: *\nAllow: /\nDisallow: /v1/\n", {
      headers: { ...security, "Content-Type": "text/plain" },
    });
  if (url.pathname === "/app.js")
    return new Response(client, {
      headers: {
        ...security,
        "Content-Type": "text/javascript; charset=utf-8",
        "Cache-Control": "public, max-age=60",
      },
    });
  if (url.pathname === "/")
    return json({
      service: "w3ladder",
      version: VERSION,
      endpoints: [
        "/health",
        "/v1/leaderboard",
        "/v1/players",
        "/v1/profiles",
        "/v1/matches",
        "/v1/summary",
        "/v1/activity",
        "/v1/bots",
        "/v1/reporting",
        "/v1/bot",
        "/exports/daily/",
        "/exports/daily/index.json",
      ],
    });
  return json({ error: "not_found" }, 404);
}
async function hourly(env) {
  await importW3Champions(primary(env));
  await closeStaleBotGames(primary(env)).catch(() => console.error("w3ladder_stale_close_failed"));
  await fillW3cCountries(primary(env));
  await fillScrebornStatistics(primary(env));
  // After the import, so a W3Champions game it just brought in counts.
  await checkIntake(primary(env), env, Date.now()).catch(() => console.error("w3ladder_intake_check_failed"));
  // The replays of reports decided three months ago (src/web-moderation-replay.js).
  await sweepReportReplays(primary(env), env.REPLAYS).catch(() => console.error("w3ladder_report_replay_sweep_failed"));
  // Last: the largest read of the hour, once a day.
  await backupDatabase(primary(env), env, Date.now());
}
export default {
  async fetch(request, env, ctx) {
    let response;
    try {
      response = await handle(mirrorRequest(request, env), env, ctx);
    } catch (error) {
      if (error instanceof ApiError)
        response = json({ error: error.message, ...error.extra }, error.status);
      else {
        console.error("w3ladder_request_failed", new URL(request.url).pathname, String(error && error.message || error).slice(0, 300));
        response = json({ error: "service_unavailable" }, 503);
      }
    }
    return request.method === "HEAD" ? new Response(null, response) : response;
  },
  // Decides due custom games at T0 + 60 s even when no request arrives, and
  // retries the bot lobby links a failure left out.
  async scheduled(controller, env, ctx) {
    // At the full hour the minute's own call comes beside this one: did both do its work, the bell's news went to Discord twice.
    if (controller.cron === w3cImportCron) return hourly(env);
    if(env.AI&&ctx)ctx.waitUntil(backfillStoreTranslations(primary(env),env).catch(()=>console.error("store_translation_job_failed")));
    // The bell's news to those who want it in Discord, every five minutes; first, so a step
    // after it that fails does not hold it back.
    new Date(controller.scheduledTime || Date.now()).getUTCMinutes() % 5 === 0
      && await sendDiscordNotifications(primary(env), env, Date.now()).catch((e) => console.error("w3ladder_discord_notify_failed", String(e && e.message || e).slice(0, 300)));
    await settleCustomGames(primary(env));
    await relinkBotGames(primary(env));
    await parsePendingReplays(primary(env), env);
    if (await sweepCorroboratedResults(primary(env))) await settleMmr(primary(env));
    await lookOverKeptTables(primary(env), controller.scheduledTime || Date.now());
    // At a season start (src/seasons.js) every rating goes back to the initial one.
    await advanceSeason(primary(env), Date.now()).catch((e) => console.error("w3ladder_season_reset_failed", String(e && e.message || e).slice(0, 300)));
    // The count of games in progress, so no page's request has to count.
    await refreshActivity(primary(env), env.REPLAYS).catch(() => console.error("w3ladder_activity_refresh_failed"));
    // One older day's export document a minute, so no visitor's request has to read it.
    await refreshExports(primary(env), env.REPLAYS).catch(() => console.error("w3ladder_export_refresh_failed"));
    // The home page's numbers, the favourite races and the builds' numbers, once in ten minutes, from the documents just
    // looked after.
    await refreshFacts(primary(env), env.REPLAYS).catch((e) => console.error("w3ladder_day_counts_failed", String(e && e.message || e).slice(0, 300)));
  },
};
