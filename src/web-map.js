import { ApiError, gameFrom, integer, json, readJson, requirePosting, requireStaff, textField } from './web-common.js';
import { authority, moderatedWrite } from './web-admin-mutations.js';
import { refreshIdentity } from './web-auth-identity.js';
import { postChangelog, previewMessages, webhookUrl } from './web-map-discord.js';
import { withRaceEmoji } from './web-map-emoji.js';
import { gitCommits, gitCompare, gitPatchnotes } from './web-map-git.js';
import { requireAccess } from './web-balance.js';
import { deleteFile, deleteFiles, download, filesOf, uploadAbort, uploadDone, uploadPart, uploadStart } from './web-map-files.js';

// The Map page: the map's changelogs, one per version, and where to download it.
// Each changelog holds its sections as Markdown; admins write, publish and delete
// them, and everyone reads the published ones. A draft is seen by admins only.
// "races" holds a block per race ("## Race", then "### Bug Fixes", "### Balance
// Changes", "### Heroes"); buffs, nerfs, reworks and other are older versions' sections.
export const SECTIONS = Object.freeze(['global', 'fixes', 'races', 'buffs', 'nerfs', 'reworks', 'other', 'tech']);
const MAX_SECTION = 20000, MAX_RACES = 60000, VERSION = /^[0-9A-Za-z][0-9A-Za-z. _()-]{0,39}$/;
const MIN_DATE = Date.UTC(2010, 0, 1), YEAR = 366 * 86400000;
const isAdmin = user => ['admin', 'owner'].includes(user?.role);

function cleanText(value, max, code) {
  if (value == null || value === '') return '';
  if (typeof value !== 'string' || value.length > max) throw new ApiError(400, code);
  const text = value.replace(/\r\n?/g, '\n').replace(/[ \t]+$/gm, '').replace(/^\n+|\s+$/g, '');
  if (/[\x00-\x08\x0b-\x1f\x7f]/.test(text)) throw new ApiError(400, code);
  return text;
}

