import {ApiError} from './http.js';

// A bounded, backpressured copy: maps are larger than a Worker's memory budget.
export async function pinHostMap(bucket,source,key,size) {
  if(typeof crypto.DigestStream!=='function'||typeof FixedLengthStream!=='function') throw new ApiError(503,'map_hash_unavailable');
  const object=await bucket?.get(source);
  if(!object) throw new ApiError(404,'map_file_not_found');
  if(object.size!==size) throw new ApiError(409,'map_file_changed');
  const hash=new crypto.DigestStream('SHA-256');
  hash.digest.catch(()=>{});
  const writer=hash.getWriter();let bytes=0;
  const stream=object.body.pipeThrough(new TransformStream({async transform(chunk,controller) {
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
    throw new ApiError(503,'map_copy_failed');
  }
}
