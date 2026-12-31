const MS = { all: null, done: !1, loading: null, daysTotal: 0, daysLoaded: 0, onUpdate: null, checkedAt: 0, refreshing: false, stale: true };
// Games without a winner (void) and bot games the map never reported on (no
// ranked session: lobbies that fell apart) are shown to moderators and admins only. The
// list is filtered when read, since sign-in may finish after the games load.
let visibleMemo = null;
const shownToAll = (m) => m.status !== "void" && m.status !== "untracked";
Object.defineProperty(MS, "list", {
  get() {
    if (!this.all) return this.all;
    const staff = typeof isStaff === "function" && isStaff();
    if (staff) return this.all;
    if (!visibleMemo || visibleMemo.all !== this.all) visibleMemo = { all: this.all, list: this.all.filter(shownToAll) };
    return visibleMemo.list;
  },
  set(v) { this.all = v; }
});
// The normalized games of each day, by the day's ETag: a refresh normalizes only the days that
// changed (all the games, ~6000, took ~0.3 s on every page switch a minute after the last load).
const DAY_NORM = new Map();
function dayGames(date, etag, data, into) {
  const hit = etag && DAY_NORM.get(date);
  let list = hit && hit.etag === etag ? hit.list : null;
  if (!list) list = data.matches.map(normFull), etag && DAY_NORM.set(date, { etag, list }), MS.changed = true;
  list.forEach((m) => into.set(m.id, m));
}
// The games of a day already normalized, as they are, without reading the stored day again.
const dayKept = (hit, into) => hit.list.forEach((m) => into.set(m.id, m));
// A day's games change while it is one of the two newest days. When the revision moves, those are
// asked for again at once; an older day is asked for again when the index counts another number of
// games in it, and otherwise from time to time, the rarer the older it is: asking for every day on
// every change cost the server about a second a day, for every visitor. A moderator's or admin's page
// asks for the older days every five minutes, to see what the others corrected; and right after its own
// correction (MS.exact, set by the page that made it) it asks for every day once, naming the revision,
// so the server answers with the days as they are now and stores them for everyone. Before, such a
// page read every day from the database on every change for as long as it stayed open.
// The server keeps an older day's document for ten minutes, so the document received may be behind
// the index: the count kept is that of the games in the document, and while it differs from the
// index's the day stays due, whatever the revision.
const DAY_RECENT = 2, DAY_RECHECK = 15 * 60000, DAY_RECHECK_MAX = 6 * 3600000, DAY_RECHECK_STAFF = 5 * 60000;
const staffDays = () => typeof isStaff === "function" && isStaff();
function dayDue(position, meta, entry, revision, now, exact) {
  if (!meta) return true;
  const counted = meta.matches !== undefined && Number.isInteger(entry.matches);
  if (counted && meta.matches !== entry.matches) return true;
  if (meta.rev === revision) return false;
  if (exact || position < DAY_RECENT || !counted) return true;
  return !(now - meta.at < (staffDays() ? DAY_RECHECK_STAFF : Math.min(position * DAY_RECHECK, DAY_RECHECK_MAX)));
}
function setMatches(byId, done) {
  const list = [...byId.values()].sort((a, b) => b.t - a.t);
  MS.list = list, MS.done = done, done && MS.fullResolve(list), MS.onUpdate && MS.onUpdate();
}
// A refresh that found every day as it was: the list stays, the page is not drawn again.
function keepMatches() {
  MS.done = true, MS.fullResolve(MS.list);
}
// The index as last written to storage. A browser whose storage keeps nothing (some private windows) gets it
// back from here, with the days in memory, and does not download the whole history again on every refresh.
let idxKept = null;
function loadMatches(full) {
  if (MS.done && !MS.refreshing && (MS.stale || Date.now()-MS.checkedAt >= 60000 || MS.exact)) MS.loading=null;
  if (!MS.loading) {
    MS.done = false;
    MS.refreshing=true;
    MS.fullP = new Promise((resolve, reject) => {
      MS.fullResolve = resolve;
      MS.fullReject = reject;
    });
    // Fast callers may consume the cached snapshot without waiting for completion.
    MS.fullP.catch(() => {});
    MS.loading = new Promise((resolveFirst, rejectFirst) => {
    let resolved = !1;
    const first = () => {
      !resolved && MS.list && (resolved = !0, resolveFirst(MS.list));
    };
    (async () => {
      const raw = /* @__PURE__ */ new Map(), cachedIdx = await idb.get("idx") || idxKept;
      MS.changed = false;
      // Games already in memory: shown as they are while the refresh checks the days.
      if (MS.all) first();
      else if (cachedIdx) {
        MS.checkedAt=cachedIdx.checkedAt||0;
        MS.stale=true;
        for (const d of cachedIdx.days) {
          const c = await idb.get("day:" + d.date);
          c && dayGames(d.date, c.etag, c.data, raw);
        }
        raw.size && (setMatches(raw, !1), first());
      }
      let idx;
      try {
        idx = await (await getJSON("/exports/daily/index.json", { cache: "no-cache" })).json();
      } catch (e) {
        if (raw.size || MS.all) {
          MS.stale = true;
          MS.refreshing=false;
          raw.size ? setMatches(raw, true) : keepMatches(); first();
          return;
        }
        throw e;
      }
      const days = (idx.days || []).slice().sort((a, b) => a.date < b.date ? 1 : -1);
      MS.revision = idx.revision;
      MS.daysTotal = days.length, MS.daysLoaded = 0;
      // What each day was last checked against: the revision, the time and the index's count of its games.
      // An index stored before days were checked one by one vouches for all its days at its own revision.
      const metas = new Map(((cachedIdx && cachedIdx.days) || []).map((d) => [d.date, d.rev !== undefined ? d : { rev: cachedIdx.revision, at: cachedIdx.checkedAt }]));
      const fresh = /* @__PURE__ */ new Map(), now = Date.now(), exact = !!MS.exact;
      let i = 0, failed = false, deferred = false;
      async function worker() {
        for (; i < days.length; ) {
          // The stored day is read only when its games are not in memory: reading all of them took about a second.
          // Another tab may have stored a newer day and vouched for it, so the games in memory count only
          // while they are the very document the stored index speaks of.
          const position = i++, d = days[position], key = "day:" + d.date;
          let meta = metas.get(d.date), hit = DAY_NORM.get(d.date);
          if (hit && !(meta && meta.etag === hit.etag)) hit = null;
          const c = hit ? null : await idb.get(key);
          const kept = () => hit ? dayKept(hit, fresh) : dayGames(d.date, c.etag, c.data, fresh);
          try {
            if ((hit || c) && !dayDue(position, meta, d, idx.revision, now, exact)) {
              kept(), deferred ||= meta.rev !== idx.revision;
              // A record made before the documents were named gets the stored day's name, or the day would be read from storage every time.
              if (meta.etag === undefined && c) meta = { ...meta, etag: c.etag };
            }
            else {
              let etag = hit ? hit.etag : c && c.etag, games = hit ? hit.list.length : c && c.data.matches.length;
              // The site's view of the day: the fields normFull reads, about a third of the whole document.
              // A request that names the revision is answered with the day as it is now, not with the kept document.
              const r = await getJSON(d.url + "?view=site" + (exact ? "&revision=" + encodeURIComponent(idx.revision) : ""), { cache: "no-cache", headers: etag ? { "If-None-Match": etag, Accept: "application/json" } : { Accept: "application/json" } });
              if (r.status === 304 && (hit || c)) kept();
              else {
                const data = await r.json();
                etag = r.headers.get("ETag"), games = data.matches.length, idb.set(key, { etag, data }), dayGames(d.date, etag, data, fresh);
              }
              meta = { rev: idx.revision, at: now, matches: games, etag };
            }
          } catch {
            failed = true;
            (hit || c) && kept();
          }
          metas.set(d.date, meta);
          MS.daysLoaded++, !resolved && fresh.size && (setMatches(fresh, !1), first());
        }
      }
      await Promise.all([worker(), worker(), worker(), worker()]);
      MS.deferred = deferred;
      if (!failed) MS.checkedAt=Date.now();
      // The days were read as they are now: the correction that asked for it is served.
      if (!failed && exact) MS.exact = false, MS.correctedAt = Date.now();
      // A day that could not be asked for keeps the record it had, so the next try asks for that day alone and
      // not for all of them again; the index's own revision moves only when every day was settled.
      idxKept = { revision: failed ? cachedIdx && cachedIdx.revision : idx.revision, checkedAt: failed ? cachedIdx && cachedIdx.checkedAt : MS.checkedAt,
        days: days.map(d => ({ date: d.date, rev: null, ...metas.get(d.date) })) };
      await idb.set('idx', idxKept);
      if (failed && !fresh.size && days.length) throw new Error('match_data_unavailable');
      MS.stale = failed;
      MS.refreshing=false;
      !MS.changed && MS.all && fresh.size === MS.all.length ? keepMatches() : setMatches(fresh, true);
      first();
    })().catch((e) => {
      MS.stale=true; MS.refreshing=false;
      MS.onUpdate && MS.onUpdate();
      MS.fullReject(e);
      MS.loading = null, resolved || rejectFirst(e);
    });
    });
  }
  const completion = MS.fullP;
  return (full ? MS.loading.then(() => completion) : MS.loading).then(() => MS.list);
}

