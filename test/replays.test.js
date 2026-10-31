import test from "node:test";
import assert from "node:assert/strict";
import { deflateSync } from "node:zlib";
import worker from "../src/worker.js";
import { parseReplay, readHeader } from "../src/w3g.js";
import { environment, request, send, token } from "./helpers.js";

// A minimal Reforged-layout replay: host + one player + an observer, Reforged
// BattleTag metadata, one action tick with a W3MMD sync, chat and a leave.
const bytes = (...parts) => Uint8Array.from(parts.flatMap((p) =>
  typeof p === "string" ? [...new TextEncoder().encode(p)] : Array.isArray(p) ? p : [p]));
const u16 = (n) => [n & 255, n >> 8];
const u32 = (n) => [n & 255, (n >> 8) & 255, (n >> 16) & 255, n >>> 24];
const z = (s) => [...new TextEncoder().encode(s), 0];
function encodeSettings(raw) {
  const out = [];
  for (let i = 0; i < raw.length; i += 7) {
    const group = raw.slice(i, i + 7);
    let mask = 1;
    const encoded = group.map((b, j) => {
      if (b % 2) { mask |= 1 << (j + 1); return b; }
      return b + 1;
    });
    out.push(mask, ...encoded);
  }
  return out;
}
const proto = (field, value) => typeof value === "number"
  ? [field * 8, value]
  : [field * 8 + 2, value.length, ...value];
const metadata = (id, tag) => proto(1, [...proto(1, id), ...proto(2, [...new TextEncoder().encode(tag)])]);
function replayData() {
  const settings = encodeSettings([2, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4,
    ...z("Maps/Download/SurvivalChaos.w3x"), ...z("Host"), 0]);
  const slot = (id, team, color) => [id, 100, 2, 0, team, color, 0x20, 1, 100];
  const slots = [slot(1, 24, 24), slot(2, 0, 0), slot(3, 1, 1)];
  const start = [3, ...slots.flat(), ...u32(7), 0, 3];
  const ability = [0x10, ...u16(0x40), ...u32(0x41303130), ...u32(0), ...u32(0)];
  const mmd = [0x6b, ...z("MMD.Dat"), ...z("val:0"), ...z("init version 1 1"), ...u32(0)];
  const unknown = [0xfe, 1, 2, 3];
  const commands = [2, ...u16(ability.length * 2 + mmd.length), ...ability, ...ability, ...mmd,
    3, ...u16(ability.length + unknown.length), ...ability, ...unknown];
  const chat = [...z("gl hf")];
  return bytes(u32(0x110),
    0, 1, z("Host"), 1, 0,
    z("Survival Chaos #42"), 0,
    settings, 0,
    u32(3), u32(9), u32(0),
    0x16, 2, z("Alpha"), 1, 0, u32(0),
    0x16, 3, z("Beta"), 1, 0, u32(0),
    0x39, 3, u32(metadata(2, "Alpha#1234").length), metadata(2, "Alpha#1234"),
    0x19, u16(start.length), start,
    0x1a, u32(1), 0x1b, u32(1), 0x1c, u32(1),
    0x1f, u16(2 + commands.length), u16(60000), commands,
    0x20, 2, u16(1 + chat.length), 0x20, chat,
    0x17, u32(1), 3, u32(7), u32(0),
    0x1f, u16(2), u16(60000),
    0, 0, 0);
}
function replayFile({ durationMs = 120000 } = {}) {
  const data = replayData(), blocks = [];
  for (let offset = 0; offset < data.length; offset += 8192) {
    const block = new Uint8Array(8192);
    block.set(data.subarray(offset, offset + 8192));
    const compressed = deflateSync(block);
    blocks.push(bytes(u32(compressed.length), u32(8192), u32(0), [...compressed]));
  }
  const body = blocks.flatMap((b) => [...b]);
  return bytes("Warcraft III recorded game\x1a\0", u32(0x44), u32(0x44 + body.length), u32(1),
    u32(data.length), u32(blocks.length), [..."W3XP"].map((c) => c.charCodeAt(0)).reverse(),
    u32(10100), u16(24268), u16(0x8000), u32(durationMs), u32(0), body);
}

