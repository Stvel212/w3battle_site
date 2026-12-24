import { ApiError } from './web-common.js';
import { EDIT_MINUTES, isStaff, userRole, query, rows, pageInfo, recordId } from './web-forum-store.js';

export const me = ctx => ctx.user ? { battletag: ctx.user.bt, admin: isStaff(ctx.user) } : null;
// The names are kept in Russian and English; the site's other languages translate the English ones.
const language = ctx => (ctx.url.searchParams.get('lang') || 'ru') === 'ru' ? 'ru' : 'en';
export function sectionView(ctx, s, full = true) {
  const lang = language(ctx);
  return { id: s.id, title: s[`title_${lang}`], ro: !!s.read_only,
    ...(full ? { icon: s.icon, desc: s[`description_${lang}`] } : {}) };
}
export async function sectionRecord(ctx, id) {
  const section = typeof id === 'string' && await query(ctx,
    'SELECT * FROM web_forum_sections WHERE game_id=? AND id=?', ctx.game, id).first();
  if (!section) throw new ApiError(404, 'not_found');
  return section;
}
const summarySql = `WITH counts AS (
  SELECT topic_id,COUNT(*) AS posts,MIN(id) AS first,MAX(id) AS last_id
  FROM web_forum_posts WHERE game_id=? GROUP BY topic_id
)
SELECT t.*,u.battletag AS bt,c.posts,c.first,p.id AS last_id,p.created_at AS last_at,lu.battletag AS last_bt
FROM web_forum_topics t JOIN web_users u ON u.id=t.user_id
JOIN counts c ON c.topic_id=t.id JOIN web_forum_posts p ON p.id=c.last_id
JOIN web_users lu ON lu.id=p.user_id WHERE t.game_id=?`;
const brief = t => ({ id: t.id, sec: t.section_id, title: t.title, bt: t.bt, at: t.created_at,
  pinned: !!t.pinned, locked: !!t.locked, replies: t.posts - 1,
  last: { id: t.last_id, bt: t.last_bt, at: t.last_at } });

export async function forumStats(ctx) {
  return query(ctx, `SELECT (SELECT COUNT(*) FROM web_forum_topics WHERE game_id=?) AS topics,
    COUNT(*) AS posts,COUNT(DISTINCT user_id) AS authors FROM web_forum_posts WHERE game_id=?`,
  ctx.game, ctx.game).first();
}
export async function index(ctx) {
  const categories = await rows(ctx, 'SELECT * FROM web_forum_categories WHERE game_id=? ORDER BY position,id', ctx.game);
  const sections = await rows(ctx, `SELECT s.*,
    (SELECT COUNT(*) FROM web_forum_topics t WHERE t.game_id=s.game_id AND t.section_id=s.id) AS topics,
    (SELECT COUNT(*) FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id
      WHERE t.game_id=s.game_id AND t.section_id=s.id) AS posts,
    (SELECT p.id FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id
      WHERE t.game_id=s.game_id AND t.section_id=s.id ORDER BY p.created_at DESC,p.id DESC LIMIT 1) AS last_id
    FROM web_forum_sections s WHERE s.game_id=? ORDER BY s.position,s.id`, ctx.game);
  const lasts = await rows(ctx, `SELECT p.id AS post,t.id AS topic,t.title,u.battletag AS bt,p.created_at AS at
    FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id JOIN web_users u ON u.id=p.user_id
    WHERE p.game_id=? AND p.id IN (SELECT value FROM json_each(?))`,
  ctx.game, JSON.stringify(sections.map(s => s.last_id).filter(Boolean)));
  const lastById = new Map(lasts.map(p => [p.post, p]));
  const stats = await forumStats(ctx);
  stats.members = (await query(ctx, 'SELECT COUNT(*) AS n FROM web_users').first()).n;
  const latest = (await rows(ctx, `SELECT p.id AS post,t.id AS topic,t.title,u.battletag AS bt,p.created_at AS at,
      p.id=(SELECT MIN(f.id) FROM web_forum_posts f WHERE f.game_id=p.game_id AND f.topic_id=p.topic_id) AS first
    FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id JOIN web_users u ON u.id=p.user_id
    WHERE p.game_id=? ORDER BY p.created_at DESC,p.id DESC LIMIT 8`, ctx.game))
    .map(p => ({ ...p, first: !!p.first }));
  const online = await rows(ctx, 'SELECT battletag FROM web_users WHERE seen_at>? ORDER BY battletag LIMIT 200', ctx.now - 120000);
  return { cats: categories.map(c => ({ id: c.id, title: c[`title_${language(ctx)}`],
    sections: sections.filter(s => s.category_id === c.id).map(s => ({ ...sectionView(ctx, s),
      topics: s.topics, posts: s.posts, last: lastById.get(s.last_id) || null })) })),
  stats, latest, me: me(ctx), online: { users: online.map(u => u.battletag), guests: 0 } };
}