// One game, for its own page. The history is read from the newest day back, and the page of an older game waited up to four
// seconds for days it shows nothing of. A game that is not in memory is asked for alone, by its id. The history is read
// only when that answer has no game this visitor may see, and that there is none is told when all its days are read. The
// answer is kept a minute: a page opened by its address is drawn twice (web/modules/99-boot-00.js).
const GAME_KEPT = 60000, ONE_GAME = { id: null, at: 0, game: null, asked: null };
const askGame = (id) => getJSON("/exports/daily/match/" + encodeURIComponent(id) + ".json?view=site" + (MS.exact ? "&revision=" + encodeURIComponent(MS.revision ?? "now") : ""), { cache: "no-cache" })
  .then((r) => r.json()).then((day) => day.matches.length ? normFull(day.matches[0]) : null).catch(() => null);
const gameKept = (id) => ONE_GAME.id === id && Date.now() - ONE_GAME.at < GAME_KEPT;
// The game when it is in memory. After the page's own correction (MS.exact) what is there is from before it.
function gameAtHand(id) {
  if (MS.exact) return null;
  const own = gameKept(id) ? ONE_GAME.game : null;
  return MS.list && MS.list.find((m) => m.id === id) || (own && (staffDays() || shownToAll(own)) ? own : null);
}
async function loadGame(id) {
  const held = gameAtHand(id);
  if (held) return held;
  if (MS.exact || !gameKept(id)) {
    const asked = askGame(id);
    Object.assign(ONE_GAME, { id, at: Date.now(), game: null, asked });
    asked.then((game) => { ONE_GAME.asked === asked && (ONE_GAME.game = game); });
  }
  const game = await ONE_GAME.asked;
  if (game && (staffDays() || shownToAll(game))) return game;
  const inHistory = () => MS.list.find((m) => m.id === id);
  await loadMatches();
  return inHistory() || (MS.done ? undefined : (await loadMatches(!0), inHistory()));
}

