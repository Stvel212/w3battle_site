import { ApiError, integer } from './web-common.js';
import { authority } from './web-admin-mutations.js';

export function eventAuthority(ctx, action) {
  if (action === 'tour.leave') return {
    sql: 'EXISTS(SELECT 1 FROM web_users WHERE id=?)', values: [ctx.user.id],
  };
  return authority(ctx, action === 'tour.join' || action === 'tour.vote' || action.startsWith('tour.org.') ? 0 : action === 'tour.delete' ? 2 : 1);
}

export function eventId(value) {
  if (typeof value === 'string' && /^\d{1,16}$/.test(value)) value = Number(value);
  return integer(value, 1, Number.MAX_SAFE_INTEGER);
}

export function expectedRevision(body, current) {
  if (body.revision === undefined) throw new ApiError(428, 'revision_required');
  const revision = integer(body.revision, 0, Number.MAX_SAFE_INTEGER - 1, 'invalid_revision');
  if (current !== undefined && revision !== current) throw new ApiError(409, 'revision_conflict');
  return revision;
}

// The audit receipt and its guarded mutation share one D1 batch transaction.
export async function eventWrite(ctx, statement, action, target) {
  const results = await ctx.db.batch([statement,
    ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at)
      SELECT ?,?,?,?,'',? WHERE changes()=1`)
      .bind(ctx.user.id, ctx.game, action, String(target), ctx.now),
  ]);
  if (results[0].meta.changes !== 1) throw new ApiError(409, 'revision_conflict');
}

const settingsTables = new Set(['web_season_prizes', 'web_stream_lists']);
export async function readEventSettings(ctx, table, fallback) {
  if (!settingsTables.has(table)) throw new Error('invalid_event_table');
  const row = await ctx.db.prepare(`SELECT data,revision FROM ${table} WHERE game_id=?`).bind(ctx.game).first();
  return row ? { data: JSON.parse(row.data), revision: row.revision } : { data: fallback, revision: 0 };
}

export async function saveEventSettings(ctx, table, value, revision, action) {
  if (!settingsTables.has(table)) throw new Error('invalid_event_table');
  const data = JSON.stringify(value);
  const guard = eventAuthority(ctx, action);
  const statement = revision === 0
    ? ctx.db.prepare(`INSERT INTO ${table}(game_id,revision,data,updated_at) SELECT ?,1,?,? WHERE ${guard.sql}
        ON CONFLICT(game_id) DO NOTHING`).bind(ctx.game, data, ctx.now, ...guard.values)
    : ctx.db.prepare(`UPDATE ${table} SET data=?,revision=revision+1,updated_at=?
        WHERE game_id=? AND revision=? AND ${guard.sql}`).bind(data, ctx.now, ctx.game, revision, ...guard.values);
  await eventWrite(ctx, statement, action, ctx.game);
  return revision + 1;
}

export async function getTournament(ctx, id) {
  const row = await ctx.db.prepare('SELECT id,revision,data FROM web_tournaments WHERE game_id=? AND id=?')
    .bind(ctx.game, eventId(id)).first();
  if (!row) throw new ApiError(404, 'not_found');
  return { ...JSON.parse(row.data), id: row.id, revision: row.revision };
}

export async function saveTournament(ctx, t, action) {
  const { id, revision, ...data } = t;
  const guard = eventAuthority(ctx, action);
  await eventWrite(ctx, ctx.db.prepare(`UPDATE web_tournaments SET data=?,revision=revision+1,updated_at=?
    WHERE game_id=? AND id=? AND revision=? AND ${guard.sql}`).bind(JSON.stringify(data), ctx.now, ctx.game, id, revision, ...guard.values), action, id);
  t.revision++;
}

export async function createTournament(ctx, data) {
  const key = crypto.randomUUID();
  const guard = eventAuthority(ctx, 'tour.create');
  await eventWrite(ctx, ctx.db.prepare(`INSERT INTO web_tournaments(creation_key,game_id,data,updated_at)
    SELECT ?,?,?,? WHERE ${guard.sql}`).bind(key, ctx.game, JSON.stringify(data), ctx.now, ...guard.values), 'tour.create', key);
  const row = await ctx.db.prepare('SELECT id FROM web_tournaments WHERE creation_key=?').bind(key).first();
  return { ...data, id: row.id, revision: 1 };
}
