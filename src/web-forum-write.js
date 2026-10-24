import { ApiError, requirePosting, requireStaff } from './web-common.js';
import {
  EDIT_MS, isStaff, staffSql, authority, query, content, topicRecord, postRecord,
  auditStatement, mutationMiss,
} from './web-forum-store.js';

function cooldown(ctx, kind) {
  return `(${staffSql(ctx)} OR NOT EXISTS (SELECT 1 FROM web_forum_cooldowns c
    WHERE c.game_id=? AND c.user_id=u.id AND c.kind='${kind}' AND c.last_at>?))`;
}
function cooldownWrite(ctx, kind, key) {
  return query(ctx, `INSERT INTO web_forum_cooldowns(game_id,user_id,kind,last_at)
    SELECT ?,?,?,? WHERE EXISTS (SELECT 1 FROM web_forum_posts WHERE mutation_key=?)
    ON CONFLICT(game_id,user_id,kind) DO UPDATE SET last_at=MAX(last_at,excluded.last_at)`,
  ctx.game, ctx.user.id, kind, ctx.now, key);
}

export async function newTopic(ctx, body) {
  requirePosting(ctx);
  const sec = typeof body.sec === 'string' ? body.sec : '';
  const s = await query(ctx, 'SELECT read_only FROM web_forum_sections WHERE game_id=? AND id=?', ctx.game, sec).first();
  if (!s) throw new ApiError(400, 'bad_section');
  if (s.read_only && !isStaff(ctx.user)) throw new ApiError(403, 'read_only');
  const title = content(body.title, true), text = content(body.text), key = crypto.randomUUID();
  const auth = authority(ctx, `(s.read_only=0 OR ${staffSql(ctx)}) AND ${cooldown(ctx, 'topic')}`,
    [ctx.game, ctx.now - 60000]);
  // Both inserts and the cooldown commit together; a failed write cannot leave an empty topic.
  const result = await ctx.db.batch([
    query(ctx, `INSERT INTO web_forum_topics(game_id,section_id,user_id,title,search_title,created_at,creation_key)
      SELECT s.game_id,s.id,?,?,?,?,? FROM web_forum_sections s WHERE s.game_id=? AND s.id=? AND ${auth.sql}
      RETURNING id`, ctx.user.id, title, title.toLowerCase(), ctx.now, key, ctx.game, sec, ...auth.values),
    query(ctx, `INSERT INTO web_forum_posts(game_id,topic_id,user_id,text,search_text,created_at,mutation_key)
      SELECT game_id,id,user_id,?,?,?,? FROM web_forum_topics WHERE game_id=? AND creation_key=? RETURNING id`,
    text, text.toLowerCase(), ctx.now, key, ctx.game, key),
    cooldownWrite(ctx, 'topic', key),
  ]);
  if (!result[0].results.length) await mutationMiss(ctx, { section: sec, kind: 'topic' });
  return { topic: result[0].results[0].id, post: result[1].results[0].id };
}

export async function reply(ctx, body) {
  requirePosting(ctx);
  const tp = await topicRecord(ctx, body.topic);
  if (tp.locked && !isStaff(ctx.user)) throw new ApiError(403, 'locked');
  const text = content(body.text), key = crypto.randomUUID();
  const auth = authority(ctx, `(t.locked=0 OR ${staffSql(ctx)}) AND ${cooldown(ctx, 'reply')}`,
    [ctx.game, ctx.now - 10000]);
  const result = await ctx.db.batch([
    query(ctx, `INSERT INTO web_forum_posts(game_id,topic_id,user_id,text,search_text,created_at,mutation_key)
      SELECT t.game_id,t.id,?,?,?,?,? FROM web_forum_topics t WHERE t.game_id=? AND t.id=? AND ${auth.sql}
      RETURNING id`, ctx.user.id, text, text.toLowerCase(), ctx.now, key, ctx.game, tp.id, ...auth.values),
    cooldownWrite(ctx, 'reply', key),
  ]);
  if (!result[0].results.length) await mutationMiss(ctx, { topic: tp.id, kind: 'reply' });
  return { topic: tp.id, post: result[0].results[0].id };
}

function editAuthority(ctx, tp, remove = false) {
  return authority(ctx, `(${staffSql(ctx)} OR (u.id=web_forum_posts.user_id
    AND web_forum_posts.created_at>? ${remove ? 'AND web_forum_posts.id<>?' : ''}))`,
  [ctx.now - EDIT_MS, ...(remove ? [tp.first] : [])]);
}
function checkEdit(ctx, p, tp, remove = false) {
  requirePosting(ctx);
  if (!isStaff(ctx.user) && (p.user_id !== ctx.user.id || ctx.now - p.created_at >= EDIT_MS
    || (remove && p.id === tp.first))) throw new ApiError(403, 'forbidden');
}