function bucket() {
  const store = new Map();
  return {
    store,
    put: async (key, value) => { store.set(key, new Uint8Array(value)); },
    get: async (key) => {
      const value = store.get(key);
      return value ? { body: new Blob([value]).stream(), arrayBuffer: async () => value.slice().buffer } : null;
    },
  };
}
const game = (overrides = {}) => ({
  event: "game_started", game_id: "bot-game-replay-0001", bot_id: "shadow-01",
  bot_name: "Shadow Reforged", game_name: "Survival Chaos #42", map_name: "Survival Chaos Reborn",
  map_version: "1.59", started_at: "2026-01-01T12:00:00Z",
  players: [
    { slot: 0, battletag: "Alpha#1234", display_name: "Alpha", battle_net_region: "eu" },
    { slot: 1, battletag: "Beta#1234", display_name: "Beta", battle_net_region: "eu" },
  ],
  ...overrides,
});
const upload = (env, id, body, headers = {}) => worker.fetch(new Request(
  `https://w3battle.net/v1/bot/games/${id}/replay`, { method: "POST", body,
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/octet-stream", ...headers } }), env);
async function setup(t) {
  const env = await environment(t);
  env.REPLAYS = bucket();
  assert.equal((await send(env, "/v1/bot/games", game())).status, 201);
  return env;
}

test("the parser reads lobby, BattleTags, actions, MMD, chat counts and leaves", async () => {
  const file = replayFile();
  const header = readHeader(file);
  assert.equal(header.product, "W3XP");
  assert.equal(header.build, 24268);
  assert.equal(header.multiplayer, true);
  const replay = await parseReplay(file);
  assert.equal(replay.game_name, "Survival Chaos #42");
  assert.equal(replay.map, "Maps/Download/SurvivalChaos.w3x");
  assert.equal(replay.duration_ms, 120000);
  assert.deepEqual(replay.mmd, ["init version 1 1"]);
  assert.equal(replay.unknown_actions, 1);
  assert.equal(replay.truncated, false);
  const [observer, alpha, beta] = replay.players;
  assert.deepEqual([observer.name, observer.observer, observer.team], ["Host", true, null]);
  assert.deepEqual([alpha.name, alpha.battletag, alpha.team, alpha.actions, alpha.apm, alpha.chat_messages],
    ["Alpha", "Alpha#1234", 0, 2, 1, 1]);
  assert.deepEqual([beta.battletag, beta.actions, beta.left_at_ms, beta.leave_result, beta.apm],
    [null, 1, 60000, "left", 1]);
  assert.ok(!JSON.stringify(replay).includes("gl hf"), "chat text is never returned");
});

test("the owning bot uploads a replay once; it is served, parsed and linked from the match list", async (t) => {
  const env = await setup(t), file = replayFile();
  const first = await upload(env, "bot-game-replay-0001", file);
  assert.equal(first.status, 201);
  const result = await first.json();
  assert.equal(result.url, "https://w3battle.net/replays/bot-game-replay-0001.w3g");
  assert.equal(result.size, file.length);
  assert.equal((await upload(env, "bot-game-replay-0001", file)).status, 200);
  const other = replayFile({ durationMs: 130000 });
  assert.equal((await upload(env, "bot-game-replay-0001", other)).status, 409);
  assert.equal(env.REPLAYS.store.size, 1);

  const download = await worker.fetch(request("/replays/bot-game-replay-0001.w3g"), env);
  assert.equal(download.status, 200);
  assert.equal(download.headers.get("Content-Type"), "application/octet-stream");
  assert.deepEqual(new Uint8Array(await download.arrayBuffer()), file);

  const view = await (await worker.fetch(request("/v1/bot/games/bot-game-replay-0001/replay"), env)).json();
  assert.equal(view.status, "parsed");
  assert.equal(view.analysis.players[1].battletag, "Alpha#1234");

  const list = await (await worker.fetch(request("/v1/matches"), env)).json();
  assert.equal(list.matches[0].replay_url, result.url);
});

test("uploads are refused for other collectors, missing storage, test games' downloads and non-replays", async (t) => {
  const env = await setup(t), file = replayFile();
  assert.equal((await upload(env, "bot-game-missing-01", file)).status, 404);
  assert.equal((await upload(env, "bot-game-replay-0001", new Uint8Array(64))).status, 400);
  assert.equal((await upload(env, "bot-game-replay-0001", file, { "Content-Type": "application/json" })).status, 415);
  assert.equal((await worker.fetch(new Request("https://w3battle.net/v1/bot/games/bot-game-replay-0001/replay",
    { method: "POST", body: file, headers: { "Content-Type": "application/octet-stream" } }), env)).status, 401);
  const { REPLAYS, ...bare } = env;
  assert.equal((await upload(bare, "bot-game-replay-0001", file)).status, 503);

  assert.equal((await send(env, "/v1/bot/games", game({ game_id: "bot-game-replay-test", mode: "test" }))).status, 201);
  assert.equal((await upload(env, "bot-game-replay-test", file)).status, 201);
  assert.equal((await worker.fetch(request("/replays/bot-game-replay-test.w3g"), env)).status, 404);
  assert.equal((await worker.fetch(request("/v1/bot/games/bot-game-replay-test/replay"), env)).status, 404);
  assert.equal((await worker.fetch(request("/replays/nothing.w3g"), env)).status, 404);
});

test("an unreadable replay is stored and reported, never retried as parsed", async (t) => {
  const env = await setup(t);
  const broken = replayFile();
  broken.fill(0, 0x44 + 12);
  assert.equal((await upload(env, "bot-game-replay-0001", broken)).status, 201);
  const view = await (await worker.fetch(request("/v1/bot/games/bot-game-replay-0001/replay"), env)).json();
  assert.equal(view.status, "unreadable");
  assert.equal(view.analysis, null);
  assert.equal((await worker.fetch(request("/replays/bot-game-replay-0001.w3g"), env)).status, 200);
});
