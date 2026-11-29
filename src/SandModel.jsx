import React, {useEffect, useRef, useState} from 'react';
import * as THREE from 'three';
import {TrackballControls} from 'three/addons/controls/TrackballControls.js';
import './model.css';

const PARTS=[['base','底座'],['body','黑砂器身'],['collar','金属连接环'],['lid','顶部托座'],['module','顶部配件']];

export default function SandModel(){
 const mount=useRef(null), api=useRef(null), modeRef=useRef('rotate');
 const [mode,setMode]=useState('rotate'),[variant,setVariant]=useState('lotus'),[selected,setSelected]=useState(''),[exploded,setExploded]=useState(false),[auto,setAuto]=useState(false),[error,setError]=useState(''),[ready,setReady]=useState(false);
 useEffect(()=>{
  const host=mount.current;
  let renderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch{setError('当前浏览器无法启用三维显示，请切换到原效果图。');return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,2));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  renderer.domElement.tabIndex=0;renderer.domElement.setAttribute('aria-label','锡杖九砂三维示意模型，拖动旋转，滚轮缩放；方向键旋转，加减键缩放');
  host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,1,.05,100);camera.position.set(5,3.1,7.4);
  const controls=new TrackballControls(camera,renderer.domElement);controls.target.set(0,.4,0);controls.rotateSpeed=3.1;controls.zoomSpeed=1.1;controls.panSpeed=.55;controls.minDistance=2;controls.maxDistance=20;controls.dynamicDampingFactor=.12;controls.staticMoving=true;
  scene.add(new THREE.HemisphereLight(0xeef4de,0x384133,2.5));
  for(const [color,intensity,pos] of [[0xffdfab,5,[4,6,5]],[0xc2ddcc,3,[-4,3,1]],[0xf9edd1,4,[0,4,-5]]]){const l=new THREE.DirectionalLight(color,intensity);l.position.set(...pos);scene.add(l);}
  const root=new THREE.Group();root.position.y=-1.6;scene.add(root);
  // A procedural surface gives the schematic mesh the roughness of black sand.
  const grain=document.createElement('canvas');grain.width=grain.height=128;
  const ctx=grain.getContext('2d'),pixels=ctx.createImageData(128,128);
  for(let i=0;i<pixels.data.length;i+=4){const v=80+Math.random()*100;pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=v;pixels.data[i+3]=255;}
  ctx.putImageData(pixels,0,0);const texture=new THREE.CanvasTexture(grain);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(5,6);
  const stone=new THREE.MeshStandardMaterial({color:0x252723,roughness:.88,metalness:.15,bumpMap:texture,bumpScale:.025});
  const gold=new THREE.MeshStandardMaterial({color:0x9d7b3d,roughness:.35,metalness:.82});
  const inner=new THREE.MeshStandardMaterial({color:0x131811,roughness:.9,metalness:.05,side:THREE.DoubleSide});
  const groups={},home={base:0,body:.18,collar:3.02,lid:3.1,module:3.24};
  const mesh=(geo,mat,parent,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat.clone());m.position.set(x,y,z);parent.add(m);return m;};
  for(const [id,label] of PARTS){const g=new THREE.Group();g.position.y=home[id];g.userData={partId:id,label};root.add(g);groups[id]=g;}
  mesh(new THREE.CylinderGeometry(.71,.69,.18,96),stone,groups.base,0,.09);
  mesh(new THREE.TorusGeometry(.695,.014,10,96),gold,groups.base,0,.17).rotation.x=Math.PI/2;
  const profile=[new THREE.Vector2(0,0),new THREE.Vector2(.68,0),new THREE.Vector2(.7,.07),new THREE.Vector2(.68,.24),new THREE.Vector2(.61,.9),new THREE.Vector2(.54,1.65),new THREE.Vector2(.47,2.4),new THREE.Vector2(.455,2.77),new THREE.Vector2(.44,2.83),new THREE.Vector2(.37,2.83),new THREE.Vector2(.37,2.7),new THREE.Vector2(.4,.3),new THREE.Vector2(0,.3)];
  mesh(new THREE.LatheGeometry(profile,112),stone,groups.body);
  const power=mesh(new THREE.TorusGeometry(.067,.009,8,32),gold,groups.body,0,.48,.655);power.rotation.x=.05;
  mesh(new THREE.CylinderGeometry(.009,.009,.075,10),gold,groups.body,0,.54,.662);
  for(let j=0;j<3;j++)mesh(new THREE.SphereGeometry(.018,12,12),gold,groups.body,0,.85+j*.14,.63-j*.012);
  // A restrained emblem, without borrowing an unverifiable product mechanism.
  for(let j=0;j<3;j++){const e=mesh(new THREE.TorusGeometry(.048,.006,8,28),gold,groups.body,(j-1)*.05,1.5+(j===1?.06:0),.57);e.scale.y=1.4;}
  mesh(new THREE.TorusGeometry(.447,.017,12,96),gold,groups.collar,0,.015).rotation.x=Math.PI/2;
  mesh(new THREE.CylinderGeometry(.45,.44,.11,72),stone,groups.lid,0,.055);
  mesh(new THREE.CylinderGeometry(.32,.32,.015,64),inner,groups.lid,0,.115);
  const variants={};
  for(const id of ['lotus','staff','massage']){variants[id]=new THREE.Group();groups.module.add(variants[id]);variants[id].visible=id==='lotus';}
  const lotus=variants.lotus;
  mesh(new THREE.CylinderGeometry(.23,.3,.09,48),gold,lotus,0,.03);
  const petalGeometry=()=>{
   const positions=[],uv=[],indices=[],rows=18,cols=12;
   for(let r=0;r<=rows;r++){const t=r/rows;for(let c=0;c<=cols;c++){const s=c/cols*2-1;const width=Math.pow(Math.sin(Math.PI*t),.8)*.19;const rad=.12+.31*t+.06*Math.sin(Math.PI*t);positions.push(s*width,.05+.58*t+.06*(1-s*s)*Math.sin(Math.PI*t),rad-.12*(1-s*s)*Math.sin(Math.PI*t));uv.push(c/cols,t);}}
   for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const a=r*(cols+1)+c,b=a+cols+1;indices.push(a,b,a+1,a+1,b,b+1);}
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();return geo;
  };
  for(let i=0;i<9;i++){const p=mesh(petalGeometry(),stone,lotus);p.rotation.y=i*Math.PI*2/9;p.material.side=THREE.DoubleSide;}
  for(let i=0;i<7;i++){const p=mesh(petalGeometry(),stone,lotus,0,.04);p.rotation.y=(i+.5)*Math.PI*2/7;p.scale.set(.65,.82,.65);p.material.side=THREE.DoubleSide;}
  mesh(new THREE.SphereGeometry(.1,24,16),gold,lotus,0,.24);
  const staff=variants.staff;mesh(new THREE.CylinderGeometry(.028,.028,1.85,24),gold,staff,0,.87);
  mesh(new THREE.SphereGeometry(.065,24,16),gold,staff,0,1.83);
  for(let i=0;i<9;i++){const ring=mesh(new THREE.TorusGeometry(.15,.012,10,48),gold,staff,(i%2===0?1:-1)*.10,.27+i*.16);ring.rotation.y=(i%2===0?1:-1)*.32;}
  const massage=variants.massage;
  const cup=mesh(new THREE.TorusGeometry(.29,.105,20,64,Math.PI),stone,massage,0,.32);cup.rotation.z=Math.PI;cup.scale.set(1,1.1,1);
  mesh(new THREE.CylinderGeometry(.13,.22,.25,48),stone,massage,0,.1);
  let selectedGroup=null,highlight=null,autoRotate=false,explode=false;
  function select(id){selectedGroup=groups[id]||null;setSelected(id||'');if(highlight){scene.remove(highlight);highlight.geometry.dispose();highlight.material.dispose();highlight=null;}if(selectedGroup){highlight=new THREE.BoxHelper(selectedGroup,0xbacd99);scene.add(highlight);}}
  function setVariant(id){for(const k in variants)variants[k].visible=k===id;}
  function reset(){root.rotation.set(0,0,0);for(const [id,g] of Object.entries(groups))g.position.set(0,home[id],0);camera.position.set(5,3.1,7.4);camera.up.set(0,1,0);controls.target.set(0,.4,0);explode=false;setExploded(false);autoRotate=false;setAuto(false);select('');controls.update();}
  function zoom(factor){const offset=camera.position.clone().sub(controls.target);offset.multiplyScalar(factor);offset.clampLength(controls.minDistance,controls.maxDistance);camera.position.copy(controls.target).add(offset);controls.update();}
  api.current={variant:setVariant,select,zoom,reset,mode:m=>{modeRef.current=m;controls.enabled=m==='rotate';},auto:b=>{autoRotate=b;},explode:b=>{explode=b;for(const [i,[id,g]] of Object.entries(groups).entries())g.position.set(0,home[id]+(b?i*.4:0),0);}};
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),plane=new THREE.Plane(),hit=new THREE.Vector3(),offset=new THREE.Vector3();let dragging=false;
  const updateRay=e=>{const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);};
  function down(e){if(modeRef.current!=='move'||e.button!==0)return;updateRay(e);const objects=ray.intersectObjects(root.children,true);if(!objects.length){select('');return;}let obj=objects[0].object;while(obj&&!obj.userData.partId)obj=obj.parent;if(!obj)return;select(obj.userData.partId);plane.setFromNormalAndCoplanarPoint(camera.getWorldDirection(new THREE.Vector3()),objects[0].point);if(ray.ray.intersectPlane(plane,hit)){offset.copy(root.worldToLocal(hit.clone())).sub(obj.position);dragging=true;renderer.domElement.setPointerCapture(e.pointerId);}}
  function move(e){if(!dragging||!selectedGroup)return;updateRay(e);if(ray.ray.intersectPlane(plane,hit)){selectedGroup.position.copy(root.worldToLocal(hit.clone())).sub(offset);selectedGroup.position.clamp(new THREE.Vector3(-4,-1,-4),new THREE.Vector3(4,8,4));}}
  function up(e){dragging=false;if(renderer.domElement.hasPointerCapture(e.pointerId))renderer.domElement.releasePointerCapture(e.pointerId);}
  function wheel(e){if(modeRef.current==='move'){e.preventDefault();zoom(e.deltaY>0?1.07:.93);}}
  function key(e){if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','+','-','=','0'].includes(e.key))e.preventDefault();if(e.key==='ArrowLeft')root.rotation.y-=.15;if(e.key==='ArrowRight')root.rotation.y+=.15;if(e.key==='ArrowUp')root.rotation.x-=.15;if(e.key==='ArrowDown')root.rotation.x+=.15;if(e.key==='+'||e.key==='=')zoom(.85);if(e.key==='-')zoom(1.15);if(e.key==='0')reset();}
  const canvas=renderer.domElement;canvas.addEventListener('pointerdown',down);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);canvas.addEventListener('wheel',wheel,{passive:false});canvas.addEventListener('keydown',key);
  const resize=()=>{const {width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();controls.handleResize();};
  const observer=new ResizeObserver(resize);observer.observe(host);resize();
  const clock=new THREE.Clock();renderer.setAnimationLoop(()=>{const delta=Math.min(clock.getDelta(),.05);if(autoRotate&&!dragging)root.rotation.y+=delta*.35;controls.update();highlight?.update();renderer.render(scene,camera);});setReady(true);
  return()=>{api.current=null;observer.disconnect();renderer.setAnimationLoop(null);controls.dispose();for(const [event,fn] of [['pointerdown',down],['pointermove',move],['pointerup',up],['pointercancel',up],['wheel',wheel],['keydown',key]])canvas.removeEventListener(event,fn);scene.traverse(o=>{o.geometry?.dispose();if(o.material){const mats=Array.isArray(o.material)?o.material:[o.material];mats.forEach(m=>m.dispose());}});stone.dispose();gold.dispose();inner.dispose();texture.dispose();renderer.dispose();canvas.remove();};
 },[]);
 useEffect(()=>{api.current?.variant(variant);},[variant]);
 const changeMode=m=>{setMode(m);api.current?.mode(m);};
 return <div className="model-viewer" data-model-ready={ready}>
  <div className="model-topbar"><span>INTERACTIVE 3D / 交互示意模型</span><div className="model-variants" aria-label="顶部配件">{[['lotus','莲花'],['staff','锡杖'],['massage','弧形配件']].map(([id,label])=><button key={id} aria-pressed={variant===id} className={variant===id?'active':''} onClick={()=>{setVariant(id);api.current?.variant(id);}}>{label}</button>)}</div></div>
  <div className={`model-canvas mode-${mode}`} ref={mount}>{error&&<p className="model-error" role="status">{error}</p>}</div>
  <div className="model-overlay"><span>360° 自由观察</span><p>{mode==='rotate'?'拖动旋转 · 滚轮缩放 · 右键平移':'点击部件并拖动 · 滚轮缩放'}</p></div>
  <div className="model-tools" aria-label="三维模型控制"><div><button onClick={()=>changeMode('rotate')} aria-pressed={mode==='rotate'} className={mode==='rotate'?'active':''}>旋转观察</button><button onClick={()=>changeMode('move')} aria-pressed={mode==='move'} className={mode==='move'?'active':''}>移动部件</button></div><div><button onClick={()=>api.current?.zoom(.83)} aria-label="放大三维模型">＋</button><button onClick={()=>api.current?.zoom(1.2)} aria-label="缩小三维模型">－</button><button onClick={()=>{const b=!exploded;setExploded(b);api.current?.explode(b);}} aria-pressed={exploded}>{exploded?'合拢':'拆解'}</button><button onClick={()=>{const b=!auto;setAuto(b);api.current?.auto(b);}} aria-pressed={auto}>{auto?'停止自转':'自动旋转'}</button><button onClick={()=>api.current?.reset()}>重置视图</button></div></div>
  <div className="model-parts" aria-label="选择模型部件">{PARTS.map(([id,label])=><button key={id} className={selected===id?'active':''} aria-pressed={selected===id} onClick={()=>{changeMode('move');api.current?.select(id);}}>{label}</button>)}</div>
  <p className="model-caption">依据产品图片重建的简化三维示意，外观与内部结构非精确复刻。可切换配件、拆解并拖动部件。</p>
 </div>;
}
