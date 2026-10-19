import { DatabaseSync } from "node:sqlite";
import { readFileSync, readdirSync } from "node:fs";
import { digest } from "../src/http.js";
import worker from "../src/worker.js";

export const token = "test_collector_key_abcdefghijklmnopqrstuvwxyz0123456789";
export async function environment(t, { through } = {}) {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys=ON");
  for (const file of readdirSync(new URL("../migrations/", import.meta.url))
    .filter((f) => f.endsWith(".sql") && (!through || f <= through))
    .sort())
    db.exec(
      readFileSync(new URL("../migrations/" + file, import.meta.url), "utf8"),
    );
  db.prepare("INSERT INTO ingestion_keys(id,token_hash) VALUES(?,?)").run(
    "test",
    await digest(token),
  );
  const wrap = (sql, values = []) => ({
    bind: (...args) => wrap(sql, args),
    first: async () => db.prepare(sql).get(...values) ?? null,
    all: async () => ({ results: db.prepare(sql).all(...values) }),
    execute: () => {
      const value = db.prepare(sql).run(...values);
      return {
        success: true,
        results: [],
        meta: { changes: Number(value.changes) },
      };
    },
  });
  const env = {
    db,
    DB: {
      prepare: (sql) => wrap(sql),
      batch: async (statements) => {
        db.exec("BEGIN IMMEDIATE");
        try {
          const results = statements.map((statement) => statement.execute());
          db.exec("COMMIT");
          return results;
        } catch (error) {
          db.exec("ROLLBACK");
          throw error;
        }
      },
    },
  };
  t?.after(() => db.close());
  return env;
}
export function request(path, method = "GET", data, authenticated = false) {
  return new Request("https://w3ladder.net" + path, {
    method,
    headers: {
      ...(authenticated ? { Authorization: "Bearer " + token } : {}),
      ...(data !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    ...(data !== undefined ? { body: JSON.stringify(data) } : {}),
  });
}
export const send = (env, path, data) =>
  worker.fetch(request(path, "POST", data, true), env);
export const registration = (id = "match-test-000001", mode = "ranked") => ({
  match_id: id,
  map_version: "1.59",
  mode,
  players: ["Alpha", "Beta", "Gamma", "Delta"].map((name, slot) => ({
    slot,
    battletag: name + "#1234",
    game_name: name,
  })),
});
export const ballot = (slot, id = "match-test-000001", winner = 0) => ({
  match_id: id,
  sender_slot: slot,
  format: "w3mmd",
  version: 1,
  messages: [
    "init version 1 1",
    ...Array.from(
      { length: 4 },
      (_, n) => `FlagP ${n} ${n === winner ? "winner" : "loser"}`,
    ),
  ],
});
export const scores = (env) =>
  env.db
    .prepare(
      "SELECT battletag,rating,wins,losses FROM players ORDER BY battletag",
    )
    .all()
    .map((row) => ({ ...row }));
