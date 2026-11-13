import {refreshIdentity} from './web-auth-identity.js';
import {ApiError,assertMutation,json,requirePosting,requireUser,rateLimit} from './web-common.js';
export const STICKERS = ["PikachuSticker","PikaHappy","PikaHearts","PikaLove","PikaLaugh","PikaSurprise","PikaYeah"];
const LIMIT=8*1024*1024;
export async function extraAttachment(ctx, media, recipient=null) {
  if(media?.sticker) {
    if(!STICKERS.includes(media.sticker))throw new ApiError(400,'invalid_media');
    return {t:'sticker',id:media.sticker};
  }
  if(media?.file) {
    const row=await ctx.db.prepare('SELECT * FROM web_chat_files WHERE key=? AND user_id=? AND recipient IS ?')
      .bind(String(media.file),requireUser(ctx).id,recipient).first();
    if(!row)throw new ApiError(400,'invalid_media');
    return {t:'file',k:row.key,name:row.name,size:row.size};
  }
  return null;
}
export async function chatFile(ctx) {
  const key=ctx.url.pathname.slice('/chat/files/'.length);
  if(ctx.request.method==='GET') {
    const row=await ctx.db.prepare('SELECT * FROM web_chat_files WHERE key=?').bind(key).first();
    if(!row || !row.published || (row.recipient && ![row.user_id,row.recipient].includes(ctx.user?.id)))
      throw new ApiError(404,'not_found');
    const object=await ctx.env.REPLAYS?.get('chat-files/'+key);
    if(!object)throw new ApiError(404,'not_found');
    return new Response(object.body,{headers:{
      'Content-Type':'application/octet-stream','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(row.name),
      'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'none'; sandbox"
    }});
  }
  assertMutation(ctx.request);
  await refreshIdentity(ctx);
  const user=requirePosting(ctx);
  if(!ctx.env.REPLAYS)throw new ApiError(503,'files_unavailable');
  await rateLimit(ctx,'chat-files',10);
  const tag=ctx.url.searchParams.get('to');
  const peer=tag?await ctx.db.prepare('SELECT id FROM web_users WHERE battletag=? COLLATE NOCASE').bind(tag).first():null;
  if(tag&&!peer)throw new ApiError(404,'user_not_found');
  const reader=ctx.request.body?.getReader();
  if(!reader)throw new ApiError(400,'empty_file');
  const chunks=[];let size=0;
  while(true){
    const {done,value}=await reader.read();if(done)break;
    size+=value.length;
    if(size>LIMIT){await reader.cancel();throw new ApiError(413,'file_too_large');}
    chunks.push(value);
  }
  if(!size)throw new ApiError(400,'empty_file');
  const bytes=new Uint8Array(size);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
  const fileKey=crypto.randomUUID();
  const name=(ctx.url.searchParams.get('name')||'file').replace(/[\x00-\x1f\x7f/\\]/g,'_').slice(0,160);
  await ctx.env.REPLAYS.put('chat-files/'+fileKey,bytes);
  await ctx.db.batch([ctx.db.prepare('INSERT INTO web_chat_files(key,user_id,recipient,name,size,created_at) VALUES(?,?,?,?,?,?)')
    .bind(fileKey,user.id,peer?.id??null,name,size,ctx.now)]);
  return json({key:fileKey});
}
export async function publishFile(ctx,media) {
  if(media?.t==='file')await ctx.db.batch([ctx.db.prepare('UPDATE web_chat_files SET published=1 WHERE key=?').bind(media.k)]);
}