export async function section(ctx) {
  const s = await sectionRecord(ctx, ctx.url.searchParams.get('id'));
  const { n } = await query(ctx, 'SELECT COUNT(*) AS n FROM web_forum_topics WHERE game_id=? AND section_id=?', ctx.game, s.id).first();
  const paging = pageInfo(n, ctx.url.searchParams.get('page'), 25);
  const list = await rows(ctx, `${summarySql} AND t.section_id=?
    ORDER BY t.pinned DESC,p.created_at DESC,p.id DESC,t.id DESC LIMIT ? OFFSET ?`,
  ctx.game, ctx.game, s.id, paging.per, (paging.page - 1) * paging.per);
  return { section: sectionView(ctx, s), topics: list.map(brief), ...paging, me: me(ctx) };
}

export async function topic(ctx) {
  const id = recordId(ctx.url.searchParams.get('id'));
  const tp = await query(ctx, `${summarySql} AND t.id=?`, ctx.game, ctx.game, id).first();
  if (!tp) throw new ApiError(404, 'not_found');
  const paging = pageInfo(tp.posts, ctx.url.searchParams.get('page'), 20);
  const post = Number(ctx.url.searchParams.get('post'));
  if (Number.isSafeInteger(post) && post > 0) {
    const target = await query(ctx, 'SELECT id FROM web_forum_posts WHERE game_id=? AND topic_id=? AND id=?', ctx.game, id, post).first();
    if (target) {
      const { n } = await query(ctx, 'SELECT COUNT(*) AS n FROM web_forum_posts WHERE game_id=? AND topic_id=? AND id<?', ctx.game, id, post).first();
      paging.page = Math.floor(n / paging.per) + 1;
    }
  }
  const offset = (paging.page - 1) * paging.per;
  const posts = await rows(ctx, `SELECT p.*,u.battletag AS bt,u.created_at AS since,u.role,
      (SELECT COUNT(*) FROM web_forum_posts a WHERE a.game_id=p.game_id AND a.user_id=p.user_id) AS author_posts
    FROM web_forum_posts p JOIN web_users u ON u.id=p.user_id WHERE p.game_id=? AND p.topic_id=?
    ORDER BY p.id LIMIT ? OFFSET ?`, ctx.game, id, paging.per, offset);
  const authors = Object.create(null);
  for (const p of posts) {
    const role = userRole(ctx.env, { id: p.user_id, role: p.role });
    authors[p.bt.toLowerCase()] = { posts: p.author_posts, since: p.since, admin: !!role, role };
  }
  return { topic: { ...brief(tp), first: tp.first }, section: sectionView(ctx, await sectionRecord(ctx, tp.section_id), false),
    posts: posts.map((p, i) => ({ id: p.id, n: offset + i + 1, bt: p.bt, at: p.created_at, text: p.text, edited: p.edited_at })),
    authors, ...paging, me: me(ctx), editMinutes: EDIT_MINUTES };
}

// JavaScript case folding also handles non-ASCII BattleTags; SQLite lower() only folds ASCII.
export async function matchingAuthors(ctx, words) {
  const authors = await rows(ctx, `SELECT id,battletag FROM web_users u WHERE EXISTS
    (SELECT 1 FROM web_forum_posts p WHERE p.game_id=? AND p.user_id=u.id)`, ctx.game);
  return words.map(w => JSON.stringify(authors.filter(u => u.battletag.toLowerCase().includes(w)).map(u => u.id)));
}
export async function search(ctx) {
  const words = (ctx.url.searchParams.get('q') || '').slice(0, 80).toLowerCase().split(/\s+/)
    .filter(w => w.length >= 2).slice(0, 5);
  if (!words.length) return { results: [] };
  const authors = await matchingAuthors(ctx, words);
  const filters = words.map(() => `(instr(t.search_title || ' ' || p.search_text,?)>0
    OR p.user_id IN (SELECT value FROM json_each(?)))`).join(' AND ');
  const posts = await rows(ctx, `SELECT p.id AS post,t.id AS topic,t.title,t.section_id AS sec,
    s.title_ru,s.title_en,u.battletag AS bt,p.created_at AS at,p.text
    FROM web_forum_posts p JOIN web_forum_topics t ON t.id=p.topic_id
    JOIN web_forum_sections s ON s.game_id=t.game_id AND s.id=t.section_id JOIN web_users u ON u.id=p.user_id
    WHERE p.game_id=? AND ${filters} ORDER BY p.created_at DESC,p.id DESC LIMIT 50`,
  ctx.game, ...words.flatMap((w, i) => [w, authors[i]]));
  return { results: posts.map(p => {
    const start = Math.max(0, p.text.toLowerCase().indexOf(words[0]) - 60);
    return { post: p.post, topic: p.topic, title: p.title, sec: p.sec, secTitle: p[`title_${language(ctx)}`],
      bt: p.bt, at: p.at, snip: p.text.slice(start, start + 220).replace(/\[\/?[a-z]+(=[^\]]*)?\]/gi, '') };
  }) };
}
