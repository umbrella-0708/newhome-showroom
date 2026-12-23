'use strict';

window.CATALOG = {
  "groups": [
    {
      "id": "production",
      "name": "影像制作与探盘",
      "description": "可单独合作，也可在基础方案中加选",
      "services": [
        "film",
        "ai-drama",
        "ogc"
      ]
    },
    {
      "id": "matrix-media",
      "name": "达人与矩阵传播",
      "description": "让内容在项目节点集中发声",
      "services": [
        "talent",
        "voice",
        "aigc"
      ]
    },
    {
      "id": "film-live",
      "name": "视频与直播",
      "description": "官号视频、主播讲盘与经纪人探盘",
      "services": [
        "official-video",
        "live",
        "agc"
      ]
    },
    {
      "id": "platform",
      "name": "贝壳平台曝光",
      "description": "从购房用户的搜索与浏览入口触达",
      "services": [
        "top",
        "festival",
        "search",
        "quality"
      ]
    },
    {
      "id": "agent",
      "name": "经纪人推广",
      "description": "通过经纪人工作平台触达与讲盘",
      "services": [
        "popup",
        "banner",
        "agent-home",
        "venue",
        "reach",
        "wecom",
        "study"
      ]
    },
    {
      "id": "private",
      "name": "私域触达",
      "description": "让项目信息进入购房群与朋友圈",
      "services": [
        "column",
        "poster",
        "moments",
        "group-message"
      ]
    },
    {
      "id": "experience",
      "name": "数字移动案场",
      "description": "用实景与数字沙盘讲清项目",
      "services": [
        "digital"
      ]
    }
  ],
  "services": {
    "talent": {
      "name": "创造营达人探盘",
      "lead": "组织房产达人实地探盘，让项目卖点通过多样的短视频内容集中发声",
      "label": "方案权益",
      "output": [
        "按合作档位匹配达人阵容，组织实地探盘与短视频传播",
        "广告套餐活动物料包括主画面、6–8 个打卡 KT 牌和按人数配置的臂贴；精准放量、全域流量另含摄影宣传"
      ],
      "note": "具体达人、排期与内容形式按项目确认。广告套餐物料需至少提前 3 天提供素材，项目方提供桁架",
      "plans": [
        "matrix",
        "focus"
      ],
      "case": "future",
      "source": "广告付费 3.0 第 7–19、37 页；效果付费 3.0 第 38、49 页"
    },
    "voice": {
      "name": "达人口播",
      "lead": "在售楼处或样板间尚未开放时，以板块、项目进度和核心卖点做内容预热",
      "label": "按项目确认",
      "output": [
        "可围绕项目进度、效果图、周边配套和卖点制作口播",
        "内容形式与发布时间由项目和达人协商"
      ],
      "note": "适用于首开项目预热，项目可提供资料支持",
      "plans": [
        "matrix"
      ],
      "source": "广告付费 3.0 第 7 页"
    },
    "aigc": {
      "name": "AIGC 矩阵分发",
      "lead": "用专业拍摄素材制作短视频，通过创造营达人矩阵集中分发",
      "label": "方案权益",
      "output": [
        "全域流量款包含 50–100 条视频分发",
        "拍摄覆盖指定实景与一个成型样板户型"
      ],
      "note": "项目需具备已建成的相关实景及样板间，并提供宣讲词",
      "plans": [
        "matrix"
      ],
      "source": "广告付费 3.0 第 10、37 页"
    },
    "film": {
      "name": "新房项目广告片",
      "lead": "实拍园林、样板间和周边配套，制作一条适合开盘或持销期传播的项目主片",
      "label": "可独立合作",
      "image": "film-wanbo",
      "alt": "越秀万博和臻广告片《万博入静》封面",
      "product": "film",
      "case": "wanbo",
      "source": "2026.11 新房项目广告片产品手册第 2–8 页",
      "keywords": "实拍 宣传片 品牌形象片",
      "rate": "3 万元 / 条"
    },
    "official-video": {
      "name": "广州贝壳官号楼盘视频",
      "lead": "由广州贝壳官号面向购房用户解读楼盘，通过蓝 V 渠道发布项目内容",
      "label": "方案权益",
      "output": [
        "围绕楼盘价值、项目实景或行情进行内容表达",
        "钻石合作包含官号精品视频"
      ],
      "note": "具体题材、制作规格及发布入口按项目确认",
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 41、49 页"
    },
    "live": {
      "name": "好房直播间",
      "lead": "用官号主播讲盘、现场互动及线上答疑，帮助购房用户了解项目",
      "label": "方案权益",
      "image": "sample-video",
      "portrait": true,
      "alt": "好房直播间项目专场直播画面",
      "output": [
        "可按方案安排实地、专场或贴片等直播形式",
        "直播时长、平台入口和联动宣发按对应方案确认"
      ],
      "note": "场地、主题、出镜人员及档期需提前沟通",
      "plans": [
        "matrix",
        "focus"
      ],
      "case": "future",
      "source": "广告付费 3.0 第 21–24、37 页；效果付费 3.0 第 40、49 页"
    },
    "agc": {
      "name": "AGC 优选创作者视频",
      "lead": "由优选创作者从经纪人或商圈视角做实地探盘、对比与讲解",
      "label": "方案权益",
      "image": "sample-agc",
      "portrait": true,
      "alt": "AGC 探盘视频示例",
      "output": [
        "按档位安排金牌或优选创作者",
        "作品题材及发布安排由项目方案确认"
      ],
      "note": "创作者供给与排期以实际资源为准",
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 42、49 页"
    },
    "top": {
      "name": "新房频道置顶",
      "lead": "在贝壳／链家新房频道突出展示项目，提升目标用户看到楼盘的机会",
      "label": "方案权益",
      "image": "sample-top",
      "portrait": true,
      "alt": "新房频道置顶位置",
      "output": [
        "合作档位包括钻石第 1 位、铂金第 2–4 位",
        "展示时间及城市入口按项目方案确认"
      ],
      "note": "以当期有效权益表和资源档期为准",
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 19–20、49 页"
    },
    "festival": {
      "name": "新房节活动展位",
      "lead": "在贝壳新房节活动页面呈现项目信息，触达参与活动的购房人群",
      "label": "方案权益",
      "image": "sample-fest",
      "portrait": true,
      "alt": "贝壳新房节活动页面示例",
      "output": [
        "按当期活动规则匹配展位和素材",
        "活动时间、露出位置与适用档位在合作时确认"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 22、49 页"
    },
    "search": {
      "name": "搜索热词",
      "lead": "在贝壳购房搜索场景中呈现项目关联词，方便有意向的用户发现项目",
      "label": "方案权益",
      "image": "sample-search",
      "portrait": true,
      "alt": "贝壳搜索热词位置示例",
      "output": [
        "根据项目和平台规则确认词条及展示入口",
        "生效时段按方案和资源排期确认"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 21、49 页"
    },
    "quality": {
      "name": "品质优选",
      "lead": "通过贝壳公域的算法推荐，把优质楼盘展示给相关购房人群",
      "label": "按项目确认",
      "output": [
        "确认项目准入规则和推荐场景",
        "以实际安排确认资源上线及档位适用范围"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 23 页"
    },
    "popup": {
      "name": "A+／Link 弹窗",
      "lead": "在经纪人日常作业端展示项目推广信息，集中触达服务者",
      "label": "方案权益",
      "output": [
        "按合作方案准备弹窗素材及展示内容",
        "展示时段、目标经纪人范围及入口按资源档期确认"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 25–26、49 页"
    },
    "banner": {
      "name": "A+／Link Banner",
      "lead": "利用经纪人作业端展示位，让服务者在工作场景看到项目推广信息",
      "label": "方案权益",
      "output": [
        "按合作方案配置展示物料和入口",
        "展示位置及具体排期由商务确认"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 25–26、49 页"
    },
    "agent-home": {
      "name": "A+／Link 首页展位",
      "lead": "在经纪人作业端首页展示项目宣传信息",
      "label": "方案权益",
      "output": [
        "全域流量款包含首页展示 3 天",
        "纯广告未开渠合作取消 B 端展位"
      ],
      "plans": [
        "matrix"
      ],
      "source": "广告付费 3.0 第 27、37 页"
    },
    "venue": {
      "name": "新房聚焦会场",
      "lead": "在经纪人作业工具的聚焦场景集中呈现楼盘与重点信息",
      "label": "方案权益",
      "output": [
        "按当期规则配置聚焦会场信息和项目素材",
        "确认项目展示时间、关联入口与可用档期"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 25、49 页"
    },
    "reach": {
      "name": "推立达",
      "lead": "围绕项目需求，把推广信息定向传递给指定范围的经纪人",
      "label": "方案权益",
      "image": "sample-reach",
      "portrait": true,
      "alt": "经纪人定向触达入口",
      "output": [
        "按项目确认目标人群和推广内容",
        "通过经纪人作业场景进行定向触达"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 27、49 页"
    },
    "wecom": {
      "name": "企微来客",
      "lead": "在经纪人的客源维护场景配置项目介绍、定制消息或朋友圈内容",
      "label": "方案权益",
      "image": "sample-wecom",
      "portrait": true,
      "alt": "企微来客项目推荐界面",
      "output": [
        "按项目确认传播物料与可用客源维护入口",
        "具体投放形式以双方确认方案为准"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 28、49 页"
    },
    "study": {
      "name": "千智学盘",
      "lead": "通过经纪人学盘系统发布专项任务，帮助服务者掌握楼盘卖点",
      "label": "方案权益",
      "image": "sample-study",
      "alt": "千智学盘任务界面展示",
      "output": [
        "准备学盘材料、目标范围及任务内容",
        "按照项目节点安排发布"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 29、49 页"
    },
    "column": {
      "name": "码上有客聚焦栏目",
      "lead": "通过码上有客展示楼盘海报和项目内容，便于经纪人向客户转发",
      "label": "方案权益",
      "image": "sample-column",
      "portrait": true,
      "alt": "码上有客服务界面",
      "output": [
        "按对应权益配置聚焦栏目",
        "具体项目物料和上线安排由合作方案确认"
      ],
      "plans": [
        "focus"
      ],
      "source": "效果付费 3.0 第 31–33、49 页"
    },
    "poster": {
      "name": "经纪人私域霸屏海报",
      "lead": "通过码上有客生成项目海报，供经纪人在私聊、社群和朋友圈转发",
      "label": "方案权益",
      "image": "sample-poster",
      "portrait": true,
      "alt": "经纪人私域海报示例",
      "output": [
        "广告套餐表列示海报 1 张",
        "纯广告未开渠合作取消这项权益"
      ],
      "plans": [
        "matrix"
      ],
      "source": "广告付费 3.0 第 29、37 页"
    },
    "moments": {
      "name": "购房助手朋友圈",
      "lead": "由贝壳购房助手在朋友圈呈现项目海报、视频或配文",
      "label": "方案权益",
      "image": "sample-moments",
      "portrait": true,
      "alt": "定制朋友圈推送示例",
      "output": [
        "根据套餐规定安排发布次数和素材",
        "投放时间与项目节点协同确认"
      ],
      "plans": [
        "matrix",
        "focus"
      ],
      "source": "广告付费 3.0 第 31、37 页；效果付费 3.0 第 34、49 页"
    },
    "group-message": {
      "name": "购房群消息推送",
      "lead": "通过贝壳购房群，让关注新房的购房用户收到项目信息",
      "label": "方案权益",
      "output": [
        "可用海报、视频或配文进行沟通",
        "群推送次数、素材格式和安排以具体套餐为准"
      ],
      "plans": [
        "matrix",
        "focus"
      ],
      "source": "广告付费 3.0 第 30、37 页；效果付费 3.0 第 35、49 页"
    },
    "digital": {
      "name": "数字移动案场",
      "lead": "用数字沙盘、实景 VR 和楼盘卡片，从区位配套讲到楼栋、户型和景观",
      "label": "可独立合作",
      "image": "digital-city",
      "alt": "数字移动案场项目全景",
      "product": "digital",
      "plans": [
        "matrix",
        "focus"
      ],
      "source": "数字移动案场手册第 1、4–12 页；广告付费 3.0 第 38 页；效果付费 3.0 第 50 页"
    },
    "ai-drama": {
      "name": "AI 剧情片",
      "lead": "把 AI 角色放进项目实景，用一家人的换房故事讲清户型和空间怎么用",
      "keywords": "AI剧情片 短剧 妙窝生活 剧情短片 星河东悦府 保利瑧悦",
      "rate": "5,000 元 / 分钟",
      "label": "可独立合作",
      "product": "ai-drama",
      "source": "2026.12 新房项目 AI 剧情片产品手册及报价单"
    },
    "ogc": {
      "name": "OGC 系列探盘",
      "lead": "@Gorden城市观察 实地探盘，围绕一次首开或加推，分期讲清板块、生活圈和户型",
      "keywords": "戈登 钟戈登 Gordon Gorden 城市观察 专家IP 潮启云筑",
      "rate": "1 万元 / 2 期",
      "label": "可独立合作",
      "product": "ogc",
      "source": "2026.12 新房 OGC 产品手册及戈登城市观察报价单"
    }
  },
  "cases": [
    {
      "id": "wanbo",
      "name": "越秀万博和臻",
      "type": "品牌形象片",
      "cover": "film-wanbo",
      "alt": "《万博入静》广告片封面",
      "title": "《万博入静》",
      "lead": "以都市剧情展开，用日常场景与航拍串起项目的学、铁、商、医配套",
      "metric": "19 万+",
      "unit": "发布后 7 日总播放量",
      "note": "另有 22 万+ 播放，以及视频号转发 2,000+ 次",
      "url": "https://weixin.qq.com/sph/A4WtwkBoS",
      "service": "film",
      "source": "2026.11 新房项目广告片产品手册第 7 页"
    },
    {
      "id": "nansha",
      "name": "深业颐泽府",
      "type": "持销期广告片",
      "cover": "film-nansha",
      "alt": "深业颐泽府广告片封面",
      "title": "《风吹南沙，日子很慢》",
      "lead": "结合出镜人与项目气质，采用港风影像呈现南沙生活场景，用于持销期传播",
      "metric": "10 万+",
      "unit": "播放量",
      "note": "发布日期为 10 月 10 日。历史播放量仅对应这支作品",
      "url": "https://weixin.qq.com/sph/Ad4bJMDBus",
      "service": "film",
      "source": "2026.11 新房项目广告片产品手册第 8 页"
    },
    {
      "id": "future",
      "name": "中建未来方洲",
      "type": "淡季加推 · 铂金合作",
      "cover": "case-future",
      "alt": "中建未来方洲项目推广实拍现场",
      "title": "淡季新品加推",
      "lead": "围绕大户型新品加推，按筹备、上线、推广和复盘组织传播，结合达人内容与经纪人定向触达",
      "metric": "37 万+",
      "unit": "全渠道曝光量",
      "note": "手册推广周期为 4.15–4.21，另有 4 月全案成交 28 套",
      "service": "talent",
      "plan": "focus",
      "source": "效果付费 3.0 第 54 页"
    },
    {
      "id": "shanhai",
      "name": "山海合悦",
      "type": "首开 · 铂金合作",
      "cover": "case-shanhai",
      "alt": "山海合悦线下推广活动合影",
      "title": "海景现房首开",
      "lead": "围绕海景现房特价单位首开，结合站内资源、达人探盘和官号实地直播",
      "metric": "70 万+",
      "unit": "站内外线上曝光量",
      "note": "手册推广周期为 5.20–5.26，另有首开后 5 天锁房 20 套+",
      "service": "live",
      "plan": "focus",
      "source": "效果付费 3.0 第 53 页"
    },
    {
      "id": "xinghe",
      "service": "ai-drama",
      "type": "AI 剧情片",
      "name": "星河东悦府",
      "title": "《属于我的房子》",
      "cover": "drama-home",
      "alt": "《属于我的房子》正片画面",
      "lead": "一家人搬了好几次家，什么时候才能真正安顿下来？20 秒预热片抛出问题，8 分多钟的正片讲完他们的安家故事",
      "url": "https://weixin.qq.com/sph/AKtp5zfx1n",
      "results": [
        [
          "10.4 万",
          "视频号播放"
        ],
        [
          "1,405",
          "视频号转发"
        ]
      ],
      "note": "数据来自妙窝生活视频号，仅对应本片"
    },
    {
      "id": "poly",
      "service": "ai-drama",
      "type": "AI 剧情片",
      "name": "保利瑧悦",
      "title": "《老房子太烧心，老婆把我骂穿越了》",
      "cover": "drama-poly",
      "alt": "保利瑧悦 AI 剧情片剧照",
      "lead": "老房子住得拥挤，夫妻俩却对换房有不同想法。影片从一次家庭争执讲起，跟着一家人去看新房",
      "url": "https://weixin.qq.com/sph/A6d9TXj4Jq",
      "results": [
        [
          "10.4 万",
          "视频号播放"
        ],
        [
          "1,165",
          "视频号转发"
        ]
      ],
      "note": "正片时长 6 分 10 秒，数据来自妙窝生活视频号，仅对应本片"
    },
    {
      "id": "chaoqi",
      "service": "ogc",
      "type": "OGC 系列探盘",
      "name": "花都城投·潮启云筑",
      "title": "首开三部曲，从板块讲到 120㎡ 四房",
      "cover": "ogc-huadu",
      "alt": "潮启云筑首开三部曲 · 户型实拍",
      "lead": "先讲花都中心为什么北移，再带买房人走一遍周末生活圈，最后进样板间看四房怎么住。经纪人可以按客户关心的问题，单独转发对应的一期",
      "episodes": [
        [
          "01　花都中心为何北移？",
          "https://weixin.qq.com/sph/AOAP77Zl3"
        ],
        [
          "02　住在这里，周末去哪儿？",
          "https://weixin.qq.com/sph/APzqXQD1Hi"
        ],
        [
          "03　120㎡ 四房怎么住？",
          "https://weixin.qq.com/sph/AfdPPTMKT6"
        ]
      ],
      "results": [
        [
          "8.7 万+",
          "全系列播放"
        ],
        [
          "1,300+",
          "分享转发"
        ],
        [
          "292",
          "新增关注"
        ]
      ],
      "note": "数据为该项目 8–10 月全系列累计表现，包含首开三部曲以外的作品"
    }
  ]
};
