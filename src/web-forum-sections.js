import { ApiError, assertMutation, requirePosting, requireStaff } from './web-common.js';
import { forumContext, query, rows, authority, staffSql, auditStatement, pageInfo } from './web-forum-store.js';
import { matchingAuthors } from './web-forum-read.js';

export async function getForumSections(ctx) {
  const categories = await rows(ctx, 'SELECT * FROM web_forum_categories WHERE game_id=? ORDER BY position,id', ctx.game);
  const sections = await rows(ctx, `SELECT s.*,
    (SELECT COUNT(*) FROM web_forum_topics t WHERE t.game_id=s.game_id AND t.section_id=s.id) AS topics,
    (SELECT COUNT(*) FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id
      WHERE t.game_id=s.game_id AND t.section_id=s.id) AS posts
    FROM web_forum_sections s WHERE s.game_id=? ORDER BY position,id`, ctx.game);
  return categories.map(c => ({ cat: c.id, ru: c.title_ru, en: c.title_en,
    items: sections.filter(s => s.category_id === c.id).map(s => ({ id: s.id, ro: !!s.read_only, icon: s.icon,
      ru: [s.title_ru, s.description_ru], en: [s.title_en, s.description_en], topics: s.topics, posts: s.posts })) }));
}

function label(value, max, code, empty = false) {
  if (typeof value !== 'string' || (!empty && !value.trim()) || value.length > max || /\x00/.test(value))
    throw new ApiError(400, code);
  return value;
}
function validateSections(cats) {
  if (!Array.isArray(cats) || !cats.length || cats.length > 20) throw new ApiError(400, 'bad_sections');
  const categoryIds = new Set(), sectionIds = new Set();
  const slug = /^[a-z0-9][a-z0-9-]{1,23}$/;
  const icons = new Set(['news', 'rules', 'talk', 'guide', 'balance', 'replay', 'report', 'bug', 'offtop']);
  const clean = cats.map(c => {
    if (!c || typeof c.cat !== 'string' || !slug.test(c.cat) || categoryIds.has(c.cat)) throw new ApiError(400, 'bad_category');
    categoryIds.add(c.cat);
    if (!Array.isArray(c.items) || c.items.length > 30) throw new ApiError(400, 'bad_sections');
    return { cat: c.cat, ru: label(c.ru, 40, 'bad_category'), en: label(c.en || c.ru, 40, 'bad_category'),
      items: c.items.map(s => {
        if (!s || typeof s.id !== 'string' || !slug.test(s.id) || sectionIds.has(s.id)) throw new ApiError(400, 'bad_section');
        sectionIds.add(s.id);
        if (!Array.isArray(s.ru) || (s.en != null && !Array.isArray(s.en))
          || (s.ro != null && typeof s.ro !== 'boolean')) throw new ApiError(400, 'bad_section');
        return { id: s.id, ro: !!s.ro, icon: icons.has(s.icon) ? s.icon : 'talk',
          ru: [label(s.ru[0], 60, 'bad_section'), label(s.ru[1] ?? '', 160, 'bad_section', true)],
          en: [label(s.en?.[0] || s.ru[0], 60, 'bad_section'), label(s.en?.[1] || s.ru[1] || '', 160, 'bad_section', true)] };
      }) };
  });
  if (!sectionIds.size) throw new ApiError(400, 'bad_sections');
  return { cats: clean, sectionIds };
}