export async function edit(ctx, body) {
  requirePosting(ctx);
  const p = await postRecord(ctx, body.post), tp = await topicRecord(ctx, p.topic_id);
  checkEdit(ctx, p, tp);
  const text = content(body.text), key = crypto.randomUUID();
  const title = p.id === tp.first && body.title != null ? content(body.title, true) : null;
  const auth = editAuthority(ctx, tp);
  const statements = [query(ctx, `UPDATE web_forum_posts SET text=?,search_text=?,edited_at=?,edited_by=?,
    revision=revision+1,mutation_key=? WHERE game_id=? AND id=? AND revision=? AND ${auth.sql}
    AND EXISTS (SELECT 1 FROM web_forum_topics t WHERE t.game_id=? AND t.id=? AND t.revision=?)`,
  text, text.toLowerCase(), ctx.now, ctx.user.id, key, ctx.game, p.id, p.revision, ...auth.values, ctx.game, tp.id, tp.revision)];
  if (title !== null) statements.push(query(ctx, `UPDATE web_forum_topics SET title=?,search_title=?,revision=revision+1
    WHERE game_id=? AND id=? AND EXISTS (SELECT 1 FROM web_forum_posts WHERE mutation_key=?)`,
  title, title.toLowerCase(), ctx.game, tp.id, key));
  if (p.user_id !== ctx.user.id) statements.push(auditStatement(ctx, 'forum.edit', p.user_id, tp.title,
    'EXISTS (SELECT 1 FROM web_forum_posts WHERE mutation_key=?)', [key]));
  const result = await ctx.db.batch(statements);
  if (!result[0].meta.changes) await mutationMiss(ctx, { topic: tp.id, post: p.id, edit: true });
  return { ok: true };
}

export async function remove(ctx, body) {
  requirePosting(ctx);
  const p = await postRecord(ctx, body.post), tp = await topicRecord(ctx, p.topic_id);
  checkEdit(ctx, p, tp, true);
  const whole = p.id === tp.first;
  const auth = whole ? authority(ctx, staffSql(ctx)) : editAuthority(ctx, tp, true);
  const statement = whole
    ? query(ctx, `DELETE FROM web_forum_topics WHERE game_id=? AND id=? AND revision=? AND ${auth.sql}
        AND EXISTS (SELECT 1 FROM web_forum_posts WHERE game_id=? AND id=? AND revision=?)`,
    ctx.game, tp.id, tp.revision, ...auth.values, ctx.game, p.id, p.revision)
    : query(ctx, `DELETE FROM web_forum_posts WHERE game_id=? AND id=? AND revision=? AND ${auth.sql}`,
    ctx.game, p.id, p.revision, ...auth.values);
  const statements = [statement];
  if (isStaff(ctx.user)) statements.push(auditStatement(ctx, whole ? 'forum.deltopic' : 'forum.delpost', p.user_id, tp.title));
  const result = await ctx.db.batch(statements);
  if (!result[0].meta.changes) await mutationMiss(ctx, { topic: tp.id, post: p.id, edit: true, remove: true });
  return { ok: true, topicDeleted: whole, sec: tp.section_id };
}

export async function moderate(ctx, body) {
  requirePosting(ctx);
  requireStaff(ctx);
  const tp = await topicRecord(ctx, body.topic);
  const auth = authority(ctx, staffSql(ctx));
  let statement;
  if (body.action === 'delete') {
    statement = query(ctx, `DELETE FROM web_forum_topics WHERE game_id=? AND id=? AND revision=? AND ${auth.sql}`,
      ctx.game, tp.id, tp.revision, ...auth.values);
  } else {
    let column, value, extra = '', values = [];
    if (['pin', 'unpin'].includes(body.action)) { column = 'pinned'; value = Number(body.action === 'pin'); }
    else if (['lock', 'unlock'].includes(body.action)) { column = 'locked'; value = Number(body.action === 'lock'); }
    else if (body.action === 'move') {
      column = 'section_id'; value = typeof body.sec === 'string' ? body.sec : '';
      if (!await query(ctx, 'SELECT id FROM web_forum_sections WHERE game_id=? AND id=?', ctx.game, value).first())
        throw new ApiError(400, 'bad_section');
      extra = 'AND EXISTS (SELECT 1 FROM web_forum_sections WHERE game_id=? AND id=?)'; values = [ctx.game, value];
    } else throw new ApiError(400, 'bad_action');
    statement = query(ctx, `UPDATE web_forum_topics SET ${column}=?,revision=revision+1
      WHERE game_id=? AND id=? AND revision=? AND ${auth.sql} ${extra}`,
    value, ctx.game, tp.id, tp.revision, ...auth.values, ...values);
  }
  const result = await ctx.db.batch([statement, auditStatement(ctx, `forum.${body.action}`, tp.user_id,
    tp.title + (body.action === 'move' ? ` -> ${body.sec}` : ''))]);
  if (!result[0].meta.changes) await mutationMiss(ctx, { topic: tp.id, staff: true });
  return { ok: true };
}
