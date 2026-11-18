import {ApiError,json,assertMutation,requireStaff,requirePosting,rateLimit} from './web-common.js';

export async function storeImage(ctx,identifier){
 const {request,url,db,env}=ctx;
 const bucket=env.REPLAYS;
 if(!bucket)throw new ApiError(503,'store_storage_unavailable');
 if(url.pathname==='/store/image'){
  if(request.method!=='GET')throw new ApiError(405,'method_not_allowed');
  const id=identifier(url.searchParams.get('id'));
  const allowed=await db.prepare(`SELECT 1 FROM web_store_services WHERE image_id=? AND published=1
   UNION ALL SELECT 1 FROM web_store_grants WHERE image_id=? AND user_id=? LIMIT 1`).bind(id,id,ctx.user?.id||'').first();
  if(!allowed&&!['owner','admin'].includes(ctx.user?.role))throw new ApiError(404,'image_not_found');
  const object=await bucket.get('store-images/'+id+'.webp');
  if(!object)throw new ApiError(404,'image_not_found');
  return new Response(object.body,{headers:{'Content-Type':'image/webp','X-Content-Type-Options':'nosniff','Cache-Control':'private,no-store'}});
 }
 assertMutation(request);requireStaff(ctx,'admin');requirePosting(ctx);
 await rateLimit(ctx,'store-image',20);
 if(request.headers.get('Content-Type')!=='image/webp')throw new ApiError(415,'invalid_store_image');
 const reader=request.body?.getReader();if(!reader)throw new ApiError(400,'invalid_store_image');
 const chunks=[];let size=0;
 while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>2097152){await reader.cancel();throw new ApiError(413,'store_image_too_large');}chunks.push(value);}
 const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length;}
 const header=new TextDecoder('ascii').decode(bytes.slice(0,16));
 if(size<20||header.slice(0,4)!=='RIFF'||header.slice(8,12)!=='WEBP'||!['VP8 ','VP8L','VP8X'].includes(header.slice(12,16))||new DataView(bytes.buffer).getUint32(4,true)!==size-8)throw new ApiError(400,'invalid_store_image');
 const id=crypto.randomUUID();
 await bucket.put('store-images/'+id+'.webp',bytes,{httpMetadata:{contentType:'image/webp'}});
 try{await db.batch([db.prepare('INSERT INTO web_store_images(id,created_by,created_at) VALUES(?,?,?)').bind(id,ctx.user.id,ctx.now)]);}
 catch(error){await bucket.delete('store-images/'+id+'.webp');throw error;}
 return json({id});
}
