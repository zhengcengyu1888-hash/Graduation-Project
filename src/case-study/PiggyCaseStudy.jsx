import React, {useRef, useState} from 'react';
import {asset, CaseFigure, CaseSection, ImageLightbox, SectionNavigation} from './components.jsx';
import {expressions, physicalPhotos} from './piggyCaseData.js';
import './piggy-case.css';

const ModelViewer = React.lazy(() => import('../ModelViewer.jsx'));

const chapters = [
 {id: 'piggy-overview', no: '01', title: '项目概览', en: 'OVERVIEW'},
 {id: 'piggy-expressions', no: '02', title: '角色与表情', en: 'CHARACTER & EXPRESSIONS'},
 {id: 'piggy-models', no: '03', title: '三维建模与打印', en: 'MODELING & PRINTING'},
 {id: 'piggy-packaging', no: '04', title: '盲盒包装', en: 'PACKAGING'},
 {id: 'piggy-prototypes', no: '05', title: '实物展示', en: 'PHYSICAL PROTOTYPES'},
];

export default function PiggyCaseStudy({onClose, onPrevious}) {
 const root = useRef(null);
 const [lightbox, setLightbox] = useState(null);
 const [showModel, setShowModel] = useState(false);

 return (
  <div className="music-case-page piggy-case" ref={root}>
   <div className="cs-topbar">
    <span>猪猪同学 IP 设计 <small>/ CHARACTER IP DESIGN</small></span>
    <button type="button" className="cs-close" onClick={onClose} aria-label="关闭项目详情">关闭 ×</button>
   </div>
   <div className="cs-layout">
    <SectionNavigation chapters={chapters} containerRef={root} label="猪猪同学章节导航"/>
    <div className="cs-content">
     <CaseSection chapter={chapters[0]} className="cs-overview">
      <div className="piggy-overview-grid">
       <div className="cs-project-bilingual">
        <p className="piggy-kicker" lang="en">CHARACTER IP DESIGN / BRAND EXTENSIONS</p>
        <h1 id="piggy-title">猪猪同学 IP 设计</h1>
        <p className="cs-project-title-en" lang="en">PIGGY DAYS</p>
        <p className="cs-subtitle">角色形象 · 表情延展 · 实体盲盒</p>
        <p className="cs-project-summary-en" lang="en">Everyday moods, brought to life.</p>
        <p className="piggy-intro">以猪猪同学为核心 IP，将日常情绪转化为角色表情与动作，并延展为包装与实体盲盒。</p>
        <div className="cs-meta"><span>IP 形象设计</span><span>表情延展</span><span>衍生品与包装</span></div>
        <p className="piggy-print-status">已完成 3D 打印实物</p>
       </div>
       <CaseFigure src="piggy-days/cover.png" alt="猪猪日常盲盒系列封面设计" caption="系列封面设计" badge="设计稿" priority onEnlarge={setLightbox}/>
      </div>
     </CaseSection>

     <CaseSection chapter={chapters[1]}>
      <p className="piggy-section-intro">黑色短发、圆框眼镜、粉色猪猪装和蓝色挎包，组成统一的角色语言。</p>
      <div className="piggy-expression-grid">
       {expressions.map(expression => <CaseFigure
        key={expression.no}
        src={expression.src}
        alt={`猪猪同学：${expression.name}表情设定`}
        caption={`${expression.no} / ${expression.name}`}
        badge=""
        onEnlarge={setLightbox}
       />)}
      </div>
     </CaseSection>

     <CaseSection chapter={chapters[2]}>
      <ol className="piggy-process">
       {['表情设计', '三维建模', '拓竹排盘', '3D 打印'].map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, '0')}</span>{step}</li>)}
      </ol>
      <p className="piggy-section-intro">现有正常、难过、耍酷、比心、惊喜款 STL，以及生气款 GLB 模型。</p>
      <div className="piggy-model-grid">
       <CaseFigure src="piggy-days/bambu-layout.png" alt="比心小猪的拓竹工程排盘预览" caption="比心款 · 拓竹工程排盘预览" badge="模型预览" onEnlarge={setLightbox}/>
       <div className="piggy-model-note">
        <p className="piggy-kicker" lang="en">FROM DIGITAL TO TANGIBLE</p>
        <h3>从表情，到立体角色。</h3>
        <p>三维文件与拓竹工程记录角色落地的过程，系列实物已通过 3D 打印完成。</p>
        <a href={asset('piggy-days/heart-bambu.3mf')} download>下载比心款拓竹工程 ↗</a>
       </div>
      </div>
      <div className="piggy-interactive-model">
       <h3>生气款 · 360° 模型</h3>
       {showModel ? (
        <React.Suspense fallback={<div className="piggy-model-wait" role="status">正在加载三维查看器…</div>}>
         <ModelViewer url="/models/piggy-angry.glb" frontAxis="x" title="猪猪同学生气款" caption="生气款数字模型 · 拖动旋转，滚轮或双指缩放"/>
        </React.Suspense>
       ) : (
        <button type="button" className="piggy-model-start" onClick={() => setShowModel(true)}>
         <img src={asset('piggy-days/expression-05.png')} alt="猪猪同学生气表情设定"/>
         <span>加载生气款 360° 模型 ↗</span>
        </button>
       )}
      </div>
     </CaseSection>

     <CaseSection chapter={chapters[3]}>
      <p className="piggy-section-intro">以「猪猪日常」为包装系列名，用分款表情和配色延续角色性格。</p>
      <CaseFigure src="piggy-days/packaging-moods.png" alt="正常、难过、耍酷、比心和惊喜五款盲盒包装方案" caption="表情分款包装 · 设计方案" badge="包装设计稿" onEnlarge={setLightbox}/>
      <CaseFigure src="piggy-days/packaging-box.png" alt="猪猪日常通用外盒设计" caption="通用盲盒外盒" badge="包装设计稿" onEnlarge={setLightbox}/>
      <CaseFigure src="piggy-days/packaging-colors.png" alt="奶油杏、雾蓝、淡紫、莓粉和蜂蜜黄五色外盒封面" caption="五色外盒 · 统一飞扑封面方案" badge="包装设计稿" onEnlarge={setLightbox}/>
      <CaseFigure src="piggy-days/box-dieline.png" alt="猪猪日常 A4 锁底盒展开设计稿" caption="A4 锁底盒展开图 · 纸样设计" badge="展开设计稿" onEnlarge={setLightbox}/>
      <div className="piggy-file-links">
       <a href={asset('piggy-days/box-dieline.pdf')} target="_blank" rel="noreferrer">查看 A4 展开图 PDF ↗</a>
       <a href={asset('piggy-days/box-dielines.zip')} download>下载其他配色展开图 ↗</a>
      </div>
     </CaseSection>

     <CaseSection chapter={chapters[4]}>
      <p className="piggy-section-intro">从 3D 打印角色到五色盲盒包装，记录整套实物与装盒细节。</p>
      <div className="piggy-physical-gallery">
       {physicalPhotos.map((photo, index) => <CaseFigure
        key={photo.src}
        {...photo}
        className={index === 0 ? 'piggy-photo-lead' : ''}
        badge="实物实拍 · 去背景"
        onEnlarge={setLightbox}
       />)}
      </div>
     </CaseSection>

     <div className="cs-project-switch">
      <button type="button" onClick={onPrevious}><small>上一个项目 / PREVIOUS</small><strong>安行 ↗</strong><span>适老智能助行椅</span></button>
      <button type="button" onClick={onClose}><small>返回作品目录 / BACK TO WORK</small><strong>查看全部作品 ↗</strong></button>
     </div>
    </div>
   </div>
   <ImageLightbox image={lightbox} onClose={() => setLightbox(null)}/>
  </div>
 );
}
