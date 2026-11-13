import {replyQuote} from './web-chat-reply.js';
import {extraAttachment,publishFile} from './web-chat-files.js';
import {ApiError, assertMutation, json, readJson, requirePosting, requireUser, textField, rateLimit} from './web-common.js';
import {refreshIdentity} from './web-auth-identity.js';

export async function privateChat(ctx) {
  await refreshIdentity(ctx);
  const user = requireUser(ctx);
  if (ctx.request.method === 'GET') {
    const tag = ctx.url.searchParams.get('to');
    if (!tag) {
      const {results} = await ctx.db.prepare(`SELECT DISTINCT u.battletag AS bt FROM web_private_messages m
        JOIN web_users u ON u.id=CASE WHEN m.sender=? THEN m.recipient ELSE m.sender END
        WHERE m.sender=? OR m.recipient=? ORDER BY u.battletag`).bind(user.id,user.id,user.id).all();
      return json({users:results});
    }
    const peer = await ctx.db.prepare('SELECT id FROM web_users WHERE battletag=? COLLATE NOCASE').bind(tag).first();
    if (!peer) throw new ApiError(404,'user_not_found');
    const {results} = await ctx.db.prepare(`SELECT m.id,m.text,m.media,m.created_at AS at,u.battletag AS bt
      FROM web_private_messages m JOIN web_users u ON u.id=m.sender
      WHERE (m.sender=? AND m.recipient=?) OR (m.sender=? AND m.recipient=?)
      ORDER BY m.id DESC LIMIT 100`).bind(user.id,peer.id,peer.id,user.id).all();
    return json({messages:results.reverse().map(row=>({...row,media:row.media?JSON.parse(row.media):null}))});
  }
  assertMutation(ctx.request);
  requirePosting(ctx);
  await rateLimit(ctx,'private-chat',20);
  const body = await readJson(ctx.request);
  const peer = await ctx.db.prepare('SELECT id FROM web_users WHERE battletag=? COLLATE NOCASE')
    .bind(textField(body.to,64,'bad_battletag')).first();
  if (!peer || peer.id===user.id) throw new ApiError(400,'invalid_recipient');
  let media=await extraAttachment(ctx,body.media,peer.id);
  let text = textField(body.text??'',2000,'invalid_text',media||body.forward?0:1);
  if(body.forward) {
    const id=Number(body.forward.id);
    if(!Number.isSafeInteger(id))throw new ApiError(400,'invalid_forward');
    const source=body.forward.private
      ? await ctx.db.prepare('SELECT m.text,m.media,u.battletag AS bt FROM web_private_messages m JOIN web_users u ON u.id=m.sender WHERE m.id=? AND (m.sender=? OR m.recipient=?)').bind(id,user.id,user.id).first()
      : await ctx.db.prepare('SELECT m.text,m.media,u.battletag AS bt FROM web_chat m JOIN web_users u ON u.id=m.user_id WHERE m.id=? AND m.deleted_at IS NULL').bind(id).first();
    if(!source)throw new ApiError(404,'message_not_found');
    text='↪ '+source.bt+'\n'+source.text;
    media=source.media?JSON.parse(source.media):null;
    if(media?.t==='file') {
      const object=await ctx.env.REPLAYS?.get('chat-files/'+media.k);
      if(!object)throw new ApiError(404,'file_not_found');
      const key=crypto.randomUUID();
      await ctx.env.REPLAYS.put('chat-files/'+key,object.body);
      await ctx.db.batch([ctx.db.prepare('INSERT INTO web_chat_files(key,user_id,recipient,name,size,created_at) VALUES(?,?,?,?,?,?)').bind(key,user.id,peer.id,media.name,media.size,ctx.now)]);
      media={...media,k:key};
    }
  }
  const reply=await replyQuote(ctx,body.replyTo,peer.id);
  if(reply)media={...(media||{t:'reply'}),reply};
  await ctx.db.batch([ctx.db.prepare('INSERT INTO web_private_messages(sender,recipient,text,created_at,media) VALUES(?,?,?,?,?)')
    .bind(user.id,peer.id,text,ctx.now,media?JSON.stringify(media):null)]);
  await publishFile(ctx,media);
  return json({ok:true});
}
