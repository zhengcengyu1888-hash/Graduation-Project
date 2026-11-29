import React, { useRef, useState } from 'react';
import { asset, CaseFigure, CaseSection, ImageLightbox, SectionNavigation } from './components.jsx';
import ProjectBackground, { BackgroundCharts } from './ProjectBackground.jsx';
import { chairBackground } from './projectBackgroundData.js';
import './chair-case.css';

const ModelViewer = React.lazy(() => import('../ModelViewer.jsx'));

const chapters = [
  { id: 'chair-overview', no: '01', title: '产品概览', en: 'OVERVIEW' },
  { id: 'chair-research', no: '02', title: '项目背景与市场调研', en: 'BACKGROUND & RESEARCH' },
  { id: 'chair-scenarios', no: '03', title: '使用场景', en: 'USE SCENARIOS' },
  { id: 'chair-details', no: '04', title: '结构细节', en: 'PRODUCT DETAILS' },
  { id: 'chair-cmfp', no: '05', title: 'CMFP 方案分析', en: 'CMFP DESIGN' },
  { id: 'chair-model', no: '06', title: '360° 模型展示', en: 'INTERACTIVE 3D' },
  { id: 'chair-views', no: '07', title: '三视图与展板', en: 'VIEWS & DESIGN BOARD' },
];

const chairPalette = [
  { name: '香槟金', color: '#d1ac8e' },
  { name: '焦糖棕', color: '#9b4b27' },
  { name: '燕麦灰', color: '#b9aa9b' },
  { name: '石墨黑', color: '#33302c' },
];

const evidenceCharts = [
  {
    percent: 23,
    title: '60 岁及以上人口占比',
    label: '2025 年末',
    caption: '全国 60 岁及以上人口约 3.23 亿',
    source: '国家统计局 · 2025 年统计公报',
    href: 'https://www.stats.gov.cn/sj/zxfb/202602/t20260228_1962662.html',
  },
  {
    percent: 30.4,
    title: '活动受限的标准化比例',
    label: '社区老年人',
    caption: '2011 年 CHARLS 基线 · 5,507 人',
    source: 'Wang 等 · 2024 年发表',
    href: 'https://pubmed.ncbi.nlm.nih.gov/38280833/',
  },
  {
    percent: 81.9,
    title: '有座位步道照片的平均选中率',
    label: '南京公园照片对比',
    caption: '6 座公园 · 283 名老年参与者',
    source: '南京城市公园步道研究 · 2019',
    href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6843449/',
  },
].map(({ percent, title, label, caption, source, href }) => ({
  title,
  caption,
  unit: '%',
  max: 100,
  bars: [{ label, value: percent, display: percent.toFixed(1) }],
  sources: [{ source, href }],
}));

const benchmarks = [
  {
    type: '框式助行',
    name: '圣光 · 单弯型',
    description: '以扶握支撑为主，车架可折叠，可选配软座。',
    href: 'https://www.sgjt.com/products/134',
  },
  {
    type: '推行与坐休',
    name: '圣光 · 四轮带座型',
    description: '可连续推行，配有驻车手刹、座垫及可拆购物袋。',
    href: 'https://www.sgjt.com/products/134',
  },
  {
    type: '助行与陪同转运',
    name: 'Rollz Motion 2.1',
    description: '助行模式可坐休，加装转运座椅后可由他人推行。',
    href: 'https://shop.rollz.com/product/rollz-motion-2/',
  },
];

const designDecisions = [
  { action: '扶握推行', response: '五档升降握把' },
  { action: '原地停稳', response: '驻车手刹' },
  { action: '坐下歇息', response: '座面与弧形靠背' },
];

