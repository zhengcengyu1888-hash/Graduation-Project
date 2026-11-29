import React, {useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {TrackballControls} from 'three/addons/controls/TrackballControls.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import './model.css';

export default function ModelViewer({url,title,caption='使用你提供的 GLB 文件与内嵌贴图，实时展示模型现有的造型与细节。',frontAxis='x',clayPreview=false}){
 const host=useRef(null),api=useRef(null);
 const [progress,setProgress]=useState(0),[ready,setReady]=useState(false),[error,setError]=useState(''),[auto,setAuto]=useState(false);
 useEffect(()=>{
  const mount=host.current;let renderer,disposed=false,model=null,environment=null;
  setReady(false);setProgress(0);setError('');setAuto(false);
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});}catch{setError('当前浏览器无法启动三维显示，请切回原效果图。');return;}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
  const canvas=renderer.domElement;canvas.tabIndex=0;canvas.setAttribute('aria-label',`${title}三维模型，拖动自由旋转，滚轮缩放，右键平移；方向键旋转，加减键缩放，0键复位`);mount.appendChild(canvas);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(35,1,.01,200);
  camera.position.set(4,2,7);
  const controls=new TrackballControls(camera,canvas);controls.rotateSpeed=3;controls.zoomSpeed=1.2;controls.panSpeed=.65;controls.staticMoving=true;controls.minDistance=.55;controls.maxDistance=35;
  const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();
  environment=pmrem.fromScene(room,.04);scene.environment=environment.texture;scene.environmentIntensity=1;
  room.dispose();pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xf2f6e9,0x5a6551,1.6));
  const key=new THREE.DirectionalLight(0xfff3dd,2.4);key.position.set(4,6,5);scene.add(key);
  const fill=new THREE.DirectionalLight(0xe1f0e8,1.8);fill.position.set(-4,2,-3);scene.add(fill);
  const root=new THREE.Group();scene.add(root);
  let visible=true,autoRotate=false,last=performance.now(),fitDistance=8;
  function reset(){root.rotation.set(0,0,0);camera.up.set(0,1,0);camera.position.copy((frontAxis==='z'?new THREE.Vector3(.55,.24,1):new THREE.Vector3(1,.24,.55)).normalize().multiplyScalar(fitDistance));controls.target.set(0,0,0);autoRotate=false;setAuto(false);controls.update();}
  function zoom(f){const offset=camera.position.clone().sub(controls.target).multiplyScalar(f).clampLength(controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(offset);controls.update();}
  function view(id){root.rotation.set(0,0,0);controls.target.set(0,0,0);camera.up.set(0,1,0);const directions=frontAxis==='z'?{front:[0,0,1],back:[0,0,-1],left:[-1,0,0],right:[1,0,0],top:[0,1,.001]}:{front:[1,0,0],back:[-1,0,0],left:[0,0,1],right:[0,0,-1],top:[.001,1,0]};camera.position.copy(new THREE.Vector3(...directions[id]).normalize().multiplyScalar(fitDistance));controls.update();}
  api.current={zoom,reset,view,auto:b=>autoRotate=b};
  const disposeObject=object=>{const textures=new Set(),materials=new Set(),geometries=new Set();object.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of o.material?(Array.isArray(o.material)?o.material:[o.material]):[]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v);}});textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());};
  const loader=new GLTFLoader();
  loader.load(url,gltf=>{
   if(disposed){disposeObject(gltf.scene);return;}
   model=gltf.scene;
   if(clayPreview){
    const originals=new Set();const clay=new THREE.MeshStandardMaterial({color:0x87907e,roughness:.72,metalness:.03,envMapIntensity:.35});
    model.traverse(o=>{if(o.isMesh){for(const m of Array.isArray(o.material)?o.material:[o.material])if(m)originals.add(m);o.material=clay;}});
    originals.forEach(m=>m.dispose());
   }
   const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
   const scale=3.8/Math.max(size.x,size.y,size.z);model.scale.multiplyScalar(scale);model.position.sub(center.multiplyScalar(scale));
   root.add(model);
   const fittedSize=size.multiplyScalar(scale),aspect=Math.max(camera.aspect,.3);
   const halfFov=THREE.MathUtils.degToRad(camera.fov/2),limitingFov=Math.min(halfFov,Math.atan(Math.tan(halfFov)*aspect));
   fitDistance=fittedSize.length()/2/Math.sin(limitingFov)*1.08;
   fitDistance=Math.max(fitDistance,4.8);reset();setProgress(100);setReady(true);
   canvas.dataset.loaded='true';canvas.dataset.triangles=String(model.children.reduce((n,c)=>n+(c.geometry?.index?.count||0)/3,0));
  },event=>{if(!disposed&&event.total)setProgress(Math.min(99,Math.round(event.loaded/event.total*100)));},()=>{if(!disposed)setError('模型加载失败，请重试或切回原效果图。');});
  function resize(){const rect=mount.getBoundingClientRect();if(rect.width&&rect.height){camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();renderer.setSize(rect.width,rect.height);controls.handleResize();}}
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(mount);resize();
  const intersection=new IntersectionObserver(entries=>{visible=entries[0]?.isIntersecting??true;});intersection.observe(mount);
  function keyboard(e){if(!model)return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','=','0'].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft')root.rotation.y-=.15;if(e.key==='ArrowRight')root.rotation.y+=.15;if(e.key==='ArrowUp')root.rotation.x-=.15;if(e.key==='ArrowDown')root.rotation.x+=.15;if(e.key==='+'||e.key==='=')zoom(.85);if(e.key==='-')zoom(1.18);if(e.key==='0')reset();}
  canvas.addEventListener('keydown',keyboard);
  function contextLost(e){e.preventDefault();setError('三维显示已中断，请关闭项目后重新打开。');}canvas.addEventListener('webglcontextlost',contextLost);
  renderer.setAnimationLoop(()=>{const now=performance.now(),delta=Math.min((now-last)/1000,.05);last=now;if(!visible)return;if(autoRotate&&model)root.rotation.y+=delta*.28;controls.update();renderer.render(scene,camera);});
  return()=>{disposed=true;api.current=null;renderer.setAnimationLoop(null);resizeObserver.disconnect();intersection.disconnect();controls.dispose();canvas.removeEventListener('keydown',keyboard);canvas.removeEventListener('webglcontextlost',contextLost);if(model)disposeObject(model);environment?.dispose();renderer.dispose();canvas.remove();};
 },[url,title,frontAxis,clayPreview]);
 return <div className="model-viewer real-model-viewer" data-model-ready={ready}>
  <div className="model-topbar"><span>360° MODEL VIEW / 原模型展示</span><span>{title}</span></div>
  <div className="model-canvas mode-rotate" ref={host}/>
  {!ready&&!error&&<div className="model-loading" role="status"><span>{progress===99?'正在准备材质…':'正在加载三维模型'}</span><strong>{progress}%</strong><progress max="100" value={progress} aria-label="三维模型加载进度"/></div>}
  {error&&<div className="model-loading model-load-error" role="alert">{error}</div>}
  {ready&&<div className="model-overlay"><span>360° 自由观察</span><p>左键拖动旋转 · 滚轮缩放 · 右键平移</p></div>}
  <div className="model-tools"><div aria-label="切换模型视角">{[['front','正面'],['back','背面'],['left','左侧'],['right','右侧'],['top','顶部']].map(([id,label])=><button disabled={!ready} key={id} onClick={()=>api.current?.view(id)}>{label}</button>)}</div><div aria-label="模型操作"><button disabled={!ready} onClick={()=>api.current?.zoom(.82)} aria-label={`放大${title}模型`}>＋</button><button disabled={!ready} onClick={()=>api.current?.zoom(1.22)} aria-label={`缩小${title}模型`}>－</button><button disabled={!ready} aria-pressed={auto} onClick={()=>{setAuto(!auto);api.current?.auto(!auto);}}>{auto?'停止旋转':'自动旋转'}</button><button disabled={!ready} onClick={()=>api.current?.reset()}>复位</button></div></div>
  <p className="model-caption">{caption}</p>
 </div>;
}
