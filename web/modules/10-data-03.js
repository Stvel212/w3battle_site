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
function setMatches(rawById, done) {
  const list = [...rawById.values()].map(normFull).sort((a, b) => b.t - a.t);
  MS.list = list, MS.done = done, done && MS.fullResolve(list), MS.onUpdate && MS.onUpdate();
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
      if (cachedIdx) {
        MS.checkedAt=cachedIdx.checkedAt||0;
        MS.stale=true;
        for (const d of cachedIdx.days) {
          const c = await idb.get("day:" + d.date);
          c && c.data.matches.forEach((m) => raw.set(m.id, m));
        }
        raw.size && (setMatches(raw, !1), first());
      }
      let idx;
      try {
        idx = await (await getJSON("/exports/daily/index.json", { cache: "no-cache" })).json();
      } catch (e) {
        if (raw.size) {
          MS.stale = true;
          MS.refreshing=false;
          setMatches(raw, true); first();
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
              c.data.matches.forEach((m) => fresh.set(m.id, m));
            else {
              const r = await getJSON(d.url, { cache: "no-cache", headers: c && c.etag ? { "If-None-Match": c.etag, Accept: "application/json" } : { Accept: "application/json" } });
              let data;
              r.status === 304 && c ? data = c.data : (data = await r.json(), idb.set(key, { etag: r.headers.get("ETag"), data })), data.matches.forEach((m) => fresh.set(m.id, m));
            }
          } catch {
            failed = true;
            c && c.data.matches.forEach((m) => fresh.set(m.id, m));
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
      setMatches(fresh, true);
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
