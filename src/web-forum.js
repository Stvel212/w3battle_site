import { ApiError, assertMutation, json, requirePosting } from './web-common.js';
import { forumContext } from './web-forum-store.js';
import { index, section, topic, search } from './web-forum-read.js';
import { newTopic, reply, edit, remove, moderate } from './web-forum-write.js';

// An 8,000-character post may exceed the shared reporting parser's 16 KiB byte limit.
async function readForumJson(request) {
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json')
    throw new ApiError(415, 'json_required');
  const limit = 60000;
  if (Number(request.headers.get('Content-Length')) > limit) throw new ApiError(413, 'too_long');
  const reader = request.body?.getReader();
  if (!reader) throw new ApiError(400, 'empty_body');
  const chunks = [];
  let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new ApiError(413, 'too_long'); }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
  try {
    const body = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    return body;
  } catch { throw new ApiError(400, 'invalid_json'); }
}

export async function forumRoute(context) {
  if (!context.url.pathname.startsWith('/forum/')) return null;
  const ctx = await forumContext(context);
  const name = ctx.url.pathname.slice('/forum/'.length);
  if (ctx.request.method === 'GET' || ctx.request.method === 'HEAD') {
    const read = { index, section, topic, search }[name];
    if (typeof read !== 'function' || !['index', 'section', 'topic', 'search'].includes(name)) throw new ApiError(404, 'not_found');
    const response = json(await read(ctx));
    return ctx.request.method === 'HEAD' ? new Response(null, response) : response;
  }
  assertMutation(ctx.request);
  requirePosting(ctx);
  const write = { new: newTopic, reply, edit, delete: remove, mod: moderate }[name];
  if (typeof write !== 'function' || !['new', 'reply', 'edit', 'delete', 'mod'].includes(name)) throw new ApiError(404, 'not_found');
  return json(await write(ctx, await readForumJson(ctx.request)));
}

export { forumStats } from './web-forum-read.js';
export { getForumSections, setForumSections, recentForumPosts, forumPostsBy } from './web-forum-sections.js';
