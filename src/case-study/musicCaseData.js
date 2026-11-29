// This file is the editable content/configuration layer. No research claims are implied.
export const musicCaseConfig = { showQuestionnaire: false };
export const chapters = [
 ['overview','OVERVIEW','产品概览'],['background','PROJECT BACKGROUND','项目背景'],
 ['translation','ARTIFACT & TRANSLATION','文创选题拆解'],
 ['showcase','PRODUCT SHOWCASE','产品展示'],['details','DETAILS & PACKAGING','细节与包装']
].map(([id,en,title],i)=>({id:`music-case-${id}`,en,title,no:String(i+1).padStart(2,'0')}));

export const artifactTranslations = [
 {feature:'器形', original:'铜尊敞口收颈，置于人像头部上方。', design:'保留敞口曲线与头顶承器关系，改为透明器皿。'},
 {feature:'面部', original:'铜人有粗眉、大眼、阔嘴与大耳。', design:'用圆润脸型、弯眉和笑容塑造成品角色。'},
 {feature:'姿态', original:'人像跪坐，双手在身前合握。', design:'改为单脚起舞，呼应八音盒的音乐与旋转。'},
 {feature:'纹样', original:'铜尊肩部以云雷纹为底，器腹饰兽面纹。', design:'将曲折线条简化为底座回纹，并以青铜绿呼应原型。'},
 {feature:'树鸟', original:'一号青铜神树的枝头有立鸟。', design:'将树枝与小鸟缩成透明器皿中的微景观。'},
];

// DEMO LAYOUT ONLY: replace names and x/y after collecting actual competitive research.
// x: 0 decorative -> 1 functional; y: 0 solemn -> 1 approachable.
// These coordinates are not evidence or an actual market positioning result.
export const positioningPoints = [
 {id:'a',label:'竞品 A（待补充）',x:.2,y:.25},
 {id:'b',label:'竞品 B（待补充）',x:.4,y:.65},
 {id:'c',label:'竞品 C（待补充）',x:.65,y:.3},
 {id:'d',label:'竞品 D（待补充）',x:.8,y:.75},
 {id:'own',label:'本产品（位置待确认）',x:.6,y:.9,own:true}
];
export const personas = ['学生群体','文博爱好者','国风礼品消费者'];
export const translationSteps = [
 {title:'文物原型',keywords:'器口造型 / 装饰纹样 / 面部特征 / 双手托抱姿态',image:'文物原型独立裁切图'},
 {title:'元素提取',keywords:'神树与鸟元素 / 云雷纹与回纹 / 器口曲线',image:'元素提取独立裁切图'},
 {title:'形象演变',keywords:'角色表情 / 身体比例 / 顶尊姿态 / 亲和感',image:'形象演变独立裁切图'},
 {title:'最终方案',keywords:'器皿与人物 / 底座组合 / 方案深化',image:'最终方案独立裁切图'}
];
// Proposed step names ONLY. Change steps and ownership to match your actual work.
// Confirmed values for owner: 'ai' or 'self'. Keep null until verified.
// Do not infer that the student modeled/designed a structure from an AI-generated GLB.
export const workflowSteps = ['概念发散','方案筛选','3D 建模','结构设计','CMF 设定','效果渲染']
 .map(title=>({title,owner:null}));
export const materialParts = ['人物主体','器皿','器口饰边','底座','发条钥匙','机芯'];
export const explodedParts = ['透明器皿','神树与鸟饰','人物主体','旋转连接组件','八音盒机芯','底座外壳','上弦钥匙','底部封盖与脚垫'];
export const palette = [
 {name:'青铜绿',color:'#234b40'}, {name:'古金色',color:'#ba8b42'},
 {name:'暖肤色',color:'#e6bb82'}, {name:'透明色',color:null}
];
export const originalSlides = [
 ['music-transparent/product.png','整体造型'],['music-transparent/pack.png','礼赠包装'],
 ['music-transparent/scene.png','书桌场景'],['music-transparent/bedroom.png','床头场景']
];
