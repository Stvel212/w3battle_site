import { parentPort } from "node:worker_threads";
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";
import { backupDatabase } from "../src/backups.js";
import { environment } from "./helpers.js";

// The bucket as a copy sees it, with R2's own rules for an upload in parts
// (developers.cloudflare.com/r2/objects/upload-objects/): parts of one size but the last,
// five megabytes at least, and no object until the upload is complete.
export function bucket(keys = []) {
  const objects = new Map(keys.map((key) => [key, Buffer.alloc(0)])), uploads = new Set(), least = 5 * 1024 * 1024;
  return { objects, uploads,
    head: async (key) => objects.has(key) ? { key, size: objects.get(key).length } : null,
    list: async ({ prefix }) => ({ objects: [...objects.keys()].filter((key) => key.startsWith(prefix)).map((key) => ({ key })) }),
    delete: async (keys) => { for (const key of [keys].flat()) objects.delete(key); },
    async createMultipartUpload(key) {
      const parts = new Map(), upload = { parts,
        async uploadPart(partNumber, bytes) {
          // Read only after some time on the way, longer than the gzip needs for its next piece:
          // a buffer filled again under an upload spoils the copy.
          await new Promise((done) => setTimeout(done, 20));
          parts.set(partNumber, Buffer.from(bytes));
          return { partNumber, etag: "part-" + partNumber };
        },
        async complete(list) {
          const all = list.map(({ partNumber, etag }) => etag === "part-" + partNumber && parts.get(partNumber));
          if (!uploads.has(upload) || !all.length || !all.every(Boolean)) throw new Error("complete: no such part (10025)");
          if (all.slice(0, -1).some((part) => part.length < least)) throw new Error("complete: a part is too small (10011)");
          if (all.slice(0, -1).some((part) => part.length !== all[0].length) || all.at(-1).length > all[0].length)
            throw new Error("complete: all non-trailing parts must have the same length (10048)");
          objects.set(key, Buffer.concat(all));
          uploads.delete(upload);
          return { key, size: objects.get(key).length };
        },
        async abort() { uploads.delete(upload); } };
      uploads.add(upload);
      return upload;
    } };
}

export const games = 150000, rebuilds = 30;

// As a thread with little memory (backups.test.js): a made-up database many times that size is
// copied. Its rows are SQLite's own memory and the bucket's parts are buffers, so the thread's
// limit is for the copying alone; what it holds in buffers itself is measured as each part leaves,
// and how many pages are read while a slow one is on its way.
if (parentPort) {
  setFlagsFromString("--expose-gc");
  const gc = runInNewContext("gc"), env = await environment(), store = env.REPLAYS = bucket();
  env.db.exec(`CREATE TABLE made_games(id TEXT PRIMARY KEY, name TEXT, payload TEXT, rating REAL, note TEXT);
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<${games})
      INSERT INTO made_games SELECT 'game-'||i, 'Игрок "'||i||'"', hex(randomblob(60))||printf('%0300d',i), i/4.0, NULL FROM n;
    CREATE TABLE made_rebuilds(id INTEGER PRIMARY KEY, payload TEXT);
    WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<${rebuilds})
      INSERT INTO made_rebuilds SELECT i-5, printf('%01500000d',i) FROM n;`);
  const create = store.createMultipartUpload, prepare = env.DB.prepare, text = env.db.prepare("SELECT (SELECT SUM(LENGTH(payload)) FROM made_games)+(SELECT SUM(LENGTH(payload)) FROM made_rebuilds) AS n").get().n;
  let buffers = 0, pages = 0, ahead = 0;
  env.DB.prepare = (sql) => {
    const statement = prepare(sql);
    return /rowid>/.test(sql) ? { bind: (...values) => ({ all: () => (pages++, statement.bind(...values).all()) }) } : statement;
  };
  store.createMultipartUpload = async (key) => {
    const upload = await create(key), send = upload.uploadPart;
    upload.uploadPart = async (n, bytes) => {
      gc();
      const stored = [...upload.parts.values()].reduce((sum, part) => sum + part.length, 0);
      buffers = Math.max(buffers, process.memoryUsage().arrayBuffers - stored);
      const before = pages;
      await new Promise((done) => setTimeout(done, 200));
      ahead = Math.max(ahead, pages - before);
      return send(n, bytes);
    };
    return upload;
  };
  // Node's gzip takes no more until what it has made is read. The Workers' one takes every page
  // at once and holds what comes of it, however much: so does this one.
  const Gzip = CompressionStream;
  globalThis.CompressionStream = class {
    constructor(format) {
      const { writable, readable } = new Gzip(format);
      this.writable = writable;
      this.readable = readable.pipeThrough(new TransformStream(undefined, undefined, { highWaterMark: Infinity }));
    }
  };
  await backupDatabase(env.DB, env, Date.parse("2026-12-26T00:00:35Z"));
  const names = env.db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'").all().map((r) => r.name);
  const [copy] = store.objects.values();
  parentPort.postMessage({ copy, buffers, ahead, text, left: store.uploads.size,
    counts: names.map((name) => [name, env.db.prepare(`SELECT COUNT(*) AS n FROM "${name}"`).get().n]),
    run: JSON.parse(env.db.prepare("SELECT value FROM web_settings WHERE key='backup_run'").get().value) });
}