// The download is a link to the post that carries the map: https, no credentials.
export function cleanDownload(value) {
  if (value == null || value === '') return '';
  const text = textField(value, 300, 'bad_download', 0);
  if (!text) return '';
  let url;
  try { url = new URL(text); } catch { throw new ApiError(400, 'bad_download'); }
  if (url.protocol !== 'https:' || url.username || url.password || /[\s<>"']/.test(text)) throw new ApiError(400, 'bad_download');
  return url.href;
}

export function cleanChangelog(body, now) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new ApiError(400, 'bad_changelog');
  const version = textField(body.version, 40, 'bad_version');
  if (!VERSION.test(version)) throw new ApiError(400, 'bad_version');
  const title = cleanText(body.title, 120, 'bad_title');
  if (title.includes('\n')) throw new ApiError(400, 'bad_title');
  const released = integer(body.released, MIN_DATE, now + YEAR, 'bad_date');
  const given = body.sections ?? {};
  if (!given || typeof given !== 'object' || Array.isArray(given) || Object.keys(given).some(k => !SECTIONS.includes(k)))
    throw new ApiError(400, 'bad_changelog');
  const sections = {};
  for (const key of SECTIONS) {
    const text = cleanText(given[key], key === 'races' ? MAX_RACES : MAX_SECTION, 'bad_section');
    text && (sections[key] = key === 'races' ? withRaceEmoji(text) : text);
  }
  if (typeof body.published !== 'boolean' && body.published != null) throw new ApiError(400, 'bad_changelog');
  const published = body.published === true;
  if (published && !Object.keys(sections).length) throw new ApiError(400, 'empty_changelog');
  return { version, title, released, sections, download: cleanDownload(body.download), published };
}

const SELECT = `SELECT c.id,c.version,c.title,c.released_at,c.sections,c.download_url,c.published,c.created_at,c.updated_at,u.battletag
  FROM web_map_changelogs c LEFT JOIN web_users u ON u.id=c.user_id`;

const view = row => ({ id: row.id, version: row.version, title: row.title, released: row.released_at,
  sections: JSON.parse(row.sections), download: row.download_url, published: !!row.published, by: row.battletag || null,
  updated: row.updated_at });

async function list(ctx) {
  const staff = isAdmin(ctx.user);
  const { results } = await ctx.db.prepare(`${SELECT} WHERE c.game_id=? AND c.deleted_at IS NULL ${staff ? '' : 'AND c.published=1'}
    ORDER BY c.released_at DESC, c.id DESC LIMIT 200`).bind(ctx.game).all();
  const files = await filesOf(ctx, results.map(r => r.id));
  return { changelogs: results.map(r => ({ ...view(r), files: files.get(r.id) || {} })), canEdit: staff, ...(staff ? { canPost: !!webhookUrl(ctx.env), canPostTest: !!webhookUrl(ctx.env, 'test') } : {}) };
}

async function record(ctx, id) {
  const row = await ctx.db.prepare(`${SELECT} WHERE c.id=? AND c.game_id=? AND c.deleted_at IS NULL`).bind(id, ctx.game).first();
  if (!row) throw new ApiError(404, 'changelog_not_found');
  return row;
}

async function save(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const c = cleanChangelog(body, ctx.now), sections = JSON.stringify(c.sections), guard = authority(ctx, 2);
  const taken = await ctx.db.prepare(`SELECT id FROM web_map_changelogs WHERE game_id=? AND version=? AND deleted_at IS NULL`)
    .bind(ctx.game, c.version).first();
  const id = body.id == null ? null : integer(body.id, 1, Number.MAX_SAFE_INTEGER);
  if (taken && taken.id !== id) throw new ApiError(409, 'version_taken');
  const action = c.published ? 'changelog.publish' : 'changelog.save';
  if (id != null) {
    const row = await record(ctx, id);
    // The edit applies only to the version the editor opened; each edit moves the
    // stamp forward, even within one millisecond.
    const opened = body.updated == null ? row.updated_at : integer(body.updated, 0, Number.MAX_SAFE_INTEGER, 'bad_changelog');
    if (opened !== row.updated_at) throw new ApiError(409, 'changelog_changed');
    const changed = await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_map_changelogs SET version=?,title=?,released_at=?,sections=?,
      download_url=?,published=?,updated_at=MAX(?,updated_at+1) WHERE id=? AND updated_at=? AND deleted_at IS NULL AND ${guard.sql}`)
      .bind(c.version, c.title, c.released, sections, c.download, c.published ? 1 : 0, ctx.now, id, opened, ...guard.values),
    action, c.version, '', { allowEmpty: true });
    if (!changed) throw new ApiError(409, 'changelog_changed');
    return { ok: true, changelog: view(await record(ctx, id)) };
  }
  const [result] = await ctx.db.batch([ctx.db.prepare(`INSERT INTO web_map_changelogs(game_id,version,title,released_at,sections,
      download_url,published,user_id,created_at,updated_at) SELECT ?,?,?,?,?,?,?,?,?,? WHERE ${guard.sql} RETURNING id`)
    .bind(ctx.game, c.version, c.title, c.released, sections, c.download, c.published ? 1 : 0, ctx.user.id, ctx.now, ctx.now, ...guard.values),
  ctx.db.prepare(`INSERT INTO web_audit(actor_id,game_id,action,target,details,created_at) SELECT ?,?,?,?,?,? WHERE changes()>0`)
    .bind(ctx.user.id, ctx.game, action, c.version, '', ctx.now)]);
  if (!result.results.length) throw new ApiError(403, 'forbidden');
  return { ok: true, changelog: view(await record(ctx, result.results[0].id)) };
}

async function remove(ctx, body) {
  requireStaff(ctx, 'admin');
  requirePosting(ctx);
  const row = await record(ctx, integer(body?.id, 1, Number.MAX_SAFE_INTEGER)), guard = authority(ctx, 2);
  await moderatedWrite(ctx, ctx.db.prepare(`UPDATE web_map_changelogs SET deleted_at=? WHERE id=? AND deleted_at IS NULL AND ${guard.sql}`)
    .bind(ctx.now, row.id, ...guard.values), 'changelog.delete', row.version);
  await deleteFiles(ctx, row.id);
  return { ok: true };
}

export async function mapRoute(context) {
  const path = context.url.pathname;
  if (!path.startsWith('/map/')) return null;
  const ctx = { ...context, game: gameFrom(context.url) };
  await refreshIdentity(ctx);
  const name = path.slice('/map/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    if (name === 'changelogs') return json(await list(ctx));
    if (name.startsWith('file/')) return download(ctx, name.slice('file/'.length));
    const q = ctx.url.searchParams;
    if (name === 'git/commits') return requireStaff(ctx, 'admin'), json(await gitCommits(ctx.env, q.get('branch') || ''));
    if (name === 'git/compare') return requireStaff(ctx, 'admin'), json(await gitCompare(ctx.env, q.get('from'), q.get('to'), q.get('lang') === 'en' ? 'en' : 'ru'));
    // For the version data diff, the balance developers' page.
    if (name === 'git/patchnotes') return requireAccess(ctx, 'developer'), json(await gitPatchnotes(ctx.env));
    throw new ApiError(404, 'not_found');
  }
  if (name === 'save') {
    const body = await readJson(ctx.request, 393216);
    // Two admins writing the same version at once: the second meets the unique index.
    try { return json(await save(ctx, body)); } catch (error) {
      if (!(error instanceof ApiError) && /UNIQUE/i.test(String(error?.message))) throw new ApiError(409, 'version_taken');
      throw error;
    }
  }
  if (name === 'delete') return json(await remove(ctx, await readJson(ctx.request)));
  // The map files, sent in parts.
  if (name === 'upload/start') return json(await uploadStart(ctx, await readJson(ctx.request)));
  if (name === 'upload/part') return json(await uploadPart(ctx));
  if (name === 'upload/done') return json(await uploadDone(ctx, await readJson(ctx.request, 65536)));
  if (name === 'upload/abort') return json(await uploadAbort(ctx, await readJson(ctx.request)));
  if (name === 'file/delete') return json(await deleteFile(ctx, await readJson(ctx.request)));
  // What the editor's unsaved changelog makes in Discord, message by message.
  if (name === 'discord/preview') {
    requireStaff(ctx, 'admin');
    const body = await readJson(ctx.request, 393216), c = cleanChangelog({ ...body, published: false }, ctx.now);
    const id = Number.isSafeInteger(body.id) && body.id > 0 ? body.id : 0;
    return json({ messages: previewMessages({ ...c, links: await links(ctx, id) }, discordOptions(body)) });
  }
  if (name === 'discord') {
    requireStaff(ctx, 'admin');
    requirePosting(ctx);
    const body = await readJson(ctx.request);
    if (body?.channel != null && !['main', 'test'].includes(body.channel)) throw new ApiError(400, 'bad_channel');
    const row = await record(ctx, integer(body?.id, 1, Number.MAX_SAFE_INTEGER));
    return json(await postChangelog(ctx, { ...view(row), links: await links(ctx, row.id) }, { ...discordOptions(body), channel: body.channel || 'main', again: body.again === true }));
  }
  throw new ApiError(404, 'not_found');
}

const PLATFORM_NAME = { w3c: 'W3Champions', bnet: 'Battle.net', bot: 'Bot (Deadnoobs)' };
// A draft's files open for admins alone: its post and preview name no links to them.
async function links(ctx, id) {
  const open = id && await ctx.db.prepare('SELECT 1 FROM web_map_changelogs WHERE id=? AND published=1').bind(id).first();
  const files = open ? (await filesOf(ctx, [id])).get(id) || {} : {};
  return Object.entries(PLATFORM_NAME).filter(([k]) => files[k]).map(([k, label]) => [label, ctx.url.origin + files[k].url]);
}

function discordOptions(body) {
  return { lang: body.lang === 'en' ? 'en' : 'ru', format: body.format === 'embeds' ? 'embeds' : 'plain',
    role: typeof body.role === 'string' ? body.role.trim() : '', emojis: body.emojis ?? {}, limit: body.limit === 4000 ? 4000 : 2000, tech: body.tech === true };
}
