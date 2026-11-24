import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
import {Miniflare,convertV4MiniflareOptions} from 'miniflare';

test('real Workers crypto and R2 pin the exact streamed map bytes',async t=>{
  const bundled=await build({stdin:{contents:`import {pinHostMap} from './src/host-bot-files.js';
    export default {async fetch(request,env) {
      const bytes=await request.arrayBuffer();await env.MAPS.put('source',bytes);
      const hash=await pinHostMap(env.MAPS,'source','pinned',bytes.byteLength);
      const object=await env.MAPS.get('pinned');
      return Response.json({hash,size:object.size,same:await object.arrayBuffer().then(b=>new Uint8Array(b).every((n,i)=>n===new Uint8Array(bytes)[i]))});
    }};`,resolveDir:process.cwd(),sourcefile:'host-bot-stream-worker.js'},bundle:true,write:false,format:'esm',platform:'browser',logLevel:'silent'});
  const mf=new Miniflare(convertV4MiniflareOptions({modules:true,script:bundled.outputFiles[0].text,compatibilityDate:'2026-10-13',r2Buckets:['MAPS']}));
  t.after(()=>mf.dispose());
  const bytes=new Uint8Array(1024*1024+7).map((_,i)=>i%251);
  const result=await (await mf.dispatchFetch('https://example.test/',{method:'POST',body:bytes})).json();
  assert.deepEqual(result,{hash:createHash('sha256').update(bytes).digest('hex'),size:bytes.length,same:true});
});