// The admin route can delegate here without owning forum tables or permission decisions.
export async function setForumSections(context, input, moves = {}) {
  assertMutation(context.request);
  const ctx = await forumContext(context);
  requirePosting(ctx);
  requireStaff(ctx, 'admin');
  const { cats, sectionIds } = validateSections(input);
  if (!moves || typeof moves !== 'object' || Array.isArray(moves)) throw new ApiError(400, 'bad_sections');
  const config = await query(ctx, 'SELECT revision FROM web_forum_config WHERE game_id=?', ctx.game).first();
  const current = await getForumSections(ctx);
  const removed = current.flatMap(c => c.items).filter(s => !sectionIds.has(s.id));
  for (const s of removed) {
    if ((s.topics || Object.hasOwn(moves, s.id)) && !sectionIds.has(moves[s.id])) {
      const error = new ApiError(400, 'not_empty'); error.section = s.id; throw error;
    }
  }
  const key = crypto.randomUUID(), auth = authority(ctx, staffSql(ctx, 'u', true));
  const gate = 'EXISTS (SELECT 1 FROM web_forum_config WHERE game_id=? AND mutation_key=?)';
  const statements = [query(ctx, `UPDATE web_forum_config SET revision=revision+1,mutation_key=?
    WHERE game_id=? AND revision=? AND ${auth.sql}`, key, ctx.game, config.revision, ...auth.values)];
  for (const [ci, c] of cats.entries()) {
    statements.push(query(ctx, `INSERT INTO web_forum_categories(game_id,id,title_ru,title_en,position)
      SELECT ?,?,?,?,? WHERE ${gate} ON CONFLICT(game_id,id) DO UPDATE SET
      title_ru=excluded.title_ru,title_en=excluded.title_en,position=excluded.position`,
    ctx.game, c.cat, c.ru, c.en, ci, ctx.game, key));
  }
  for (const c of cats) for (const [si, s] of c.items.entries()) {
    statements.push(query(ctx, `INSERT INTO web_forum_sections(game_id,id,category_id,title_ru,title_en,
      description_ru,description_en,icon,read_only,position) SELECT ?,?,?,?,?,?,?,?,?,? WHERE ${gate}
      ON CONFLICT(game_id,id) DO UPDATE SET category_id=excluded.category_id,title_ru=excluded.title_ru,
      title_en=excluded.title_en,description_ru=excluded.description_ru,description_en=excluded.description_en,
      icon=excluded.icon,read_only=excluded.read_only,position=excluded.position`,
    ctx.game, s.id, c.cat, ...[s.ru[0], s.en[0], s.ru[1], s.en[1]], s.icon, Number(s.ro), si, ctx.game, key));
  }
  for (const s of removed) if (sectionIds.has(moves[s.id])) statements.push(query(ctx,
    `UPDATE web_forum_topics SET section_id=?,revision=revision+1 WHERE game_id=? AND section_id=? AND ${gate}`,
    moves[s.id], ctx.game, s.id, ctx.game, key));
  statements.push(query(ctx, `DELETE FROM web_forum_sections WHERE game_id=?
    AND id NOT IN (SELECT value FROM json_each(?)) AND ${gate}`, ctx.game, JSON.stringify([...sectionIds]), ctx.game, key));
  statements.push(query(ctx, `DELETE FROM web_forum_categories WHERE game_id=?
    AND id NOT IN (SELECT value FROM json_each(?)) AND ${gate}`, ctx.game, JSON.stringify(cats.map(c => c.cat)), ctx.game, key));
  statements.push(auditStatement(ctx, 'forum.sections', '', `${cats.length} categories, ${sectionIds.size} sections`, gate, [ctx.game, key]));
  let result;
  try { result = await ctx.db.batch(statements); }
  catch (error) {
    // A topic created after the emptiness check must retain its section; the entire batch rolls back.
    if (/FOREIGN KEY constraint failed/i.test(error.message)) throw new ApiError(409, 'conflict');
    throw error;
  }
  if (!result[0].meta.changes) {
    const currentContext = await forumContext(ctx);
    requirePosting(currentContext); requireStaff(currentContext, 'admin');
    throw new ApiError(409, 'conflict');
  }
  return getForumSections(ctx);
}

export async function recentForumPosts(context, page = 1, q = '') {
  const ctx = await forumContext(context);
  requireStaff(ctx);
  const word = String(q || '').slice(0, 200).toLowerCase();
  const [authors] = word ? await matchingAuthors(ctx, [word]) : ['[]'];
  const filter = `p.game_id=? AND (?='' OR instr(p.search_text,?)>0 OR p.user_id IN (SELECT value FROM json_each(?)))`;
  const values = [ctx.game, word, word, authors];
  const { n } = await query(ctx, `SELECT COUNT(*) AS n FROM web_forum_posts p WHERE ${filter}`, ...values).first();
  const paging = pageInfo(n, page, 30);
  const posts = await rows(ctx, `SELECT p.id,t.id AS topic,t.title,t.section_id AS sec,
    p.id=(SELECT MIN(f.id) FROM web_forum_posts f WHERE f.game_id=p.game_id AND f.topic_id=p.topic_id) AS first,
    u.battletag AS bt,p.created_at AS at,p.text,t.pinned,t.locked FROM web_forum_posts p
    JOIN web_forum_topics t ON t.id=p.topic_id JOIN web_users u ON u.id=p.user_id WHERE ${filter}
    ORDER BY p.created_at DESC,p.id DESC LIMIT ? OFFSET ?`, ...values, paging.per, (paging.page - 1) * paging.per);
  return { posts: posts.map(p => ({ ...p, first: !!p.first, pinned: !!p.pinned, locked: !!p.locked, text: p.text.slice(0, 400) })),
    page: paging.page, pages: paging.pages, total: paging.total };
}

export async function forumPostsBy(ctx, bt) {
  const { n } = await query(ctx, `SELECT COUNT(*) AS n FROM web_forum_posts p JOIN web_users u ON u.id=p.user_id
    WHERE p.game_id=? AND u.battletag=? COLLATE NOCASE`, ctx.game, String(bt)).first();
  return n;
}
