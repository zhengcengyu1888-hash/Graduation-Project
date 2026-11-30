import React,{useEffect,useRef,useState} from 'react';
import useDialog from '../useDialog.js';
export const asset = name=>`/assets/${name}`;

export function Placeholder({title,hint='',image=false,ratio='4 / 3',className=''}){
 return <div className={`cs-placeholder ${image?'cs-image-placeholder':''} ${className}`} style={image?{aspectRatio:ratio}:undefined}>
  {image&&<span className="cs-placeholder-icon" aria-hidden="true">＋</span>}
  <span className="cs-placeholder-title">【待补充：{title}】</span>
  <small>{hint|| (image?'建议提供清晰原图与简短图注。':'建议填写经核实的项目内容与依据。')}</small>
 </div>;
}
export function CaseSection({chapter,children,className='',tabIndex}){
 return <section className={`cs-section ${className}`} id={chapter.id} aria-labelledby={`${chapter.id}-heading`} tabIndex={tabIndex} data-case-section>
  <header className="cs-section-heading"><h2 id={`${chapter.id}-heading`}>{chapter.title}</h2><span>{chapter.no} / {chapter.en}</span></header>{children}
 </section>;
}
export function Subheading({index,title,children}){
 return <div className="cs-subheading"><h3>{index&&<span>{index} / </span>}{title}</h3>{children}</div>;
}
function imageFrameStyle(frame) {
 if (!frame) return undefined;
 return {
  aspectRatio: `${frame.width} / ${frame.height}`,
  objectFit: 'cover',
  objectPosition: `${frame.position} center`,
  maxHeight: 'none',
  padding: 0,
 };
}
export function CaseFigure({src,alt,caption,badge='AIGC 概念效果图',priority=false,className='',onEnlarge,frame,width,height}){
 const img=<img src={asset(src)} alt={alt} width={width} height={height} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" style={imageFrameStyle(frame)}/>;
 return <figure className={`cs-figure ${className}`}><div className="cs-image-stage">{onEnlarge?<button type="button" className="cs-enlarge-image" onClick={()=>onEnlarge({src:asset(src),alt,frame})} aria-label={`放大${alt}`}>{img}<span className="cs-image-open">放大查看 ↗</span></button>:img}{badge&&<span className="cs-image-badge">{badge}</span>}</div>{caption!==null&&<figcaption>{caption||alt}</figcaption>}</figure>;
}

export function CaseProductCover({src, alt, width, height, diagonal = false, onEnlarge}) {
 const imageSrc = asset(src);

 return (
  <figure className={diagonal ? 'cs-product-cover cs-product-cover-diagonal' : 'cs-product-cover'}>
   <button type="button" className="cs-product-cover-stage" onClick={() => onEnlarge({src: imageSrc, alt})} aria-label={`放大${alt}`}>
    <img className="cs-product-cover-main" src={imageSrc} width={width} height={height} alt={alt} fetchPriority="high" decoding="async"/>
    <span className="cs-product-cover-open" aria-hidden="true">放大主图 ↗</span>
   </button>
   <figcaption><span>完整造型</span><span>AIGC 概念效果图</span></figcaption>
  </figure>
 );
}

