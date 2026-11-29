import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import './theme.css';
import './editorial.css';
import './profile-theme.css';
import './portfolio-motion.css';
import AboutProfile from './AboutProfile.jsx';
import MusicCasePage from './case-study/MusicCaseStudy.jsx';
import ChairCaseStudy from './case-study/ChairCaseStudy.jsx';
import PiggyCaseStudy from './case-study/PiggyCaseStudy.jsx';
import ProjectBackground from './case-study/ProjectBackground.jsx';
import {CaseFigure, CaseProductCover, CaseSection, ImageLightbox, SectionNavigation, scrollToCaseSection} from './case-study/components.jsx';
import {sandBackground} from './case-study/projectBackgroundData.js';
import './case-study/sand-packaging.css';
import './work-index.css';
import './light-theme.css';
import './klein-editorial.css';

const ModelViewer = React.lazy(() => import('./ModelViewer.jsx'));
const asset = name => `/assets/${name}`;
const projects = [
  {id:'music',no:'01',english:'ANCIENT SHU',name:'古蜀回响',subtitle:'三星堆文创八音盒',category:'文化创意 · 产品概念',year:'2026.03 — 04',image:'music-transparent/product.png',intro:'把古蜀文明的庄严，转译成桌面上的一份生动陪伴。',description:'以三星堆青铜人物为灵感，将头冠、面部与太阳纹样融入八音盒概念。通过人物比例与青铜绿、古金色的搭配，探索文化符号在日常器物中的年轻化表达。',focus:['文化元素提取','角色造型探索','CMF 概念','礼赠包装'],gallery:[['music-transparent/product.png','产品概念'],['music-transparent/development.png','造型与概念推演'],['music-transparent/exploded.png','结构概念示意'],['music-transparent/pack.png','包装与礼赠呈现']]},
  {id:'sand',no:'02',english:'BLACK SAND',name:'锡杖九砂',subtitle:'荥经黑砂模块化熏蒸器',category:'非遗工艺 · 生活器物',year:'2026.06 — 07',image:'sand-transparent/scene.png',intro:'让黑砂的温润肌理，走进当代居家的日常。',description:'结合荥经黑砂与西游文化，将锡杖、莲花和柔和曲线转译为器具语言。围绕草本熏蒸场景，探索可拆分的模块组合、居家陈列与操作体验。',focus:['材料与文化研究','模块化概念','系列造型','场景表达'],gallery:[['sand-transparent/product.png','产品概念海报'],['sand-transparent/modules.png','模块与造型组合'],['sand-transparent/structure.png','内部结构概念示意'],['sand-transparent/scene.png','居家使用场景']]},
  {
    id: 'chair',
    no: '03',
    english: 'ROLLATOR DESIGN',
    name: '安行',
    subtitle: '适老智能助行椅',
    category: '银发经济 · 适老助行',
    year: '2026.10',
    image: 'anxing/product-transparent.png',
    description: '面向仍能自主步行、需要辅助支撑和途中休息的老年人，为散步、买菜等社区短途出行提供四轮助行与坐休功能。',
  },
  {
    id: 'piggy',
    no: '04',
    english: 'PIGGY DAYS',
    name: '猪猪同学',
    subtitle: '猪猪日常 · 表情盲盒系列',
    category: '角色设计 · 3D 打印盲盒',
    image: 'piggy-days/cover.png',
    description: '以日常表情与生活动作为切入点，将猪猪角色延展为盲盒包装和 3D 打印实物。',
  },
];
const Arrow = ({diagonal=false}) => <span aria-hidden="true">{diagonal?'↗':'↗'}</span>;

