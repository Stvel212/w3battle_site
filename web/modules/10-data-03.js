const MS = { all: null, done: !1, loading: null, daysTotal: 0, daysLoaded: 0, onUpdate: null, checkedAt: 0, refreshing: false, stale: true };
// Games without a winner (void) and bot games the map never reported on (no
// ranked session: lobbies that fell apart) are shown to moderators and admins only. The
// list is filtered when read, since sign-in may finish after the games load.
let visibleMemo = null;
Object.defineProperty(MS, "list", {
  get() {
    if (!this.all) return this.all;
    const staff = typeof isStaff === "function" && isStaff();
    if (staff) return this.all;
    if (!visibleMemo || visibleMemo.all !== this.all) visibleMemo = { all: this.all, list: this.all.filter((m) => m.status !== "void" && m.status !== "untracked") };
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
function setMatches(byId, done) {
  const list = [...byId.values()].sort((a, b) => b.t - a.t);
  MS.list = list, MS.done = done, done && MS.fullResolve(list), MS.onUpdate && MS.onUpdate();
}
// A refresh that found every day as it was: the list stays, the page is not drawn again.
function keepMatches() {
  MS.done = true, MS.fullResolve(MS.list);
}
function loadMatches(full) {
  if (MS.done && !MS.refreshing && (MS.stale || Date.now()-MS.checkedAt >= 60000)) MS.loading=null;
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
      const raw = /* @__PURE__ */ new Map(), cachedIdx = await idb.get("idx");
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
      const sameRev = cachedIdx && cachedIdx.revision === idx.revision, fresh = /* @__PURE__ */ new Map();
      let i = 0, failed = false;
      async function worker() {
        for (; i < days.length; ) {
          const d = days[i++], key = "day:" + d.date, c = await idb.get(key);
          try {
            if (c && sameRev)
              dayGames(d.date, c.etag, c.data, fresh);
            else {
              const r = await getJSON(d.url, { cache: "no-cache", headers: c && c.etag ? { "If-None-Match": c.etag, Accept: "application/json" } : { Accept: "application/json" } });
              let data, etag;
              r.status === 304 && c ? (data = c.data, etag = c.etag) : (data = await r.json(), etag = r.headers.get("ETag"), idb.set(key, { etag, data })), dayGames(d.date, etag, data, fresh);
            }
          } catch {
            failed = true;
            c && dayGames(d.date, c.etag, c.data, fresh);
          }
          MS.daysLoaded++, !resolved && fresh.size && (setMatches(fresh, !1), first());
        }
      }
      await Promise.all([worker(), worker(), worker(), worker()]);
      if (!failed) {
        MS.checkedAt=Date.now();
        await idb.set('idx', { revision: idx.revision, checkedAt:MS.checkedAt, days: days.map(d => ({date: d.date})) });
      }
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

function refreshMatches(){if(!MS.refreshing)MS.loading=null;return loadMatches(true);}
