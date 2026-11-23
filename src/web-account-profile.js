import {ApiError,json,readJson,requireUser,assertMutation,rateLimit} from './web-common.js';
import {countryCodes} from './player-country.js';
const key=tag=>'account-profiles/'+encodeURIComponent(tag.toLowerCase());
export async function accountProfileRoute(ctx){
 const {request,url,env}=ctx;if(!url.pathname.startsWith('/account-profile'))return null;
 const bucket=env.REPLAYS;if(!bucket)throw new ApiError(503,'profile_storage_unavailable');
 const avatar=url.pathname==='/account-profile/avatar';if(!avatar&&url.pathname!='/account-profile')return json({error:'not_found'},404);
 const writing=request.method==='POST';let tag;
 if(writing){assertMutation(request);tag=requireUser(ctx).bt;await rateLimit(ctx,'profile-edit',12);}
 else if(request.method==='GET'){tag=url.searchParams.get('tag');if(typeof tag!=='string'||tag.length>80||!tag.includes('#'))throw new ApiError(400,'invalid_tag');}
 else throw new ApiError(405,'method_not_allowed');
 const base=key(tag);
 if(avatar){
  if(!writing){const object=await bucket.get(base+'/avatar.jpg');if(!object)return new Response(null,{status:404});return new Response(object.body,{headers:{'Content-Type':'image/jpeg','X-Content-Type-Options':'nosniff','Cache-Control':'public,max-age=60'}});}
  if(request.headers.get('Content-Type')!=='image/jpeg')throw new ApiError(415,'jpeg_required');
  const reader=request.body?.getReader();if(!reader)throw new ApiError(400,'empty_body');let size=0,chunks=[];while(true){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>262144){await reader.cancel();throw new ApiError(413,'avatar_too_large');}chunks.push(value);}const bytes=new Uint8Array(size);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length;}if(size<4||bytes[0]!==255||bytes[1]!==216||bytes[size-2]!==255||bytes[size-1]!==217)throw new ApiError(400,'invalid_jpeg');await bucket.put(base+'/avatar.jpg',bytes,{httpMetadata:{contentType:'image/jpeg'},customMetadata:{userUploaded:'1'}});return json({ok:true});
 }
 if(writing){const data=await readJson(request);if(data.country!==''&&!countryCodes.has(data.country))throw new ApiError(400,'invalid_country');if(typeof data.bio!=='string'||data.bio.length>240)throw new ApiError(400,'invalid_bio');const profile={country:data.country,bio:data.bio.trim()};await bucket.put(base+'/profile.json',JSON.stringify(profile));return json({ok:true});}
 const object=await bucket.get(base+'/profile.json');const profile=object?await object.json():{country:'',bio:''};const photo=await bucket.head(base+'/avatar.jpg');return json({...profile,avatar:tag.toLowerCase()==='deadnoobs#21401'&&photo?.customMetadata?.userUploaded!=='1'?'/assets/profile/pikachu-jump-v1.gif':photo?'/account-profile/avatar?tag='+encodeURIComponent(tag):null});
}