function MusicExplodedDiagram({compact=false}){
 const detailedParts=[
  ['金色器口饰边',35,65,'300,70 430,70 540,40'],
  ['透明器皿',35,195,'280,200 430,200 565,185'],
  ['器皿把手',1060,180,'1040,185 925,185 850,195'],
  ['青铜纹样底圈',1060,300,'1040,305 920,305 790,285'],
  ['神树与鸟饰组件',35,415,'310,420 440,420 635,385'],
  ['人物头冠',1060,490,'1040,495 920,495 805,488'],
  ['人物造型主体',35,700,'310,705 430,705 600,715'],
  ['旋转连接轴',1060,890,'1040,895 900,895 680,905'],
  ['旋转承托盘',35,970,'310,975 450,975 600,938'],
  ['八音盒机芯',1060,1060,'1040,1065 910,1065 780,1055'],
  ['底座外壳',35,1230,'280,1235 400,1235 500,1200'],
  ['侧置上弦发条钥匙',1060,1260,'1040,1265 990,1265 965,1245'],
  ['底部封盖',35,1400,'280,1405 390,1405 525,1395'],
  ['支承脚垫',1060,1455,'1040,1460 910,1460 800,1440']
 ];
 const parts=compact?[
 ['透明器皿',35,195,'280,200 430,200 565,185'],
 ['神树与鸟饰',35,415,'310,420 440,420 635,385'],
 ['人物主体',1060,620,'1040,625 920,625 800,650'],
 ['旋转连接组件',35,950,'310,955 450,955 600,938'],
 ['八音盒机芯',1060,1060,'1040,1065 910,1065 780,1055'],
 ['底座外壳',35,1230,'280,1235 400,1235 500,1200'],
 ['上弦钥匙',1060,1260,'1040,1265 990,1265 965,1245'],
 ['底部封盖与脚垫',35,1400,'310,1405 390,1405 525,1395']
 ]:detailedParts;
 return <figure className="music-annotated-exploded"><svg viewBox="0 0 1400 1491" role="img" aria-labelledby="music-parts-title music-parts-desc"><title id="music-parts-title">古蜀回响八音盒零件名称与引导线</title><desc id="music-parts-desc">{parts.map(p=>p[0]).join('、')}。结构为概念示意，装配方式待验证。</desc><defs><marker id="music-parts-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.2"/></marker></defs><image href={asset('music-transparent/exploded.png')} x="172" y="0" width="1055" height="1491"/>{parts.map(([name,x,y,line],i)=><g key={name}><polyline points={line} fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#music-parts-arrow)"/><text x={x} y={y-12}><tspan className="music-part-index">{String(i+1).padStart(2,'0')} / </tspan>{name}</text></g>)}</svg><figcaption>{compact?'结构概念示意':'零件与结构概念示意 · 装配及工艺待验证'}</figcaption></figure>;
}

function MusicRenderingShowcase(){
 const [view,setView]=useState('3d');
 const [slide,setSlide]=useState(0);
 const [scene,setScene]=useState(0);
 const slides=[['music-transparent/product.png','整体造型'],['music-transparent/pack.png','礼赠包装'],['music-transparent/scene.png','书桌场景'],['music-transparent/bedroom.png','床头场景']];
 const scenes=[['music-transparent/scene.png','书桌陪伴','音乐陪伴 · 学习间隙'],['music-transparent/bedroom.png','床头陈列','暖光氛围 · 日常陈列']];
 return <section className="case-rendering case-later" aria-labelledby="music-rendering-title"><div className="case-section-title"><div><h3 id="music-rendering-title">产品效果展示</h3><p>Interactive Model & Concept Visuals</p></div><span className="research-marks" aria-hidden="true">▲ ■ ● ×</span></div>
  <div className="showcase-tabs" aria-label="八音盒展示方式"><button className={view==='3d'?'active':''} aria-pressed={view==='3d'} onClick={()=>setView('3d')}>360° 模型</button><button className={view==='images'?'active':''} aria-pressed={view==='images'} onClick={()=>setView('images')}>原效果图</button></div>{view==='3d'&&<React.Suspense fallback={<p className="case-small-note">正在加载三维查看器…</p>}><ModelViewer url="/models/sanxingdui-music-box.glb" title="三星堆文创八音盒"/></React.Suspense>}<div hidden={view!=='images'}><div className="render-carousel" role="region" aria-label="八音盒概念效果图轮播" aria-roledescription="轮播"><div className="render-slide"><img src={asset(slides[slide][0])} alt={`古蜀回响：${slides[slide][1]}，AIGC 概念效果图`} loading="lazy"/></div><button className="render-arrow render-prev" onClick={()=>setSlide((slide+slides.length-1)%slides.length)} aria-label="上一张效果图">‹</button><button className="render-arrow render-next" onClick={()=>setSlide((slide+1)%slides.length)} aria-label="下一张效果图">›</button><div className="render-slide-caption" aria-live="polite"><span>{String(slide+1).padStart(2,'0')} / 04</span><span>{slides[slide][1]}</span><span>AIGC 概念表达</span></div></div><div className="render-dots" aria-label="选择效果图">{slides.map((s,i)=><button key={s[0]} className={slide===i?'active':''} aria-label={`查看${s[1]}`} aria-pressed={slide===i} onClick={()=>setSlide(i)}/>)}</div>
  <div className="render-detail-pair"><figure><img src={asset('music-transparent/product.png')} alt="八音盒面部、顶尊器皿与装饰细节" loading="lazy"/><figcaption><span>01 / 造型细节</span><span>角色表情 · 顶尊微景观</span></figcaption></figure><figure><img src={asset('music-transparent/pack.png')} alt="八音盒包装与内衬的概念展示" loading="lazy"/><figcaption><span>02 / 礼赠表达</span><span>包装盒 · 内衬 · 手提袋</span></figcaption></figure></div>
  <div className="render-scene-stage"><figure><img src={asset(scenes[scene][0])} alt={`古蜀回响${scenes[scene][1]}概念场景`} loading="lazy"/><figcaption><div><span>EVERYDAY SCENARIOS</span><h4>{scenes[scene][1]}</h4><p>{scenes[scene][2]}</p></div><span>AIGC 场景效果图</span></figcaption></figure><div className="render-scene-tabs" aria-label="选择使用场景">{scenes.map((s,i)=><button key={s[0]} className={scene===i?'active':''} onClick={()=>setScene(i)} aria-pressed={scene===i}>{s[1]}</button>)}</div></div></div>
 </section>;
}

function MusicCaseBackHalf(){
 return <>
  <section className="case-features case-later" aria-labelledby="music-features-title"><div className="case-section-title"><div><h3 id="music-features-title">功能亮点解析</h3><p>Analysis Of Function Highlights</p></div><span aria-hidden="true">04 / HIGHLIGHTS</span></div><div className="feature-stage"><div className="feature-side"><span className="feature-index">01</span><h4>音乐与旋转</h4><p>上弦播放 · 旋转展示</p><span className="feature-index">02</span><h4>文化转译</h4><p>顶尊姿态 · 圆润比例</p></div><figure className="feature-product"><img src={asset('music-transparent/product.png')} alt="古蜀回响八音盒整体造型概念" loading="lazy"/><figcaption>整体造型 / AIGC 概念效果图</figcaption></figure><div className="feature-side"><span className="feature-index">03</span><h4>桌面与礼赠</h4><p>独立底座 · 配套包装</p><span className="feature-index">04</span><h4>材质对比</h4><p>青铜绿 · 古金色 · 透明器皿</p></div></div></section>
  <section className="case-details case-later" aria-labelledby="music-details-title"><div className="case-section-title"><div><h3 id="music-details-title">产品细节展示</h3><p>Product Details And Design Features</p></div><span className="research-marks" aria-hidden="true">▲ ■ ● ×</span></div><div className="detail-editorial-grid"><figure><img className="detail-crown" src={asset('music-transparent/product.png')} alt="顶尊器皿、微景观与角色面部的概念细节" loading="lazy"/><figcaption>顶尊器皿与角色 / 概念画面</figcaption></figure><div className="detail-copy"><span>01 / CULTURAL EXPRESSION</span><h4>顶尊形态与角色表情</h4><p>器口曲线 / 树鸟微景观 / 角色表情</p></div><figure><img src={asset('music-transparent/views.png')} alt="八音盒正侧视图与底座的概念示意" loading="lazy"/><figcaption>概念视图 / 非工程图</figcaption></figure><div className="cmf-palette" aria-label="产品配色：青铜绿、古金色、暖肤色、透明色"><span className="eyebrow">CMF / COLOR</span><div className="cmf-colors"><span style={{background:"#234b40"}}/><span style={{background:"#ba8b42"}}/><span style={{background:"#e6bb82"}}/><span className="cmf-clear"/></div><p>青铜绿 / 古金色 / 暖肤色 / 透明色</p></div><div className="detail-copy"><span>02 / MATERIAL & GIFTING</span><h4>青铜质感与礼赠呈现</h4><p>青铜与鎏金配色，统一产品及包装语言。</p></div><figure><img src={asset('music-transparent/pack.png')} alt="古蜀回响八音盒包装盒、内衬与手提袋概念" loading="lazy"/><figcaption>配套包装 / AIGC 概念效果图</figcaption></figure></div></section>
  <section className="case-exploded case-later" aria-labelledby="music-exploded-title"><div className="case-section-title"><div><h3 id="music-exploded-title">产品爆炸图展示</h3><p>Exploded View Of The Product</p></div><span aria-hidden="true">06 / STRUCTURE</span></div><p className="case-sketch-intro">器皿 / 人物 / 旋转连接 / 机芯 / 底座</p><MusicExplodedDiagram/><div className="structure-notes"><div><span>01</span><h4>上部造型</h4><p>器皿与人物</p></div><div><span>02</span><h4>旋转与音乐</h4><p>旋转连接与机芯</p></div><div><span>03</span><h4>底座与操作</h4><p>侧置发条与底座</p></div></div></section>
 <MusicRenderingShowcase/></>;
}

function MusicCaseStudy(){
 return <div className="music-case">
  <section className="case-intro" aria-labelledby="music-title">
   <div className="case-intro-copy"><span className="case-big-number">01</span><p className="eyebrow">PRODUCT INTRODUCTION / 产品介绍</p><h2 id="music-title">三星堆文创八音盒</h2><p className="case-project-name">古蜀回响</p><p className="case-intro-text">以三星堆顶尊人像为灵感，融合音乐、旋转与桌面陈列。</p><div className="case-facts"><span>个人独立课程设计</span><span>2026.03 — 04</span><span>文创摆件 / 纪念礼品</span></div></div>
   <figure className="case-product"><img src={asset('music-transparent/product.png')} alt="三星堆文创八音盒，AIGC 产品概念效果图"/><figcaption>AIGC 产品概念效果图</figcaption></figure>
  </section>
  <section className="case-research research-editorial" aria-labelledby="music-research-title">
   <div className="case-section-title"><div><h3 id="music-research-title">用户需求与场景分析</h3><p>User Requirements And Scenario Analysis</p></div><span className="research-marks" aria-hidden="true">▲ ■ ● ×</span></div>
   <div className="research-editorial-grid">
    <div className="research-users"><div className="audience-visual" role="img" aria-label="目标人群分类示意：学生群体、文博爱好者、国风礼品消费者，各扇区不表示人数或比例"><div className="audience-ring"/><span className="audience-label audience-student">学生群体</span><span className="audience-label audience-museum">文博爱好者</span><span className="audience-label audience-gift">国风礼品消费者</span></div><p className="audience-caption">目标人群分类示意 · 非调研比例</p><div className="research-paragraphs"><p><strong>学生群体：</strong>音乐陪伴 · 桌面装饰</p><p><strong>文博爱好者：</strong>文化辨识 · 日常收藏</p><p><strong>国风礼品消费者：</strong>纪念寓意 · 礼赠体验</p></div></div>
    <div className="research-scenes"><figure className="research-main-scene"><img src={asset('music-transparent/scene.png')} alt="八音盒放置于书桌上的 AIGC 概念使用场景" loading="lazy"/><figcaption>书桌使用场景 / AIGC 概念效果图</figcaption></figure><div className="research-paragraphs"><p><strong>桌面与床头场景：</strong>书桌陪伴 / 床头陈列 / 纪念礼赠</p><p><strong>设计来源：</strong>青铜顶尊人像，提取阔目、高鼻与顶尊姿态。</p></div><div className="research-origin-strip"><img src={asset('music-transparent/origin.png')} alt="课程材料所附青铜顶尊人像参考" loading="lazy"/><div><span>DESIGN INSPIRATION</span><h4>青铜顶尊人像</h4><p>文物特征 · 当代转译</p></div></div></div>
   </div>
  </section>
  <section className="case-sketch" aria-labelledby="music-sketch-title"><div className="case-section-title"><div><h3 id="music-sketch-title">产品的推敲过程</h3><p>PRODUCT DESIGN DEVELOPMENT</p></div><span aria-hidden="true">03 / EXPLORATION</span></div><p className="case-sketch-intro">文物原型 / 元素提取 / 形象演变 / 方案深化</p><figure><img src={asset('music-process.webp')} alt="三星堆文物音乐盒设计推演板：文物原型、元素提取、形象演变与方案细节" loading="lazy"/><figcaption>AIGC 造型推演</figcaption></figure></section><MusicCaseBackHalf/><p className="case-disclosure">AIGC 概念设计 · 功能、结构与工艺待验证。</p>
 </div>;
}

const sandChapters = [
 ['overview', '产品概览', 'OVERVIEW'],
 ['background', '项目背景', 'BACKGROUND'],
 ['process', '设计推敲', 'DESIGN DEVELOPMENT'],
 ['features', '功能亮点', 'HIGHLIGHTS'],
 ['details', '产品细节', 'PRODUCT DETAILS'],
 ['structure', '产品结构', 'STRUCTURE'],
 ['packaging', '包装设计', 'PACKAGING'],
 ['rendering', '360° 模型与效果图', 'INTERACTIVE 3D'],
].map(([id, title, en], index) => ({id: `sand-${id}`, title, en, no: String(index + 1).padStart(2, '0')}));

function SandSection({index, ...props}) {
 return <CaseSection chapter={sandChapters[index - 1]} {...props}/>;
}

function SandRenderingShowcase(){
 const [view,setView]=useState('3d');
 const [slide,setSlide]=useState(0);
 const [selectedModel,setSelectedModel]=useState(0);
 const models=[{url:'/models/sand-main.glb',name:'主产品',en:'MAIN PRODUCT'},{url:'/models/sand-module-1.glb',name:'替换模块 01',en:'MODULE 01'},{url:'/models/sand-module-2.glb',name:'替换模块 02',en:'MODULE 02'},{url:'/models/sand-module-3.glb',name:'替换模块 03',en:'MODULE 03'}];
 const slides=[['sand-transparent/scene.png','居家陈列'],['sand-transparent/steam.png','草本熏蒸'],['sand-transparent/handheld.png','手持使用'],['sand-transparent/product.png','整体造型']];
 return <SandSection index={8} className="case-rendering"><div className="showcase-tabs" aria-label="选择展示方式"><button className={view==='3d'?'active':''} aria-pressed={view==='3d'} onClick={()=>setView('3d')}>360° 模型</button><button className={view==='images'?'active':''} aria-pressed={view==='images'} onClick={()=>setView('images')}>原效果图</button></div>{view==='3d'&&<div className="sand-model-collection"><div className="sand-model-selector" aria-label="选择产品与替换模块">{models.map((model,i)=><button key={model.url} className={selectedModel===i?'active':''} aria-pressed={selectedModel===i} onClick={()=>setSelectedModel(i)}><span className="sand-model-number">{String(i+1).padStart(2,'0')}</span><span><strong>{model.name}</strong><small>{model.en}</small></span><span aria-hidden="true">↗</span></button>)}</div><React.Suspense fallback={<p className="sand-viewer-loading" role="status">正在加载三维模型…</p>}><ModelViewer key={models[selectedModel].url} url={models[selectedModel].url} title={`锡杖九砂 · ${models[selectedModel].name}`} frontAxis="x" caption="原模型与内嵌贴图 · 拖动观察细节，点击上方切换产品与模块。"/></React.Suspense></div>}<div hidden={view!=='images'}><div className="render-carousel" role="region" aria-label="锡杖九砂效果图轮播" aria-roledescription="轮播"><div className="render-slide"><img src={asset(slides[slide][0])} alt={`锡杖九砂：${slides[slide][1]}概念效果图`} loading="lazy"/></div><button className="render-arrow render-prev" onClick={()=>setSlide((slide+3)%4)} aria-label="上一张锡杖九砂效果图">‹</button><button className="render-arrow render-next" onClick={()=>setSlide((slide+1)%4)} aria-label="下一张锡杖九砂效果图">›</button><div className="render-slide-caption" aria-live="polite"><span>{String(slide+1).padStart(2,'0')} / 04</span><span>{slides[slide][1]}</span><span>AIGC 概念表达</span></div></div><div className="render-dots" aria-label="选择锡杖九砂效果图">{slides.map(([img,label],i)=><button key={img} className={slide===i?'active':''} aria-label={`查看锡杖九砂${label}`} aria-pressed={slide===i} onClick={()=>setSlide(i)}/>)}</div><div className="render-detail-pair"><figure><img src={asset('sand-transparent/handheld.png')} alt="手持器具的概念使用场景" loading="lazy"/><figcaption>手持操作 / AIGC 场景</figcaption></figure><figure><img src={asset('sand-transparent/steam.png')} alt="居家草本熏蒸的概念使用场景" loading="lazy"/><figcaption>桌面熏蒸 / AIGC 场景</figcaption></figure></div><figure className="sand-closing-image"><img src={asset('sand-transparent/scene.png')} alt="锡杖九砂与家居空间的概念搭配" loading="lazy"/><figcaption>黑砂器物，融入日常。</figcaption></figure></div></SandSection>;
}

function SandStructureDiagram(){
 const labels=[
  {name:'九环锡杖顶部模块',x:65,y:115,points:'310,110 390,110 500,145'},
  {name:'模块连接盖',x:750,y:265,points:'740,260 670,260 605,280'},
  {name:'草本置物篮',x:65,y:365,points:'270,360 380,360 475,370'},
  {name:'黑砂器身外壳',x:750,y:595,points:'740,590 690,590 650,620'},
  {name:'状态指示灯',x:65,y:745,points:'270,740 390,740 540,755'},
  {name:'电源按键',x:750,y:820,points:'740,815 660,815 560,810'},
  {name:'透明储液容器',x:65,y:945,points:'290,940 370,940 450,965'},
  {name:'加热组件（概念）',x:750,y:1080,points:'740,1075 670,1075 600,1080'},
  {name:'控制电路板 / 充电口',x:45,y:1165,points:'330,1160 390,1160 490,1160'},
  {name:'底部装配壳体',x:750,y:1255,points:'740,1250 680,1250 630,1260'},
  {name:'底座端盖',x:65,y:1380,points:'270,1375 370,1375 465,1365'}
 ];
 return <figure className="sand-annotated-structure"><svg viewBox="0 0 1083 1452" role="img" aria-labelledby="sand-diagram-title sand-diagram-desc"><title id="sand-diagram-title">锡杖九砂结构零件标注图</title><desc id="sand-diagram-desc">{labels.map(l=>l.name).join('、')}。结构为概念示意，内部组件功能待验证。</desc><defs><marker id="sand-part-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="currentColor" strokeWidth="1.3"/></marker></defs><image href={asset('sand-transparent/structure.png')} width="1083" height="1452"/>{labels.map((label,i)=><g key={label.name}><polyline points={label.points} fill="none" stroke="currentColor" strokeWidth="1.2" markerEnd="url(#sand-part-arrow)"/><text x={label.x} y={label.y-18}><tspan className="part-number">{String(i+1).padStart(2,'0')} / </tspan>{label.name}</text></g>)}</svg><figcaption>结构概念示意 · 内部组件与装配方式待验证</figcaption></figure>;
}

function SandPackaging() {
 const [lightbox, setLightbox] = useState(null);

 return (
  <SandSection index={7} className="sand-packaging" tabIndex={-1}>
   <CaseFigure
    src="sand-transparent/packaging.png"
    width={1448}
    height={1086}
    alt="锡杖九砂包装设计展板，展示黑金礼盒、主机与替换模块内托、手提袋、配件盒和卡片"
    caption="黑金礼盒、分区内托与随盒物料"
    badge="包装概念效果图"
    onEnlarge={setLightbox}
   />
   <dl className="sand-packaging-notes">
    <div><dt>礼盒视觉</dt><dd>炭黑纹理搭配古金色图案，呼应锡杖九环与莲花造型。</dd></div>
    <div><dt>分区内托</dt><dd>主机与三款替换模块分位收纳，打开礼盒即可看清各部件。</dd></div>
    <div><dt>礼赠配套</dt><dd>手提袋、配件盒和卡片延续黑金与米白配色。</dd></div>
   </dl>
   <ImageLightbox image={lightbox} onClose={() => setLightbox(null)}/>
  </SandSection>
 );
}

function SandCaseStudy({onClose}){
 const container = useRef(null);
 const [lightbox, setLightbox] = useState(null);

 function goToPackaging(event) {
  event.preventDefault();
  scrollToCaseSection(container.current.querySelector('#sand-packaging'), {instant: true, focus: true});
 }

 return <div className="music-case music-case-page sand-case" ref={container}>
  <div className="cs-topbar"><span>锡杖九砂 <small>/ BLACK SAND</small></span><button className="cs-close" onClick={onClose} aria-label="关闭项目详情">关闭 ×</button></div>
  <div className="cs-layout">
   <SectionNavigation chapters={sandChapters} containerRef={container} label="锡杖九砂章节导航"/>
   <div className="cs-content">
  <SandSection index={1} className="cs-overview cs-cover-overview">
   <CaseProductCover src="sand-transparent/product.png" alt="锡杖九砂整体产品概念图" width={1055} height={1491} diagonal onEnlarge={setLightbox}/>
   <div className="cs-cover-copy cs-project-bilingual">
    <div>
     <h1 id="sand-title">锡杖九砂</h1>
     <p className="cs-project-title-en" lang="en">BLACK SAND, NINE RINGS</p>
     <p className="cs-subtitle">荥经黑砂模块化熏蒸器</p>
     <p className="cs-project-category-en" lang="en">MODULAR HERBAL STEAMER</p>
    </div>
    <div>
     <p className="cs-one-line sand-intro-line">以荥经黑砂为材质灵感，结合西游意象，探索居家草本器具的模块组合。</p>
     <p className="cs-project-summary-en" lang="en">Inspired by Yingjing black sand pottery and Journey to the West, a modular concept for herbal steaming at home.</p>
    </div>
   </div>
   <div className="cs-meta"><span>个人独立课程设计</span><span>2026.06 — 07</span><span>生活器物 / 非遗文创</span></div>
   <a className="sand-packaging-link" href="#sand-packaging" onClick={goToPackaging}>查看包装设计 <Arrow/></a>
  </SandSection>
  <SandSection index={2} className="case-research research-editorial">
   <ProjectBackground background={sandBackground}/>
   <figure className="research-main-scene sand-background-scene">
    <img src={asset('sand-transparent/scene.png')} alt="锡杖九砂居家摆放的概念场景" loading="lazy"/>
    <figcaption>居家场景 / AIGC 概念表达</figcaption>
   </figure>
  </SandSection>
  <SandSection index={3} className="case-sketch sand-development"><div className="sand-development-intro"><p>从文化意象，到模块化器物。</p><span>DESIGN EVOLUTION / 01 — 05</span></div><div className="sand-development-grid">{[['文化溯源','CULTURAL ORIGINS'],['元素提取','ELEMENT EXTRACTION'],['整机造型推敲','FORM DEVELOPMENT'],['模块化演变','MODULAR EVOLUTION'],['统一主机 · 顶部替换','ONE BODY, MULTIPLE MODULES']].map(([name,en],i)=><figure key={name} className={`development-sheet development-sheet-${i+1}`}><figcaption><span className="development-index">{String(i+1).padStart(2,'0')}</span><span><strong>{name}</strong><small>{en}</small></span></figcaption><a href={asset(`sand-development/step-${String(i+1).padStart(2,'0')}-white.png`)} target="_blank" rel="noreferrer" aria-label={`查看${name}原图`}><img src={asset(`sand-development/step-${String(i+1).padStart(2,'0')}-white.png`)} alt={`锡杖九砂设计推敲：${name}`} width={i === 0 ? 2030 : 2170} height={i === 0 ? 775 : 725} loading="lazy"/></a></figure>)}</div><p className="development-footnote">AIGC 辅助设计推演 <span>点击图片查看原图 ↗</span></p></SandSection>
  <SandSection index={4} className="case-features"><div className="feature-stage"><div className="feature-side"><span className="feature-index">01</span><h4>模块组合</h4><p>替换配件 · 场景切换</p><span className="feature-index">02</span><h4>文化转译</h4><p>锡杖意象 · 莲花轮廓</p></div><figure className="feature-product"><img src={asset('sand-transparent/product.png')} alt="黑砂器具的整体造型概念" loading="lazy"/><figcaption>整体造型 / 概念表达</figcaption></figure><div className="feature-side"><span className="feature-index">03</span><h4>使用与陈列</h4><p>手持操作 · 桌面摆放</p><span className="feature-index">04</span><h4>材质对比</h4><p>哑光黑砂 · 古金点缀</p></div></div></SandSection>
  <SandSection index={5} className="case-details"><div className="detail-editorial-grid"><figure><img src={asset('sand-transparent/modules.png')} alt="器具顶部配件与器身组合" loading="lazy"/><figcaption>顶部模块 / 概念组合</figcaption></figure><div className="detail-copy"><span>01 / MODULAR DESIGN</span><h4>多种形态，共用器身</h4><p>顶部配件 / 组合关系 / 拆分设想</p></div><figure><img src={asset('sand-transparent/handheld.png')} alt="器具手持比例与接触方式概念" loading="lazy"/><figcaption>手持比例 / 场景概念</figcaption></figure><div className="cmf-palette" aria-label="黑砂产品配色"><span className="eyebrow">CMF / COLOR</span><div className="cmf-colors"><span style={{background:'#22241f'}}/><span style={{background:'#575950'}}/><span style={{background:'#aa8650'}}/></div><p>炭黑 / 砂灰 / 古金</p></div><div className="detail-copy"><span>02 / MATERIAL EXPRESSION</span><h4>质朴肌理，克制装饰</h4><p>黑砂质感 / 细腻曲线 / 局部金色</p></div><figure><img src={asset('sand-transparent/steam.png')} alt="草本熏蒸器桌面摆放的概念图" loading="lazy"/><figcaption>桌面使用 / 概念场景</figcaption></figure></div></SandSection>
  <SandSection index={6} className="case-exploded"><SandStructureDiagram/></SandSection>
  <SandPackaging/>
  <SandRenderingShowcase/>
  <p className="case-disclosure">AIGC 概念设计 · 材料适用性、温度安全、结构与功能待验证。</p>
   </div>
  </div>
  <ImageLightbox image={lightbox} onClose={() => setLightbox(null)}/>
 </div>;
}

function ProjectDialog({project,onClose,onSelect}) {
 const ref=useRef(null);
 useEffect(()=>{if(!project)return; const previous=document.activeElement; ref.current.showModal(); document.body.style.overflow='hidden'; return()=>{document.body.style.overflow='';previous?.focus();};},[project]);
 if(!project)return null;
 if(project.id==='music')return <dialog ref={ref} className="project-dialog music-dialog music-case-dialog" onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}}><MusicCasePage key="music-case-page" onClose={onClose} onNext={()=>{ref.current.scrollTop=0;onSelect(projects.find(p=>p.id==='sand'));}} explodedDiagram={<MusicExplodedDiagram compact/>}/></dialog>;
 if(project.id==='sand')return <dialog ref={ref} className="project-dialog music-dialog music-case-dialog" aria-labelledby="sand-title" onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}}><SandCaseStudy onClose={onClose}/></dialog>;
 if (project.id === 'piggy') {
  return <dialog ref={ref} className="project-dialog music-dialog music-case-dialog" aria-labelledby="piggy-title" onCancel={onClose} onClick={event => {if (event.target === event.currentTarget) onClose();}}>
   <PiggyCaseStudy onClose={onClose} onPrevious={() => {ref.current.scrollTop = 0; onSelect(projects.find(item => item.id === 'chair'));}}/>
  </dialog>;
 }
 if (project.id === 'chair') {
   return (
     <dialog ref={ref} className="project-dialog music-dialog music-case-dialog" aria-labelledby="chair-project-title"
       onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose(); }}>
       <ChairCaseStudy project={project} onClose={onClose} />
     </dialog>
   );
 }
 return <dialog ref={ref} className="project-dialog" onCancel={onClose} onClick={e=>{if(e.target===e.currentTarget)onClose();}}><div className="dialog-inner"><button className="close" onClick={onClose} aria-label="关闭项目详情">关闭 ×</button><p className="eyebrow">PROJECT {project.no} / {project.category}</p><h2>{project.name}</h2><p className="dialog-subtitle">{project.subtitle}</p><p className="dialog-description">{project.description}</p><div className="dialog-meta"><span>个人独立课程设计</span><span>{project.year}</span><span>AIGC 辅助概念设计</span></div><div className="focus-list">{project.focus.map(x=><span key={x}>{x}</span>)}</div><p className="image-note">以下为 AI 生成的概念与场景图；尺寸、结构和工艺表达为设计设想，未经打样验证。</p>{project.gallery.map(([img,label])=><figure key={img}><img src={asset(img)} alt={`${project.name}：${label}`} loading="lazy"/><figcaption>{label} / AIGC 概念表达</figcaption></figure>)}</div></dialog>;
}

