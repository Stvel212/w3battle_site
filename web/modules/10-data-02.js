const idb = /* @__PURE__ */ (() => {
  let dbp = null;
  function open() {
    return dbp || (dbp = new Promise((res, rej) => {
      try {
        const r = indexedDB.open("w3ladder", 1);
        r.onupgradeneeded = () => r.result.createObjectStore("kv"), r.onsuccess = () => res(r.result), r.onerror = () => rej(r.error);
      } catch (e) {
        rej(e);
      }
    })), dbp;
  }
  return {
    async get(k) {
      try {
        const d = await open();
        return await new Promise((res) => {
          const q = d.transaction("kv").objectStore("kv").get(k);
          q.onsuccess = () => res(q.result), q.onerror = () => res(void 0);
        });
      } catch {
        return;
      }
    },
    async set(k, v) {
      try {
        (await open()).transaction("kv", "readwrite").objectStore("kv").put(v, k);
      } catch {
      }
    }
  };
})();
async function getJSON(url, opts) {
  const r = await fetch(url, Object.assign({ headers: { Accept: "application/json" } }, opts));
  if (!r.ok && r.status !== 304) {
    const e = new Error("HTTP " + r.status);
    throw e.status = r.status, e;
  }
  return r;
}
