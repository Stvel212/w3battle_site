import { ApiError, requirePosting, requireStaff } from './web-common.js';

// The map version the Balance pages show the races of (a knowledge-base version: "1.59b",
// "1.58d fix7"; "" the base pack). Kept in web_settings; only the site owner sets it. Unset,
// the pages take the newest version.
const KEY = 'balance_version', VERSION = /^(?:\d+\.\d+[a-z]?(?: fix\d+)?)?$/;

export async function balanceVersion(ctx) {
  const row = await ctx.db.prepare('SELECT value FROM web_settings WHERE game_id=? AND key=?').bind(ctx.game, KEY).first();
  const v = row ? JSON.parse(row.value) : null;
  return { version: typeof v === 'string' ? v : null };
}

export async function setBalanceVersion(ctx, body) {
  requireStaff(ctx, 'owner');
  requirePosting(ctx);
  const v = body.version;
  if (v === null) {
    await ctx.db.batch([ctx.db.prepare('DELETE FROM web_settings WHERE game_id=? AND key=?').bind(ctx.game, KEY)]);
    return { version: null };
  }
  if (typeof v !== 'string' || !VERSION.test(v)) throw new ApiError(400, 'bad_version');
  await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_settings(game_id,key,value) VALUES(?,?,?)
    ON CONFLICT(game_id,key) DO UPDATE SET value=excluded.value`).bind(ctx.game, KEY, JSON.stringify(v))]);
  return { version: v };
}