function ProductCardMotion({project}){
 const ref=useRef(null);
 useEffect(()=>{const node=ref.current;if(!node)return;const observer=new IntersectionObserver(([entry])=>node.classList.toggle('motion-in-view',entry.isIntersecting),{threshold:.1});observer.observe(node);return()=>observer.disconnect();},[]);
 return (
  <div ref={ref} className={`product-card-motion motion-${project.id}`}>
   {project.id === 'chair' && <>
    <div className="chair-motion-light" aria-hidden="true"/>
    <div className="chair-motion-shadow" aria-hidden="true"/>
   </>}
   <div className="product-motion-object">
    <img src={asset(project.id === 'sand' ? 'sand-transparent/product.png' : project.image)} alt={`${project.subtitle}概念设计预览`} loading="lazy"/>
   </div>
   {project.id==='music'&&<div className="music-note-trails" aria-hidden="true"><span>♪</span><span>♫</span><span>♪</span></div>}
   {project.id==='sand'&&<svg className="product-steam" viewBox="0 0 400 400" preserveAspectRatio="none" aria-hidden="true"><path d="M184 100 C160 75 207 64 184 38 C167 18 190 5 184 -8"/><path d="M205 103 C230 78 185 64 208 43 C230 22 202 5 212 -10"/><path d="M221 105 C240 86 217 73 232 55 C246 37 225 20 236 4"/></svg>}
  </div>
 );
}

