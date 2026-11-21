import {STORE_MODELS} from './models-v2.js';
import {prepareModel} from './model-compat-v2.js';
import {ModelRenderer,parseMDX} from '../chaos/vendor/war3-model.js';
import {OrthographicCamera} from '../chaos/vendor/three.module.min.js';

// Local, reviewed models only. No arbitrary URLs or third-party scripts in the viewer.
export async function mount(host,key,labels,signal){
 if(!Object.hasOwn(STORE_MODELS,key))throw Error('Unknown model');
 const config=STORE_MODELS[key],base='/assets/store/'+key+'/';
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true})||canvas.getContext('webgl',{alpha:true,antialias:true});
 if(!gl)throw Error('WebGL unavailable');
 let renderer,frameId,disposed=false;
 const dispose=()=>{if(disposed)return;disposed=true;cancelAnimationFrame(frameId);observer.disconnect();renderer?.destroy();gl.getExtension('WEBGL_lose_context')?.loseContext();};
 const observer=new MutationObserver(()=>{if(!host.isConnected)dispose();});
 signal?.addEventListener('abort',dispose,{once:true});
 const asset=async name=>{const r=await fetch(base+name,{signal:AbortSignal.any([...(signal?[signal]:[]),AbortSignal.timeout(45000)])});if(!r.ok)throw Error('Model asset unavailable');return r;};
 try{
  const [bytes,manifest]=await Promise.all([asset(encodeURIComponent(config.file)).then(r=>r.arrayBuffer()),asset('textures.json').then(r=>r.json())]);
  if(disposed||!host.isConnected){dispose();return;}
  const model=prepareModel(parseMDX(bytes));renderer=new ModelRenderer(model);renderer.initGL(gl);gl.depthFunc(gl.LEQUAL);
  // Decode in small batches so mobile devices don't allocate all HD textures at once.
  const entries=Object.entries(manifest);
  for(let i=0;i<entries.length;i+=4)await Promise.all(entries.slice(i,i+4).map(async([name,file])=>{
   const blob=await (await asset(file)).blob();const image=await createImageBitmap(blob);
   try{if(!disposed)renderer.setTextureImage(name,image);}finally{image.close();}
  }));
  if(disposed||!host.isConnected){dispose();return;}
  host.replaceChildren();host.classList.add('is-ready');
  canvas.tabIndex=0;canvas.setAttribute('aria-label',labels.rotate);
  const viewport=document.createElement('div');viewport.className='shop-model-viewport';viewport.append(canvas);host.append(viewport);
  const controls=document.createElement('div');controls.className='shop-model-controls';
  const label=document.createElement('label');label.textContent=labels.animation;
  const select=document.createElement('select');label.append(select);controls.append(label);
  model.Sequences.forEach((sequence,i)=>{const option=document.createElement('option');option.value=i;option.textContent=labels.animations[sequence.Name]||sequence.Name;select.append(option);});
  const pause=document.createElement('button');pause.type='button';pause.textContent=labels.pause;pause.setAttribute('aria-pressed','false');controls.append(pause);
  const reset=document.createElement('button');reset.type='button';reset.textContent=labels.reset;controls.append(reset);
  const zoomLabel=document.createElement('label');zoomLabel.textContent=labels.zoom;
  const zoom=document.createElement('input');zoom.type='range';zoom.min='.65';zoom.max='2';zoom.step='.05';zoom.value=String(config.zoom);zoomLabel.append(zoom);controls.append(zoomLabel);host.append(controls);
  const hint=document.createElement('small');hint.className='shop-model-hint';hint.textContent=labels.rotate;host.append(hint);
  let index=Math.max(0,model.Sequences.findIndex(s=>/^stand 1$/i.test(s.Name))),angle=-.45,drag=null,paused=false,last=performance.now();
  select.value=index;renderer.setSequence(index);renderer.setTeamColor([.7,.07,.1]);renderer.setLightColor([3.2,3.2,3.1]);
  select.onchange=()=>{index=Number(select.value);renderer.setSequence(index);zoom.value=/^Stand 1$/.test(model.Sequences[index].Name)?String(config.zoom):'1';};
  pause.onclick=()=>{paused=!paused;pause.textContent=paused?labels.play:labels.pause;pause.setAttribute('aria-pressed',String(paused));};
  reset.onclick=()=>{angle=-.45;zoom.value=/^Stand 1$/.test(model.Sequences[index].Name)?String(config.zoom):'1';};
  canvas.onpointerdown=e=>{if(e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,start:angle};canvas.setPointerCapture(e.pointerId);};
  canvas.onpointermove=e=>{if(drag?.id===e.pointerId)angle=drag.start-(e.clientX-drag.x)*Math.PI*2/Math.max(160,canvas.clientWidth);};
  canvas.onpointerup=e=>{if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId);};
  canvas.onlostpointercapture=()=>{drag=null;};canvas.onpointercancel=()=>{drag=null;};
  canvas.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/12;e.preventDefault();}};
  const camera=new OrthographicCamera();camera.up.set(0,0,1);
  observer.observe(document.body,{childList:true,subtree:true});
  function frame(now){
   if(disposed||!host.isConnected){dispose();return;}
   const w=canvas.clientWidth,h=canvas.clientHeight;
   if(w&&h&&!document.hidden){
    const ratio=Math.min(devicePixelRatio||1,1.5),cw=Math.round(w*ratio),ch=Math.round(h*ratio);
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;}
    const seq=model.Sequences[index],lo=config.bounds?.min||seq.MinimumExtent,hi=config.bounds?.max||seq.MaximumExtent;
    const height=Math.max(110,hi[2]-lo[2]),center=(hi[2]+lo[2])/2;
    const radius=Math.max(70,Math.abs(lo[0]),Math.abs(hi[0]),Math.abs(lo[1]),Math.abs(hi[1]));
    const half=Math.max(height*.65,radius*h/w*1.15)/Number(zoom.value);
    camera.left=-half*w/h;camera.right=-camera.left;camera.bottom=-half;camera.top=half;camera.near=.1;camera.far=3000;camera.updateProjectionMatrix();
    camera.position.set(Math.cos(angle)*500,Math.sin(angle)*500,center+60);camera.lookAt(0,0,center);camera.updateMatrixWorld();
    renderer.setCamera(camera.position.toArray(),camera.quaternion.toArray());renderer.setLightPosition([300,-200,400]);
    gl.viewport(0,0,cw,ch);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    renderer.update(paused?0:Math.min(50,now-last));renderer.render(camera.matrixWorldInverse.elements,camera.projectionMatrix.elements,{useEnvironmentMap:true});
   }
   last=now;frameId=requestAnimationFrame(frame);
  }
  frameId=requestAnimationFrame(frame);return dispose;
 }catch(error){dispose();throw error;}
}
