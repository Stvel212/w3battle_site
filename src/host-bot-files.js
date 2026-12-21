import {ApiError} from './http.js';

// Mirrors the supported HM3W titles in tools/host-bot/HostMapInspection.cs.
// The agent still verifies the actual MPQ, player layout and settings before switching.
export function bot2Title(title) {
  const clean=title.replace(/\|c[0-9a-f]{8}|\|r/gi,'').trim();
  return /^Survival Chaos Reborn 1\.59(?:b(?:_fix[0-9]{1,3})?|c) Ranked$/i.test(clean);
}
function bot2Header(bytes) {
  const end=bytes.indexOf(0,8),decode=new TextDecoder();
  return end>8&&decode.decode(bytes.subarray(0,4))==='HM3W'&&bot2Title(decode.decode(bytes.subarray(8,end)));
}

// A bounded, backpressured copy: maps are larger than a Worker's memory budget.
export async function pinHostMap(bucket,source,key,size,botId) {
  // Inspect the exact bytes being pinned, not a second R2 read or a free-form changelog version.
  const header=botId==='bot2'?new Uint8Array(512):null;
  if(header&&size<header.length)throw new ApiError(409,'incompatible_map');
  if(typeof crypto.DigestStream!=='function'||typeof FixedLengthStream!=='function') throw new ApiError(503,'map_hash_unavailable');
  const object=await bucket?.get(source);
  if(!object) throw new ApiError(404,'map_file_not_found');
  if(object.size!==size) throw new ApiError(409,'map_file_changed');
  const hash=new crypto.DigestStream('SHA-256');
  hash.digest.catch(()=>{});
  const writer=hash.getWriter();let bytes=0,incompatible=false;
  const stream=object.body.pipeThrough(new TransformStream({async transform(chunk,controller) {
    if(header&&bytes<header.length){
      header.set(chunk.subarray(0,header.length-bytes),bytes);
      if(bytes+chunk.byteLength>=header.length&&!bot2Header(header)){
        incompatible=true;
        throw new Error('Unsupported map header');
      }
    }
    bytes+=chunk.byteLength;if(bytes>size) throw new Error('Map length exceeded');
    await writer.write(chunk);controller.enqueue(chunk);
  },async flush(){await writer.close();}}));
  try {
    const fixed=new FixedLengthStream(size);
    await Promise.all([stream.pipeTo(fixed.writable),bucket.put(key,fixed.readable)]);
    if(bytes!==size) throw new Error('Map length mismatch');
    return [...new Uint8Array(await hash.digest)].map(n=>n.toString(16).padStart(2,'0')).join('');
  } catch(error) {
    await writer.abort(error).catch(()=>{});await bucket.delete(key).catch(()=>{});
    if(incompatible)throw new ApiError(409,'incompatible_map');
    throw new ApiError(503,'map_copy_failed');
  }
}