const editorialProjectImages = {
 music: [['music-transparent/scene.png', '书桌场景'], ['music-transparent/pack.png', '礼赠包装']],
 sand: [['sand-transparent/handheld.png', '手持比例'], ['sand-transparent/packaging.png', '系列包装']],
 chair: [['anxing/resting.jpg', '驻车休息'], ['anxing/grip.jpg', '握把细节']],
 piggy: [['piggy-days/packaging-moods.png', '表情分款包装设计'], ['piggy-days/bambu-layout.png', '拓竹工程模型预览']],
};

function PortfolioDirectory({onOpen}) {
 return (
  <section id="directory" className="portfolio-directory shell section" aria-labelledby="directory-title">
   <div className="directory-heading">
    <p lang="en">Dire<span>ctory</span></p>
    <h2 id="directory-title">目录 <span lang="en">DIRECTORY</span></h2>
   </div>
   <figure className="directory-image">
    <img src={asset('music-transparent/scene.png')} alt="古蜀回响桌面陈列场景" loading="lazy"/>
    <figcaption>文化、器物与日常 <span lang="en">CULTURE / OBJECTS / EVERYDAY LIFE</span></figcaption>
   </figure>
   <div className="directory-projects">
    {projects.map(project => (
     <button key={project.id} type="button" onClick={() => onOpen(project)} aria-label={`打开${project.name}项目`}>
      <span>{project.no}</span><span><strong>{project.name}</strong><small lang="en">{project.english}</small></span><span aria-hidden="true">↗</span>
     </button>
    ))}
   </div>
  </section>
 );
}