export function ComparisonTable({count=4}){
 return <div className="cs-table-scroll" tabIndex="0" role="region" aria-label="竞品对比表，可横向滑动"><table className="cs-table"><caption>竞品分析 · 待补充真实案例</caption><thead><tr>{['产品图','名称','类型','优点','不足'].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{Array.from({length:count},(_,i)=><tr key={i}>{['产品图','名称','类型','优点','不足'].map((field,j)=><td key={field}><Placeholder title={`竞品 ${String.fromCharCode(65+i)} ${field}`} image={j===0} ratio="1" hint={j===0?'产品原图，建议 800 × 800 px。':'补充真实竞品及分析依据。'}/></td>)}</tr>)}</tbody></table></div>;
}
export function PositioningMap({points}){
 return <div className="cs-positioning"><Placeholder title="竞品定位与本产品坐标" hint="下图仅为排版占位；请在配置数组中按真实分析修改名称与坐标。"/><svg viewBox="0 0 700 410" role="img" aria-label="装饰到功能、庄重到亲和的二维定位图，所有圆点位置为占位数据">
  <path d="M80 50V350H630 M80 200H630 M355 50V350" fill="none" stroke="currentColor" opacity=".25"/>
  <text x="355" y="27" textAnchor="middle">亲和</text><text x="355" y="393" textAnchor="middle">庄重</text><text x="32" y="205" textAnchor="middle">装饰</text><text x="667" y="205" textAnchor="middle">功能</text>
  {points.map(p=><g key={p.id} className={p.own?'cs-map-own':''}><circle cx={80+p.x*550} cy={350-p.y*300} r={p.own?8:6}/><text x={80+p.x*550+13} y={350-p.y*300+4}>{p.label}</text></g>)}
 </svg><p className="cs-note">灰色圆点：竞品占位 · 古金色圆点：本产品占位；不代表已完成的研究结论。</p></div>;
}
export function StepFlow({steps,className=''}){
 return <ol className={`cs-step-flow ${className}`}>{steps.map((step,i)=><li key={step.title}><span className="cs-step-no">{String(i+1).padStart(2,'0')}</span><h4>{step.title}</h4>{step.children}</li>)}</ol>;
}
export function scrollToCaseSection(section, {instant = false, focus = false} = {}) {
 const dialog = section.closest('dialog');
 const offset = window.innerWidth <= 800 ? 155 : 100;
 const top = dialog.scrollTop + section.getBoundingClientRect().top - dialog.getBoundingClientRect().top - offset;
 if (focus) section.focus({preventScroll: true});
 dialog.scrollTo({
  top,
  behavior: instant || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
 });
}

export function SectionNavigation({chapters,containerRef,label='古蜀回响章节导航'}){
 const [active,setActive]=useState(chapters[0].id);const navRef=useRef(null);
 useEffect(()=>{
  const dialog=containerRef.current.closest('dialog');let frame;
  const update=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{
   const offset=window.innerWidth<=800?160:110;const rootTop=dialog.getBoundingClientRect().top;
   let current=chapters[0].id;
   for(const chapter of chapters){const el=containerRef.current.querySelector(`#${chapter.id}`);if(el&&el.getBoundingClientRect().top-rootTop<=offset+8)current=chapter.id;}
   if(dialog.scrollTop+dialog.clientHeight>=dialog.scrollHeight-4)current=chapters[chapters.length-1].id;
   setActive(current);
  });};
  dialog.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);const observer=typeof ResizeObserver==='function'?new ResizeObserver(update):null;observer?.observe(containerRef.current);update();
  return()=>{dialog.removeEventListener('scroll',update);window.removeEventListener('resize',update);observer?.disconnect();cancelAnimationFrame(frame);};
 },[chapters,containerRef]);
 useEffect(()=>{const link=navRef.current?.querySelector('[aria-current="location"]');if(window.innerWidth<=800&&link){const nav=navRef.current;nav.scrollTo({left:link.offsetLeft-nav.offsetLeft-nav.clientWidth/2+link.clientWidth/2,behavior:'auto'});}},[active]);
 function jump(e,id){e.preventDefault();scrollToCaseSection(containerRef.current.querySelector(`#${id}`));}
 return <nav ref={navRef} className="cs-chapter-nav" aria-label={label}><p>CASE CONTENTS</p>{chapters.map(c=><a key={c.id} href={`#${c.id}`} onClick={e=>jump(e,c.id)} aria-current={active===c.id?'location':undefined}><span>{c.no}</span>{c.title}</a>)}</nav>;
}
export function ImageLightbox({image,onClose}){
 const ref=useRef(null);const [zoom,setZoom]=useState(1);
 useDialog(ref, image, onClose);
 useEffect(()=>{if(image)setZoom(1);},[image]);
 if(!image)return null;
 const change=amount=>setZoom(v=>Math.max(.5,Math.min(4,Number((v+amount).toFixed(2)))));
 const { frame } = image;
 const imageWidth = frame
  ? `min(${zoom*100}%, calc((100dvh - 160px) * ${zoom*frame.width/frame.height}))`
  : `${zoom*100}%`;
 return <dialog ref={ref} className="cs-lightbox" aria-label="全屏查看图片" onCancel={e=>{e.preventDefault();e.stopPropagation();onClose();}} onKeyDown={e=>{if(e.key==='+'||e.key==='=')change(.25);if(e.key==='-')change(-.25);}}>
  <div className="cs-lightbox-toolbar"><span>完整图片 / 可缩放</span><div><button onClick={()=>change(-.25)} aria-label="缩小图片">－</button><output aria-live="polite">{Math.round(zoom*100)}%</output><button onClick={()=>change(.25)} aria-label="放大图片">＋</button><button onClick={()=>setZoom(1)}>复位</button><button onClick={onClose} aria-label="关闭图片放大">关闭 ×</button></div></div>
  <div className="cs-lightbox-viewport"><div className="cs-lightbox-image" style={{width:imageWidth}}><img src={image.src} alt={image.alt} style={imageFrameStyle(frame)}/></div></div><p>可使用 ＋ / － 缩放，放大后滑动查看细节，Esc 返回案例。</p>
 </dialog>;
}
