import { ApiError, assertMutation, json, rateLimit, readJson, requirePosting, requireStaff } from './web-common.js';
import { refreshIdentity } from './web-auth-identity.js';

// Season rewards (a test): the file a rewarded player puts in
// Documents\Warcraft III\CustomMapData\SurvivalChaos\rewards.pld. The map runs it
// with Preloader, which puts one line into an ability tooltip:
//   v2|<hero model skin>|<super unit skin>|<check>
// The BattleTag is not in the file: the check is Warcraft's StringHash of
// "<key>|<BattleTag>|<hero>|<super>", and the map computes it again from its own
// player's name, so a file works only for the player it was made for and with
// the skins it was made with. The key (REWARDS_KEY, a Worker secret) is also in
// the map, so it stops edits and swapped files, not a determined decompiler.

// The ability the map borrows to carry the line ('Amls').
const CARRIER = 1097690227;

// Warcraft III's StringHash (Storm's SStrHash2): the string's UTF-8 bytes, ASCII
// letters upper-cased and "/" read as "\", in a zero-filled 1024-byte buffer, and
// Bob Jenkins' lookup2 over the whole buffer (initial value 0), as a signed
// 32-bit integer. As in mdx-m3-viewer's port; the map's calibration file
// (rewards-check.pld) confirms it in the game.
export function stringHash(text) {
  const k = new Uint8Array(0x400);
  new TextEncoder().encode(text).slice(0, 0x400).forEach((b, i) => { k[i] = b >= 97 && b <= 122 ? b - 32 : b === 47 ? 92 : b; });
  let a = 0x9e3779b9, b = 0x9e3779b9, c = 0;
  const mix = () => {
    a = (a - b - c) >>> 0; a = (a ^ (c >>> 13)) >>> 0;
    b = (b - c - a) >>> 0; b = (b ^ (a << 8)) >>> 0;
    c = (c - a - b) >>> 0; c = (c ^ (b >>> 13)) >>> 0;
    a = (a - b - c) >>> 0; a = (a ^ (c >>> 12)) >>> 0;
    b = (b - c - a) >>> 0; b = (b ^ (a << 16)) >>> 0;
    c = (c - a - b) >>> 0; c = (c ^ (b >>> 5)) >>> 0;
    a = (a - b - c) >>> 0; a = (a ^ (c >>> 3)) >>> 0;
    b = (b - c - a) >>> 0; b = (b ^ (a << 10)) >>> 0;
    c = (c - a - b) >>> 0; c = (c ^ (b >>> 15)) >>> 0;
  };
  const word = (i) => (k[i] ?? 0) + ((k[i + 1] ?? 0) << 8) + ((k[i + 2] ?? 0) << 16) + ((k[i + 3] ?? 0) << 24 >>> 0);
  let i = 0, len = k.length;
  for (; len >= 12; i += 12, len -= 12) {
    a = (a + word(i)) >>> 0; b = (b + word(i + 4)) >>> 0; c = (c + word(i + 8)) >>> 0;
    mix();
  }
  c = (c + k.length) >>> 0;
  // The tail: c's first byte is the length, so its bytes start one byte up.
  const at = (n) => k[i + n] ?? 0;
  if (len >= 11) c = (c + (at(10) << 24 >>> 0)) >>> 0;
  if (len >= 10) c = (c + (at(9) << 16)) >>> 0;
  if (len >= 9) c = (c + (at(8) << 8)) >>> 0;
  if (len >= 8) b = (b + (at(7) << 24 >>> 0)) >>> 0;
  if (len >= 7) b = (b + (at(6) << 16)) >>> 0;
  if (len >= 6) b = (b + (at(5) << 8)) >>> 0;
  if (len >= 5) b = (b + at(4)) >>> 0;
  if (len >= 4) a = (a + (at(3) << 24 >>> 0)) >>> 0;
  if (len >= 3) a = (a + (at(2) << 16)) >>> 0;
  if (len >= 2) a = (a + (at(1) << 8)) >>> 0;
  if (len >= 1) a = (a + at(0)) >>> 0;
  mix();
  return c | 0;
}

// A BattleTag never holds a quote, backslash or bar.
const battleTag = /^[^#\s"\\|]{2,16}#\d{3,8}$/u;
const skin = (n) => Number.isInteger(n) && n >= 0 && n <= 99;

export function rewardsFile(key, tag, hero, superUnit) {
  const check = stringHash(`${key}|${tag}|${hero}|${superUnit}`);
  const line = `v2|${hero}|${superUnit}|${check}`;
  return `function PreloadFiles takes nothing returns nothing\r\n\r\n\tcall PreloadStart()\r\n\tcall Preload( "")\r\n` +
    `call BlzSetAbilityTooltip(${CARRIER}, "${line}", 0)\r\n//" )\r\n\tcall PreloadEnd( 0.0 )\r\n\r\nendfunction\r\n\r\n`;
}

// POST /admin/season-rewards-file {battletag, hero, super}: staff only.
export async function seasonRewardsRoute(ctx) {
  if (ctx.url.pathname !== '/admin/season-rewards-file') return null;
  await refreshIdentity(ctx);
  requireStaff(ctx);
  if (ctx.request.method !== 'POST') throw new ApiError(405, 'method_not_allowed');
  assertMutation(ctx.request);
  requirePosting(ctx);
  const body = await readJson(ctx.request);
  const tag = typeof body.battletag === 'string' ? body.battletag.trim() : '';
  if (!battleTag.test(tag)) throw new ApiError(400, 'bad_battletag');
  if (!skin(body.hero) || !skin(body.super) || body.hero + body.super === 0) throw new ApiError(400, 'bad_skin');
  const key = ctx.env.REWARDS_KEY;
  if (typeof key !== 'string' || !/^[0-9a-f]{16,64}$/.test(key)) throw new ApiError(503, 'rewards_key_missing');
  await rateLimit(ctx, 'season-rewards-file');
  return json({ file: rewardsFile(key, tag, body.hero, body.super) });
}