function CatalogueCard({project, onOpen}) {
 return (
  <button type="button" className={`catalogue-row catalogue-${project.id}`} onClick={() => onOpen(project)}
   aria-label={`从目录查看${project.name}`}>
   <div className="catalogue-thumbnail"
    onPointerEnter={moveProjectImage} onPointerMove={moveProjectImage} onPointerLeave={resetProjectImage}>
    <span className="catalogue-no" aria-hidden="true">{project.no}</span>
    <ProductCardMotion project={project}/>
    <span className="catalogue-action" aria-hidden="true"><Arrow/></span>
   </div>
   <div className="editorial-work-support">
    {editorialProjectImages[project.id].map(([src, caption]) => <figure key={src}>
     <img src={asset(src)} alt={caption} loading="lazy"/>
     <figcaption>{caption}</figcaption>
    </figure>)}
   </div>
   <div className="catalogue-card-title">
    <p className="editorial-work-name" lang="en">{project.english}</p>
    <p className="work-card-category">{project.category}</p>
    <h3>{project.name}</h3>
    <p>{project.subtitle}</p>
   </div>
  </button>
 );
}

const workPointerMotion = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function moveProjectImage(event) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(workPointerMotion).matches) return;

  const image = event.currentTarget;
  const bounds = image.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  image.style.setProperty('--project-light-x', `${x * 100}%`);
  image.style.setProperty('--project-light-y', `${y * 100}%`);
  image.style.setProperty('--project-drift-x', `${(x - .5) * 14}px`);
  image.style.setProperty('--project-drift-y', `${(y - .5) * 10}px`);
}

