import React,{useEffect,useRef,useState} from 'react';
import {CaseSection,CaseFigure,CaseProductCover,SectionNavigation,ImageLightbox,asset} from './components.jsx';
import {artifactTranslations,chapters,explodedParts,palette,originalSlides} from './musicCaseData.js';
import ProjectBackground from './ProjectBackground.jsx';
import {musicBackground} from './projectBackgroundData.js';
import './music-case.css';
const ModelViewer=React.lazy(()=>import('../ModelViewer.jsx'));
const S=({i,children,...props})=><CaseSection chapter={chapters[i-1]} {...props}>{children}</CaseSection>;
function DeferredModel(){
 const ref=useRef(null);const [load,setLoad]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setLoad(true);observer.disconnect();}},{root:ref.current.closest('dialog'),threshold:.15});observer.observe(ref.current);return()=>observer.disconnect();},[]);
 return <div ref={ref} className="cs-deferred-model">{load?<React.Suspense fallback={<div className="cs-model-poster"><img src={asset('music-transparent/product.png')} alt="八音盒静态模型封面"/><p role="status">正在加载三维查看器…</p></div>}><ModelViewer url="/models/sanxingdui-music-box.glb" title="三星堆文创八音盒" caption="拖动旋转 · 滚轮缩放 · 右键平移"/></React.Suspense>:<button className="cs-model-poster" onClick={()=>setLoad(true)} aria-label="加载八音盒360度模型"><img src={asset('music-transparent/product.png')} alt="八音盒静态模型封面"/><span>点击或滚动至此，加载 360° 模型 ↗</span></button>}</div>;
}


function ProductShowcase({onEnlarge}){
 const [view,setView]=useState('3d');const [slide,setSlide]=useState(0);
 return <div className="cs-simple-showcase"><div className="cs-tabs" aria-label="八音盒展示方式"><button aria-pressed={view==='3d'} onClick={()=>setView('3d')}>360° 模型</button><button aria-pressed={view==='images'} onClick={()=>setView('images')}>原效果图</button></div>{view==='3d'?<DeferredModel/>:<div className="cs-carousel" role="region" aria-label="八音盒概念效果图轮播" aria-roledescription="轮播"><CaseFigure src={originalSlides[slide][0]} alt={`古蜀回响：${originalSlides[slide][1]}`} caption={originalSlides[slide][1]} onEnlarge={onEnlarge}/><div className="cs-carousel-controls"><button onClick={()=>setSlide((slide+3)%4)} aria-label="上一张效果图">←</button><span aria-live="polite">{String(slide+1).padStart(2,'0')} / 04 · {originalSlides[slide][1]}</span><button onClick={()=>setSlide((slide+1)%4)} aria-label="下一张效果图">→</button></div><div className="cs-carousel-dots">{originalSlides.map(([src,name],i)=><button key={src} aria-label={`查看${name}`} aria-pressed={slide===i} onClick={()=>setSlide(i)}>{String(i+1).padStart(2,'0')}</button>)}</div></div>}</div>;
}

function ArtifactBreakdown({onEnlarge}) {
 return (
  <S i={3} className="cs-artifact-breakdown">
   <p className="cs-artifact-lead">以文物的「头顶承器」构图为起点，让静态人像成为随音乐旋转的桌面角色。</p>
   <div className="cs-grid cs-grid-two cs-artifact-pair">
    <CaseFigure
     src="music-transparent/origin.png"
     alt="项目参考的三星堆铜顶尊跪坐人像"
     caption="文物原型 · 铜顶尊跪坐人像"
     badge="项目参考图"
     onEnlarge={onEnlarge}
    />
    <CaseFigure
     src="music-transparent/product.png"
     alt="古蜀回响八音盒，角色头顶透明器皿，单脚立于底座"
     caption="成品方案 · 古蜀回响八音盒"
     onEnlarge={onEnlarge}
    />
   </div>
   <p className="cs-artifact-source">
    主原型出土于三星堆遗址三号祭祀坑。树鸟元素参考一号青铜神树。
    <span>
     <a href="https://sckg.com/uploads/soft/20230728/2-230HQ05153910.pdf" target="_blank" rel="noreferrer">考古发掘报告 ↗</a>
     <a href="https://www.sxd.cn/relics/" target="_blank" rel="noreferrer">三星堆博物馆馆藏 ↗</a>
    </span>
   </p>
   <table className="cs-artifact-mapping">
    <caption>文物特征与成品设计对应</caption>
    <thead>
     <tr><th scope="col">元素</th><th scope="col">文物特征</th><th scope="col">成品转译</th></tr>
    </thead>
    <tbody>
     {artifactTranslations.map(({feature, original, design}) => (
      <tr key={feature}>
       <th scope="row">{feature}</th><td>{original}</td><td>{design}</td>
      </tr>
     ))}
    </tbody>
   </table>
   <CaseFigure src="music-process.webp" alt="三星堆文物音乐盒完整设计推演板"
    caption="完整推敲图" badge="AIGC 造型推演" onEnlarge={onEnlarge} />
  </S>
 );
}