// Whether the history in memory is all there and lately checked.
const historyFresh = () => MS.done && !MS.stale && Date.now() - MS.checkedAt < GAME_KEPT;
// The newest `count` games of a kind, for a page that shows no others: the days are read from the newest back until there
// are so many, a handful of them. Only for what is so rarely played that they do not have it is the whole history read.
async function newestGames(count, wanted) {
  const from = (games) => games.filter((m) => (staffDays() || shownToAll(m)) && wanted(m)).sort((a, b) => b.t - a.t).slice(0, count);
  if (MS.exact || historyFresh()) return from(await loadMatches(!0));
  const { days } = await (await getJSON("/exports/daily/index.json", { cache: "no-cache" })).json(), games = new Map();
  for (const { date, url } of [...days].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, 5)) {
    dayGames(date, null, await (await getJSON(url + "?view=site", { cache: "no-cache" })).json(), games);
    if (from([...games.values()]).length === count) break;
  }
  const found = from([...games.values()]);
  return found.length < count ? loadMatches(!0).then(from, () => found) : found;
}

// The games of one player, for their page: it waited for every game anybody had played, 4 MB and some 24,000 of them in
// December 2026. With the history in memory they are taken from it. A page opened by its address is drawn twice, so the answer
// is kept a minute. Where it does not come, the history is read after all.
const OWN_GAMES = { tag: null, at: 0, asked: null };
async function playerGames(tag) {
  const own = (games) => games.filter((m) => (staffDays() || shownToAll(m)) && m.players.some((p) => sameTag(p.tag, tag)));
  if (MS.exact || historyFresh()) return own(await loadMatches(!0));
  if (!sameTag(OWN_GAMES.tag, tag) || Date.now() - OWN_GAMES.at >= GAME_KEPT) {
    const asked = getJSON("/exports/daily/player/" + encodeURIComponent(tag) + ".json", { cache: "no-cache" }).then((r) => r.json())
      .then((document) => document.matches.map(normFull).sort((a, b) => b.t - a.t));
    Object.assign(OWN_GAMES, { tag, at: Date.now(), asked });
    asked.catch(() => { OWN_GAMES.asked === asked && (OWN_GAMES.tag = null); });
  }
  return own(await OWN_GAMES.asked.catch(() => loadMatches(!0)));
}

function refreshMatches(){if(!MS.refreshing)MS.loading=null;return loadMatches(true);}
