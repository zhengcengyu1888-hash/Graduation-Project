export const musicBackground = {
  title: '把观展记忆带回书桌',
  paragraphs: [
    '古蜀回响面向希望在离馆后重温参观记忆的观众。设计选取三星堆顶尊人像，让「头顶承器」的造型成为辨认文物原型的线索。',
    '上弦、听音乐、看角色旋转，构成可以反复体验的互动。参观后的纪念或礼赠，可以延续为书桌、床头的日常陈列。',
  ],
  charts: [
    {
      title: '全国博物馆年接待观众',
      unit: '亿人次',
      max: 20,
      bars: [{ label: '2024 年', value: 14.9 }, { label: '2025 年', value: 15.6 }],
      sources: [
        { source: '文化和旅游部 · 2024 年数据', href: 'https://www.mct.gov.cn/wlbphone/wlbydd/xxfb/qglb/bj/202505/t20250519_960030.html' },
        { source: '国家统计局 · 2025 年数据', href: 'https://www.stats.gov.cn/sj/zxfbhjd/202610/t20261030_1965711.html' },
      ],
    },
    {
      title: '三星堆在售文创品种',
      unit: '种',
      max: 3200,
      bars: [{ label: '2025 年 9 月报道', value: 2700, display: '超 2,700' }],
      sources: [{ source: '三星堆管委会 · 公开采访', href: 'https://www.ctnews.com.cn/dongtai/content/2025-09/04/content_178185.html' }],
    },
  ],
  reference: {
    text: '三星堆文创区陈列有冰箱贴、盲盒和毛绒玩具等，作为纪念品类型的市场参照。',
    source: '新华社 · 三星堆文创区走访',
    href: 'https://www.xinhuanet.com/local/20250909/fa22117d5e6f4259b33a94c3d858c323/c.html',
  },
  note: '访谈待验证：观众是否愿意在离馆后反复使用上弦式文创。',
};

export const sandBackground = {
  title: '荥经黑砂的桌面新用途',
  paragraphs: [
    '锡杖九砂把荥经黑砂的粗粝肌理带到茶席与书房边桌，探索传统砂器在小型居家器具上的应用。',
    '为在有限桌面上更换陈列造型，方案让一台主机搭配不同顶部模块。草本置物区与储液区分开，便于用后分别整理。',
  ],
  charts: [
    {
      title: '全国非遗工坊数量',
      unit: '家',
      max: 16000,
      bars: [
        { label: '2024 年 11 月', value: 9100, display: '9,100 余' },
        { label: '2025 年', value: 14900, display: '14,900' },
      ],
      sources: [
        { source: '文化和旅游部 · 2024 年会议发布', href: 'https://www.mct.gov.cn/wlbphone/wlbydd/xxfb/jiaodianxinwen/202411/t20241126_956528.html' },
        { source: '文化和旅游部 · 2025 年统计公报', href: 'https://zwgk.mct.gov.cn/zfxxgkml/tjxx/202606/t20260602_966073.html' },
      ],
    },
    {
      title: '朱庆平开发的荥经砂器新品类别',
      unit: '类',
      max: 8,
      bars: [{ label: '截至 2022 年报道', value: 5 }],
      caption: '传承人个案 · 涵盖近百个品种',
      sources: [{ source: '雅安市人大常委会 · 荥经本地案例', href: 'https://www.yasrdw.gov.cn/html/2022/yardw_08_0811/19580.html' }],
    },
  ],
  reference: {
    text: '家居产品参照无印良品的桌面香薰机，观察小型器具如何融入室内陈列。本方案尝试加入黑砂肌理和可替换的顶部造型。',
    source: '无印良品 · 家居产品目录',
    href: 'https://www.muji.com.cn/cn/net/contents/catalog/pdf/20240708.pdf',
  },
  note: '待验证：模块更换与整理体验，以及材料适用性和温度安全。',
};

export const chairBackground = {
  title: '社区短途出行中的推行与坐休',
  paragraphs: [
    '安行从银发经济中的适老出行切入，面向仍能自主步行、途中需要支撑和休息的老年人。下楼散步或就近买菜时，沿途未必有合适的座位。',
    '方案在一把助行椅上配置可调握把、驻车手刹和带靠背座面，让用户沿平整路面推行、停稳坐休，再继续出发。',
  ],
  reference: {
    text: '国务院办公厅提出推动传统康复辅助器具升级，作为本项目的政策背景。',
    source: '国务院办公厅 · 银发经济政策原文',
    href: 'https://app.www.gov.cn/govdata/gov/202401/15/511180/article.html',
  },
};