export default function MusicCaseStudy({onClose,onNext,explodedDiagram}){
 const root=useRef(null);const [lightbox,setLightbox]=useState(null);
 return <div className="music-case-page cs-simple" ref={root}><div className="cs-topbar"><span>古蜀回响 <small> / DESIGN CASE STUDY</small></span><button className="cs-close" onClick={onClose} aria-label="关闭项目详情">关闭 ×</button></div><div className="cs-layout"><SectionNavigation chapters={chapters} containerRef={root}/><div className="cs-content">
 <S i={1} className="cs-overview cs-cover-overview">
  <CaseProductCover src="music-transparent/product.png" alt="古蜀回响完整产品主图" width={1086} height={1448} onEnlarge={setLightbox}/>
  <div className="cs-cover-copy cs-project-bilingual">
   <div>
    <h1>古蜀回响</h1>
    <p className="cs-project-title-en" lang="en">ECHOES OF ANCIENT SHU</p>
    <p className="cs-subtitle">三星堆文创八音盒</p>
    <p className="cs-project-category-en" lang="en">SANXINGDUI MUSIC BOX</p>
   </div>
   <div>
    <p className="cs-one-line">以三星堆顶尊人像为灵感，融合音乐、旋转与桌面陈列。</p>
    <p className="cs-project-summary-en" lang="en">A musical keepsake inspired by Sanxingdui, bringing movement and melody to everyday spaces.</p>
   </div>
  </div>
  <div className="cs-meta cs-simple-meta"><span>个人独立课程设计</span><span>2026.03—04</span><span>文创摆件</span><span>工具：Rhino / KeyShot / Photoshop / Illustrator / AIGC</span></div>
 </S>
 <S i={2}><ProjectBackground background={musicBackground}/></S>
 <ArtifactBreakdown onEnlarge={setLightbox}/>
 <S i={4}><CaseFigure className="cs-desk-scene" src="music-transparent/scene.png" alt="书桌使用场景" caption="书桌陪伴" onEnlarge={setLightbox}/><ProductShowcase onEnlarge={setLightbox}/><div className="cs-exploded-desktop">{explodedDiagram}</div><div className="cs-exploded-mobile"><CaseFigure src="music-transparent/exploded.png" alt="古蜀回响完整分层爆炸图" caption="结构爆炸图" badge="结构概念示意" onEnlarge={setLightbox}/><ol>{explodedParts.map((part,i)=><li key={part}><span>{String(i+1).padStart(2,'0')}</span>{part}</li>)}</ol></div></S>
 <S i={5}><CaseFigure className="cs-multi-views" src="music-transparent/views.png" alt="产品多角度图" caption="多角度概念图" onEnlarge={setLightbox}/><div className="cs-palette" aria-label="CMF色板">{palette.map(color=><div key={color.name}><span className={color.color?'':'cs-clear-color'} style={color.color?{background:color.color}:undefined}/><strong>{color.name}</strong></div>)}</div><CaseFigure className="cs-package-wide" src="music-transparent/pack.png" alt="古蜀回响包装盒、内衬与手提袋" caption="包装与礼赠" onEnlarge={setLightbox}/></S>
 <div className="cs-project-switch"><button disabled aria-label="上一个项目，当前为首个项目"><small>上一个项目 / PREVIOUS</small><strong>当前为首个项目</strong></button><button onClick={onNext}><small>下一个项目 / NEXT PROJECT</small><strong>锡杖九砂 ↗</strong><span>荥经黑砂模块化熏蒸器</span></button></div>
 </div></div><ImageLightbox image={lightbox} onClose={()=>setLightbox(null)}/></div>;
}
