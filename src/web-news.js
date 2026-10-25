import { ApiError, integer, json, readJson, requirePosting, requireStaff, textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';

const clean = (value, max, code, min) => {
  const text = textField(value, max, code, min).replace(/\r\n?/g, '\n');
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
};

export async function newsList(ctx) {
  const { results } = await ctx.db.prepare(`SELECT n.id,n.title,n.body,n.created_at AS at,u.battletag AS by
    FROM web_news n LEFT JOIN web_users u ON u.id=n.user_id
    WHERE n.game_id IN (?, 'global') AND n.deleted_at IS NULL ORDER BY n.id DESC LIMIT 30`).bind(ctx.game).all();
  return results;
}

// Admins and the owner publish; every visitor reads.
export async function newsRoute(ctx, path) {
  if (ctx.request.method === 'GET') return json({ news: await newsList(ctx) });
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const body = await readJson(ctx.request), guard = authority(ctx, 2);
  if (path === '/chat/news') {
    const title = clean(body.title, 120, 'bad_title', 1), text = clean(body.body ?? '', 4000, 'bad_body', 0);
    const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_news(game_id,title,body,user_id,created_at)
      SELECT ?,?,?,?,? WHERE ${guard.sql}`).bind(ctx.game, title, text, ctx.user.id, ctx.now, ...guard.values)]);
    if (!result.meta.changes) throw new ApiError(403, 'forbidden');
    return json({ ok: true, news: await newsList(ctx) });
  }
  const id = integer(body.id, 1, Number.MAX_SAFE_INTEGER);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_news SET deleted_at=?
    WHERE id=? AND deleted_at IS NULL AND ${guard.sql}`).bind(ctx.now, id, ...guard.values), 'news.delete', String(id));
  return json({ ok: true, news: await newsList(ctx) });
}
