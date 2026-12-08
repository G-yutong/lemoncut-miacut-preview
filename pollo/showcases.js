"use strict";

window.polloShowcases = (() => {
  const names = { motion: "LemonCut 动效", recast: "LemonCut 换角" };
  const motionTabs = ["全部", "动态设计", "趋势效应", "产品发布", "解释器"];
  const motionOrder = ["Pop-Art Fashion", "Clear Path", "Dynamic FX MV", "Parchment Science", "Cyber Scan Reveal", "Speedrun Music", "Studio Flash Lookbook", "Retro Pixel Explainer", "Golden Reel", "Forest Podcast Hooks", "Golden Hour Talk", "Lime Realty Pop", "Paper Story", "Battle Map Clip", "Podcast Interview Clip", "Creator Interview Clip", "Dating Podcast Clip", "Content Tips Collage", "Home Buying Tips"];
  const resolution = ["480p", "720p", "1080p"];
  const aspectRatios = ["自动", "21:9", "16:9", "9:16", "1:1", "3:4", "4:3"];
  const recastHero = "https://pollo.ai/cms/recast_hero_1_train_scene_cover_c8e2163df4.webp";
  const productHero = {
    motion: {
      poster: "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793238182667-ded792fb-7e71-43a1-a647-ca1d93ce3b53.webp",
      video: "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793238182667-6610a687-e0e3-4e07-be53-5ea3c2b402a6.mp4"
    },
    recast: {
      poster: "https://videocdn.pollo.ai/web-cdn/pollo/production/yrwlcG5R93ato8jSLLzV9aZdMXuQGLwX/cover-process/1792745004731-6296d1a6-26ff-46f7-82c5-0cf638e4a9b4.webp",
      video: "https://videocdn.pollo.ai/web-cdn/pollo/production/yrwlcG5R93ato8jSLLzV9aZdMXuQGLwX/cover-process/1792745004727-45beedb1-a716-4f6e-bca7-b7721c641b50.mp4"
    }
  };
  const media = () => window.polloMedia || {};
  const integer = value => Number.parseInt(value, 10) || 0;
  const html = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
  const icons = {
    add: '<path d="M12 5v14M5 12h14"/>', down: '<path d="m6 9 6 6 6-6"/>', close: '<path d="m6 6 12 12m0-12L6 18"/>', play: '<path d="m9 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    spark: '<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z"/><path d="M4 4v4M2 6h4"/>',
    video: '<rect x="3" y="5" width="13" height="14" rx="4"/><path d="m16 9 5-3v12l-5-3"/>',
    image: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m3 16 5-4 4 4 3-3 6 5"/><circle cx="9" cy="8" r="1"/>',
    arrow: '<path d="M7 16c2-6 5-8 11-8m-5-5 5 5-5 5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    gear: '<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
    ratio: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h3m-3 0v3m10 1h-3m3 0v-3"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    crown: '<path d="m3 7 4 4 5-7 5 7 4-4-2 12H5Z" fill="currentColor" stroke="none"/>',
    coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12a7 3 0 0 0 14 0V6M5 11a7 3 0 0 0 14 0M5 15a7 3 0 0 0 14 0"/>',
    claude: '<path d="M12 1v22M1 12h22M4 4l16 16M4 20 20 4M8 2l8 20M2 8l20 8M2 16l20-8M8 22l8-20"/>'
  };
  const icon = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
  const button = (label, command, attributes = "", className = "") => `<button type="button" class="${className}" data-show="${command}" ${attributes}>${label}</button>`;
  const rows = {
    motion: [
      {"id": "cmvsx4h3k01uc2ydqx9bnm2el", "index": 0, "category": "趋势效应", "width": 3840, "height": 2160, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240518683-93a5b88f-2c37-4426-92f4-9ca36cd4c53b.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240518683-e9910e0d-85eb-4aed-a0db-947616cddbd6.mp4", "title": "Pop-Art Fashion", "prompt": "Analyze the reference video frame by frame, then recreate its visual style, pacing, transitions, shot composition, and trending effects using the visual material from @image1. Preserve the identity and key visual characteristics of @image1 while adapting it to match the structure, timing, and animation style of the reference video.", "ratio": "16:9", "duration": 13, "references": [{"name": "image1", "type": "image"}, {"name": "video1", "type": "video"}]},
      {"id": "cmvswdi5601p12ydq7ets2a1f", "index": 1, "category": "产品发布", "width": 1920, "height": 1080, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793239282281-3c324c0c-ed8d-4632-9d6c-399865aeef35.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793239282281-0202b110-0cb1-422b-8cd1-c9dd59414312.mp4", "title": "Clear Path"},
      {"id": "cmvsx04sd01tt2ydqbkbgki0f", "index": 2, "category": "趋势效应", "width": 1280, "height": 720, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240328600-c4ac69a8-db6a-45b8-9634-769b93849598.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240328600-1e014976-e3d4-4a99-8e06-056b7a1e8fec.mp4", "title": "Dynamic FX MV"},
      {"id": "cmvuukeqt00bf6sm0m9emg6bf", "index": 3, "category": "解释器", "width": 1280, "height": 720, "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357188541-03855a5f-4d17-468c-86ec-702b20c7a71d.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357188541-daeb9ea7-64e7-44e3-be8d-2be25b282edf.mp4", "title": "Parchment Science"},
      {"id": "cmvsx2tzo01u42ydq8aktai76", "index": 4, "category": "趋势效应", "width": 3840, "height": 2160, "title": "Cyber Scan Reveal", "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240433715-e39792da-53b0-46f8-8f97-0ddbae26f0fb.webp"},
      {"id": "cmvsxihdi01yr2ydqdwuanx0z", "index": 5, "category": "解释器", "width": 1920, "height": 1080, "title": "Speedrun Music", "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793241192837-61e9f5ea-2144-494d-ab95-741e6ba3d6ac.webp"},
      {"id": "cmvsx5bat01ud2ydqhb6rkugt", "index": 6, "category": "趋势效应", "width": 3840, "height": 2160, "title": "Studio Flash Lookbook", "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240564260-cada66c3-8e13-4e09-865c-341dd014f3fb.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793240564260-beadaa96-d1a5-45b3-81df-e2690023b68a.mp4"},
      {"id": "cmvuukxvc00bj6sm0yukkplk9", "index": 7, "category": "解释器", "width": 1280, "height": 720, "title": "Retro Pixel Explainer", "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357213328-31852b4b-585e-4bf5-a1be-4df42cd0f69f.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357213328-57b9aab0-032f-4e02-8d1a-ccc687012210.mp4"},
      {"id": "cmvuuko8h00bh6sm08te0zjwl", "index": 8, "category": "解释器", "width": 1280, "height": 720, "title": "Golden Reel", "poster": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357200845-9e8fbedd-1f3b-452f-ae16-e37b13344a6d.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1793357200845-03bcfc49-bac5-4ff6-8707-0320c922cb70.mp4"},
      {"id": "cmwj3g11b0a1p9g58iyy6k9rt", "index": 9, "category": "动态设计", "width": 1080, "height": 1920, "title": "Forest Podcast Hooks", "poster": "./assets/1794823288909-3ae5e823-18c6-4eee-8e9c-dedee4851884.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823288909-388d19a3-fe28-4420-8835-85f4f5b62fe5.mp4"},
      {"id": "cmwj3fp3a0a1i9g58q5jypcvz", "index": 10, "category": "动态设计", "width": 1080, "height": 1920, "title": "Golden Hour Talk", "poster": "./assets/1794823273425-d6b9961b-3788-4d8b-9b14-9d69ef86e199.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/cmihehr7h075magqxlf3p333h/cover-process/1794823273425-73978bb7-1b59-436a-a672-2b7ef6f8fec4.mp4"},
      {"id": "cmwj3fe350a1e9g58m4fh1yn3", "index": 11, "category": "动态设计", "width": 1080, "height": 1920, "title": "Lime Realty Pop"},
      {"id": "cmwj3f35v0a1b9g58cdpohks9", "index": 12, "category": "动态设计", "width": 1080, "height": 1920, "title": "Paper Story"},
      {"id": "cmwj3ern10a189g58eys4llrz", "index": 13, "category": "动态设计", "width": 1080, "height": 1920, "title": "Battle Map Clip"},
      {"id": "cmwj3eg5k0a159g58zlxutwzo", "index": 14, "category": "动态设计", "width": 1080, "height": 1920, "title": "Podcast Interview Clip"},
      {"id": "cmwj3e3q90a0z9g58y9aobqpf", "index": 15, "category": "动态设计", "width": 1080, "height": 1920, "title": "Creator Interview Clip"},
      {"id": "cmwj3drjb0a0m9g58k6p1zc2i", "index": 16, "category": "动态设计", "width": 1080, "height": 1920, "title": "Dating Podcast Clip"},
      {"id": "cmwj3dgnv0a099g58ajky1hz1", "index": 17, "category": "动态设计", "width": 1080, "height": 1920, "title": "Content Tips Collage"},
      {"id": "cmwj3d5kk0a059g58y1bft7ii", "index": 18, "category": "动态设计", "width": 1080, "height": 1920, "title": "Home Buying Tips"},
      {"id": "cmwj3cupw09zx9g586apphydy", "index": 19, "category": "动态设计", "width": 1080, "height": 1920, "title": "AI Debugging Workflow"},
      {"id": "cmwj3cjxl09zu9g5835rn3ly4", "index": 20, "category": "动态设计", "width": 1080, "height": 1920, "title": "AI Video Prompt Builder"},
      {"id": "cmwj3c8v009zs9g58t8h52gc0", "index": 21, "category": "动态设计", "width": 1080, "height": 1920, "title": "Cover and Angle Breakdown"},
      {"id": "cmwj3bwj209zp9g58y2j2vomv", "index": 22, "category": "动态设计", "width": 1080, "height": 1920, "title": "Reverse-Shot Breakdown"},
      {"id": "cmwj313fz09xq9g58sukk3tip", "index": 23, "category": "动态设计", "width": 1080, "height": 1920, "title": "AI Transcript Review"},
      {"id": "cmwj30s5609xi9g5808legioq", "index": 24, "category": "动态设计", "width": 1080, "height": 1920, "title": "An Interview on Value"},
      {"id": "cmwj30gwn09xg9g58vkag8jpb", "index": 25, "category": "动态设计", "width": 720, "height": 1280, "title": "Home Office Space Check"},
      {"id": "cmwj305l809xe9g58nxbifefw", "index": 26, "category": "动态设计", "width": 1080, "height": 1920, "title": "Documentary Evidence and Trust"}
    ],
    recast: [
      {"id": "cmwbus642007zqwgisghnmfsr", "index": 0, "width": 1080, "height": 1920, "poster": "./assets/1794385459234-06663a65-3332-4726-adee-090b9f98754c.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794385459233-b3e0127d-1134-4670-8039-cbe250435389.mp4", "prompt": "no text，no logo，no watermark", "mode": "Pro", "resolution": "480p", "count": "1", "references": [{"name": "视频", "type": "video"}, {"name": "图片", "type": "image"}]},
      {"id": "recast-recvxqZu2pVeTH", "index": 1, "width": 720, "height": 1280, "poster": "./assets/cover-first-frame.webp", "video": "https://videocdn.pollo.ai/showcase/recast/recvxqZu2pVeTH/cover-process/cover-video.mp4"},
      {"id": "cmwefgzrf0abov3g3vcrrcaef", "index": 2, "width": 1078, "height": 1922, "poster": "./assets/1794541144268-f2c2f717-e4a2-4b55-bb1f-8d90bf650f05.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794541144268-419aeb89-9d33-4e7f-b0ce-048f34d5581e.mp4"},
      {"id": "cmwki64vl00aht4dxawrv5pg6", "index": 3, "width": 1664, "height": 1248, "poster": "./assets/1794908437793-0b33c52e-d4e6-416a-ab06-9051d3a89013.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/kKriunU98a5I0MDGVXUevOykiQKczqgj/cover-process/1794909414539-e6afab10-e4ed-4d31-aa49-8864f438d503.mp4"},
      {"id": "cmwljlfqg009wzku4f1dqiqwj", "index": 4, "width": 1664, "height": 1248, "poster": "./assets/1794971304030-67215aa4-5911-4bb4-8636-092a5c9d71e0.webp", "video": "https://videocdn.pollo.ai/web-cdn/pollo/production/N3yPxpqlQoBhpmazmvQQM8h5LDbhyJ15/cover-process/1794971304030-7055f81c-35a3-421b-8bac-0733a182098f.mp4"},
      {"id": "cmwyo67dn0067rbx76zk50isp", "index": 5, "width": 720, "height": 1280, "poster": "./assets/1795765073238-4e2cad89-284b-4a62-93e3-03f4d9eec5fb.webp"},
      {"id": "cmx78hlx501qu1dcbczfh6lmp", "index": 6, "width": 720, "height": 1280, "poster": "./assets/1796282926452-c73c8c8b-ac69-482a-b492-29e7c467c993.webp"},
      {"id": "cmx78itrc01r21dcbw69nmevz", "index": 7, "width": 720, "height": 1280, "poster": "./assets/1796282980346-c34d01cb-0a06-478e-bbe1-9a15dd2bc883.webp"},
      {"id": "cmwbioyl602xpfgpn893u61tr", "index": 8, "width": 720, "height": 1280, "poster": "./assets/1794365146138-b5b7c338-7f3d-42fe-89de-686c71ea973a.webp"},
      {"id": "cmvt6bqk1013naxf6gxpkwkvb", "index": 9, "width": 1920, "height": 1080},
      {"id": "cmx7dl3ak00n0u8huefajt0br", "index": 10, "width": 720, "height": 1280},
      {"id": "cmwnejdq800253nled2kixaw6", "index": 11, "width": 1664, "height": 1248},
      {"id": "cmw1g6k8q02jn8dx8adv0b3nr", "index": 12, "width": 1080, "height": 1920},
      {"id": "cmwympycy00m1besw25ft37l4", "index": 13, "width": 720, "height": 1280},
      {"id": "cmwymwrxb00mlbeswfwgkpq4n", "index": 14, "width": 1280, "height": 720},
      {"id": "cmwj0k4s609d59g58f68lu1uv", "index": 15, "width": 1664, "height": 1248},
      {"id": "cmwysg5lz00uwrbx7x0nasiea", "index": 16, "width": 736, "height": 1250},
      {"id": "cmx2ydwco0054vimb1t6r8aqa", "index": 17, "width": 720, "height": 1280},
      {"id": "cmwymr12v00m3beswxt2cns5n", "index": 18, "width": 720, "height": 1280},
      {"id": "cmvyxubf902ol8sewol6cr21d", "index": 19, "width": 1080, "height": 1920}
    ],
  };
  const state = {};
  const mounts = new WeakSet();
  let pendingPreset;

  function workspace(kind) {
    return state[kind] ||= {
      tab: "全部", mode: "基础版", count: "1", resolution: "720p", ratio: "16:9", duration: 300,
      prompt: "", promptOn: kind === "motion", advanced: false,
      public: true, protection: false, source: null, references: [], template: null, results: []
    };
  }

  function templateList(kind) {
    const homeGallery = media().sections?.[kind]?.gallery?.filter(item => item.poster) || [];
    const local = new Map(homeGallery.map(item => [item.id, item]));
    const routeGallery = rows[kind].map(item => ({...local.get(item.id), ...item}));
    if (routeGallery.length) return routeGallery;
    if (kind === "recast") return homeGallery;
    const ranks = new Map(motionOrder.map((title, i) => [title, i]));
    return [...homeGallery].sort((a, b) => (ranks.get(a.title) ?? 99) - (ranks.get(b.title) ?? 99));
  }

  function templates(kind, data) {
    if (kind === "recast" || data.tab === "全部") return templateList(kind);
    return templateList(kind).filter(item => item.category === data.tab);
  }

  function logoHeader() {
    return `<header class="ps-header"><a class="ps-logo" href="#home" aria-label="LemonCut 首页"><strong>Lemon</strong><span>Cut</span></a><div class="ps-account">
      <button class="ps-upgrade" type="button" data-action="pricing-dialog">${icon("crown")}升级</button>
      <button type="button" data-action="menu" data-menu="credits" aria-label="可用额度">6${icon("coins",14)}</button>
      <button type="button" data-action="menu" data-menu="profile" aria-label="个人资料"><b>Y<i>4</i></b>${icon("down",13)}</button>
    </div></header>`;
  }

  function hero(kind) {
    const {poster,video} = productHero[kind];
    return `<div class="ps-product-hero"><video poster="${poster}" src="${video}" autoplay muted loop playsinline controlslist="nodownload" aria-hidden="true"></video><span>${names[kind]}</span></div>`;
  }

  function choices(label, key, value, items, symbol = "") {
    const options = items.map(item => button(`${html(item)}${item === String(value) ? icon("check",13) : ""}`, "pick", `data-field="${key}" data-value="${html(item)}" role="radio" aria-checked="${item === String(value)}"`)).join("");
    return `<details class="ps-menu" data-menu-field="${key}"><summary role="button" aria-label="${label}">${symbol ? icon(symbol) : ""}${html(value)}</summary><div class="ps-options" role="radiogroup" aria-label="${label}"><p>${label}</p>${options}</div></details>`;
  }

  function model(kind) {
    const motion = kind === "motion";
    const title = motion ? "LemonCut 智能体" : "LemonCut 换角";
    const description = motion ? "长期项目的自主编码" : "替换视频中的任何人或任何内容";
    const mark = motion ? "Ultra" : "40% 折扣";
    const display = `<span class="ps-model-symbol">${icon(motion ? "claude" : "spark",23)}</span><span class="ps-model-copy"><b>${title} <em>${mark}</em></b><small>${description}</small></span>`;
    return `<div class="ps-model">${motion ? "" : '<label>模型</label>'}<details class="ps-menu"><summary role="combobox" aria-label="模型">${display}${icon("down")}</summary><div class="ps-options ps-model-options">${button(display + icon("check",14), "model", 'role="option" aria-selected="true"')}</div></details></div>`;
  }

  function upload(kind, data) {
    const isMotion = kind === "motion";
    const sourceLabel = isMotion ? "4 秒–10 分钟。最大 50 MB" : "4-30秒";
    const referencesLabel = isMotion ? "添加你的产品、标志、网站、数据、人物或地点" : "添加参考";
    const attachments = [data.source, ...data.references].filter(Boolean);
    return `${button(`${icon("video",22)}<b>${data.source ? html(data.source.name) : "添加参考视频"}</b><small>${sourceLabel}</small>`,"file",'data-field="source"',"ps-uploader ps-video-input")}
      ${button(`${icon("add",19)}<b>${referencesLabel}</b>`,"file",'data-field="references"',"ps-uploader ps-reference-input")}
      ${attachments.length ? `<div class="ps-attachments">${attachments.map((file, index) => `<span>${icon(file.type === "video" ? "video" : "image",13)}${html(file.name)}${button(icon("close",12),"remove-file",`data-index="${index}" aria-label="移除 ${html(file.name)}"`)}</span>`).join("")}</div>` : ""}
      <input type="file" accept="video/*" data-show-file="source" hidden><input type="file" accept="image/*" data-show-file="references" multiple hidden>`;
  }

  function switchButton(command, label, checked, attributes = "") {
    return button("<span></span>", command, `role="switch" aria-label="${label}" aria-checked="${checked}" ${attributes}`, "ps-switch");
  }

  function promptControl(kind, data) {
    const motion = kind === "motion";
    const placeholder = motion ? "请描述一下你的想法……" : "添加可选说明，例如，将 @video1 中的人物替换为 @image1。";
    return `<section class="ps-prompt"><header><span>提示词 ${motion ? "" : "<small>（可选）</small>"}</span>${switchButton("prompt", "提示词", data.promptOn)}</header>
      ${data.promptOn ? `<textarea aria-label="提示词" maxlength="10000" placeholder="${placeholder}">${html(data.prompt)}</textarea><footer><span>${data.prompt.length}${motion ? "/" : " / "}10000</span></footer>` : ""}</section>`;
  }

  function advanced(kind, data) {
    if (!data.advanced) return "";
    if (kind === "recast") return `<div class="ps-privacy"><div><span>公开可见性</span>${switchButton("privacy", "公开可见性", data.public, 'data-field="public"')}</div>
      <div><span>版权保护</span>${switchButton("privacy", "版权保护", data.protection, 'data-field="protection"')}</div></div>`;
    const duration = `<details class="ps-menu ps-duration"><summary role="button" aria-label="视频长度">${icon("clock")}视频长度</summary><div class="ps-options"><p>视频长度</p><label><input type="range" aria-label="时长" min="4" max="300" step="1" value="${data.duration}"><output>${data.duration} s</output></label></div></details>`;
    return `<div class="ps-advanced">${choices("分辨率","resolution",data.resolution,resolution,"ratio")}${duration}${choices("长宽比","ratio",data.ratio,aspectRatios,"ratio")}</div>`;
  }

  function recastOptions(data) {
    return `<section class="ps-mode"><header>模式</header><div role="tablist" aria-label="模式">${["基础版","Pro"].map(mode => button(mode,"mode",`role="tab" data-value="${mode}" aria-selected="${data.mode === mode}"`)).join("")}</div></section>
      <div class="ps-recast-parameters">${choices("输出数量","count",data.count,["1","2","3","4"],"copy")}${choices("分辨率","resolution",data.resolution,resolution,"ratio")}</div>`;
  }

  function canCreate(kind, data) {
    if (kind === "recast") return Boolean(data.source && (data.references.length || data.template));
    return Boolean(data.source || data.references.length || (data.promptOn && data.prompt.trim()) || data.template);
  }

  function formContent(kind, data) {
    const motion = kind === "motion";
    const cost = data.mode === "Pro" ? 43 : 39;
    return `<h1>${names[kind]}</h1><div class="ps-form-scroll">${hero(kind)}${model(kind)}${upload(kind,data)}${motion ? "" : recastOptions(data)}${promptControl(kind,data)}
      ${button(`${icon("gear")}高级选项${icon("down",13)}`,"advanced",`aria-expanded="${data.advanced}"`,"ps-advanced-toggle")}${advanced(kind,data)}
    </div><footer class="ps-create-footer">${motion ? `<details class="ps-menu ps-claude"><summary>${icon("claude",14)}在 LemonCut 中试用 ${icon("down",11)}</summary><div class="ps-options"><p>在 LemonCut 中试用</p>${button("复制链接", "claude")}</div></details>` : ""}
    ${button(`${icon("spark",20)}开始创作${motion ? "" : `<small>${cost * integer(data.count)} ${icon("coins",12)}<s>${(data.mode === "Pro" ? 72 : 65) * integer(data.count)} 额度</s></small>`}`,"create",`${canCreate(kind,data) ? "" : "disabled"}`,"ps-create")}</footer>`;
  }

  function card(item, kind) {
    const ratio = item.width && item.height ? item.width / item.height : 16 / 9;
    const label = item.title || "预设";
    const imageLoading = item.index < 9 ? "eager" : "lazy";
    return `<article class="ps-card" style="--ps-ratio:${ratio};--ps-span:${kind === "motion" && ratio > 1 ? 2 : 1}" data-template-card="${html(item.id)}">
      ${button(`${item.poster ? `<img src="${html(item.poster)}" alt="" loading="${imageLoading}">` : ""}${item.video ? `<video data-video-src="${html(item.video)}" muted loop playsinline preload="none" controlslist="nodownload" aria-hidden="true"></video>` : ""}<span class="ps-card-hit"></span>`,"preview",`data-id="${html(item.id)}" aria-label="${html(label)} 预览"`,"ps-card-button")}
      <div class="ps-card-caption">${kind === "motion" ? `<b>${html(item.title)}</b>` : ""}${button("重新生成","recreate",`data-id="${html(item.id)}"`,"ps-small-create")}</div>
    </article>`;
  }

  function galleryContent(kind, data) {
    const labels = kind === "motion" ? motionTabs : ["模板"];
    return `<nav class="ps-categories" aria-label="模板类型">${labels.map(label => button(label,"filter",`data-value="${label}" aria-pressed="${kind === "recast" || label === data.tab}"`)).join("")}</nav>
      <div class="ps-gallery-scroll"><div class="ps-gallery-grid">${templates(kind,data).map(item => card(item,kind)).join("")}</div></div>`;
  }

  function more(kind) {
    const entries = media().hero?.slice(0, 8) || [];
    const recast = kind === "recast";
    const title = recast ? "用 LemonCut 换角替换任何人、任何事物、任何地点" : "通过简单提示词构建复杂动画";
    const labelled = window.lemoncut?.dress(entries) || entries;
    return `<div class="ps-more"><section aria-label="What's new"><div class="ps-news">${labelled.map(item => `<a href="#home">${item.src ? `<img src="${html(item.src)}" alt="" loading="lazy">` : ""}<span>${html(item.title)}</span></a>`).join("")}</div></section>
      <section class="ps-learn"><h2>${title}</h2>${recast ? `<img src="${recastHero}" alt="" loading="lazy">` : ""}</section></div>`;
  }

  function render(kind) {
    if (!names[kind]) return "";
    const data = workspace(kind);
    if (pendingPreset?.kind === kind) {
      const item = templateList(kind).find(row => row.id === pendingPreset.id);
      if (item) applyPreset(kind, data, item);
      pendingPreset = null;
    }
    return `<div class="ps-page ps-${kind}" data-showcase="${kind}">${logoHeader()}<div class="ps-workspace">
      <section class="ps-form" aria-label="${names[kind]} 创作面板">${formContent(kind,data)}</section>
      <section class="ps-gallery" aria-label="模板">${galleryContent(kind,data)}</section>
    </div>${more(kind)}<dialog class="ps-preview" aria-label="预览"></dialog><output class="ps-toast" aria-live="polite" hidden></output></div>`;
  }

  function sizeGallery(root, kind) {
    const grid = root.querySelector(".ps-gallery-grid");
    const width = grid?.clientWidth || 0;
    if (!width) return;
    const gap = 16;
    const columns = Math.max(2,Math.floor((width + gap) / 175));
    const unit = (width - gap * (columns - 1)) / columns;
    const offsets = Array(columns).fill(0);
    for (const photo of grid.children) {
      const span = Math.min(columns,integer(photo.style.getPropertyValue("--ps-span")) || 1);
      const ratio = Number(photo.style.getPropertyValue("--ps-ratio")) || 1;
      let column = 0;
      let y = Number.POSITIVE_INFINITY;
      for (let i=0; i<=columns-span; i++) {
        const top = Math.max(...offsets.slice(i,i+span));
        if (top < y) { column = i; y = top; }
      }
      const cardWidth = span * unit + (span - 1) * gap;
      const cardHeight = cardWidth / ratio;
      photo.style.width = `${cardWidth}px`;
      photo.style.height = `${cardHeight}px`;
      photo.style.transform = `translate(${column * (unit + gap)}px, ${y}px)`;
      offsets.fill(y + cardHeight + gap,column,column+span);
    }
    grid.style.height = `${Math.max(...offsets)}px`;
  }

  function showToast(root, message) {
    const toast = root.querySelector(".ps-preview[open] .ps-toast") || root.querySelector(".ps-toast");
    clearTimeout(toast.timer);
    toast.textContent = message;
    toast.hidden = false;
    toast.timer = setTimeout(() => { toast.hidden = true; },2200);
  }

  function rerenderForm(root, kind, data, focus) {
    const form = root.querySelector(".ps-form");
    const top = form.querySelector(".ps-form-scroll").scrollTop;
    form.innerHTML = formContent(kind,data);
    form.querySelector(".ps-form-scroll").scrollTop = top;
    if (focus) form.querySelector(focus)?.focus({preventScroll:true});
  }

  function applyPreset(kind, data, item) {
    data.template = item;
    if (kind === "recast") {
      if (item.video) data.source = {name: "video1", url:item.video, type:"video"};
      if (Array.isArray(item.references)) data.references = item.references.filter(reference => reference.type === "image");
      data.promptOn = Boolean(item.prompt);
      data.mode = item.mode || "Pro";
      data.resolution = item.resolution || "720p";
      data.count = item.count || "1";
    } else {
      data.promptOn = true;
      data.ratio = item.ratio || "16:9";
      data.duration = item.duration || 300;
    }
    data.prompt = item.prompt || "";
  }

  function previewItem(root, kind, item) {
    const dialog = root.querySelector(".ps-preview");
    const label = item.title || "";
    const info = kind === "motion" ? [["长宽比",item.ratio || "16:9"], ["视频长度",item.duration ? `${item.duration}s` : ""]] : [["模式",item.mode || "Pro"],["分辨率",item.resolution || "720p"],["输出数量",item.count || "1"],["模型","Pollo Recast"]];
    const reference = item.references || [];
    const referenceTiles = reference.map((sample,index) => button(sample.poster ? `<img src="${html(sample.poster)}" alt="${html(sample.name)}">` : icon(sample.type === "video" ? "play" : "image",22),"reference",`data-reference="${index}" aria-label="${html(sample.name)}"`,"ps-reference-tile")).join("");
    const details = info.filter(([,value]) => value).map(([key,value]) => `<div><dt>${key}:</dt><dd>${html(value)}</dd></div>`).join("");
    const source = item.video ? `<video poster="${html(item.poster || "")}" data-preview-video="${html(item.video)}" controlslist="nodownload" playsinline preload="none" controls></video>` : "";
    dialog.innerHTML = `<div class="ps-preview-stage">${button(icon("close",20),"close",'aria-label="关闭"',"ps-preview-close")}
      <div class="ps-preview-media">${source}${item.poster ? `<img src="${html(item.poster)}" alt="${html(label)}">` : ""}${item.video ? button(icon("play",23),"play",'aria-label="播放"',"ps-preview-play") : ""}</div></div>
      <section class="ps-preview-detail">${label ? `<h2>${html(label)}</h2>` : ""}${referenceTiles ? `<div class="ps-preview-references"><h3>${kind === "motion" ? "参考" : "视频"}</h3><div>${referenceTiles}</div></div>` : ""}
      ${item.prompt ? `<div class="ps-preview-prompt"><header><h3>提示词</h3>${button(icon("copy"),"copy-prompt",'aria-label="复制文本"')}</header><p>${html(item.prompt)}</p></div>` : ""}
      <dl>${details}</dl><footer>${button("重新生成","recreate",`data-id="${html(item.id)}"`,"ps-create")}<details class="ps-menu ps-share"><summary>${icon("arrow",18)}分享</summary><div class="ps-options">${button("复制链接","share")}</div></details></footer></section><output class="ps-toast" aria-live="polite" hidden></output>`;
    dialog.template = item;
    if (!dialog.open) dialog.showModal();
  }

  function pickFile(data, field, files, root, kind) {
    if (!files.length) return;
    if (field === "source") {
      if (data.source?.local) URL.revokeObjectURL(data.source.url);
      data.source = {name:files[0].name, type:"video", url:URL.createObjectURL(files[0]), local:true};
    } else {
      data.references.push(...Array.from(files,(file) => ({name:file.name, type:"image", url:URL.createObjectURL(file), local:true})));
    }
    rerenderForm(root,kind,data);
  }

  function removeFile(data, index) {
    const file = data.source && index === 0 ? data.source : data.references[index - Number(Boolean(data.source))];
    if (file?.local) URL.revokeObjectURL(file.url);
    if (file === data.source) data.source = null;
    else data.references = data.references.filter(item => item !== file);
  }

  function bind(container) {
    const root = container.matches?.("[data-showcase]") ? container : container.querySelector("[data-showcase]");
    if (!root || mounts.has(root)) return;
    mounts.add(root);
    const kind = root.dataset.showcase;
    const data = workspace(kind);
    const dialog = root.querySelector(".ps-preview");
    const resized = new ResizeObserver(() => {
      if (root.isConnected) sizeGallery(root,kind);
      else resized.disconnect();
    });
    resized.observe(root.querySelector(".ps-gallery"));
    dialog.addEventListener("close", () => { dialog.innerHTML = ""; delete dialog.template; });
    root.addEventListener("pointerover", event => {
      const card = event.target.closest(".ps-card");
      if (!card || card.contains(event.relatedTarget)) return;
      const video = card.querySelector("video");
      if (!video) return;
      if (!video.src) video.src = video.dataset.videoSrc;
      video.onplaying = () => { if (card.matches(":hover")) video.dataset.playing = "true"; };
      video.play().catch(() => {});
    });
    root.addEventListener("pointerout", event => {
      const card = event.target.closest(".ps-card");
      if (!card || card.contains(event.relatedTarget)) return;
      const video = card.querySelector("video");
      if (video) { video.pause(); delete video.dataset.playing; }
    });
    root.addEventListener("toggle", event => {
      if (!event.target.matches?.(".ps-menu[open]")) return;
      for (const other of root.querySelectorAll(".ps-menu[open]")) if (other !== event.target) other.open = false;
    },true);
    root.addEventListener("change", event => {
      const field = event.target.dataset.showFile;
      if (field) pickFile(data,field,event.target.files,root,kind);
    });
    root.addEventListener("input", event => {
      const control = event.target;
      if (control.matches("textarea")) {
        data.prompt = control.value;
        control.parentElement.querySelector("footer span").textContent = `${data.prompt.length}${kind === "motion" ? "/" : " / "}10000`;
        root.querySelector('.ps-form [data-show="create"]').disabled = !canCreate(kind,data);
      } else if (control.matches('.ps-duration input')) {
        data.duration = integer(control.value);
        control.nextElementSibling.textContent = `${data.duration} s`;
      }
    });
    root.addEventListener("click", async event => {
      const target = event.target.closest("[data-show]");
      if (!target) {
        if (event.target === dialog) dialog.close();
        else if (!event.target.closest(".ps-menu")) {
          for (const open of root.querySelectorAll(".ps-menu[open]")) open.open = false;
        }
        return;
      }
      const {show,field,value,id} = target.dataset;
      switch(show) {
        case "filter":
          if (kind === "motion" && value !== data.tab) {
            data.tab = value;
            root.querySelector(".ps-gallery").innerHTML = galleryContent(kind,data);
            sizeGallery(root,kind);
            root.querySelector(`[data-show="filter"][aria-pressed="true"]`)?.focus({preventScroll:true});
          }
          break;
        case "advanced":
          data.advanced = !data.advanced;
          rerenderForm(root,kind,data,'[data-show="advanced"]');
          break;
        case "prompt":
          data.promptOn = !data.promptOn;
          rerenderForm(root,kind,data,'[data-show="prompt"]');
          break;
        case "mode":
          data.mode = value;
          rerenderForm(root,kind,data,`[data-show="mode"][data-value="${value}"]`);
          break;
        case "model":
          target.closest("details").open = false;
          break;
        case "pick":
          data[field] = value;
          rerenderForm(root,kind,data,`[data-menu-field="${field}"] summary`);
          break;
        case "privacy":
          data[field] = !data[field];
          target.setAttribute("aria-checked",String(data[field]));
          break;
        case "file":
          root.querySelector(`[data-show-file="${field}"]`)?.click();
          break;
        case "remove-file":
          removeFile(data,integer(target.dataset.index));
          rerenderForm(root,kind,data);
          break;
        case "preview": {
          const item = templateList(kind).find(row => row.id === id);
          if (item) previewItem(root,kind,item);
          break;
        }
        case "close": dialog.close(); break;
        case "play": {
          const player = dialog.querySelector("video");
          player.src = player.dataset.previewVideo;
          dialog.querySelector(".ps-preview-media").classList.add("ps-is-playing");
          player.play().catch(() => {});
          break;
        }
        case "reference": {
          const reference = dialog.template?.references?.[integer(target.dataset.reference)];
          if (reference?.poster) {
            const image = dialog.querySelector(".ps-preview-media img");
            if (image) image.src = reference.poster;
            dialog.querySelector("video")?.pause();
            dialog.querySelector(".ps-preview-media")?.classList.remove("ps-is-playing");
          }
          break;
        }
        case "recreate": {
          const item = templateList(kind).find(row => row.id === id);
          if (!item) break;
          applyPreset(kind,data,item);
          if (dialog.open) dialog.close();
          rerenderForm(root,kind,data);
          root.querySelector(".ps-form-scroll").scrollTop = 0;
          break;
        }
        case "copy-prompt":
        case "share":
        case "claude": {
          const text = show === "copy-prompt" ? dialog.template?.prompt : show === "share" && dialog.template ? `${location.origin}${location.pathname}#${kind}` : `${location.origin}${location.pathname}#${kind}`;
          if (text) {
            try { await navigator.clipboard.writeText(text); showToast(root,"已复制"); }
            catch { showToast(root,"无法复制"); }
          }
          break;
        }
        case "create":
          if (canCreate(kind,data)) showToast(root,"LemonCut 暂不支持此功能");
          break;
      }
    });
    root.addEventListener("drop", event => {
      const tile = event.target.closest(".ps-uploader");
      if (!tile || !event.dataTransfer.files.length) return;
      event.preventDefault();
      const files = Array.from(event.dataTransfer.files).filter(file => file.type.startsWith(tile.dataset.field === "source" ? "video/" : "image/"));
      pickFile(data,tile.dataset.field,files,root,kind);
    });
    root.addEventListener("dragover", event => { if (event.target.closest(".ps-uploader")) event.preventDefault(); });
    sizeGallery(root,kind);
  }

  function preset(kind, id) {
    if (names[kind]) pendingPreset = {kind,id};
  }

  return {render,bind,preset};
})();