function ChairResearch() {
  return (
    <CaseSection chapter={chapters[1]} className="chair-research">
      <ProjectBackground background={chairBackground} />
      <BackgroundCharts title="人口与出行研究" charts={evidenceCharts} />

      <h3 className="chair-research-subtitle">同类产品对比</h3>
      <ul className="chair-research-grid chair-benchmarks">
        {benchmarks.map(({ type, name, description, href }) => (
          <li key={name}>
            <h4>{type}</h4>
            <p>{description}</p>
            <a href={href} target="_blank" rel="noreferrer">{name} <span aria-hidden="true">↗</span></a>
          </li>
        ))}
      </ul>

      <div className="chair-design-rationale">
        <h3>从使用动作到设计响应</h3>
        <dl className="chair-research-grid chair-decisions">
          {designDecisions.map(({ action, response }) => (
            <div key={action}>
              <dt>{action}</dt>
              <dd><span aria-hidden="true">→</span> {response}</dd>
            </div>
          ))}
        </dl>
        <p className="cs-note">研究依据为公开统计、文献和品牌资料。目标人群的操作体验待观察与样机验证。</p>
      </div>
    </CaseSection>
  );
}

const scenes = [
  { file: 'walking.jpg', title: '日常推行', caption: '调节握把高度后扶握推行。' },
  { file: 'resting.jpg', title: '驻车休息', caption: '驻车后坐下，座面与靠背提供支撑。' },
];

const details = [
  { file: 'grip.jpg', title: '五档升降握把', caption: '握把集成刹车手柄与状态屏。' },
  { file: 'seat.jpg', title: '座面与腰背托', caption: '圆角座面搭配弧形软包靠背。' },
  { file: 'storage.jpg', title: '座下储物袋', caption: '织物袋可整体取下。' },
];

const chairViews = [
  { title: '正视图', position: 'left' },
  { title: '右视图', position: 'center' },
  { title: '俯视图', position: 'right' },
];

const dimensions = [
  { label: '整车长 × 宽', value: '700 × 620' },
  { label: '座面高度', value: '470' },
  { label: '握把调节范围', value: '720–960' },
];