function resetProjectImage(event) {
  const { style } = event.currentTarget;
  style.removeProperty('--project-light-x');
  style.removeProperty('--project-light-y');
  style.removeProperty('--project-drift-x');
  style.removeProperty('--project-drift-y');
}

function WorkIndex({ paused, suspended, onToggle, onOpen }) {
  return (
   <section id="work" className={`catalogue work-index shell section${paused || suspended ? ' motion-paused' : ''}`} aria-labelledby="work-title">
    <header id="catalogue" className="work-index-header">
     <h2 id="work-title"><span lang="en">WORK DESIGN</span>精选作品</h2>
     <button type="button" className="card-motion-toggle" aria-pressed={paused} onClick={onToggle}>
      {paused ? '播放动效 ▷' : '暂停动效 Ⅱ'}
     </button>
    </header>
    <div className="editorial-project-list">
     {projects.map(project => <CatalogueCard key={project.id} project={project} onOpen={onOpen}/>)}
    </div>
    <p className="work-index-note">2026 · 个人课程概念设计 · 部分画面由 AIGC 辅助呈现</p>
   </section>
  );
}

function HeroBackdrop({motionEnabled}) {
 const video = useRef(null);
 const [videoReady, setVideoReady] = useState(false);
 const [useAnimatedImage, setUseAnimatedImage] = useState(false);

 useEffect(() => {
  const background = video.current;
  if (!background || !motionEnabled) return;

  let active = true;
  let fallbackTimer;
  function showAnimatedImage() {
   window.clearTimeout(fallbackTimer);
   if (active) setUseAnimatedImage(true);
  }
  function waitForPlayback() {
   window.clearTimeout(fallbackTimer);
   fallbackTimer = window.setTimeout(showAnimatedImage, 3500);
  }
  function showVideo() {
   window.clearTimeout(fallbackTimer);
   setVideoReady(true);
  }

  background.addEventListener('playing', showVideo);
  background.addEventListener('waiting', waitForPlayback);
  background.addEventListener('error', showAnimatedImage);
  background.defaultMuted = true;
  background.muted = true;
  waitForPlayback();
  background.play().catch(() => {
   if (active) showAnimatedImage();
  });

  return () => {
   active = false;
   window.clearTimeout(fallbackTimer);
   background.removeEventListener('playing', showVideo);
   background.removeEventListener('waiting', waitForPlayback);
   background.removeEventListener('error', showAnimatedImage);
   background.pause();
  };
 }, [motionEnabled, useAnimatedImage]);

 return (
  <div className="hero-backdrop" aria-hidden="true">
   <img src={asset('hero-poster.webp')} alt="" fetchPriority="high"/>
   {useAnimatedImage ? (
    motionEnabled && <img src={asset('hero-motion.webp')} alt=""/>
   ) : (
    <video
     ref={video}
     className={videoReady ? 'hero-video is-ready' : 'hero-video'}
     src={asset('hero.mp4')}
     preload="none"
     muted
     loop
     playsInline
    />
   )}
  </div>
 );
}

