import {ApiError} from './web-common.js';
export async function replyQuote(ctx, id, peer=null) {
 if(id==null)return null;
 if(!Number.isSafeInteger(id)||id<1)throw new ApiError(400,'invalid_reply');
 const row=peer
 ? await ctx.db.prepare(`SELECT m.id,m.text,m.media,u.battletag AS bt FROM web_private_messages m JOIN web_users u ON u.id=m.sender WHERE m.id=? AND ((m.sender=? AND m.recipient=?) OR (m.sender=? AND m.recipient=?))`).bind(id,ctx.user.id,peer,peer,ctx.user.id).first()
 : await ctx.db.prepare(`SELECT m.id,m.text,m.media,u.battletag AS bt FROM web_chat m JOIN web_users u ON u.id=m.user_id WHERE m.id=? AND m.game_id=? AND m.deleted_at IS NULL`).bind(id,ctx.game).first();
 if(!row)throw new ApiError(404,'reply_not_found');
 const media=row.media?JSON.parse(row.media):null;
 return {id:row.id,bt:row.bt,text:row.text.slice(0,240),kind:media?.t==='reply'?null:media?.t||null};
}