export default function ChairCaseStudy({ project, onClose }) {
  const container = useRef(null);
  const [image, setImage] = useState(null);
  const [showModel, setShowModel] = useState(false);
  const [activeView, setActiveView] = useState(chairViews[0]);

  function openModel(event) {
    event.preventDefault();
    setShowModel(true);
    const section = container.current.querySelector('#chair-model');
    section.scrollIntoView({ block: 'start' });
  }

  return (
    <div className="music-case-page chair-case" ref={container}>
      <div className="cs-topbar">
        <span>{project.name} <small>/ {project.english}</small></span>
        <button className="cs-close" onClick={onClose} aria-label="关闭项目详情">关闭 ×</button>
      </div>
      <div className="cs-layout">
        <SectionNavigation chapters={chapters} containerRef={container} label="安行章节导航" />
        <div className="cs-content">
          <CaseSection chapter={chapters[0]} className="cs-overview">
            <div className="cs-overview-grid">
              <div className="cs-project-bilingual">
                <h1 id="chair-project-title">{project.name}</h1>
                <p className="cs-project-title-en" lang="en">ANXING</p>
                <p className="cs-subtitle">{project.subtitle}</p>
                <p className="cs-project-category-en" lang="en">SMART ROLLATOR</p>
                <p className="chair-intro">{project.description}</p>
                <p className="cs-project-summary-en" lang="en">A rollator concept for older adults, combining walking support and a place to pause.</p>
                <div className="cs-meta">
                  <span>{project.category}</span>
                  <span>{project.year}</span>
                </div>
                <a className="chair-model-action" href="#chair-model" onClick={openModel}>
                  查看 360° 模型 <span aria-hidden="true">↗</span>
                </a>
              </div>
              <CaseFigure
                src={project.image}
                alt="安行助行椅整体造型"
                caption="整体造型"
                badge="概念效果图"
                priority
                onEnlarge={setImage}
              />
            </div>
            <dl className="chair-dimensions" aria-label="方案目标尺寸">
              {dimensions.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value} <small>mm</small></dd>
                </div>
              ))}
            </dl>
            <p className="cs-note">尺寸为方案目标值，待样机实测。</p>
          </CaseSection>

          <ChairResearch />

          <CaseSection chapter={chapters[2]}>
            <div className="cs-grid cs-grid-two chair-scenes">
              {scenes.map(({ file, title, caption }) => (
                <CaseFigure key={file} src={`anxing/${file}`} alt={title}
                  caption={`${title} · ${caption}`} badge="场景示意" onEnlarge={setImage} />
              ))}
            </div>
          </CaseSection>

          <CaseSection chapter={chapters[3]}>
            <div className="cs-grid cs-grid-three chair-details">
              {details.map(({ file, title, caption }) => (
                <CaseFigure key={file} src={`anxing/${file}`} alt={title}
                  caption={`${title} · ${caption}`} badge="" onEnlarge={setImage} />
              ))}
            </div>
          </CaseSection>

          <CaseSection chapter={chapters[4]} className="chair-cmfp">
            <p className="chair-cmfp-intro">以香槟金框架勾勒轻盈轮廓，用焦糖棕软包和燕麦灰帆布增加家居感，让助行椅更自然地融入日常生活。</p>
            <CaseFigure
              className="chair-cmfp-board"
              src="anxing/cmfp-board.png"
              alt="安行助行椅 CMFP 展板，含整机效果、配色和框架、座椅、储物袋材质细节"
              caption="安行 · CMFP 设计展板"
              badge=""
              onEnlarge={setImage}
            />
            <dl className="chair-cmfp-details">
              <div>
                <dt><b>C</b> 色彩</dt>
                <dd>
                  <ul className="chair-cmfp-palette">
                    {chairPalette.map(({ name, color }) => (
                      <li key={name}><span aria-hidden="true" style={{ backgroundColor: color }} />{name}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt><b>M</b> 材料</dt>
                <dd>铝合金框架 · 微孔软包 · 涂层帆布</dd>
              </div>
              <div>
                <dt><b>F</b> 表面处理</dt>
                <dd>细砂哑光 · 微孔皮纹 · 碳纤维纹理</dd>
              </div>
              <div>
                <dt><b>P</b> 加工工艺</dt>
                <dd>框架成型 · 包覆缝制 · 模块装配</dd>
              </div>
            </dl>
            <p className="cs-note">材料与工艺为概念方案。</p>
          </CaseSection>

          <CaseSection chapter={chapters[5]} className="chair-model-section">
            {showModel ? (
              <>
                <button className="chair-model-action" type="button" onClick={() => setShowModel(false)}>
                  返回原效果图
                </button>
                <React.Suspense fallback={<div className="cs-model-poster" role="status">正在加载三维查看器…</div>}>
                  <ModelViewer
                    url="/models/anxing-chair.glb"
                    title="安行 · 适老智能助行椅"
                    frontAxis="x"
                    caption="彩色模型 · 手机可单指拖动旋转、双指捏合缩放。"
                  />
                </React.Suspense>
              </>
            ) : (
              <button className="cs-model-poster" type="button" onClick={() => setShowModel(true)}>
                <img src={asset(project.image)} alt="" loading="lazy" decoding="async" />
                <span>加载 360° 模型 <span aria-hidden="true">↗</span></span>
              </button>
            )}
          </CaseSection>

          <CaseSection chapter={chapters[6]}>
            <div className="cs-tabs chair-view-tabs" role="group" aria-label="选择三视图角度">
              {chairViews.map(view => (
                <button key={view.position} type="button" aria-pressed={activeView === view} onClick={() => setActiveView(view)}>
                  {view.title}
                </button>
              ))}
            </div>
            <CaseFigure className="chair-views" src="anxing/three-views.png"
              alt={`安行助行椅${activeView.title}`}
              frame={{ width: 640, height: 819, position: activeView.position }}
              caption={null} badge="" onEnlarge={setImage} />
            <CaseFigure className="chair-design-board" src="anxing/design-board.png"
              alt="安行智能助行椅设计展板" caption="设计展板" badge="" onEnlarge={setImage} />
          </CaseSection>
        </div>
      </div>
      <ImageLightbox image={image} onClose={() => setImage(null)} />
    </div>
  );
}
