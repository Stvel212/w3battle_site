import {ModelRenderer,parseMDX,decodeBLP,getBLPImageData} from './vendor/war3-model.js';
import {OrthographicCamera} from './vendor/three.module.min.js';

const base='/assets/chaos/units/';
async function fetchAsset(name){
 const response=await fetch(base+name);
 if(!response.ok) throw Error('Missing unit asset '+name);
 return response;
}
export async function mount(stage,unit,lang){
 const canvas=document.createElement('canvas');
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:true}) || canvas.getContext('webgl',{antialias:true,alpha:true});
 if(!gl)return;
 const [bytes,manifest]=await Promise.all([fetchAsset(unit+'.mdx').then(r=>r.arrayBuffer()),fetchAsset('textures.json').then(r=>r.json())]);
 if(!stage.isConnected)return;
 const model=parseMDX(bytes);
 const renderer=new ModelRenderer(model);
 renderer.initGL(gl); gl.depthFunc(gl.LEQUAL);
 try{
  await Promise.all(Object.entries(manifest[unit]).map(async ([path,file])=>{
   const blp=decodeBLP(await (await fetchAsset(file)).arrayBuffer());
   const levels=blp.mipmaps.map((_,i)=>{const mip=getBLPImageData(blp,i);return new ImageData(new Uint8ClampedArray(mip.data),mip.width,mip.height)});
   renderer.setTextureImageData(path,levels);
  }));
 }catch(error){renderer.destroy();throw error}
 if(!stage.isConnected){renderer.destroy();return}
 const index=Math.max(0,model.Sequences.findIndex(s=>/^stand/i.test(s.Name)));
 renderer.setSequence(index);
 renderer.setTeamColor([.75,.14,.08]);
 renderer.setLightColor([1,1,.94]);
 const seq=model.Sequences[index];
 const height=Math.max(40,seq.MaximumExtent[2]-seq.MinimumExtent[2]);
 const center=seq.MinimumExtent[2]+height*.5;
 const camera=new OrthographicCamera();
 camera.up.set(0,0,1);
 let angle=-.3,drag=null,last=performance.now();
 canvas.tabIndex=0;
 canvas.setAttribute('aria-label',lang==='ru'?'Модель расы. Тяните в сторону или используйте стрелки для вращения':'Race model. Drag or use the arrow keys to rotate');
 canvas.onpointerdown=e=>{if(e.button!==0||drag)return;drag={x:e.clientX,start:angle,id:e.pointerId};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag?.id===e.pointerId)angle=drag.start-(e.clientX-drag.x)*Math.PI*2/Math.max(160,canvas.clientWidth)};
 canvas.onlostpointercapture=()=>{drag=null};
 canvas.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){angle+=(e.key==='ArrowLeft'?-1:1)*Math.PI/12;e.preventDefault()}};
 canvas.ondblclick=()=>{angle=-.3};
 stage.append(canvas);
 const hint=document.createElement('small');
 hint.className='unit-turn-hint';hint.textContent=lang==='ru'?'↔ Зажми и вращай · 360°':'↔ Drag to rotate · 360°';
 stage.append(hint);
 function frame(time){
  if(!stage.isConnected){renderer.destroy();gl.getExtension('WEBGL_lose_context')?.loseContext();return}
  const w=canvas.clientWidth,h=canvas.clientHeight,ratio=Math.min(devicePixelRatio,2);
  if(w&&h){
   if(canvas.width!==Math.round(w*ratio)||canvas.height!==Math.round(h*ratio)){canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio)}
   const half=Math.max(height*.58,Math.max(seq.MaximumExtent[1]-seq.MinimumExtent[1],seq.MaximumExtent[0]-seq.MinimumExtent[0])*.54*h/w);
   camera.left=-half*w/h;camera.right=-camera.left;camera.top=half;camera.bottom=-half;camera.far=height*10;camera.updateProjectionMatrix();
   camera.position.set(Math.cos(angle)*height*3,Math.sin(angle)*height*3,center+height*.36);
   camera.lookAt(0,0,center);camera.updateMatrixWorld();
   renderer.setCamera(camera.position.toArray(),camera.quaternion.toArray());
   renderer.setLightPosition([height*2,-height,height*3]);
   gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(0,0,0,0);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   renderer.update(Math.min(80,time-last));renderer.render(camera.matrixWorldInverse.elements,camera.projectionMatrix.elements,{});
   stage.classList.add('unit-ready');
  }
  last=time;requestAnimationFrame(frame);
 }
 frame(last);
}
