"use strict";

window.polloMedia = (() => {
  const assetDir = "./assets/";
  // Source cover videos. The original CDN supplies clips over the local size limit.
  const coverVideos = {
    "24-car-trans": "./assets/1793079685805-551293ef-0fd5-4eca-8e99-d019a541ff7f.mp4",
    "goodbye-from-the-city": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794909414539-e6afab10-e4ed-4d31-aa49-8864f438d503.mp4",
    "game-over-before-it-starts": "./assets/1795144056267-fb88d2ea-65fc-4d85-a90c-d05ed277f9ca.mp4",
    "dribble-and-shoot": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794992828874-24cfbb57-3f5d-41cd-b620-095b4da427c4.mp4",
    "silly-dance-duo": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1793003115940-c63e8740-f485-42cd-b18b-daf8e88445f7.mp4",
    "neon-dance": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1793080378997-574f1b04-5191-40ea-bbb1-addc42543bae.mp4",
    "motor-chase": "./assets/1793004506803-38b86e9e-ddfc-4d2a-93d2-f0c9537278dd.mp4",
    "subway-run": "./assets/1793081596222-5a517831-1fe0-4ebc-a0e0-58b1bd657ec3.mp4",
    "mcp-2": "./assets/1796285425436-e230a113-4d9f-4089-994f-97563720c017.mp4",
    "gta-film": "./assets/1795075807413-1ee56c5c-0624-44ce-8418-c31040025b83.mp4",
    "story": "./assets/1794822022008-a58a341e-77f0-4533-9ce6-4fed53652115.mp4",
    "relight": "./assets/1794966272337-cb48977b-0f96-4abb-865e-d09cdabe3ff4.mp4",
    "cinema": "./assets/1792499071102-9289cd4d-3fce-4613-a143-77d7a0a6208a.mp4",
    "magi": "./assets/1795742510243-d3f34ab8-5866-4ec7-9a69-3126887a4716.mp4",
    "storyland": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihen6fj002aejdpr1nfgapd/cover-process/1794296445815-2894b746-38c0-4074-9a0e-c4ccfb9270bc.mp4",
    "motion": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihen6fj002aejdpr1nfgapd/cover-process/1793253574932-9ce98aed-10cb-4a34-a99b-18ea252c2b36.mp4",
    "seedream": "./assets/1794361448944-50c33ddd-0369-4ff6-8542-2aa147fb8c71.mp4",
    "influencer": "./assets/1793168810003-41a62fc3-ae88-4f8f-8018-4e578d20d06a.mp4",
    "recast": "./assets/1792058149623-c9018c39-9eb9-438b-b53b-1aaba34526db.mp4",
    "recast-challenge": "./assets/1794462346957-7d40fb9f-041f-4f33-af84-1a6621ed5c8a.mp4",
    "kling": "./assets/1793863866771-117baff9-fa36-42f9-8533-44a7c52620de.mp4",
    "mcp": "./assets/1789954153013-b9eaa068-2eca-4e52-b7c4-e1f90d8433e7.mp4",
    "one-minute": "./assets/1793949232988-b76b2ef9-103c-4d6f-8955-651497bcb984.mp4",
    "deepseek": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmj9npw26019gb4r5oegxtxw3/cover-process/1792419947270-ddb54c11-8b4b-4604-a789-9f8100975a86.mp4",
    "gemini": "./assets/1792053844951-7de2e439-4460-4380-86bf-8111b3d8d90d.mp4",
    "gpt-image": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihekz4r0008cyp3g6bi7wk8/cover-process/1789466805942-e2683019-696a-4a18-a01e-f9221c8bdc8f.mp4",
    "feature-astra": "https://cdn.pollo.ai/prod/public/video/home/mcp-banner-bg-v2.mp4",
    "feature-influencer": "https://cdn.pollo.ai/prod/public/video/home/ai-influencer-banner-v5.mp4"
  };
  const image = (id, title, description, file = "", websiteUrl = "") => ({
    id,
    title,
    description,
    src: file ? assetDir + file : "",
    websiteUrl,
    ...(coverVideos[id] ? { poster: assetDir + file, video: coverVideos[id] } : {})
  });

  const hero = [
    image("mcp-2", "POLLO MCP 2.0", "100多种模型。70多种内置技能。已处理编辑。", "1796285425436-5a44200e-52b7-4f76-92b5-20e1f385a7dd.webp", "/zh/mcp"),
    image("seed-audio", "SEED AUDIO 1.5", "最多 6 分钟。最多 6 个语音参考。30 多种语言。", "1796197543842-7f75409e-4135-447a-8f9b-27691927331a.webp"),
    image("gta-film", "制作GTA电影", "让它成为热门话题并带来收益。", "1795075807413-f7e7fcbc-bc79-4450-b137-9bfb23d900a2.webp", "/zh/app/gta-6-ai-video-generator"),
    image("astra", "POLLO 智能体 × GPT-6.2 ASTRA", "在相同时间内完成更多工作，减少修改次数。", "1795055786617-85c80b41-7ed7-43c2-bcf1-8688faeade71.webp", "/zh/agent?model=gpt-6.2-astra"),
    image("story", "POLLO STORY 视频", "为任何平台制作高转化率的故事视频。", "1794375252833-72dc1b37-6ac8-41e5-895d-9cf2ce52099d.webp", "/zh/app/ai-story-video-generator"),
    image("relight", "POLLO RELIGHT", "更改灯光方向和样式。现已支持视频。", "1794966272337-dd360d8f-3940-4356-8076-f450b3db15e4.webp", "/zh/ai-video-relight"),
    image("cinema", "POLLO CINEMA", "导演级控制。内置调色功能。", "1792499071102-f8c9ca9b-ca76-452e-a5f4-3f506c0e61b4.webp", "/zh/cinema"),
    image("magi", "MAGI-2", "Seedance 2.5 的质量达到其 90%，而价格仅为其 15%。", "1795742510243-0f987b8b-bae1-41a5-99c1-ddbe194476f6.webp"),
    image("claude", "POLLO 智能体 × CLAUDE FABLE 5.2", "擅长三维建模和视觉推理。", "1794391294584-97d1bd56-cfc5-49bf-8249-0bf82751ed2e.webp", "/zh/agent?model=claude-fable-5-2"),
    image("storyland", "POLLO STORYLAND挑战", "制作一个爆款视频故事，并让它盈利。", "1794296445815-5b1f1722-a505-4963-8654-52ec5a7b3ec0.webp", "/zh/challenge/pollo-storyland"),
    image("motion", "POLLO MOTION", "让每一帧都动起来。将你的想法变为现实。", "1793253574932-3071fba3-d250-4f37-9013-316d759b8484.webp", "/zh/motion"),
    image("seedream", "SEEDREAM 5.5", "100 轮持续编辑。", "1794361448944-639a36ed-5692-48d5-890f-14186c0f9cd2.webp"),
    image("influencer", "POLLO AI INFLUENCER", "打造你自己的网红形象，然后利用 Recast 轻松驾驭任何潮流。", "1793168810003-12cabb3b-a755-40f6-95c2-5607e83bb47f.webp", "/zh/ai-influencer"),
    image("seedance-flash", "SEEDANCE 2.5 FLASH", "优惠40%。接近Seedance 2.5的品质。速度提升2倍。", "1794807593279-5ff9acf0-9a99-4240-8358-9a67b75b3048.webp"),
    image("recast", "POLLO RECAST", "重新制作爆款视频。混音改编新版本。", "1792058149623-9293639c-f931-448c-9e4e-9437c62899e8.webp", "/zh/recast"),
    image("recast-challenge", "POLLO RECAST挑战赛", "让它爆款。认识一下获奖者。", "1794462346958-f425646b-ff5b-469f-859e-7ff4a967c103.webp", "/zh/challenge/make-it-viral"),
    image("kling", "KLING 4.0", "最多可设置 10 个关键帧。性能出色。", "1793863866771-e9ae0fab-acea-4147-9b79-309503ac8659.webp"),
    image("mcp", "POLLO MCP", "一站式内容创作服务。免费提供最多 4 个视频/20 张图片。", "1789954153014-0b23835a-c377-4025-942f-71b253100eba.webp", "/zh/mcp"),
    image("one-minute", "“一分钟挑战”", "一分钟带你了解美国各大城市的故事。揭晓大奖得主。", "1793949232988-a1440488-f2c2-4279-a619-48f62085827d.webp", "/zh/challenge/one-minute-in"),
    image("deepseek", "POLLO 智能体 X DEEPSEEK V4.1 FLASH", "更快的完成速度，更低的成本。", "1792419947270-32f272f0-7a50-4a30-bcb6-d9515a289c4e.webp", "/zh/agent?model=deepseek-flash"),
    image("gemini", "POLLO 智能体 X GEMINI 4 ARGON", "更智能的推理。尽在Pollo 智能体。", "1792053844951-e6048219-edd0-4b73-b3e6-fcdb08a3c364.webp", "/zh/agent?model=gemini-4-argon"),
    image("gpt-image", "获取无限量 GPT 图像 2.5", "更快。更清晰。更智能。畅享Ultra带来的无限体验。", "1789466805942-d105a6b2-2446-4c66-8f6c-3fec8c95a679.webp")
  ];

  const skills = {
    故事视频: [
      image("kids", "儿童视频", "制作适合年龄段的故事视频，寓教于乐，令人愉悦。", "kids-video.webp", "/zh/app/kids-story-video-generator"),
      image("anime", "动漫视频", "创作有趣的动漫视频，运用生动的角色、流畅的动作和逼真的音效。", "anime-video.webp", "/zh/app/ai-anime-video-generator"),
      image("gta", "GTA电影", "打造 GTA 风格的犯罪故事，包括霓虹闪烁的城市、飞车追逐和抢劫。", "gta-film.webp", "/zh/app/gta-6-ai-video-generator"),
      image("fruit", "水果故事", "创作爆款的水果人故事，从扣人心弦的剧情到日常喜剧和睡前故事，应有尽有。", "fruit-story.webp"),
      image("roblox", "Roblox动画", "用方块状的头像和趣味十足的游戏世界，创作 Roblox 风格的故事。", "roblox-animation.webp"),
      image("ghibli", "吉卜力动画", "用手绘风格创作吉卜力式的故事。", "ghibli-animation.webp"),
      image("minecraft", "我的世界动画", "在生动逼真的方块世界中创造我的世界冒险。", "minecraft-animation.webp"),
      image("cinematic-3d", "电影级3D", "运用电影级的灯光和镜头运用，打造3D故事场景。", "cinematic-3d.webp"),
      image("cartoon", "卡通风格", "创作色彩鲜艳、人物生动、动作流畅的卡通形象。", "cartoon-style.webp"),
      image("romance", "浪漫故事", "用电影般的场景和真挚的情感，将你的爱情故事栩栩如生地展现出来。", "romance-video.webp"),
      image("adventure", "冒险视频", "通过大胆的任务、冲突和角色成长，将史诗般的冒险故事栩栩如生地展现出来。", "adventure-video.webp"),
      image("fantasy", "奇幻视频", "用魔法冒险、神话英雄和奇幻故事，让奇幻世界栩栩如生。", "fantasy-video.webp"),
      image("horror", "恐怖视频", "创作令人毛骨悚然的恐怖故事，充满诡异的悬念和黑暗的转折。", "horror-video.webp"),
      image("game-trailer", "游戏预告片", "用电影级的动作场面和令人难忘的角色吸引玩家进入你的游戏。", "game-trailer.webp"),
      image("short-drama", "短剧", "创作扣人心弦的短剧，剧情跌宕起伏，充满情感高潮和反转。", "short-drama.webp")
    ],
    视频广告: [
      image("product-video", "产品视频", "用电影级、高转化率的展示视频，让你的产品大放异彩。", "product-showcase-video.webp"),
      image("url-to-video", "网址转视频广告", "只需几分钟，即可根据任何产品网址创建可立即投放的视频广告。", "url-to-video-ad.webp"),
      image("photo-to-ad", "照片转视频广告", "只需一张产品照片，即可在几秒钟内制作出引人注目的视频广告。", "photo-to-video-ad.webp"),
      image("script-to-ad", "脚本转视频广告", "根据脚本制作精美的视频广告，包括视觉效果和配音。", "script-to-video-ad.webp"),
      image("clone-ad", "克隆视频广告", "将行之有效的广告切入点、节奏和风格运用到您的产品中。", "clone-video-ad.webp")
    ],
    UGC视频: [
      image("ugc-ads", "UGC广告", "无需拍摄，即可创建具有逼真角色的真实UGC原创广告。", "ugc-video-ad.webp"),
      image("unboxing", "开箱", "制作展示包装、配件和反应的开箱视频。", "unboxing.webp"),
      image("before-after", "前后对比", "用清晰的前后对比视觉效果，突出产品价值。", "before-and-after.webp")
    ],
    音乐视频: [image("music-video", "叙事音乐视频", "为你的歌曲创作一个电影般的故事，与每一个节拍完美同步。", "narrative-music-video.webp")],
    动作模仿: [image("motion-control", "动效设计", "用清晰的线条、醒目的字体和动感的动画，让您的标志栩栩如生。", "motion-design.webp")],
    解说视频: [image("explainer", "解说视频", "将数据和规格转化为清晰的动画图表和标注。", "explainer.webp")],
    电影美学: [
      image("gatsby", "了不起的盖茨比风格", "举办一场盖茨比风格的晚宴，融合装饰艺术的魅力、爵士乐和 20 世纪 20 年代的奢华。", "great-gatsby-style.webp"),
      image("iwai", "岩井俊二风格", "沉浸在岩井俊二充满怀旧气息的梦幻般的柔光场景中。", "shunji-iwai-style.webp"),
      image("kore-eda", "是枝裕和风格", "让日常生活中的点点滴滴，沐浴在是枝裕和电影中自然的光线和宁静的温暖之中。", "hirokazu-kore-eda-style.webp"),
      image("cosmic-horror", "克苏鲁宇宙恐怖", "释放克苏鲁式的恐惧，面对不可知的实体和逐渐崩溃的理智。", "cthulhu-cosmic-horror.webp")
    ],
    电子商务: [
      image("try-on-video", "虚拟试穿视频", "为每套服装和体型制作逼真的 UGC 原创试穿视频。", "virtual-try-on-video.webp"),
      image("product-showcase", "产品展示视频", "用电影级、高转化率的展示视频，让你的产品大放异彩。", "product-showcase-video.webp"),
      image("product-image-set", "产品详情页图集", "创建一套风格统一的主打产品图片、细节图片、生活方式图片和特色产品图片。", "product-image-set.webp")
    ],
    房地产: [image("real-estate-video", "房地产视频", "将房产照片转化为沉浸式视频导览。", "property-walkthrough.webp")],
    创意工具: [image("creative", "热门特效", "让你的产品或你本人产生令人瞩目的爆款式传播效果。", "trending-effects.webp")],
    设计: [
      image("poster", "海报", "制作版面清晰、色彩平衡、带有品牌标识的精美海报。", "poster.webp"),
      image("logo", "Logo", "根据您的品牌、行业和风格，创建专业的标志设计方案。", "logo.webp"),
      image("menu-design", "菜单", "制作精美的菜单，价格清晰，品牌风格鲜明。", "menu.webp"),
      image("flyer", "传单", "制作突出关键信息和明确行动号召的品牌宣传单。", "flyer.webp")
    ],
    社交内容: [
      image("instagram", "Instagram 帖子", "创建具有吸引力的视觉效果、清晰的文案和符合品牌风格的 Instagram 帖子。", "instagram-post.webp"),
      image("youtube", "YouTube 缩略图", "创建主题明确、标题重点突出、引人注目的 YouTube 缩略图。", "youtube-thumbnail.webp"),
      image("linkedin", "LinkedIn 帖子", "为企业撰写内容精炼、图文并茂的、富有洞察力的 LinkedIn 帖子。", "linkedin-post.webp"),
      image("facebook", "Facebook 封面", "制作引人注目的 Facebook 封面，突出您的品牌、营销活动或信息。", "facebook-cover-clean.webp")
    ]
  };

  const templates = [
    ["24-car-trans", "24 车变速器", "1793079685805-3ef8fba2-291f-439d-925d-3ea9dcca9cc2.webp"],
    ["goodbye-from-the-city", "来自城市的告别", "1794908437793-0b33c52e-d4e6-416a-ab06-9051d3a89013.webp"],
    ["game-over-before-it-starts", "游戏还没开始就结束了", "1795144056268-2e6fdd6e-974d-4fd6-b21d-a4b13fb0097e.webp"],
    ["dribble-and-shoot", "运球投篮", "1794992828874-735edeed-02c2-43d9-901c-2bc60a583e51.webp"],
    ["silly-dance-duo", "傻舞二人组", "1793003115941-2ad73e2c-22e5-4845-9c7e-8c0c36bf5df0.webp"],
    ["neon-dance", "霓虹舞蹈", "1793080378997-37c369d1-8a5d-44bf-927b-41c3c040b920.webp"],
    ["motor-chase", "汽车追逐", "1793004506803-8775749c-0310-41e3-a4ed-3f9fe1042d00.webp"],
    ["subway-run", "地铁跑酷", "1793175742037-7f75fd3e-f9ee-4538-beb6-123efcf09fe6.png"]
  ].map(([id, title, file]) => ({
    ...image(id, title, "", file, "/zh/video-effects/" + id),
    category: "视频模板"
  }));

  const sections = {
    art: {composerGlow: assetDir + "chat-lights.png", tabGlow: assetDir + "tab-bg.png"},
    story: image("feature-story", "POLLO STORY VIDEO", "将你的创意转化为适用于任何平台的高转化故事视频。", "", "/zh/app/ai-story-video-generator"),
    astra: image("feature-astra", "GPT-6.2 ASTRA", "使用 Pollo AI 生成、编辑并优化图片、视频和音频。", "mcp-banner-bg-poster-v2.jpg", "/zh/agent?model=gpt-6.2-astra"),
    claude: image("feature-claude", "CLAUDE FABLE 5.2", "使用 Pollo AI 生成、编辑并优化图片、视频和音频。", "mcp-banner-claude.webp", "/zh/agent?model=claude-fable-5-2"),
    motion: image("feature-motion", "POLLO MOTION", "将你的产品、Logo 和数据制作成吸睛的动效视频。", "", "/zh/motion"),
    recast: image("feature-recast", "POLLO RECAST", "用你自己的演员、产品和世界重构爆款视频。", "", "/zh/recast"),
    influencer: image("feature-influencer", "打造你的爆款 AI网红", "无需提示词，打造统一的数字人形象。即刻为其添加动画效果，助力你的下一条社交媒体爆款内容。", "influencer-poster.webp", "/zh/ai-influencer"),
    oneMinute: {
      ...image("feature-one-minute", "ONE MINUTE IN…", "与创作者相遇，发现新灵感，并关注我们在全球的下一站。", "om-city.webp", "/zh/challenge/one-minute-in"),
      mobileSrc: assetDir + "om-mobile.webp",
      leftGlow: assetDir + "om-light-left.webp",
      rightGlow: assetDir + "om-light-right.webp",
      cities: [
        image("los-angeles", "洛杉矶", "从像素到世界 #LATechWeek", "los-angeles.webp"),
        image("san-francisco", "旧金山", "丰盈之后 #SFTechWeek", "san-francisco.webp"),
        image("new-york", "纽约", "只是开始，无限可能。 #AIWeekNY", "new-york.webp")
      ]
    }
  };

  // Public home galleries.
  sections.story.gallery = [
    {"id": "cmsomidaw04iatpcdorsnda92", "title": "Stream Safety", "index": 0, "poster": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/9b67e83a-1f63-4a84-a822-b92a22f7f232.jpg", "video": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/d3e2ce4c-edfd-4d7a-ad8b-8c6c9df8970b.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 0.0}, "columns": 1},
    {"id": "cmw4sbppq0013lvg1po6nlozg", "title": "Battery Life", "index": 1, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793958085390-7668f213-64f5-417b-8142-ded11162f8a5.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793958085389-aaa888a1-ab97-4451-aad3-66b6941239ab.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 0.0}, "columns": 1},
    {"id": "cmwlx652y02ikzku4v20gzl6c", "title": "The Picnic Bandit", "index": 2, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794994148447-ddf336ee-cc79-4377-b253-ddfe55d1db15.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794994148446-f4b13114-7835-4e48-bcdd-8fe00dbf7ecd.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 402.75, "y": 0.0}, "columns": 1},
    {"id": "cmw4sb3g3000zlvg1i0xh4rez", "title": "Our Puppy School", "index": 3, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793958056529-c9900f2b-1588-4491-bb18-ec14f4b8e185.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793958056529-ff4594b8-7f1e-4fe4-b954-22e679777914.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 604.125, "y": 0.0}, "columns": 1},
    {"id": "cmtv83f8y004v54nk7aa0ibh2", "title": "Love Remembered in Time", "index": 4, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/test/cmspqkbmh00eo46k3ntrhyb5v/image/1788938167515-a7c503f4-48d7-44dd-a1a9-c3d1418954bb.png", "video": "https://videocdn.pollo.ai/web-cdn/pollo/test/cmspqkbmh00eo46k3ntrhyb5v/ori/cmtjpbw6o018k28cgh59akyno-0-fa2a2220a0832458.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 805.5, "y": 0.0}, "columns": 1},
    {"id": "cmwlx97hi02jhzku4hgg4ak7x", "title": "Don’t Mess with Grandma", "index": 5, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794994291520-177b1e3d-b439-40a7-8b78-c8cfe957a3ca.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794994291520-01a9234a-f495-4809-bc08-a778c787c204.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1006.88, "y": 0.0}, "columns": 1},
    {"id": "cmsomimpm04t8zsij9frd5tp0", "title": "Kite Cooperation", "index": 6, "poster": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/2a65bb08-fcb4-4ebe-8e7e-c2b2d317d11f.jpg", "video": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/ce7034ad-efa4-46eb-9f62-2ebe82b59b9f.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 0.0}, "columns": 1},
    {"id": "cmw92lcel005g4xvgsf9ekj69", "title": "Purple Wedding Disaster", "index": 7, "poster": "./assets/1794217195565-4f96fc13-908e-481c-8f4e-359f214c8919.webp", "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 0.0, "y": 345.556}, "columns": 2},
    {"id": "cmssp4mow000fdkli8scv3d7s", "title": "Cool dawn school walk", "index": 8, "poster": "./assets/5a8e3a49-e836-4ce2-906d-e5fc061f3d6d.jpg", "width": 1138, "height": 640, "grid": {"width": 386.75, "height": 217.504, "x": 402.75, "y": 345.556}, "columns": 2},
    {"id": "cmw92lyvl005k4xvg0d234c1a", "title": "My Boyfriend Is Hiding Something", "index": 9, "poster": "./assets/1794217224683-8eddbdab-3334-4b03-9926-19cef190751d.webp", "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 805.5, "y": 345.556}, "columns": 2},
    {"id": "cmsomiir50001p32grjk5rm15", "title": "Tidy Up Together", "index": 10, "poster": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/71ee5d8d-849b-4ddf-b4c7-256509510dcd.jpg", "video": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/544d00d6-96c4-4f81-8449-5729053b44a2.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 0.0}, "columns": 1},
    {"id": "cmsomi1qs04sj11vn6k9dpqdp", "title": "Zoo Queuing", "index": 11, "poster": "./assets/aa9f2618-cccb-4a51-9d51-5609f0d6f53a.jpg", "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 345.556}, "columns": 1},
    {"id": "cmtv83hi3004y54nkznb2wb4w", "title": "The Fake Boyfriend's Takeover", "index": 12, "poster": "./assets/1788938186865-24eb4905-1e45-4422-94b4-58d5198697d3.png", "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 345.556}, "columns": 1},
    {"id": "cmtv83i9z004z54nktg7ihk7t", "title": "The Bride's Public Revenge", "index": 13, "poster": "./assets/1788938193151-685a94a2-c6d0-4317-943c-56333cc7bb73.png", "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 579.102}, "columns": 1},
    {"id": "cmsom941b04b52oz3mokbhzdl", "title": "A Little Paw of Trust", "index": 14, "poster": "./assets/2d4468fe-ddcf-4bf3-b7bf-d7026df9c3bc.jpg", "width": 1138, "height": 640, "grid": {"width": 386.75, "height": 217.504, "x": 201.375, "y": 579.102}, "columns": 2},
    {"id": "cmw4sah35000vlvg1ghj3dhg6", "title": "Ice Cream Day with Dad", "index": 15, "poster": "./assets/1793958027549-4259fd94-80eb-496e-b331-1e0a1269e7e8.webp", "width": 1080, "height": 1920, "grid": {"width": 185.375, "height": 329.556, "x": 604.125, "y": 579.06}, "columns": 1},
    {"id": "cmsom8z1804fy75vcv98ugopr", "title": "The Kitchen Thief", "index": 16, "poster": "./assets/342d2453-0cc4-4f4a-9dcb-075706ba1b50.jpg", "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 805.5, "y": 579.102}, "columns": 2},
    {"id": "cmssp4mow000cdklib4y95sn0", "title": "Love Through Every Season", "index": 17, "poster": "https://videocdn.pollo.ai/showcases/assets/compressed_640p/8ff516b3-8ecf-4ea0-b85a-d5c11c7d1ad6.jpg", "width": 1138, "height": 640, "grid": {"width": 386.75, "height": 217.504, "x": 1208.25, "y": 691.111}, "columns": 2},
    {"id": "cmtv83gps004x54nkjcsx84py", "title": "Escaping the Wedding Together", "index": 18, "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 812.607}, "columns": 1},
    {"id": "cmw4sc0ts0015lvg1q0rvfb9c", "title": "The Broccoli's Revenge", "index": 19, "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 402.75, "y": 812.607}, "columns": 1}
  ];
  sections.motion.gallery = [
    {"id": "cmwj3eg5k0a159g58zlxutwzo", "title": "Podcast Interview Clip", "index": 0, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823215187-c189288a-ac66-43e2-96ac-55fb3d7ef72c.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823215187-cabe889b-4cd0-4d35-b035-03a1b7aa95c9.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 0.0}, "columns": 1},
    {"id": "cmwj3f35v0a1b9g58cdpohks9", "title": "Paper Story", "index": 1, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823245006-8b76643a-5d05-4f4d-8479-d1f2fdaa2d39.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823245006-eb4679a2-8c3f-4645-b7bb-c0c9e68f640e.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 0.0}, "columns": 1},
    {"id": "cmwj30s5609xi9g5808legioq", "title": "An Interview on Value", "index": 2, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822577559-1769e414-3286-46b5-a3d9-5cab4818727e.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822577559-8fd1fe87-547b-4a96-afc7-61d8dc928274.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 402.75, "y": 0.0}, "columns": 1},
    {"id": "cmwj2zh2j09x49g58vmpnjg1x", "title": "Evidence in Customer Interviews", "index": 3, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822516553-29a8ee62-1ca1-4729-a31d-e5a401e2e454.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822516553-78626cfb-1723-45ec-b155-140b327695f0.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 604.125, "y": 0.0}, "columns": 1},
    {"id": "cmwj3drjb0a0m9g58k6p1zc2i", "title": "Dating Podcast Clip", "index": 4, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823183283-cad027ef-548f-4162-b7bf-99cc87973574.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823183283-5420cb20-fca3-43a7-b665-31c36dbc808e.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 805.5, "y": 0.0}, "columns": 1},
    {"id": "cmwj30gwn09xg9g58vkag8jpb", "title": "Home Office Space Check", "index": 5, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822562996-83dc501d-acd7-4466-8913-d5cbdc36cc02.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822562996-b8fb013c-4617-40f8-ba56-d66aeec11dcb.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1006.88, "y": 0.0}, "columns": 1},
    {"id": "cmwj2zsi309xc9g58ntwgp1eq", "title": "Damage Builds That Hold Up in Combat", "index": 6, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822531368-6609ea6e-6d1d-4de0-aafe-beaec416d88d.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822531368-b084082c-a03c-4b01-b71a-c0102f5be859.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 0.0}, "columns": 1},
    {"id": "cmwj3e3q90a0z9g58y9aobqpf", "title": "Creator Interview Clip", "index": 7, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823199085-89324cf8-f8b6-45d2-9a5a-d37554dfd8d6.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823199084-34a2e595-dd6d-406a-befd-4027721e1b95.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 0.0}, "columns": 1},
    {"id": "cmvsxk01d01z62ydqd3f0fihr", "title": "Clean Tech Debut", "index": 8, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793241268046-8f947e21-5315-48e1-b4af-d4dd6db0499b.webp", "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 0.0, "y": 345.556}, "columns": 2},
    {"id": "cmvsxltcz01ze2ydqe04lqlmq", "title": "Flat Text Motion", "index": 9, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793241308943-d0607a36-3318-494a-9950-aa68782924bd.webp", "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 402.75, "y": 345.556}, "columns": 2},
    {"id": "cmvsxpyag02062ydqgl4u244b", "title": "City Beat", "index": 10, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793241537871-d4859e38-86ed-4828-9a6a-6100cd8e1f49.webp", "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 805.5, "y": 345.556}, "columns": 2},
    {"id": "cmvsxpcvh02052ydq0hkruy21", "title": "Flat Kinetic Type", "index": 11, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793241509989-4e290c18-f4b1-4b10-af9f-0732f13c249b.webp", "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 1208.25, "y": 345.556}, "columns": 2},
    {"id": "cmwj3fp3a0a1i9g58q5jypcvz", "title": "Golden Hour Talk", "index": 12, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823273425-d6b9961b-3788-4d8b-9b14-9d69ef86e199.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823273425-73978bb7-1b59-436a-a672-2b7ef6f8fec4.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 579.102}, "columns": 1},
    {"id": "cmwj313fz09xq9g58sukk3tip", "title": "AI Transcript Review", "index": 13, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822592207-89ae6987-0c5c-4355-bc3e-2aa31d0e0dfe.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822592207-890271f2-57c1-4fd1-bd8f-0892430e501f.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 579.102}, "columns": 1},
    {"id": "cmwj305l809xe9g58nxbifefw", "title": "Documentary Evidence and Trust", "index": 14, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822548330-cd3cd302-a202-45b8-8f76-22cb9ed01862.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794822548329-6c045d22-57d5-447b-85af-29c7dfa8d5c3.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 402.75, "y": 579.102}, "columns": 1},
    {"id": "cmwj3g11b0a1p9g58iyy6k9rt", "title": "Forest Podcast Hooks", "index": 15, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823288909-3ae5e823-18c6-4eee-8e9c-dedee4851884.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823288909-388d19a3-fe28-4420-8835-85f4f5b62fe5.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 604.125, "y": 579.102}, "columns": 1},
    {"id": "cmwj3fe350a1e9g58m4fh1yn3", "title": "Lime Realty Pop", "index": 16, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823259165-91877e80-d73e-4099-8408-107b2350ec7f.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823259165-8060e802-f94a-46c5-b550-bf1e949b4371.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 805.5, "y": 579.102}, "columns": 1},
    {"id": "cmwj3ern10a189g58eys4llrz", "title": "Battle Map Clip", "index": 17, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823230097-64c3b338-4129-4c07-a3d0-25fbdfdebba7.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823230097-14f6e9a9-506a-4dc9-9001-5e2b7e235235.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1006.88, "y": 579.102}, "columns": 1},
    {"id": "cmwj3dgnv0a099g58ajky1hz1", "title": "Content Tips Collage", "index": 18, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823169213-f3824720-e8b1-4655-9e02-24b44229b1e2.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823169213-e0dbf5c2-4ac0-45c2-8323-63cd6c81a7dc.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 579.102}, "columns": 1},
    {"id": "cmwj3d5kk0a059g58y1bft7ii", "title": "Home Buying Tips", "index": 19, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823154834-f48f6a5b-fe9d-48ca-83f8-2d0eb78bd593.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823154833-d01ce2a1-74c9-42ef-87c6-2eeff7e66ae2.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 579.102}, "columns": 1},
    {"id": "cmvsxnkn701zl2ydq5k1rxg6z", "title": "Liquid Glass Motion", "index": 20, "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 0.0, "y": 924.658}, "columns": 2},
    {"id": "cmvsxqhby020d2ydqu2d5z63f", "title": "AI Motion Intro", "index": 21, "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 402.75, "y": 924.658}, "columns": 2},
    {"id": "cmvsxkfne01z72ydq390ebldq", "title": "Green Analytics Motion", "index": 22, "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 805.5, "y": 924.658}, "columns": 2},
    {"id": "cmwj3cupw09zx9g586apphydy", "title": "AI Debugging Workflow", "index": 23, "width": 1080, "height": 1920, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 924.658}, "columns": 1},
    {"id": "cmvswy8vu01tq2ydqsvw59dzg", "title": "Kinetic FX MV", "index": 24, "width": 1920, "height": 1080, "grid": {"width": 386.75, "height": 217.547, "x": 0.0, "y": 1158.2}, "columns": 2},
    {"id": "cmvswypf501tr2ydqbpvp89z2", "title": "Magazine Cover Reel", "index": 25, "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 402.75, "y": 1158.2}, "columns": 2},
    {"id": "cmvswzeue01ts2ydqn5xvopsk", "title": "Pet Racer Lyrics", "index": 26, "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 805.5, "y": 1158.2}, "columns": 2},
    {"id": "cmvsx04sd01tt2ydqbkbgki0f", "title": "Dynamic FX MV", "index": 27, "width": 1280, "height": 720, "grid": {"width": 386.75, "height": 217.547, "x": 1208.25, "y": 1270.21}, "columns": 2},
    {"id": "cmvsx0x5q01u12ydqykb3b7vf", "title": "Brand Anthem MV", "index": 28, "width": 2560, "height": 1600, "grid": {"width": 386.75, "height": 241.719, "x": 0.0, "y": 1391.75}, "columns": 2},
    {"id": "cmvsx1nko01u32ydq4s4lutuy", "title": "Bold Type Lookbook", "index": 29, "width": 3840, "height": 2160, "grid": {"width": 386.75, "height": 217.547, "x": 402.75, "y": 1391.75}, "columns": 2},
    {"id": "cmvsx3h3y01u52ydq97h4tmzk", "title": "Color Wheel Lookbook", "index": 33, "width": 2160, "height": 3840, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 924.658}, "columns": 1}
  ];
  sections.recast.gallery = [
    {"id": "cmwbus642007zqwgisghnmfsr", "title": "", "index": 0, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794385459234-06663a65-3332-4726-adee-090b9f98754c.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794385459233-b3e0127d-1134-4670-8039-cbe250435389.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 0.0}, "columns": 1},
    {"id": "recast-recvxqZu2pVeTH", "title": "", "index": 1, "poster": "https://videocdn.pollo.ai/showcase/recast/recvxqZu2pVeTH/cover-process/cover-first-frame.webp", "video": "https://videocdn.pollo.ai/showcase/recast/recvxqZu2pVeTH/cover-process/cover-video.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 0.0}, "columns": 1},
    {"id": "cmwefgzrf0abov3g3vcrrcaef", "title": "", "index": 2, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794541144268-f2c2f717-e4a2-4b55-bb1f-8d90bf650f05.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794541144268-419aeb89-9d33-4e7f-b0ce-048f34d5581e.mp4", "width": 1078, "height": 1922, "noDownload": true, "grid": {"width": 185.375, "height": 330.511, "x": 402.75, "y": 0.0}, "columns": 1},
    {"id": "cmwki64vl00aht4dxawrv5pg6", "title": "", "index": 3, "poster": "./assets/1794908437793-0b33c52e-d4e6-416a-ab06-9051d3a89013.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794909414539-e6afab10-e4ed-4d31-aa49-8864f438d503.mp4", "width": 1664, "height": 1248, "noDownload": true, "grid": {"width": 386.75, "height": 290.062, "x": 604.125, "y": 0.0}, "columns": 2},
    {"id": "cmwljlfqg009wzku4f1dqiqwj", "title": "", "index": 4, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794971304030-67215aa4-5911-4bb4-8636-092a5c9d71e0.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794971304030-7055f81c-35a3-421b-8bac-0733a182098f.mp4", "width": 1664, "height": 1248, "noDownload": true, "grid": {"width": 386.75, "height": 290.062, "x": 1006.88, "y": 0.0}, "columns": 2},
    {"id": "cmwyo67dn0067rbx76zk50isp", "title": "", "index": 5, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1795765073238-4e2cad89-284b-4a62-93e3-03f4d9eec5fb.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1795765073238-1c5c2c45-7956-474f-a89a-2898a119cb1e.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 0.0}, "columns": 1},
    {"id": "cmx78hlx501qu1dcbczfh6lmp", "title": "", "index": 6, "poster": "./assets/1796282926452-c73c8c8b-ac69-482a-b492-29e7c467c993.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1796282926450-a5ea86f8-0b0d-4d18-ad55-07da93bea34e.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 604.125, "y": 306.062}, "columns": 1},
    {"id": "cmx78itrc01r21dcbw69nmevz", "title": "", "index": 7, "poster": "./assets/1796282980346-c34d01cb-0a06-478e-bbe1-9a15dd2bc883.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1796282980346-0186a812-794c-406b-9ca4-4db6259e2d8b.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 805.5, "y": 306.062}, "columns": 1},
    {"id": "cmwbioyl602xpfgpn893u61tr", "title": "", "index": 8, "poster": "./assets/1794365146138-b5b7c338-7f3d-42fe-89de-686c71ea973a.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794365146138-f8e05ca7-8698-4799-9128-1f8e3db1cc71.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1006.88, "y": 306.062}, "columns": 1},
    {"id": "cmvt6bqk1013naxf6gxpkwkvb", "title": "", "index": 9, "poster": "./assets/1793255970838-0e8e6670-b359-4f9d-9a2a-b6ccf7e0aef0.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1793255970837-619fb210-c7ea-49ae-943c-0fb4769746be.mp4", "width": 1920, "height": 1080, "noDownload": true, "grid": {"width": 386.75, "height": 217.547, "x": 0.0, "y": 345.556}, "columns": 2},
    {"id": "cmx7dl3ak00n0u8huefajt0br", "title": "", "index": 10, "poster": "./assets/1796291494251-880a5fec-88de-4b1d-ac92-2e0046fe08ad.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1796291494249-f570a3a0-b966-4f14-aabc-4e9e756ebb8c.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1208.25, "y": 306.062}, "columns": 1},
    {"id": "cmwnejdq800253nled2kixaw6", "title": "", "index": 11, "poster": "./assets/1795083754112-eb5e7743-4e0d-41f0-bf5a-ee1463b07a85.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1795083754108-4cf19fff-cda9-4857-8c81-a395a0c0b578.mp4", "width": 1664, "height": 1248, "noDownload": true, "grid": {"width": 386.75, "height": 290.062, "x": 0.0, "y": 579.102}, "columns": 2},
    {"id": "cmw1g6k8q02jn8dx8adv0b3nr", "title": "", "index": 12, "poster": "./assets/1793756264443-736f8489-f79f-4c5e-951c-79eeca66cd7a.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1793756264438-e9ae1a78-4ab3-45d0-ba1e-e90690d2bb34.mp4", "width": 1080, "height": 1920, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 402.75, "y": 346.511}, "columns": 1},
    {"id": "cmwympycy00m1besw25ft37l4", "title": "", "index": 13, "poster": "./assets/1795762637117-dc8785ac-9664-48bb-9e7a-83db571066ac.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1795762637114-458c051a-3d8d-4d72-bdbd-b95d8b923ce9.mp4", "width": 720, "height": 1280, "noDownload": true, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 345.556}, "columns": 1},
    {"id": "cmwymwrxb00mlbeswfwgkpq4n", "title": "", "index": 14, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1795762956962-c64dc14a-f426-436e-9769-cc0bc6991def.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1795762956962-7ec3b0c1-4242-4279-bdce-5807720fded5.mp4", "width": 1280, "height": 720, "noDownload": true, "grid": {"width": 386.75, "height": 217.547, "x": 604.125, "y": 651.618}, "columns": 2},
    {"id": "cmwj0k4s609d59g58f68lu1uv", "title": "", "index": 15, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794818414350-68f314a7-a890-4a89-9ba5-f60dfb0a8f17.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794818414349-9ab2529a-8d6a-43d0-a985-a0f685702181.mp4", "width": 1664, "height": 1248, "noDownload": true, "grid": {"width": 386.75, "height": 290.062, "x": 1006.88, "y": 651.618}, "columns": 2},
    {"id": "cmwysg5lz00uwrbx7x0nasiea", "title": "", "index": 16, "poster": "./assets/1795772247037-642d4cec-11a9-4b6a-98c5-aa71467e0322.webp", "width": 736, "height": 1250, "grid": {"width": 185.375, "height": 314.835, "x": 402.75, "y": 692.066}, "columns": 1},
    {"id": "cmx2ydwco0054vimb1t6r8aqa", "title": "", "index": 17, "poster": "./assets/1796024090695-d15a494e-6597-448d-8430-4aa5522edd35.webp", "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 1409.62, "y": 691.111}, "columns": 1},
    {"id": "cmwymr12v00m3beswxt2cns5n", "title": "", "index": 18, "width": 720, "height": 1280, "grid": {"width": 185.375, "height": 329.556, "x": 0.0, "y": 885.165}, "columns": 1},
    {"id": "cmvyxubf902ol8sewol6cr21d", "title": "", "index": 19, "width": 1080, "height": 1920, "grid": {"width": 185.375, "height": 329.556, "x": 201.375, "y": 885.165}, "columns": 1}
  ];

  // Director public sample media. Keep the vendor video stream read-only.
  const director = [
    {
      "id": "last-shot",
      "title": "Last Shot",
      "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/ori/ad753fe9-2eb6-4ae9-9768-f0b98b3bab26-0-caa8a2bbbc90319b.mp4",
      "sourcePath": "/zh/director/cmtv48wu5027u2c4clps5u0yc?chapter=ch_aBfKpOfDzEDa",
      "duration": 99.65,
      "timecode": "01:39:39",
      "poster": "./assets/cmtwpt9y1000fk3g8wbyzz21x-0-55163880d59ad973.png",
      "noDownload": true,
      "compositionWidth": 1280,
      "compositionHeight": 720,
      "cover": "./assets/cmtwpt9y1000fk3g8wbyzz21x-0-c99334a25c9cdfc3.png",
      "assets": [
        {
          "id": "asset_16a438ed2776494f825e2e3caa",
          "kind": "image",
          "origin": "creation",
          "poster": "./assets/cmtwpt9y1000fk3g8wbyzz21x-0-c99334a25c9cdfc3.png",
          "src": "./assets/cmtwpt9y1000fk3g8wbyzz21x-0-c99334a25c9cdfc3.png",
          "title": "asset_16a438ed2776494f825e2e3caa"
        },
        {
          "id": "asset_e03bd285610147dca2e2fe1d02",
          "kind": "image",
          "origin": "creation",
          "poster": "./assets/cmtwpt9y1000ek3g8bh775wv8-0-91fd668eb7edab1a.png",
          "src": "./assets/cmtwpt9y1000ek3g8bh775wv8-0-91fd668eb7edab1a.png",
          "title": "asset_e03bd285610147dca2e2fe1d02"
        },
        {
          "id": "asset_b0596d8d872d40dfa440ea0e6e",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789116342025-407fa131-1185-4c98-9d8b-bb7226f7a221.webp",
          "src": "./assets/1789116342025-407fa131-1185-4c98-9d8b-bb7226f7a221.webp",
          "title": "covershot.png"
        },
        {
          "id": "asset_7279c2760eba41ef8a5ee67d41",
          "kind": "video",
          "origin": "export",
          "poster": "./assets/1789114774845-852d9745-e512-495d-b013-a6ee028ef39f.png",
          "src": "./assets/1789114774845-852d9745-e512-495d-b013-a6ee028ef39f.png",
          "title": "Last Shot EP1 v01"
        },
        {
          "id": "asset_e10943b356ce4cccb46aaa4d55",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtwndnqh0065pyko21s3ln0m-0-18645a38f230182d.jpg",
          "src": "./assets/cmtwndnqh0065pyko21s3ln0m-0-18645a38f230182d.jpg",
          "title": "asset_e10943b356ce4cccb46aaa4d55"
        },
        {
          "id": "asset_5de9aea97efa41b2b6da5757a4",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtwl1xjz0003gk3tg9heaugl-0-838c89b8653b3ce2.jpg",
          "src": "./assets/cmtwl1xjz0003gk3tg9heaugl-0-838c89b8653b3ce2.jpg",
          "title": "asset_5de9aea97efa41b2b6da5757a4"
        },
        {
          "id": "asset_38d6845ab69e49e691c3df8743",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtwecgo6028i10ni7at2dm5r-0-0f2db8dac683eafc.jpg",
          "src": "./assets/cmtwecgo6028i10ni7at2dm5r-0-0f2db8dac683eafc.jpg",
          "title": "asset_38d6845ab69e49e691c3df8743"
        },
        {
          "id": "asset_6ab51d5b0c1648bf8fc39d0a89",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789097175124-cb85c92d-b0e6-4783-9edc-4855f033edec.webp",
          "src": "./assets/1789097175124-cb85c92d-b0e6-4783-9edc-4855f033edec.webp",
          "title": "05-end.png"
        },
        {
          "id": "asset_888e182c820546149928a9e2c5",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtwdm01m026opypd8uzfkjpo-0-baca52f2a3b2101b.jpg",
          "src": "./assets/cmtwdm01m026opypd8uzfkjpo-0-baca52f2a3b2101b.jpg",
          "title": "asset_888e182c820546149928a9e2c5"
        },
        {
          "id": "asset_1bd51810612d46c8814a620011",
          "kind": "video",
          "origin": "upload",
          "poster": "./assets/frame-0s.jpg",
          "src": "./assets/frame-0s.jpg",
          "title": "approved-goal-ending-refer.mp4"
        },
        {
          "id": "asset_a7cc58552bbc44fc849c361d13",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtwcf2s7023c12ndgpasemmq-0-b50d1cdf09ce570a.jpg",
          "src": "./assets/cmtwcf2s7023c12ndgpasemmq-0-b50d1cdf09ce570a.jpg",
          "title": "asset_a7cc58552bbc44fc849c361d13"
        },
        {
          "id": "asset_835b8cedee0b46ce94a9341140",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789093307469-1403eb63-f644-4db6-b179-bc029cd3c671.webp",
          "src": "./assets/1789093307469-1403eb63-f644-4db6-b179-bc029cd3c671.webp",
          "title": "04-end.png"
        },
        {
          "id": "asset_55776f82ce394535a64d1edfcd",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtw96l1901x110niz8jytqc7-0-7550c0a36d2f36e3.jpg",
          "src": "./assets/cmtw96l1901x110niz8jytqc7-0-7550c0a36d2f36e3.jpg",
          "title": "asset_55776f82ce394535a64d1edfcd"
        },
        {
          "id": "asset_1eb183b39b874ca2af638275e0",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtw890x901vkqmtses437x31-0-ca6400c69292e890.jpg",
          "src": "./assets/cmtw890x901vkqmtses437x31-0-ca6400c69292e890.jpg",
          "title": "asset_1eb183b39b874ca2af638275e0"
        },
        {
          "id": "asset_5bd9ce78766c4d7aae7a1f3349",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvljyeq00jm12ndujttqx15-0-c36dd4dcec06d7c3.jpg",
          "src": "./assets/cmtvljyeq00jm12ndujttqx15-0-c36dd4dcec06d7c3.jpg",
          "title": "asset_5bd9ce78766c4d7aae7a1f3349"
        },
        {
          "id": "asset_65f6b8f64a444672b7e5bb37f0",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789048844405-73abc886-e093-43e3-a925-6a81c10a12a6.webp",
          "src": "./assets/1789048844405-73abc886-e093-43e3-a925-6a81c10a12a6.webp",
          "title": "scoreboard-2-3.png"
        },
        {
          "id": "asset_68f7d510a15c42c888a8715fc6",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvl11rl00hb12ndnr1x0pcu-0-752a81d629128ba4.jpg",
          "src": "./assets/cmtvl11rl00hb12ndnr1x0pcu-0-752a81d629128ba4.jpg",
          "title": "asset_68f7d510a15c42c888a8715fc6"
        },
        {
          "id": "asset_ddcae22de8564a619c2cde37e2",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvkhfbf00hz10nivxu1km48-0-d4b0300884ab8eda.jpg",
          "src": "./assets/cmtvkhfbf00hz10nivxu1km48-0-d4b0300884ab8eda.jpg",
          "title": "asset_ddcae22de8564a619c2cde37e2"
        },
        {
          "id": "asset_265464b78c4d4d9fb06bb1dc39",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvjakno00b412nd5lgu0el2-0-a771865c08521a02.jpg",
          "src": "./assets/cmtvjakno00b412nd5lgu0el2-0-a771865c08521a02.jpg",
          "title": "asset_265464b78c4d4d9fb06bb1dc39"
        },
        {
          "id": "asset_f16f017b3ad846838d8ab484f1",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvicnte007e10nijly3b9tx-0-1b4f30e8dd829b37.jpg",
          "src": "./assets/cmtvicnte007e10nijly3b9tx-0-1b4f30e8dd829b37.jpg",
          "title": "asset_f16f017b3ad846838d8ab484f1"
        },
        {
          "id": "asset_e7d0104fd01144658af50e51f3",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789043254608-0eee8bdb-6af0-4672-9829-ad5d2d9cf2f6.webp",
          "src": "./assets/1789043254608-0eee8bdb-6af0-4672-9829-ad5d2d9cf2f6.webp",
          "title": "01-end.png"
        },
        {
          "id": "asset_c18279a14e424824b5fa027adc",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmtvhaiug001cqmtsm09hp7ns-0-3c12c1c9141216ed.jpg",
          "src": "./assets/cmtvhaiug001cqmtsm09hp7ns-0-3c12c1c9141216ed.jpg",
          "title": "asset_c18279a14e424824b5fa027adc"
        },
        {
          "id": "asset_23deae6833574f28b6f101a083",
          "kind": "image",
          "origin": "creation",
          "poster": "./assets/cmtvgk4vp00ksi8kx7fx6v4n4-0-c799dd3407b8a191.png",
          "src": "./assets/cmtvgk4vp00ksi8kx7fx6v4n4-0-c799dd3407b8a191.png",
          "title": "asset_23deae6833574f28b6f101a083"
        },
        {
          "id": "asset_922035c08a4a462eb5231394e9",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kri8kxhaftfz7s-0-fff3a780dd5a25d7.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kri8kxhaftfz7s-0-fff3a780dd5a25d7.png",
          "title": "asset_922035c08a4a462eb5231394e9"
        },
        {
          "id": "asset_3c1281a507464eb9acfa053b7b",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kqi8kx8l4vr7a9-0-2ea4c43da1a0a418.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kqi8kx8l4vr7a9-0-2ea4c43da1a0a418.png",
          "title": "asset_3c1281a507464eb9acfa053b7b"
        },
        {
          "id": "asset_bc94b0ad314f45cba368447c58",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kpi8kx9q4qmn4c-0-17c671bed960894a.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgk4vp00kpi8kx9q4qmn4c-0-17c671bed960894a.png",
          "title": "asset_bc94b0ad314f45cba368447c58"
        },
        {
          "id": "asset_69cfbcb881354fd1845d7f7393",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k9i8kxm9zbd1fn-0-8f1c0ebf010aa56f.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k9i8kxm9zbd1fn-0-8f1c0ebf010aa56f.png",
          "title": "asset_69cfbcb881354fd1845d7f7393"
        },
        {
          "id": "asset_0a4e451be75d4ca0ba661b6175",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k8i8kxpo4py079-0-40d68a24e3c5e739.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k8i8kxpo4py079-0-40d68a24e3c5e739.png",
          "title": "asset_0a4e451be75d4ca0ba661b6175"
        },
        {
          "id": "asset_e10e746716c54cbaa4d55b0603",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k7i8kxk1tztwap-0-6bf69940cfc433f9.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k7i8kxk1tztwap-0-6bf69940cfc433f9.png",
          "title": "asset_e10e746716c54cbaa4d55b0603"
        },
        {
          "id": "asset_60785c1c054447be86ef1d7e8a",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k6i8kxib83rgc8-0-57b5ce24e0bddb80.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvgjkyq00k6i8kxib83rgc8-0-57b5ce24e0bddb80.png",
          "title": "asset_60785c1c054447be86ef1d7e8a"
        },
        {
          "id": "asset_21d7ffa7788f4e1082b16d8708",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00icw6yftlcjp576-0-6b90ce0661be66a6.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00icw6yftlcjp576-0-6b90ce0661be66a6.png",
          "title": "asset_21d7ffa7788f4e1082b16d8708"
        },
        {
          "id": "asset_60fed4433160429e8e5f8188b1",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00ibw6yf8u9uex7y-0-b924cd752f6d2555.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00ibw6yf8u9uex7y-0-b924cd752f6d2555.png",
          "title": "asset_60fed4433160429e8e5f8188b1"
        },
        {
          "id": "asset_85327a5e60a24ae79b030bf9a7",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00iaw6yfpvu0z0hb-0-38fbf592a3434022.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00iaw6yfpvu0z0hb-0-38fbf592a3434022.png",
          "title": "asset_85327a5e60a24ae79b030bf9a7"
        },
        {
          "id": "asset_a9efc77492e3487fb74a05d865",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00i9w6yfianuenrj-0-6b93b30214fc5660.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvg0vtm00i9w6yfianuenrj-0-6b93b30214fc5660.png",
          "title": "asset_a9efc77492e3487fb74a05d865"
        },
        {
          "id": "asset_258b6f55d2c144f09118e10e1e",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hhw6yfguomd89g-0-cfb49cd0c54ff6d9.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hhw6yfguomd89g-0-cfb49cd0c54ff6d9.png",
          "title": "asset_258b6f55d2c144f09118e10e1e"
        },
        {
          "id": "asset_f6b2d529e39a42bc8a20896447",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hgw6yfq98sp02d-0-e80966e81f14a4b5.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hgw6yfq98sp02d-0-e80966e81f14a4b5.png",
          "title": "asset_f6b2d529e39a42bc8a20896447"
        },
        {
          "id": "asset_bc22e0f1e0bb4b3ba5937d88da",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hfw6yf5fh72slp-0-7de0ce2ba9fb5238.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hfw6yf5fh72slp-0-7de0ce2ba9fb5238.png",
          "title": "asset_bc22e0f1e0bb4b3ba5937d88da"
        },
        {
          "id": "asset_85ce372bd05242ffadea06a44a",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hew6yf81x2tuae-0-c8c790e8dc391364.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfw59x00hew6yf81x2tuae-0-c8c790e8dc391364.png",
          "title": "asset_85ce372bd05242ffadea06a44a"
        },
        {
          "id": "asset_84865ef1474e44978149a23bc8",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g9qu9qt8qd6c9c-0-04d2b70dd9646323.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g9qu9qt8qd6c9c-0-04d2b70dd9646323.png",
          "title": "asset_84865ef1474e44978149a23bc8"
        },
        {
          "id": "asset_aaac263b988b4733b8e72d8171",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g8qu9qu0wvw6mj-0-4bb9243a3204fcbe.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g8qu9qu0wvw6mj-0-4bb9243a3204fcbe.png",
          "title": "asset_aaac263b988b4733b8e72d8171"
        },
        {
          "id": "asset_642d562df8524eb1ac266a35ae",
          "kind": "image",
          "origin": "creation",
          "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g7qu9q4qt67jg2-0-8167917b178f9888.png",
          "src": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmiheh1820783vlzattb1xkwo/thumb/cmtvfuggx00g7qu9q4qt67jg2-0-8167917b178f9888.png",
          "title": "asset_642d562df8524eb1ac266a35ae"
        }
      ],
      "clips": [
        {
          "offsetPx": 232.0027867658802,
          "widthPx": 14.254977759948288,
          "id": "caption-clip-mtwokpfm-6",
          "track": "subtitles",
          "text": "Noah, you're up!",
          "startSeconds": 36.5,
          "durationSeconds": 2.4
        },
        {
          "offsetPx": 586.0453956113467,
          "widthPx": 10.864982702182001,
          "id": "caption-clip-mtwokpfm-8",
          "track": "subtitles",
          "text": "You start overtime.",
          "startSeconds": 92.2,
          "durationSeconds": 1.867
        },
        {
          "offsetPx": 0.0,
          "widthPx": 8.430939766369418,
          "id": "video_7611aa69-1c52-4da7-93ab-95e517d46923",
          "track": "video",
          "startSeconds": 0.0,
          "durationSeconds": 1.484
        },
        {
          "offsetPx": 9.430939766369418,
          "widthPx": 22.51809071325361,
          "id": "clip_9be85fc6-811b-42c4-9e6c-c8242cda601b",
          "track": "video",
          "startSeconds": 1.484,
          "durationSeconds": 3.7
        },
        {
          "offsetPx": 32.949030479623026,
          "widthPx": 50.754101110807895,
          "id": "clip_e3577c65-9005-4345-910e-1c1f0f18a36f",
          "track": "video",
          "startSeconds": 5.184,
          "durationSeconds": 8.142
        },
        {
          "offsetPx": 84.70313159043091,
          "widthPx": 68.5834887894294,
          "id": "video_73faeb24-9fb4-465b-a2ea-1c11ad2b06a5",
          "track": "video",
          "startSeconds": 13.326,
          "durationSeconds": 10.947
        },
        {
          "offsetPx": 154.28662037986032,
          "widthPx": 151.81673971028198,
          "id": "video_cd742de7-d7a6-4088-8966-f01e7bc805b7",
          "track": "video",
          "thumbnails": [
            "./assets/cmtw96l1901x110niz8jytqc7-0-7550c0a36d2f36e3.jpg"
          ],
          "startSeconds": 24.273,
          "durationSeconds": 24.042
        },
        {
          "offsetPx": 307.1033600901423,
          "widthPx": 83.381346903307,
          "id": "clip_2293ecd0-c670-47ce-a075-5442c465344d",
          "track": "video",
          "thumbnails": [
            "./assets/cmtwdm01m026opypd8uzfkjpo-0-baca52f2a3b2101b.jpg"
          ],
          "startSeconds": 48.315,
          "durationSeconds": 13.275
        },
        {
          "offsetPx": 391.48470699344927,
          "widthPx": 82.07182889056284,
          "id": "video_441c25d4-bc95-4dae-8ccd-9ad643de1be9",
          "track": "video",
          "startSeconds": 61.591,
          "durationSeconds": 13.069
        },
        {
          "offsetPx": 474.55653588401213,
          "widthPx": 29.271596492397382,
          "id": "clip_e87a68ee-e749-4e08-8600-4af459619bb8",
          "track": "video",
          "startSeconds": 74.66,
          "durationSeconds": 4.763
        },
        {
          "offsetPx": 504.8281323764095,
          "widthPx": 125.97186762359041,
          "id": "clip_9136a510-3bda-41aa-882e-d0597a7a48ba",
          "track": "video",
          "thumbnails": [
            "./assets/cmtwndnqh0065pyko21s3ln0m-0-18645a38f230182d.jpg"
          ],
          "startSeconds": 79.423,
          "durationSeconds": 19.976
        }
      ],
      "pixelsPerSecond": 6.356233333333334
    },
    {
      "id": "pet-sofa",
      "title": "Pet Sofa",
      "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmc8jcngp057iiw4hfxm2ke9x/ori/2c626acc-0425-415b-b506-59ad8624379f-0-98bc7ee9b1d8ba4a.mp4",
      "sourcePath": "/zh/director/cmueya52v2vt69m6lt85062m6?chapter=ch_MWcyeNTdY1JS",
      "duration": 78.75,
      "timecode": "01:18:75",
      "poster": "./assets/1789463720917-703ca8a2-7b1b-44f3-a0aa-e821c1efc4c9.png",
      "noDownload": true,
      "compositionWidth": 1280,
      "compositionHeight": 720,
      "cover": "./assets/1789463720917-703ca8a2-7b1b-44f3-a0aa-e821c1efc4c9.png",
      "assets": [
        {
          "id": "asset_2d244fc1d33c43be8713670bef",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmv592rwf0vqcjj9p7aau4z70-0-f30500ce9d2bf1b6.jpg",
          "src": "./assets/cmv592rwf0vqcjj9p7aau4z70-0-f30500ce9d2bf1b6.jpg",
          "title": "asset_2d244fc1d33c43be8713670bef"
        },
        {
          "id": "asset_ccdbd73d74304c19901a47cd96",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmv5908ja0v4h11el6j1zcehq-0-06b569238f4e287a.jpg",
          "src": "./assets/cmv5908ja0v4h11el6j1zcehq-0-06b569238f4e287a.jpg",
          "title": "asset_ccdbd73d74304c19901a47cd96"
        },
        {
          "id": "asset_54f85f56d6e34a4397b3f8cfa2",
          "kind": "video",
          "origin": "export",
          "poster": "./assets/1789463720917-703ca8a2-7b1b-44f3-a0aa-e821c1efc4c9.png",
          "src": "./assets/1789463720917-703ca8a2-7b1b-44f3-a0aa-e821c1efc4c9.png",
          "title": "Pet Sofa"
        },
        {
          "id": "asset_5feaf663c60d4b67963ac853fa",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2clfze08whxdrjctyocb2y-0-da935fedf0179d75.jpg",
          "src": "./assets/cmu2clfze08whxdrjctyocb2y-0-da935fedf0179d75.jpg",
          "title": "asset_5feaf663c60d4b67963ac853fa"
        },
        {
          "id": "asset_4400601de09d49459c2b66cb88",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2clfze08wgxdrjkd7ilqjx-0-8258ef905104d8fa.jpg",
          "src": "./assets/cmu2clfze08wgxdrjkd7ilqjx-0-8258ef905104d8fa.jpg",
          "title": "asset_4400601de09d49459c2b66cb88"
        },
        {
          "id": "asset_617c091c10c84be0bd1462aef2",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2br3hd06bleuaobuigi7ji-0-465f77dfd8cea0b6.jpg",
          "src": "./assets/cmu2br3hd06bleuaobuigi7ji-0-465f77dfd8cea0b6.jpg",
          "title": "asset_617c091c10c84be0bd1462aef2"
        },
        {
          "id": "asset_f280ecf083a84f2cbdbc9b55f2",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2br3hd06bkeuaolwceme83-0-820c3ea87389e91b.jpg",
          "src": "./assets/cmu2br3hd06bkeuaolwceme83-0-820c3ea87389e91b.jpg",
          "title": "asset_f280ecf083a84f2cbdbc9b55f2"
        },
        {
          "id": "asset_3fe9abb24fe1483ba344676349",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2b10dh04lxaz030dloaova-0-e90ffe298b4f12d6.jpg",
          "src": "./assets/cmu2b10dh04lxaz030dloaova-0-e90ffe298b4f12d6.jpg",
          "title": "asset_3fe9abb24fe1483ba344676349"
        },
        {
          "id": "asset_f0ce99728a164e2285b44fd26c",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2b10dh04lwaz03vzok5bad-0-3224b24473830fa0.jpg",
          "src": "./assets/cmu2b10dh04lwaz03vzok5bad-0-3224b24473830fa0.jpg",
          "title": "asset_f0ce99728a164e2285b44fd26c"
        },
        {
          "id": "asset_f3a061ecfe9d43d588dd4f606b",
          "kind": "image",
          "origin": "upload",
          "poster": "./assets/1789454523111-ace95f73-2129-4751-8998-d2ac00fe1bc9.webp",
          "src": "./assets/1789454523111-ace95f73-2129-4751-8998-d2ac00fe1bc9.webp",
          "title": "Snipaste_2026-09-15_14-35-.png"
        },
        {
          "id": "asset_1cbe747eff7b49649088be86f9",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2a53d802hb4tw14v039dfz-0-62f91fab23784e4e.jpg",
          "src": "./assets/cmu2a53d802hb4tw14v039dfz-0-62f91fab23784e4e.jpg",
          "title": "asset_1cbe747eff7b49649088be86f9"
        },
        {
          "id": "asset_f49a0946ab3b4003ac63bc7266",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu2a53d802ha4tw1uuuo13p3-0-63966e7cd6e392bd.jpg",
          "src": "./assets/cmu2a53d802ha4tw1uuuo13p3-0-63966e7cd6e392bd.jpg",
          "title": "asset_f49a0946ab3b4003ac63bc7266"
        },
        {
          "id": "asset_e1038b7abb3046c2a4a805a7d2",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu29uqmv01jg12mfghm83upx-0-5d1e7bb741682ea2.jpg",
          "src": "./assets/cmu29uqmv01jg12mfghm83upx-0-5d1e7bb741682ea2.jpg",
          "title": "asset_e1038b7abb3046c2a4a805a7d2"
        },
        {
          "id": "asset_2b08babe7e184166abbadb5a13",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu29uqmv01jf12mfwi3fljjt-0-341cbd990d1ba1fa.jpg",
          "src": "./assets/cmu29uqmv01jf12mfwi3fljjt-0-341cbd990d1ba1fa.jpg",
          "title": "asset_2b08babe7e184166abbadb5a13"
        },
        {
          "id": "asset_8adcfa70e8384ef2835e686f93",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu28sagq0f77nl7wx3qhzivr-0-565d2685d39c493e.jpg",
          "src": "./assets/cmu28sagq0f77nl7wx3qhzivr-0-565d2685d39c493e.jpg",
          "title": "asset_8adcfa70e8384ef2835e686f93"
        },
        {
          "id": "asset_dc4a50f272054377b0c3b7a82b",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu28sagq0f76nl7wbol5cevt-0-4c58dcbe7ebe69c9.jpg",
          "src": "./assets/cmu28sagq0f76nl7wbol5cevt-0-4c58dcbe7ebe69c9.jpg",
          "title": "asset_dc4a50f272054377b0c3b7a82b"
        },
        {
          "id": "asset_e8af4775eb094e95989d4c7315",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu26lnsy09f67kpqn3eub1o5-0-b5d597ae7991ac30.jpg",
          "src": "./assets/cmu26lnsy09f67kpqn3eub1o5-0-b5d597ae7991ac30.jpg",
          "title": "asset_e8af4775eb094e95989d4c7315"
        },
        {
          "id": "asset_8e2ea395f59349ddae7cb6f8cf",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu26lnsy09f57kpqsuulwy1r-0-e034e02e1ac03f86.jpg",
          "src": "./assets/cmu26lnsy09f57kpqsuulwy1r-0-e034e02e1ac03f86.jpg",
          "title": "asset_8e2ea395f59349ddae7cb6f8cf"
        },
        {
          "id": "asset_ade0450551944c9fbd669ef85c",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu23jtpv01xa20fsgpz2i37o-0-ffa386edc7d8541d.jpg",
          "src": "./assets/cmu23jtpv01xa20fsgpz2i37o-0-ffa386edc7d8541d.jpg",
          "title": "asset_ade0450551944c9fbd669ef85c"
        },
        {
          "id": "asset_fb24fcc8672c488495396b92d5",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu23jtpv01x920fsu8y0cj89-0-5276895569711ed4.jpg",
          "src": "./assets/cmu23jtpv01x920fsu8y0cj89-0-5276895569711ed4.jpg",
          "title": "asset_fb24fcc8672c488495396b92d5"
        },
        {
          "id": "asset_ae582f6cc8d340c9a0365b5da6",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu230rta00jnt00fwukt7ws7-0-591dedaa24ad7f04.jpg",
          "src": "./assets/cmu230rta00jnt00fwukt7ws7-0-591dedaa24ad7f04.jpg",
          "title": "asset_ae582f6cc8d340c9a0365b5da6"
        },
        {
          "id": "asset_23b1e6f491d74d228ac3df269b",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu230rta00jmt00fuecgx838-0-81c9aef66e447ce4.jpg",
          "src": "./assets/cmu230rta00jmt00fuecgx838-0-81c9aef66e447ce4.jpg",
          "title": "asset_23b1e6f491d74d228ac3df269b"
        },
        {
          "id": "asset_f841551209254d50a12495cce8",
          "kind": "video",
          "origin": "creation",
          "poster": "./assets/cmu22n15n05qtcyvtpqmt1we7-0-908498aeb33f9f8d.jpg",
          "src": "./assets/cmu22n15n05qtcyvtpqmt1we7-0-908498aeb33f9f8d.jpg",
          "title": "asset_f841551209254d50a12495cce8"
        }
      ],
      "clips": [
        {
          "offsetPx": 756.0892899468391,
          "widthPx": 71.60026919039719,
          "id": "caption-clip-mu2dbw1j-4",
          "track": "subtitles",
          "text": "Oh, my God. Stop！What are you doing? Stop immediately.",
          "startSeconds": 38.533,
          "durationSeconds": 3.7
        },
        {
          "offsetPx": 1235.5126891951377,
          "widthPx": 41.513671147529884,
          "id": "caption-clip-mu2dbw1j-8",
          "track": "subtitles",
          "text": "All right Ceasefire。",
          "startSeconds": 62.967,
          "durationSeconds": 2.167
        },
        {
          "offsetPx": 0.0,
          "widthPx": 97.10847187891511,
          "id": "video_b2c2280c-0568-4181-bce2-9af982f33f4a",
          "track": "video",
          "thumbnails": [
            "./assets/cmu12ld2x00xmmn0y755p4juy-0-fb507597fb9d9c80.jpg"
          ],
          "startSeconds": 0.0,
          "durationSeconds": 5.0
        },
        {
          "offsetPx": 98.10847187891511,
          "widthPx": 159.49524036141773,
          "id": "clip_727820f3-764f-4f6d-8743-12e0862a06c5",
          "track": "video",
          "thumbnails": [
            "./assets/cmu12ld2x00xmmn0y755p4juy-0-fb507597fb9d9c80.jpg"
          ],
          "startSeconds": 5.0,
          "durationSeconds": 8.179
        },
        {
          "offsetPx": 258.60371224033287,
          "widthPx": 135.44640119209868,
          "id": "clip_36f2b4c6-bf34-4d17-8c73-e28b350be2fd",
          "track": "video",
          "thumbnails": [
            "./assets/cmu12ld2x00xmmn0y755p4juy-0-fb507597fb9d9c80.jpg"
          ],
          "startSeconds": 13.179,
          "durationSeconds": 6.954
        },
        {
          "offsetPx": 395.0501134324315,
          "widthPx": 237.7306149053601,
          "id": "video_ea557177-bde2-4662-a264-ef389bb4b5e6",
          "track": "video",
          "thumbnails": [
            "./assets/cmu29uqmv01jg12mfghm83upx-0-5d1e7bb741682ea2.jpg"
          ],
          "startSeconds": 20.133,
          "durationSeconds": 12.167
        },
        {
          "offsetPx": 633.7807283377916,
          "widthPx": 203.06562150814344,
          "id": "clip_b43b8ec4-7b8f-4d9a-bf5b-3c9f9548f8bf",
          "track": "video",
          "thumbnails": [
            "./assets/cmu26lnsy09f67kpqn3eub1o5-0-b5d597ae7991ac30.jpg"
          ],
          "startSeconds": 32.3,
          "durationSeconds": 10.4
        },
        {
          "offsetPx": 837.846349845935,
          "widthPx": 142.23836894321607,
          "id": "video_f4d69c05-32c5-42e7-9fa1-20b99cab8fc2",
          "track": "video",
          "thumbnails": [
            "./assets/cmu2clfze08whxdrjctyocb2y-0-da935fedf0179d75.jpg"
          ],
          "startSeconds": 42.7,
          "durationSeconds": 7.3
        },
        {
          "offsetPx": 981.0847187891511,
          "widthPx": 463.38010022686484,
          "id": "clip_b81c5628-a837-4e27-bbd4-9d5ee26ca003",
          "track": "video",
          "thumbnails": [
            "./assets/cmu2b10dh04lxaz030dloaova-0-e90ffe298b4f12d6.jpg"
          ],
          "startSeconds": 50.0,
          "durationSeconds": 23.667
        },
        {
          "offsetPx": 1445.464819016016,
          "widthPx": 98.83518098398402,
          "id": "video_eb8c505f-911a-4aad-8351-ad10f43a4549",
          "track": "video",
          "thumbnails": [
            "./assets/cmv5908ja0v4h11el6j1zcehq-0-06b569238f4e287a.jpg"
          ],
          "startSeconds": 73.667,
          "durationSeconds": 5.088
        }
      ],
      "pixelsPerSecond": 19.621699999999997,
      "frame": "./assets/cmu12ld2x00xmmn0y755p4juy-0-fb507597fb9d9c80.jpg",
      "frameKind": "first-clip-thumbnail"
    }
  ];

  return { hero, skills, templates, sections, director };
})();