function App(){
 const [cardMotionPaused,setCardMotionPaused]=useState(false);
 const [selected,setSelected]=useState(() => {
  const projectId = new URLSearchParams(window.location.search).get('project');
  return projects.find(project => project.id === projectId) || null;
 });
 const [toast,setToast]=useState('');
 const [heroMotionEnabled, setHeroMotionEnabled] = useState(
  () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
 );
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll('.reveal').forEach(e=>observer.observe(e));return()=>observer.disconnect();},[]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t);},[toast]);
 useEffect(() => {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  function pauseForReducedMotion() {
   if (preference.matches) setHeroMotionEnabled(false);
  }
  preference.addEventListener('change', pauseForReducedMotion);
  return () => preference.removeEventListener('change', pauseForReducedMotion);
 }, []);
 async function copyEmail(){try{await navigator.clipboard.writeText('1709135914@qq.com');setToast('邮箱已复制');}catch{setToast('邮箱：1709135914@qq.com');}}

 return <><header className="nav"><a className="brand" href="#home" aria-label="曾辰玉，返回首页"><span className="brand-mark">辰</span><span>CHENYU <small>DESIGN PORTFOLIO</small></span></a><nav aria-label="主导航"><a href="#about">关于我</a><a href="#work">精选作品</a><a href="#approach">设计能力</a></nav><a className="nav-contact" href="#contact">聊聊设计 <Arrow/></a></header>
 <nav className="editorial-rail" aria-label="作品集目录"><a href="#about">ABOUT</a><a href="#directory">DIRECTORY</a><a href="#work">WORK DESIGN</a><a href="#approach">DESIGN</a></nav><main><section className="hero" id="home"><HeroBackdrop motionEnabled={heroMotionEnabled}/><div className="hero-shade"/><div className="editorial-masthead shell"><span>CHENYU / DESIGN JOURNAL</span><span>文化 · 器物 · 日常</span><span>VOL. 01 — 2026</span></div><div className="hero-content shell"><p className="editorial-cover-label" lang="en">Design</p><div className="hero-topline"><span className="status-dot"/> OPEN TO DESIGN INTERNSHIPS <span className="hero-edition">PORTFOLIO / 2026</span></div><h1 lang="en">PORTFOLIO<span className="hero-title-dot" aria-hidden="true">.</span></h1><p className="hero-chinese-title">产品设计作品集</p><p className="english-accent hero-english">CULTURE, REIMAGINED.</p><div className="hero-description"><p>我是曾辰玉，产品艺术设计方向大三学生。<br/>关注传统文化与生活器物，探索 AIGC 带来的设计可能。</p><a className="round-link" href="#work" aria-label="浏览精选作品"><span>探索作品</span><Arrow/></a></div></div><div className="hero-bottom shell"><span>PRODUCT · CULTURE · EXPLORATION</span><a href="#about">向下探索 ↓</a><button type="button" className="video-toggle" onClick={() => setHeroMotionEnabled(enabled => !enabled)} aria-label={heroMotionEnabled?'暂停背景动效':'播放背景动效'}>{heroMotionEnabled?'Ⅱ':'▷'} <span>{heroMotionEnabled?'暂停影像':'播放影像'}</span></button></div><div className="hero-side">01 / OBJECTS IN EVERYDAY LIFE</div></section>
 <AboutProfile/>
 <PortfolioDirectory onOpen={setSelected}/>
 <WorkIndex paused={cardMotionPaused} suspended={Boolean(selected)} onToggle={() => setCardMotionPaused(paused => !paused)} onOpen={setSelected}/>
 <section id="approach" className="approach section shell"><div className="section-kicker reveal"><span>04 / MY APPROACH</span><span>我的设计关注与工作方式</span></div><div className="section-heading reveal"><h2>保持感知，<span className="serif">持续探索。</span></h2><p>从一个文化细节开始，<br/>逐步形成可以被看见的设计想法。</p></div><div className="ability-grid">{[['01','文化转译','CULTURAL TRANSLATION','从青铜人物、非遗剪纸与黑砂工艺中提取线索，将文化特征转化为造型、色彩和视觉语言。','文化研究 / 文创概念'],['02','产品概念探索','PRODUCT EXPLORATION','围绕具体场景思考器物的形态与使用方式，探索系列组合、模块关系和 CMF 方向。','造型探索 / 材质与色彩'],['03','AIGC 辅助表达','AI-ASSISTED DESIGN','结合生成式工具探索不同方案，筛选视觉方向，组织产品、场景与动态展示内容。','概念发散 / 视觉生成'],['04','跨媒介叙事','VISUAL STORYTELLING','把产品概念延展到包装、海报与数字界面，以统一的视觉表达呈现完整项目。','包装概念 / 界面与排版']].map(([no,title,en,desc,tag])=><article className="ability reveal" key={no}><div className="ability-top"><span>{no}</span><span className="ability-symbol" aria-hidden="true">{['◈','◉','✳','⌘'][Number(no)-1]}</span></div><p className="eyebrow">{en}</p><h3>{title}</h3><p>{desc}</p><div className="ability-tag">{tag}</div></article>)}</div><div className="tool-line reveal"><span>持续学习的工具</span><p>Rhino / KeyShot / Photoshop / Illustrator / AIGC</p><span>在课程实践中逐步积累</span></div></section>
 <section id="contact" className="contact"><div className="shell contact-inner"><div className="section-kicker"><span>05 / GET IN TOUCH</span><span><i className="status-dot"/> 寻找设计实习机会</span></div><div className="contact-opening reveal"><p className="english-accent contact-english">THANK YOU<span lang="en">Let’s create.</span></p><p className="contact-lead">期待加入一个认真做设计的团队。</p></div><h2 className="reveal">下一个想法，<br/>一起<span className="serif">让它发生。</span><a href="mailto:1709135914@qq.com" className="contact-arrow" aria-label="发送邮件"><Arrow/></a></h2><div className="contact-details reveal"><a href="mailto:1709135914@qq.com"><small>EMAIL</small>1709135914@qq.com <Arrow/></a><a href="tel:19960174890"><small>PHONE</small>199 6017 4890 <Arrow/></a><button onClick={copyEmail}>复制邮箱 <span>↗</span></button></div><footer><span>© {new Date().getFullYear()} 曾辰玉 ZENG CHENYU</span><span>产品艺术设计 · 个人作品集</span><a href="#home">回到顶部 ↑</a></footer></div></section></main><ProjectDialog project={selected} onClose={()=>setSelected(null)} onSelect={setSelected}/>{toast&&<div className="toast" role="status">{toast}</div>}</>;
}
createRoot(document.getElementById('root')).render(<App/>);
