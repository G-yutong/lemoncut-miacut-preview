"use strict";

const media = window.polloMedia || { hero: [], skills: {}, templates: [], sections: {} };
const modelUI = window.polloModels;
const director = window.polloDirector;
const planUI = window.polloPlans;
const showcaseUI = window.polloShowcases;
const adLibrary = window.polloAdLibrary;
const lc = window.lemoncut;
const main = document.getElementById("main");
const popover = document.getElementById("popover");
const dialog = document.getElementById("dialog");
const notice = document.getElementById("notice");
const banner = document.getElementById("banner");
const sidebar = document.getElementById("sidebar");
const files = document.getElementById("file-upload");
const icons = {
  home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3Z"/>', spark:'<path d="M12 2c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10Z"/>',
  template:'<rect x="6" y="3" width="12" height="18" rx="3"/><path d="M3 5v14m18-14v14"/>', video:'<rect x="3" y="5" width="13" height="14" rx="4"/><path d="m16 9 5-3v12l-5-3"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="m3 16 5-4 4 3 3-4 6 5"/><circle cx="9" cy="8" r="1"/>',
  agent:'<path d="M15 21v-3h3a2 2 0 0 0 2-2v-4l1-1-2-2a7 7 0 1 0-10 8v4M11 8a3 3 0 0 1 3 3m-4 2v2"/>',
  director:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="m3 11 18-4M6 6l2 4m4-5 2 4m2 8 4 4m0-4-4 4"/>',
  speaker:'<path d="m3 10 5-2 10-4v16l-10-4-5-2zm6 6 2 5h3l-2-4m8-9 2-2m-2 8 2 2"/>',
  apps:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M18 3v6m-3-3h6"/>',
  archive:'<rect x="3" y="8" width="18" height="13" rx="4"/><path d="m3 12 5-7h8l5 7M9 14h6"/>',
  brand:'<path d="M4 21V5a2 2 0 0 1 4 0v16zm5-1 5-13a2 2 0 0 1 4 2l-5 12m3-1 3-3a2 2 0 0 1 3 3l-1 1h-6"/>',
  phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M9 6h6m-4 12h2"/>', api:'<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M6 15l2-6 2 6m-3-2h2m3 2V9h2l1 1v1l-1 1h-2m6-3v6"/>',
  paperclip:'<path d="m8 13 7-7a2.5 2.5 0 0 1 3.5 3.5l-9 9a4 4 0 1 1-5.7-5.7l9-9a5 5 0 0 1 7 7l-8 8"/>',
  gift:'<path d="M3 9h18v4H3zm2 4h14v8H5zm7-4v12m0-12c-8 0-7-9-2-5 2 2 2 5 2 5s0-3 2-5c5-4 6 5-2 5Z"/>', clock:'<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2M8 2h8"/>',
  sidebar:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>', plus:'<path d="M12 4v16M4 12h16"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>', right:'<path d="m9 6 6 6-6 6"/>', up:'<path d="M12 20V4m-7 7 7-7 7 7"/>', down:'<path d="M12 4v16m-7-7 7 7 7-7"/>',
  model:'<path d="M5 20 3 6c0-2 2-3 4-2l11 4c3 1 3 5 0 7l-5 3m-5-5 3-2 4 2-3 2z"/>',
  book:'<path d="M12 21c2-3 5-4 9-3V4c-4-1-7 0-9 3-2-3-5-4-9-3v14c4-1 7 0 9 3Zm0-14v14"/>',
  tune:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2.5"/><circle cx="15" cy="17" r="2.5"/>',
  crown:'<path d="m3 7 4 4 5-7 5 7 4-4-2 12H5z" fill="currentColor" stroke="none"/>', coins:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12a7 3 0 0 0 14 0V6M5 11a7 3 0 0 0 14 0M5 15a7 3 0 0 0 14 0"/>',
  music:'<path d="M12 17V4l8 3v4l-8-3"/><ellipse cx="8.5" cy="17.5" rx="3.5" ry="2.5"/>',
  audio:'<path d="M3 10v4m4-8v12m5-15v18m5-15v12m4-8v4"/>', folder:'<path d="M3 8a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
  expand:'<path d="M4 8V4h4m8 0h4v4m0 8v4h-4m-8 0H4v-4"/>', check:'<path d="m5 12 5 5L20 7"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1"/>',
  run:'<path d="m13 7-3 6-4 1m7-6 4 3 4-1m-11 3 5 2 1 5m-6-7-2 7H4"/><circle cx="15" cy="4" r="2"/>', users:'<circle cx="12" cy="8" r="4"/><circle cx="6" cy="15" r="4"/><circle cx="18" cy="15" r="4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18m-9-9c4 5 4 13 0 18-4-5-4-13 0-18Z"/>', help:'<circle cx="12" cy="12" r="9"/><path d="M9 8a3 3 0 1 1 4 4c-1 0-1 2-1 2m0 3h.01"/>',
  search:'<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>',
  play:'<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
  volume:'<path d="M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8m2-10a9 9 0 0 1 0 12"/>',
  mute:'<path d="M4 9h4l5-4v14l-5-4H4zm13 1 4 4m0-4-4 4"/>'
};
const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
const glyph = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.spark}</svg>`;
const action = (label, name, extra = "", cls = "control") => `<button type="button" class="${cls}" data-action="${name}" ${extra}>${label}</button>`;
const iconButton = (name, command, label) => action(glyph(name), command, `aria-label="${label}" title="${label}"`, "ic");
const menuButton = (label, key, title, cls = "") => action(label, "menu", `data-menu="${key}" aria-label="${title}" aria-haspopup="true" aria-expanded="false"`, `control ${cls}`);
// 第二轮：侧栏每个位置、图标不变，名称和去向换成 LemonCut 的板块
const navGroups = [
  { links:[["home","首页","home"],["create","新视频","spark"],["templates","风格库","template"]] },
  { heading:"创作", links:[["talking","人物口播","video"],["use-cases","Skill 风格包","image"],["agent","智能体","agent"],["director","我的项目","director","测试版"]] },
  { heading:"学习", links:[["marketing-studio","操作演示","speaker"]] },
  { divider:true, links:[["guide","使用说明","apps"],["assets","资产库","archive"],["elements","人物与品牌色","brand"]] }
];
const utility = [["language","语言","phone"],["theme","主题","api"],["batches","批量","paperclip"]];
const routes = Object.fromEntries([...navGroups.flatMap(item=>item.links), ...utility, ["pricing","价格","crown"]].map(([id,title]) => [id,title]));
Object.assign(routes, {video:"新视频",image:"图片",motion:"LemonCut 动效",recast:"LemonCut 换角","ad-library":"广告库","image-use-cases":"风格模板","video-effects":"人物口播","photo-effects":"操作演示"});
const brandMark = size => `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true"><g transform="rotate(-32 16 16)"><path d="M3 14.6a13 13 0 0 1 26 0z" fill="#0B1015"/><path d="M3 17.4a13 13 0 0 0 26 0z" fill="#D6FF3D" transform="translate(2.6 0)" stroke="#0B1015" stroke-width="1.2"/></g></svg>`;
const brandWordmark = `<svg width="85" height="28" viewBox="0 0 85 28" aria-hidden="true"><g transform="translate(0 2) scale(.75)"><g transform="rotate(-32 16 16)"><path d="M3 14.6a13 13 0 0 1 26 0z" fill="#0B1015"/><path d="M3 17.4a13 13 0 0 0 26 0z" fill="#D6FF3D" transform="translate(2.6 0)" stroke="#0B1015" stroke-width="1.2"/></g></g><text x="27" y="19.5" font-size="15" font-weight="800" fill="currentColor" textLength="57" lengthAdjust="spacingAndGlyphs">LemonCut</text></svg>`;
const kinds = { video:"视频", image:"图片", agent:"智能体", audio:"音频" };
const templateTopics = ["产品介绍","知识讲解","数据展示","社交快闪","Skill 风格","人物口播","全部"];
const marketingCategories = ["视频广告","UGC视频","电子商务","设计","社交内容"];
const tutorialChips = [["一键使用模板","tutorial:0"],["暂停改字","tutorial:1"],["人物口播","talking"],["新品发布","ex0"],["三步教程","ex2"]];
const marketingRows = [
  ["批量创建爆款视频","批量克隆爆款视频","复制视频广告","房地产视频","UGC 视频广告","客户推荐视频","Shopify 视频链接","Amazon 网址转视频","产品视频","推广视频"],
  ["产品美化","AI换衣工具","克隆产品图片","产品场景图","平铺图","隐形模特","产品详情页图集","A+ 内容","图片广告","Facebook广告"]
];
const categories = ["故事视频","视频广告","UGC视频","音乐视频","动作模仿","解说视频","电影美学","电子商务","房地产","创意工具","设计","社交内容"];
const baseSkills = ["儿童视频","动漫视频","GTA电影","水果故事","Roblox动画","吉卜力动画","我的世界动画","3D动画","短剧"].map(title=>({title,description:"选择此技能以开始创作。"}));
const quickLinks = [["新品发布","video","ex0"],["知识口播","video","ex1"],["三步教程","run","ex2"],["增长故事","director","ex3"],["人物口播","users","talking"],["风格模板","spark","styles"]];
const lcExamples = {
  ex0:"做一条 30 秒的竖屏新品发布视频，介绍可以折叠成手掌大小的便携水杯。开场用通勤包塞不下水杯的情景引出问题，中间展示折叠、展开和装水，结尾邀请观众了解新品。",
  ex1:"把下面这段内容改成一条 45 秒的知识口播，开场问观众同样一张纸为什么折叠后更能承重，再用杯子和硬币演示。原文：平放的纸跨在两个杯子之间，会在硬币的重量下向下弯曲。把纸沿长度方向折成手风琴形，截面的高度增加了，纸就更难弯曲。瓦楞纸板用了类似的结构，中间的波浪形纸层让纸箱轻便又结实。",
  ex2:"做一条给新手看的三步教程，演示如何给手机照片建一个旅行相册。第一步打开照片应用并选中旅行照片，第二步新建相册并用目的地命名，第三步把选中的照片加入相册并检查顺序。配上清晰的步骤字幕。",
  ex3:"用示例数据做一条 40 秒的增长故事，展示一家咖啡店的会员数从 1 月的 120 人增到 2 月的 180 人，3 月达到 300 人。用动态图表展示三个月的变化，点出 3 月增加了 120 人，画面标注数据为示例。"
};
const lcModes = ["video","agent","image","audio"];
const unsupported = new Set(["unsupported","account-reward","account-settings","account-signout","mock-plan","simulate-pack","quick-skill","new-space","set-execution","help","social"]);
const modeNames = modelUI.modeNames;
const placeholder = {
  video:"描述你想做的视频，可以上传图片或视频作为参考素材。",
  image:"描述你的想法，或者使用 @ 符号引用你的图片和人物。",
  audio:"描述想要创作的音乐或输入文本…",
  agent:"告诉 LemonCut 智能体你想做什么视频，它会规划脚本、风格和配音……"
};
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(`pollo-sim.${key}`)) ?? fallback; }
  catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(`pollo-sim.${key}`, JSON.stringify(value)); }
  catch { flash("当前浏览器无法保存本地内容"); }
}
let view = "home";
let directorId = "";
let mode = load("recent-mode","video");
if (!kinds[mode]) mode="video";
let prompt = "";
let bannerVisible = !load("banner-closed", false);
let compact = load("compact", false);
let galleryLayout = load("gallery-layout","grid");
let galleryFilter = "全部";
let gallerySize = "168px";
let section = "技能";
let category = "故事视频";
let selectedSkill = "";
let space = "默认空间";
let spaces = load("spaces",["默认空间"]);
let results = load("results",[]).map(item=>item.status==="pending" ? {...item,status:"ready"} : item);
let drafts = load("drafts", []);
let savedAssets = load("assets", []);
let elementsData = load("elements", []);
let audio = true;
let expanded = false;
let generation = { thought: 0, execution:"一键托管" };
const selectedModels = {...modelUI.defaultModels};
let types = Object.fromEntries(Object.keys(modeNames).map(kind=>[kind,modeNames[kind][0]]));
const params = Object.fromEntries(Object.keys(modeNames).map(kind=>[kind,modelUI.normalize(kind,selectedModels[kind],types[kind])]));
let openMenu = "";
let menuAnchor;
let flashTimer;
let templateFilter = "全部";
let templateQuery = "";
let selectedAsset = "";
let libraryTab = "作品";
let elementTab = "元素";
let librarySelection = false;
const libraryPicked = new Set();
let favorites = load("favorites",[]);
let importTab = "上传内容";
let importSelection = "";
let importFilter = "全部";
let requestedUpgradeModel = "";
let requestedUpgradeKind = "";
let demoPlan = load("demo-plan","免费版");
let demoCredits = load("demo-credits",6);
let appsCategory = "";
let localeName = load("locale","简体中文");
const catalog = new Map();
const uploadedUrls = new Map();

function flash(message, duration = 2300) {
  clearTimeout(flashTimer);
  notice.textContent = message;
  notice.hidden = false;
  flashTimer = setTimeout(()=> { notice.hidden = true; }, duration);
}
const hasAttachments = () => lc.composerAttachments().length > 0;

function navLink([id,title,icon,badge], className = "side-link") {
  return `<a class="${className}" href="#${id}" title="${title}" aria-label="${title}" ${view === id ? 'aria-current="page"' : ""}>${glyph(icon,17)}<span>${title}</span>${badge ? `<em>${badge}</em>` : ""}</a>`;
}
function renderShell() {
  document.body.classList.toggle("banner-hidden",!bannerVisible);
  document.body.classList.toggle("sidebar-compact",compact);
  document.body.classList.toggle("template-page",["templates","talking"].includes(view));
  banner.innerHTML = bannerVisible ? `<div class="banner-body"><span class="banner-clock">${glyph("clock",14)}</span><span><strong>LemonCut 新上线</strong> – 人物口播、Skill 风格包，选一个套用就能做同款视频</span><a class="unlock" href="#talking">去看看</a><span class="banner-dismiss">${iconButton("close","dismiss-banner","关闭公告横幅")}</span></div>` : "";
  sidebar.innerHTML = `<div class="side-top"><a class="wordmark" href="#home" aria-label="LemonCut 首页">${brandWordmark}</a><a class="compact-logo" href="#home" aria-label="LemonCut 首页">${brandMark(23)}</a>${iconButton("sidebar","toggle-sidebar","收起侧栏")}</div>
    <nav class="side-links">${navGroups.map(group=>`${group.heading ? `<span class="side-heading">${group.heading}</span>` : ""}${group.divider ? '<div class="side-line"></div>' : ""}${group.links.map(item=>navLink(item)).join("")}`).join("")}</nav>
    <div class="side-footer"><div class="utility-links">${utility.map(([id,title,icon])=>`<a href="#${id}">${glyph(icon,15)}${title}${id==="batches" ? `<sup>+${lc.data.batches.length} ▤</sup>` : ""}</a>`).join("")}</div>
      <button class="referral" data-action="lc-example" data-value="ex0"><strong>${glyph("gift",15)} 试试示例</strong><small>一键填入需求</small></button>
      <div class="socials" aria-label="社区"><button data-action="social" aria-label="X">𝕏</button><button data-action="social" aria-label="Facebook">f</button><button data-action="social" aria-label="Instagram">◎</button><button data-action="social" aria-label="YouTube">▶</button><button data-action="social" aria-label="TikTok">♪</button><button data-action="social" aria-label="Discord">♧</button></div>
    </div>`;
}
function topbar(gallery = false) {
  return `<div class="topbar">${gallery ? `<div class="gallery-toolbar">
     ${menuButton(glyph("tune"),"grid-size","网格大小","top-chip round")}
     ${iconButton("down","gallery-export","批量下载")}
     <div class="select-pills" aria-label="显示布局"><button data-action="gallery-layout" data-value="grid" aria-pressed="${galleryLayout==="grid"}">▦ 网格</button><button data-action="gallery-layout" data-value="list" aria-pressed="${galleryLayout==="list"}">☷ 排</button></div>
     ${menuButton(escape(galleryFilter)+glyph("chevron",12),"gallery-filter","筛选内容","top-chip")}</div><i class="divider"></i>` : ""}
     <a href="#guide" class="top-chip"><span class="crown">${glyph("crown",14)}</span>说明</a>
     ${menuButton(`${lc.monthCount()} `+glyph("coins",13),"credits",`本月生成 ${lc.monthCount()} 条视频`,"top-chip")}
     ${menuButton('<span class="avatar">Y<small>4</small></span>'+glyph("chevron",12),"profile","个人资料","top-chip profile-chip")}
  </div>`;
}
function navigationMobile() {
  return `<nav class="mobile-nav" aria-label="底部导航">${navLink(navGroups[0].links[0],"mobile-link")}${navLink(navGroups[0].links[1],"mobile-link")}<a data-action="menu" data-menu="profile" href="#profile">${glyph("agent",17)}<span>个人资料</span></a></nav>`;
}
function modeBar(vertical = false) {
  const shown = vertical ? Object.keys(kinds).filter(key=>key!=="agent").concat("agent") : ["video","image","agent"];
  const selected = !vertical && mode === "audio" ? "video" : mode;
  return `<div class="${vertical ? "vertical-modes" : "mode-bar"}" role="tablist" aria-label="创作类型">
    ${shown.map(kind=>`<button type="button" role="tab" aria-label="${kinds[kind]}" title="${kinds[kind]}" aria-selected="${selected===kind}" class="${vertical && selected===kind ? "active-glow" : ""}" data-action="mode" data-kind="${kind}">${vertical ? glyph(kind,17) : kinds[kind]}</button>`).join("")}
  </div>`;
}
function selectedParameterText() {
  if (lcModes.includes(mode)) return lc.labels.params();
  const current = params[mode];
  if (!current) return "";
  return [current.ratio,current.seconds ? current.seconds+"s" : "",current.resolution,current.count].filter(Boolean).join(" / ");
}
function attachments() {
  return `<div class="attachments">${lc.composerAttachments().map(item=>`<div class="file-badge">${glyph("paperclip",12)}<span title="${escape(item.title || item.name)}">${escape(item.name)}</span>${action(glyph("close",12),"remove-file",`data-id="${item.id}" aria-label="移除附件"`)}</div>`).join("")}</div>`;
}
function composer(inWork = false) {
  const agent = mode === "agent";
  const text = view==="marketing-studio" ? "输入主题，创作引人注目的社交媒体帖子……" : agent ? placeholder.agent : inWork && mode === "video" ? "描述你的想法，或添加参考图片和视频…" : placeholder[mode];
  const left = agent
    ? menuButton(glyph("plus"),"attach","添加附件","round")+menuButton(glyph("model")+escape(lc.labels.style()),"model","风格")+menuButton(glyph("book")+escape(lc.labels.skill("技能"))+glyph("chevron",10),"skills","Skill")
    : menuButton(escape(lcModes.includes(mode) ? lc.labels.skill() : types[mode])+glyph("chevron",11),"type",lcModes.includes(mode) ? "Skill" : types[mode],"control-pill")+
      menuButton(glyph("model")+escape(lcModes.includes(mode) ? lc.labels.style() : selectedModels[mode]),"model",lcModes.includes(mode) ? "风格" : "模型")+
      (mode==="video" && modelUI.configuration(mode,selectedModels[mode],types[mode]).sound ? `<i class="divider"></i>${action(glyph("music")+escape(lc.labels.audio(audio)),"audio",`aria-pressed="${audio}"`)}` : "")+
      `<i class="divider"></i>${menuButton(selectedParameterText(),"params","生成参数")}<i class="divider"></i>${menuButton(glyph("tune"),"advanced","高级设置")}`;
  const right = agent
    ? menuButton(`${["快速","中等","高"][generation.thought]} <i class="divider"></i> ${generation.execution} ${glyph("chevron",10)}`,"generation","生成模式")
    : menuButton(glyph("brand")+glyph("chevron",10),"extras","元素和品牌")+`<span class="credit" title="LemonCut 暂不支持额度">${glyph("coins",12)}—</span>`;
  return `<form id="composer" class="composer ${expanded ? "expanded" : ""}" aria-label="创作输入">
    <div class="composer-frame">
      <div><div class="prompt-row">
        ${agent ? "" : menuButton(glyph("plus",18),"attach","添加参考","attach-box")}
        <textarea aria-label="提示词" maxlength="5000" placeholder="${escape(text)}">${escape(prompt)}</textarea>
        <span class="expand-composer">${iconButton("expand","expand","调整输入框大小")}</span></div>${attachments()}</div>
      <div class="prompt-tools">${left}
        <div class="tools-end">${right}<button class="send" type="submit" aria-label="发送" ${!prompt.trim()&&!hasAttachments()?"disabled":""}>${glyph("up",17)}</button></div></div>
    </div>
    ${agent && !inWork ? `<div class="space-row">${menuButton(glyph("folder")+escape(space)+glyph("chevron",10),"space","默认空间")}</div>` : ""}
  </form>`;
}
function shortLinks(inWork = false) {
  if (mode==="agent" && !inWork) {
    return `<div class="shorts skills" id="skills-quick">
      ${lc.data.skills.map(item=>action(escape(item.name),"lc-skill",`data-value="${escape(item.id)}" aria-pressed="${lc.state.skillIds.includes(item.id)}"`,"pill")).join("")}
      ${action("更多技能","menu",'data-menu="skills"',"pill")}</div>`;
  }
  const choices = inWork ? [...quickLinks.filter(item=>item[2]!=="ex1"),["Skill 包","agent","skills"],["操作演示","apps","tutorials"],["我的项目","spark","projects"],["风格库","template","templates"]] : quickLinks;
  return `<div class="shorts">${choices.map(([title,icon,id])=>action(glyph(icon,15)+title,"quick-link",`data-id="${id}"`,"pill")).join("")}</div>`;
}
function mediaId(item, prefix = "asset") {
  const id = `${prefix}-${item.id ?? item.title}`;
  catalog.set(id,item);
  return escape(id);
}
function poster(item) {
  const path = item?.src || item?.poster || "";
  const playable = item?.video || (/\.(?:webm|mp4)(?:\?|$)/i.test(path) ? path : "");
  if (!path && !playable) return `<span class="poster symbol">${glyph("spark",30)}</span>`;
  if (playable) return `<span class="poster"><video muted loop playsinline preload="none" poster="${escape(item.poster || "")}" src="${escape(playable)}"></video></span>`;
  return `<span class="poster"><img src="${escape(path)}" alt="${escape(item.title)}"></span>`;
}
function tile(item, key, skill = false) {
  const id=mediaId(item,key);
  return `<button class="${skill ? "skill-card" : "tile"}" data-action="${skill ? "apply-skill" : "preview-item"}" data-id="${id}">
    ${poster(item)}${skill ? `<span class="hover-copy"><span>${escape(item.description || "")}</span><span>运用技能</span></span>` : ""}
    <strong>${escape(item.title)}</strong></button>`;
}
function heroCards() {
  const stories = lc.dress(media.hero);
  return `<div class="carousel"><div class="feature-strip" id="features">${stories.map(item=>
    `<button class="feature-card" data-action="hero-card" data-id="${mediaId(item,"hero")}">${poster(item)}<span class="feature-copy"><strong>${escape(item.title.toUpperCase())}</strong><span>${escape(item.description)}</span></span></button>`
  ).join("")}</div>${action(glyph("right",16),"carousel-next",'data-target="features" aria-label="向右滚动"',"ic carousel-next")}</div>`;
}
function templateStrip() {
  return `<div class="template-strip"><a class="strip-title" href="#templates">一键套用<b>风格</b>模板<span class="pill">试试模板</span></a>${lc.dress(media.templates,lc.templates()).map(item=>tile(item,"strip")).join("")}</div>`;
}
// 原版分类区：卡片数量和配图照旧，分类名和卡片换成 LemonCut 的模板、Skill、口播、教程
const lcSectionNames = {
  agent:["知识讲解","产品与讲解","社交与数据","人物口播","操作演示","对话修改","Skill 与风格","新品发布","三步教程","增长故事","知识口播","更多风格"],
  marketing:["产品介绍","知识讲解","社交快闪","数据展示","Skill 风格包"]
};
function lcSections(list, names) {
  const skill = section === "技能";
  const pool = lc.pool();
  const order = ["explainer","product","social","data","talking","tutorial","skill"];
  const ordered = [...pool].sort((a,b)=>order.indexOf(a.category || a.lcKind)-order.indexOf(b.category || b.lcKind));
  let offset = 0;
  const groups = list.map((name,index)=>{
    const originals = media.skills[name] || (index===0 ? baseSkills : []);
    const cards = lc.dress(originals, ordered, offset);
    offset += originals.length;
    return [names[index] || name, cards];
  });
  return `<div class="select-pills" aria-label="技能和模板">
    ${["技能","模板"].map(name=>action(name,"section",`data-value="${name}" aria-pressed="${section===name}"`,section===name ? "active-glow" : "")).join("")}</div>
    <div class="category-row" aria-label="技能分类">${groups.map(([name])=>action(name,"category",`data-value="${name}" aria-current="${category===name}"`,"category")).join("")}</div>
    ${skill ? groups.map(([name,cards],index)=>cards.length ? `<section class="categorised" data-name="${escape(name)}"><h2>${escape(name.slice(0,2))}<b>${escape(name.slice(2))}</b></h2>
        <div class="skill-grid">${cards.map(item=>tile(item,`lc-skill${index}`,true)).join("")}</div></section>` : "").join("")
      : `<div class="tile-grid">${lc.dress(media.templates,lc.templates()).map(item=>tile(item,"agent-template")).join("")}</div>`}`;
}
function skillSections(list = categories) {
  if (list===categories) return lcSections(list, lcSectionNames.agent);
  if (list===marketingCategories) return lcSections(list, lcSectionNames.marketing);
  const skill = section === "技能";
  return `<div class="select-pills" aria-label="技能和模板">
    ${["技能","模板"].map(name=>action(name,"section",`data-value="${name}" aria-pressed="${section===name}"`,section===name ? "active-glow" : "")).join("")}</div>
    <div class="category-row" aria-label="技能分类">${list.map(name=>action(name,"category",`data-value="${name}" aria-current="${category===name}"`,"category")).join("")}</div>
    ${skill ? list.map((name,index)=>{
      const entries = media.skills[name] || (index===0 ? baseSkills : []);
      return entries.length ? `<section class="categorised" id="category-${categories.indexOf(name)}"><h2>${escape(name.slice(0,2))}<b>${escape(name.slice(2))}</b></h2>
        <div class="skill-grid">${entries.map(item=>tile(item,`skill${index}`,true)).join("")}</div></section>` : "";
    }).join("") : `<div class="tile-grid">${media.templates.map(item=>tile(item,"agent-template")).join("")}</div>`}`;
}
function home() {
  return `${topbar()}<section class="hero"><h1>今天想创作什么？</h1>${modeBar()}${composer()}${shortLinks()}</section>
  <div class="home-sections">${mode==="agent" ? skillSections() : heroCards()+templateStrip()+lowerFeatures()}</div>`;
}
const showcases = {
  story: ["开始创作","查看全部模板"],
  motion: ["使用 Skill","查看全部 Skill"],
  recast: ["使用口播","查看全部口播"]
};
// 原版展示区与功能区：图片照旧，标题、说明、按钮换成 LemonCut
const lcShowcaseText = {
  story: ["LEMONCUT 风格模板","选一套风格模板放进创作框，再写下你的视频需求。"],
  motion: ["SKILL 风格包","Skill 决定画面风格和动效，选好后生成的每条视频都是这个味道。"],
  recast: ["LEMONCUT 人物口播","选一段口播当参考，生成同款口播视频，字幕可以再改。"]
};
const lcHighlights = {
  astra: ["LEMONCUT 智能体","说出需求，智能体规划脚本、风格和配音；做完还能接着对话修改。","agent"],
  claude: ["暂停改字 · 对话修改","成片暂停后直接改字幕，或者告诉智能体“把第 2 段改成……”。","tutorial:1"],
  influencer: ["人物口播","选一段人物口播当参考，生成同款口播视频。","talking"],
  oneMinute: ["操作演示","两段教程视频，几分钟学会 LemonCut。","marketing-studio"]
};
function showcase(key, source) {
  const [startLabel, moreLabel] = showcases[key];
  const lists = { story: lc.templates(), motion: lc.pool().filter(row=>row.lcKind==="skill").concat(lc.templates()), recast: lc.pool().filter(row=>["talking","tutorial"].includes(row.lcKind)).concat(lc.templates()) };
  const lcRows = lists[key];
  const [title, description] = lcShowcaseText[key];
  const item = {...source,title,description,gallery:lc.dress(source.gallery,lcRows)};
  const cards = item.gallery.filter(entry=>!entry.grid || entry.grid.y<800).map(entry => {
    const { width, height, x, y } = entry.grid || {};
    const style = entry.grid ? `--sx:${100*x/1595}%;--sw:${100*width/1595}%;--sy:${y}px;--sh:${height}px;` : "";
    const artwork = entry.poster || entry.video ? poster(entry) : '<span class="poster"></span>';
    const label = entry.title || `${item.title} ${entry.index+1}`;
    return `<button type="button" class="showcase-card tile" style="${style}--span:${entry.columns||1};--aspect:${entry.width||9}/${entry.height||16}" ${entry.grid ? 'data-positioned' : ''}
      data-action="${entry.lcKind==="pending" ? "unsupported" : "showcase-preview"}" data-id="${mediaId({...entry,title:label,showcase:key},key)}" aria-label="${escape(label)}">
      ${artwork}<span>${entry.title ? `<strong>${escape(entry.title)}</strong>` : ""}${key==="story" ? `<em>${glyph("spark",12)}使用模板</em>` : ""}</span></button>`;
  }).join("");
  return `<section class="showcase-frame showcase-${key}" aria-labelledby="showcase-${key}">
    <header><h2 id="showcase-${key}">${escape(item.title)}</h2><p>${escape(item.description)}</p>
      ${action(startLabel,"quick-link",`data-id="${key}"`,"showcase-cta")}</header>
    <div class="showcase-viewport" aria-label="${escape(item.title)}">${cards}</div>
    <footer>${action(moreLabel+glyph("right",14),"goto",`data-value="${({story:"templates",motion:"use-cases",recast:"talking"})[key]}"`,"showcase-more")}</footer>
  </section>`;
}
function lowerFeatures() {
  const entries = Object.entries(media.sections || {}).filter(([,item])=>item && !Array.isArray(item) && item.title);
  return entries.length ? `<div class="features-lower">${entries.map(([key,item])=>{
    if (showcases[key] && item.gallery) return showcase(key,item);
    const [title,description,target] = lcHighlights[key] || [item.title,item.description,""];
    return `<section class="highlights"><div>
    <h2>${escape(title)}</h2><p>${escape(description)}</p>
    ${action("开始创作",target ? "lc-example" : "unsupported",`data-value="${target}"`,"primary")}</div>${poster({...item,title})}</section>`;
  }).join("")}</div>` : "";
}
function viewResults(items = results, filter = galleryFilter) {
  const rows = items.filter(item=>filter==="全部" || kinds[item.kind]===filter);
  return `<div class="generated ${galleryLayout==="list"?"list-view":""}" style="--grid-size:${gallerySize}">
    ${rows.map(item=>{
      const selecting = view==="assets" && librarySelection;
      const checked=libraryPicked.has(item.id);
      return `<button class="result-card ${selecting?"library-pick-card":""}" data-action="${selecting?"library-pick":"resume-result"}" data-id="${escape(item.id)}" ${selecting ? `aria-pressed="${checked}"` : ""}><span class="label">${kinds[item.kind]}</span>${item.status==="pending" || item.failed ? `<span class="poster symbol">${escape(item.text || "生成中…")}</span>` : poster(item)}<p>${escape(item.title)}</p></button>`;
    }).join("")}</div>`;
}
function workpage() {
  return `${topbar(true)}<div class="workpage">${viewResults()}
    <div class="work-bottom">${shortLinks(true)}<div class="work-tools">${modeBar(true)}${composer(true)}</div></div></div>`;
}
function renderTemplates() {
  const sections = ["爆款","产品介绍","知识讲解","数据展示","人物口播"];
  const visible = matchedTemplates();
  return `${topbar()}<section class="hero template-hero"><h1>风格模板已就绪，选一个开始创作</h1>
    <form class="template-search" id="template-form"><input id="template-query" type="search" aria-label="搜索模板" placeholder="搜索模板" value="${escape(templateQuery)}"><button type="submit" aria-label="搜索模板">${glyph("search",19)}</button></form>
    <div class="shorts">${sections.map(name=>action(name,"template-filter",`data-value="${name}" aria-pressed="${templateFilter===name}"`,"pill")).join("")}</div></section>
    <section class="template-content">
    <h2>探索模板</h2><div class="template-topics">${templateTopics.map(name=>action(name,"template-filter",`data-value="${name}" aria-pressed="${templateFilter===name}"`,"topic")).join("")}
    ${menuButton(glyph("grid")+"更多类型"+glyph("right",14),"template-types","更多类型","topic")}</div>
    <section class="viral-templates"><header><h2>${["全部","爆款"].includes(templateFilter)?"全部风格模板":escape(templateFilter)}</h2>${action("查看全部模板","template-filter",'data-value="全部"',"primary")}</header>
    <div id="template-list" class="tile-grid">${visible.map(item=>tile(item,"template")).join("") || '<div class="subtle-empty">没有符合条件的模板</div>'}</div></section></section>`;
}
function matchedTemplates() {
  return lc.templates(templateFilter, templateQuery);
}
function assetPage(elements = false) {
  const tabs = elements ? ["元素","品牌工具箱"] : ["作品","智能体","Director"];
  const activeTab = elements ? elementTab : libraryTab;
  const filters = elements ? ["全部","AI 网红","产品","角色","场景","风格","道具"] : ["全部","视频","图像","音频"];
  const onlyFavorite = selectedAsset==="收藏夹";
  const targetKind = selectedAsset==="图像" ? "图片" : onlyFavorite ? "全部" : selectedAsset || "全部";
  const matching = savedAssets.filter(item=>(!onlyFavorite || favorites.includes(item.id)) && (targetKind==="全部" || kinds[item.kind]===targetKind));
  const libraryResults = results.filter(item=>(!onlyFavorite || favorites.includes(item.id)) && (activeTab==="智能体" ? item.kind==="agent" : item.kind!=="agent"));
  const elementResults = elementsData.filter(item=>item.tab===elementTab && (!selectedAsset || selectedAsset==="全部" || item.category===selectedAsset));
  const showResults = !elements && activeTab!=="Director" && (libraryResults.some(item=>targetKind==="全部" || kinds[item.kind]===targetKind) || (activeTab==="作品"&&matching.length));
  const emptyTitle = elements ? elementTab==="元素"?"暂无元素":"暂无品牌" : libraryTab==="作品"?"暂无"+(["视频","图像","音频"].includes(selectedAsset)?selectedAsset:"视频"):libraryTab==="智能体"?"暂无智能体项目":"还没有项目";
  const emptyDetail = elements ? "创建可在多次生成中复用的"+(elementTab==="元素"?"元素":"品牌") : libraryTab==="作品"?"创建视频即可在此处观看。":"现在就开始创作吧。";
  return `${topbar()}<section class="library-view"><h1 class="visually-hidden">${elements?"元素":"资产"}</h1>
    <div class="select-pills">${tabs.map(name=>action(name,"library-tab",`data-value="${name}" aria-pressed="${activeTab===name}"`)).join("")}</div>
    <div class="library-tools"><div class="library-filters">${filters.map(name=>action(name,"asset-filter",`data-value="${name}" aria-pressed="${(selectedAsset || "全部")===name}"`)).join("")}
    ${!elements && !librarySelection ? action(glyph("spark",14)+"收藏夹","asset-filter",'data-value="收藏夹"') : ""}</div>
    ${librarySelection && !elements ? libraryToolbar() : `<div class="library-filters">${action(glyph("check",14)+(librarySelection?"取消":"选择"),"library-select","","control")}
    ${elements?"":menuButton(escape(selectedAsset || "全部")+glyph("chevron",13),"asset-scope","资产范围")}</div>`}</div>
    ${elements && elementResults.length ? `<div class="tile-grid">${elementResults.map(item=>tile(item,"element")).join("")}</div>` : !elements && activeTab==="Director" && drafts.length && targetKind==="全部" ? `<div class="dr-project-list">${director.cards(drafts).projects}</div>` : showResults ? `${viewResults(libraryResults,targetKind)}${activeTab==="作品"?`<div class="tile-grid">${matching.map(item=>{
      const source={...item,src:uploadedUrls.get(item.id) || ""};
      return librarySelection ? `<button class="tile library-pick-card" data-action="library-pick" data-id="${escape(item.id)}" aria-pressed="${libraryPicked.has(item.id)}">${poster(source)}<strong>${escape(item.title)}</strong></button>` : tile(source,"uploaded");
    }).join("")}</div>`:""}`:
      `<div class="library-empty">${glyph(elements?"brand":"template",36)}<strong>${emptyTitle}</strong><p>${emptyDetail}</p>
      ${elements ? action(glyph("plus")+"创建"+(elementTab==="元素"?"元素":"品牌"),"new-asset","","white-pill") : action(glyph("plus")+(libraryTab==="作品"?"生成视频":"开始创作"),"goto",`data-value="${({作品:"video",智能体:"agent",Director:"director"})[libraryTab]}"`,"white-pill")}</div>`}
    </section>`;
}
function libraryToolbar() {
  const disabled=libraryPicked.size ? "" : "disabled";
  return `<div class="library-filters library-batch" role="toolbar" aria-label="批量操作"><span>已选择 ${libraryPicked.size} 项</span>
    ${action("用于创作","library-director",disabled)}${action("添加到收藏夹","library-favorite",disabled)}
    ${action("下载","library-download",disabled)}${action("删除","library-remove",disabled)}${action("取消","library-select")}</div>`;
}
function libraryItems() {
  return [...results,...savedAssets].filter(item=>libraryPicked.has(item.id));
}
function endLibrarySelection() {
  librarySelection=false;
  libraryPicked.clear();
}
function directorPage() {
  const { projects, demos } = director.cards(drafts);
  return `${topbar()}<section class="director-hero">
    <video class="director-hero-backdrop" poster="./assets/director-landing.webp" src="https://cdn.pollo.ai/prod/public/video/director/create_backgroundvideo_v2.mp4" autoplay muted playsinline loop preload="none" controlslist="nodownload" aria-hidden="true"></video>
    <h1>一句话生成，<br>对话改到<b>满意</b></h1>
    <div class="director-actions">
    ${action(`<span>${glyph("director",30)}</span><strong>生成新视频</strong><small>写下需求，智能体做出第一版</small>`,"new-draft","","director-card")}
    ${action(`<span>${glyph("video",30)}</span><strong>导入素材</strong><small>从资产库或“我的项目”中选择</small>`,"director-import","","director-card")}
    </div></section>
    <section class="director-projects"><div><h2>我的项目</h2>
      ${projects?`<div class="dr-project-list">${projects}</div>`:`<div class="director-empty">${glyph("template",48)}<p>还没有项目。现在就开始创作吧。</p></div>`}</div>
      <div><h2 class="dr-examples-title">示例项目</h2><div class="dr-examples">${demos}</div></div></section>`;
}
function marketingPage() {
  const pool = lc.pool();
  return `${topbar()}<section class="hero marketing-hero"><h1>看操作演示，几分钟学会用 LemonCut 做视频</h1>${composer()}
    <div class="shorts">${tutorialChips.map(([title,target])=>action(title,"lc-example",`data-value="${target}" aria-pressed="false"`,"pill")).join("")}</div></section>
    <section class="home-sections marketing-sections"><div class="marketing-tools"><a class="marketing-ad" href="#marketing-studio" data-action="lc-example" data-value="tutorial:0" aria-label="操作演示"><strong>操作演示</strong><p>两段教程视频：一键使用模板，暂停改字与对话修改。</p><span class="primary">播放</span></a>
    <div class="marketing-shortcuts">${marketingRows.map((row,index)=>`<div class="carousel"><div class="marketing-carousel" id="marketing-${index}">
    ${row.map((label,i)=>{const entry=pool.length ? pool[(index*row.length+i)%pool.length] : null;return action(glyph(["video","template","director","brand","image"][i%5],23)+escape(entry?.title || ""),"preview-item",`data-id="${entry ? mediaId(entry,"lc-tool") : ""}"`,"marketing-tool");}).join("")}</div>${action(glyph("right",16),"carousel-next",`data-target="marketing-${index}" aria-label="向右滚动"`,"ic carousel-next")}</div>`).join("")}</div></div>${skillSections(marketingCategories)}</section>`;
}
const appRoutes = [["use-cases","Skill 风格包"],["image-use-cases","风格模板"],["video-effects","人物口播"],["photo-effects","操作演示"]];
const lcAppTabs = { "use-cases":["Skill 风格包","全部"], "image-use-cases":["全部","产品介绍","知识讲解","数据展示","社交快闪"], "video-effects":["人物口播","全部"], "photo-effects":["操作演示","全部"] };
const videoAppCategories = ["视频工具","市场营销","电商广告","社媒","音乐","链接转视频","动漫","生活方式","娱乐","电影制作","故事","名人","教育","商业"];
const imageAppCategories = ["图片工具","电商广告","社媒","商业","设计"];
const effectCategories = ["热门","节日","动漫","生活方式","娱乐"];
const mediaCollections = {
  市场营销:"视频广告", 电商广告:"电子商务", 社媒:"社交内容", 音乐:"音乐视频", 链接转视频:"UGC视频",
  动漫:"故事视频", 生活方式:"创意工具", 娱乐:"故事视频", 电影制作:"电影美学", 故事:"故事视频", 名人:"动作模仿", 教育:"解说视频", 商业:"视频广告", 设计:"设计", 图片工具:"设计"
};
function appsPage() {
  const tabs=lcAppTabs[view] || lcAppTabs["use-cases"];
  const active=tabs.includes(appsCategory)?appsCategory:tabs[0];
  const kinds={ "Skill 风格包":"skill","人物口播":"talking","操作演示":"tutorial" };
  const groups={ 产品介绍:"product",知识讲解:"explainer",数据展示:"data",社交快闪:"social" };
  const list=lc.pool().filter(row=>active==="全部" || row.lcKind===kinds[active] || row.category===groups[active]);
  const originals=view.endsWith("effects") ? media.templates : media.hero;
  const entries=lc.dress(originals.slice(0,Math.max(list.length,1)).length >= list.length ? originals.slice(0,list.length) : Array.from({length:list.length},(_,i)=>originals[i%originals.length]),list);
  return `${topbar()}<section class="route-content apps-page" aria-label="Skill 风格包"><nav class="app-route-tabs" aria-label="内容类型">${appRoutes.map(([id,label])=>`<a href="#${id}" ${id===view?'aria-current="page"':""}>${label}</a>`).join("")}</nav>
    <div class="category-row" role="tablist" aria-label="分类">${tabs.map(name=>action(name,"app-category",`data-value="${name}" role="tab" aria-selected="${active===name}" aria-current="${active===name}"`)).join("")}</div>
    <h2>${escape(active)}</h2><div class="tile-grid app-tile-grid">${entries.map(item=>`<article class="tile app-tile">${poster(item)}<strong>${escape(item.title)}</strong>${action(item.lcKind==="tutorial"?"播放":"使用","app-tool",`data-id="${mediaId(item,"app")}"`,"primary")}</article>`).join("")}</div></section>`;
}
const lcInfoPages = {
  guide: ["使用说明","了解详情","lc-guide"],
  language: ["语言","选择语言","locale"],
  theme: ["主题","选择主题","lc-theme"],
  batches: ["批量任务","查看批量任务","lc-batches"],
};
function notHome() {
  switch (view) {
    case "create": case "video": case "image": case "agent": return workpage();
    case "templates": case "talking": return renderTemplates();
    case "assets": return assetPage(false);
    case "elements": return assetPage(true);
    case "director": return directorPage();
    case "motion": case "recast": return showcaseUI.render(view);
    case "ad-library": return topbar()+adLibrary.render(glyph);
    case "use-cases": case "image-use-cases": case "video-effects": case "photo-effects": return appsPage();
    case "marketing-studio": return marketingPage();
    case "pricing": return `${topbar()}<section class="route-content pricing-page">${planUI.render(glyph,demoPlan)}</section>`;
    default: { const [title,label,command] = lcInfoPages[view] || [routes[view] || "LemonCut","了解详情","help"]; return `${topbar()}<section class="route-content"><h1>${escape(title)}</h1>${action(label,command,"","primary")}</section>`; }
  }
}
function syncLemonCut() {
  results = lc.results();
  savedAssets = lc.libraryAssets();
  drafts = lc.projects();
  elementsData = lc.elements();
}
function render() {
  closeMenu();
  catalog.clear();
  syncLemonCut();
  document.body.classList.toggle("dr-editor-page", !!directorId);
  document.body.classList.toggle("ad-library-page",view==="ad-library");
  if (directorId && director.render(directorId, main)) {
    main.className = "";
    document.title = "我的项目 | LemonCut";
    return;
  }
  director.leave();
  renderShell();
  main.className = ["home","templates","talking","marketing-studio"].includes(view) ? "home" : "";
  const standalone=["motion","recast","ad-library"].includes(view);
  main.innerHTML = (view==="home" ? home() : notHome()) + (standalone ? "" : navigationMobile());
  if (["motion","recast"].includes(view)) showcaseUI.bind(main);
  if (view==="ad-library") adLibrary.bind(main,()=>flash(lc.UNSUPPORTED));
  document.title = `${routes[view] || "首页"} | LemonCut`;
}

function options(name, choices, selected, unavailable = []) {
  return `<div class="option-row">${choices.map(value=>`<button class="option" data-action="choose-param" data-param="${name}" data-value="${escape(value)}" aria-pressed="${String(value)===String(selected)}" ${unavailable.includes(value)?"disabled":""}>${escape(value)}</button>`).join("")}</div>`;
}
const field = (title, body) => `<fieldset><legend>${title}</legend>${body}</fieldset>`;
function menuRow(label, command, value = "", selected = false, iconName = "") {
  return `<button class="menu-row" type="button" data-action="${command}" data-value="${escape(value)}" aria-selected="${selected}">${iconName?glyph(iconName,15):""}${escape(label)}${selected?`<span>${glyph("check",13)}</span>`:""}</button>`;
}
function menuContent(name) {
  if (lcModes.includes(mode)) {
    const html = lc.menu(name, glyph);
    if (html !== null) return html;
  }
  const config = modelUI.menu(name,{kind:mode,model:selectedModels[mode],type:types[mode],params:params[mode],audio},glyph);
  if (config !== null) return config;
  switch(name) {
    case "advanced": return `<div class="menu-title">高级设置</div><div class="menu-body">${field("输出数量",options("count",[1,2,3,4],params[mode]?.count || 1))}${field("画面风格",options("style",["默认","电影","动漫","写实"],params[mode]?.style || "默认"))}</div>`;
    case "attach": return menuRow("上传文件","upload","",false,"up")+menuRow("从资产中选择","browse-assets","",false,"archive");
    case "extras": return menuRow("添加元素","goto","elements",false,"brand")+menuRow("添加品牌","goto","elements",false,"folder");
    case "skills": return `<input class="menu-search" data-menu-search placeholder="搜索技能" aria-label="搜索技能">${categories.map(title=>menuRow(title,"choose-skill",title,selectedSkill===title,"spark")).join("")}`;
    case "space": return `<div class="menu-title">空间</div>${spaces.map(name=>menuRow(name,"choose-space",name,space===name,"folder")).join("")}${menuRow("创建空间","new-space","",false,"plus")}`;
    case "generation": return `<div class="menu-title">生成模式</div><div class="menu-body">
      ${field("思考模式",`<input type="range" aria-label="思考模式" id="thought-level" min="0" max="2" value="${generation.thought}"><div id="thought-value">${["快速","中等","高"][generation.thought]}</div>`)}
      ${field("执行模式", [["一键托管","能够独立完成任务"],["分步骤确认","每一步操作前都会与您确认"]].map(([name,description])=>
        `<button class="menu-row generation-choice" data-action="set-execution" data-value="${name}" aria-pressed="${generation.execution===name}"><span><b>${name}</b><small>${description}</small></span>${generation.execution===name ? glyph("check",13) : ""}</button>`).join(""))}</div>`;
    case "credits": return `<div class="menu-title">本月生成</div><div class="menu-body"><strong>${lc.monthCount()}</strong> 条视频 · 共 ${lc.data.videos.length} 条</div>`+menuRow("我的项目","goto","director",false,"director");
    case "profile": return '<div class="menu-title">个人资料</div>'+[
      ["资产库","goto","assets","archive"],["我的项目","goto","director","crown"],["风格库","goto","templates","book"],
      ["Skill 风格包","goto","use-cases","gift"],["人物口播","goto","talking","coins"],
      ["操作演示","goto","marketing-studio","clock"],["批量任务","lc-batches","","gift"],
      ["使用说明","lc-guide","","help"],["主题","lc-theme","","agent"],["语言","locale","","globe"],
      ["我的账户","account-settings","我的账户","agent"],["退出登录","account-signout","","right"]
    ].map(([title,command,value,icon])=>menuRow(title,command,value,false,icon)).join("");
    case "gallery-filter": return ["全部","视频","图片","音频","智能体"].map(name=>menuRow(name,"set-gallery-filter",name,name===galleryFilter)).join("");
    case "asset-scope": return ["全部","视频","图像","音频"].map(name=>menuRow(name,"asset-filter",name,name===(selectedAsset||"全部"))).join("");
    case "grid-size": return [["小","134px"],["常规","168px"],["大","220px"]].map(([name,size])=>menuRow(name,"set-gallery-size",size,gallerySize===size)).join("");
    case "template-types": return [...templateTopics].map(name=>menuRow(name,"template-filter",name,templateFilter===name)).join("");
    default: return "";
  }
}
function closeMenu() {
  if (!openMenu) return;
  if (popover.matches(":popover-open")) popover.hidePopover();
  menuAnchor?.setAttribute("aria-expanded","false");
  openMenu="";
  menuAnchor=null;
}
function locateMenu(anchor) {
  const rect=anchor.getBoundingClientRect();
  const size=popover.getBoundingClientRect();
  popover.style.left=Math.max(8,Math.min(rect.left,innerWidth-size.width-8))+"px";
  const y=rect.bottom+size.height+9 <= innerHeight ? rect.bottom+5 : Math.max(8,rect.top-size.height-5);
  popover.style.top=y+"px";
}
function showMenu(name, anchor) {
  if (openMenu===name && menuAnchor===anchor) { closeMenu(); return; }
  closeMenu();
  openMenu=name;
  menuAnchor=anchor;
  popover.innerHTML=menuContent(name);
  modelUI.bind(popover);
  anchor.setAttribute("aria-expanded","true");
  popover.showPopover();
  locateMenu(anchor);
  popover.querySelector("input[type=search],.menu-search")?.focus();
}
function rerenderMenu(name) {
  const anchor = menuAnchor;
  popover.innerHTML = menuContent(name);
  modelUI.bind(popover);
  if (anchor) locateMenu(anchor);
}
function overlay(title, content) {
  closeMenu();
  dialog.className="";
  dialog.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${escape(title)}</h2>${iconButton("close","close-dialog","关闭")}</div><div class="dialog-body">${content}</div>`;
  if (!dialog.open) dialog.showModal();
}
function closeDialog() {
  if (dialog.open) dialog.close();
}
function showPricing(model = requestedUpgradeModel, kind = requestedUpgradeKind) {
  closeMenu();
  requestedUpgradeModel=model;
  requestedUpgradeKind=kind;
  dialog.className="pricing-dialog";
  const offset=dialog.querySelector(".pricing-scroll")?.scrollTop || 0;
  dialog.innerHTML=`<div class="pricing-status">当前套餐：${escape(demoPlan)} · 可用 ${escape(demoCredits)} 额度</div>${iconButton("close","close-dialog","关闭")}<div class="pricing-scroll">${planUI.render(glyph,demoPlan)}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.querySelector(".pricing-scroll").scrollTop=offset;
}
function setModel(value) {
  selectedModels[mode]=value;
  if (params[mode]) params[mode]=modelUI.normalize(mode,value,types[mode],params[mode]);
}
function previewItem(item) {
  if (!item) return;
  const id=mediaId(item,"preview");
  overlay(item.title,`${poster(item)}<p>${escape(item.fullDescription || item.description || "")}</p>
    <div class="dialog-controls">${action("关闭","close-dialog","","pill")}${action("使用模板","use-template",`data-id="${id}"`,"primary")}</div>`);
  dialog.querySelector("video")?.play().catch(()=>{});
}
function showcasePreview(item) {
  if (!item) return;
  const filename = item.poster || "";
  const preview = item.video ? `<video class="showcase-preview-video" controls playsinline preload="metadata" poster="${escape(filename)}" src="${escape(item.video)}"></video>` : poster(item);
  const label = item.showcase === "story" ? "重新生成" : showcases[item.showcase][0];
  overlay(item.title, `${preview}<div class="dialog-controls">${action(label,"use-showcase",`data-id="${item.showcase}" data-value="${escape(item.id)}"`,"primary")}</div>`);
  dialog.querySelector("video")?.play().catch(()=>{});
}
function simpleForm(title,key,placeholderText) {
  overlay(title,`<form data-form="${key}"><label class="field">名称<input name="title" required maxlength="60" placeholder="${placeholderText}"></label><div class="dialog-controls">
    ${action("取消","close-dialog","","pill")}<button class="primary" type="submit">创建</button></div></form>`);
  dialog.querySelector("input")?.focus();
}
function directorImportEntries() {
  if (importTab === "上传内容") return savedAssets;
  return results.filter(item=>item.lc && !item.lcBatch && item.status==="ready").map(item=>({...item,kind:"video"}));
}
function directorImport() {
  closeMenu();
  const kindsByFilter = { 视频:"video", 图像:"image", 音频:"audio" };
  const list = directorImportEntries().filter(item=>importFilter==="全部" || item.kind===kindsByFilter[importFilter]);
  const upload = importTab==="上传内容" && (!list.length || savedAssets.length===0);
  dialog.className="dr-import";
  dialog.innerHTML=`<header class="dr-import-head"><h2 class="visually-hidden" id="dialog-title">导入素材</h2>
    ${["上传内容","作品"].map(tab=>action(tab,"director-import-tab",`data-value="${tab}" aria-pressed="${tab===importTab}"`)).join("<i></i>")}${iconButton("close","close-dialog","关闭")}</header>
    <div class="dr-import-body"><div class="dr-import-filters" aria-label="媒体类型">${["全部","视频","图像","音频"].map(filter=>action(filter,"director-import-filter",`data-value="${filter}" aria-pressed="${filter===importFilter}"`)).join("")}</div>
    ${upload ? action(glyph("up",26)+"<span>将媒体文件拖放到此处或点击上传。</span><small>不可包含裸露、暴力、血腥和非法内容。</small>","upload","","import-drop") : ""}
    ${list.length ? `<div class="dr-import-grid">${list.map(item=>{
      const src=uploadedUrls.get(item.id) || item.src || item.poster;
      const image=item.kind==="image" && src ? `<img src="${escape(src)}" alt="">` : item.poster ? `<img src="${escape(item.poster)}" alt="">` : glyph(item.kind==="audio"?"music":"video",28);
      return action(image+`<span>${glyph("check",15)}</span>`,"director-pick",`data-value="${escape(item.id)}" aria-label="${escape(item.title)}" aria-pressed="${item.id===importSelection}"`,"dr-import-item");
    }).join("")}</div>` : !upload ? '<div class="director-empty"><p>还没有可用的作品</p></div>' : ""}</div>
    <footer class="dr-import-foot"><button type="button" class="dr-accent" data-action="director-import-confirm" ${!importSelection ? "disabled" : ""}>选择</button></footer>`;
  if (!dialog.open) dialog.showModal();
}
function refresh(restorePrompt = false) {
  render();
  if (restorePrompt) {
    const box=document.querySelector("#composer textarea");
    if (box) { box.focus(); box.setSelectionRange(box.value.length,box.value.length); }
  }
}
function go(page) {
  if (!routes[page]) return;
  if (location.hash===`#${page}`) { refresh(); return; }
  location.hash=page;
}
function updateRoute() {
  const next=location.hash.slice(1)||"home";
  const editor=next.match(/^director\/([\w-]+)(?:\/v(\d+))?$/i);
  syncLemonCut();
  directorId=editor && (["last-shot","pet-sofa"].includes(editor[1]) || drafts.some(item=>item.id===editor[1])) ? editor[1] : "";
  director.requestVersion?.(editor?.[2] ? Number(editor[2]) : 0);
  view=directorId || editor ? "director" : routes[next] ? next : "home";
  if (["video","image","agent"].includes(view)) mode=view;
  if (view==="talking") templateFilter="人物口播";
  else if (view==="templates" && templateFilter==="人物口播") templateFilter="全部";
  if (view==="marketing-studio") {mode="agent";category="视频广告";}
  selectedAsset="";
  appsCategory="";
  endLibrarySelection();
  render();
  window.scrollTo(0,0);
}
function addGeneration() {
  const text=prompt.trim();
  if (!text && !hasAttachments()) return;
  const kind=["image","audio"].includes(mode) ? "image" : mode;
  lc.create({text: text || (lc.state.reference ? `参考人物口播「${lc.state.reference.name}」做一条视频` : "用我上传的素材做一条视频"), kind}).then(started=>{
    if (!started) return;
    prompt="";
    if (view==="home" || view==="marketing-studio") go(mode==="agent"?"agent":"create");
    else refresh();
  });
}
function quickOpen(key) {
  if (lcExamples[key]) {prompt=lcExamples[key];if (!lcModes.includes(mode)) mode="video";refresh(true);return;}
  if (key==="talking") {go("talking");return;}
  if (key==="styles") {templateFilter="全部";go("templates");return;}
  if (key==="story") {if (view!=="home") go("home"); else refresh(true); window.scrollTo({top:0,behavior:"smooth"}); document.querySelector("#composer textarea")?.focus(); return;}
  if (["influencer","cinema","gta","mcp"].includes(key)) {flash(lc.UNSUPPORTED);return;}
  if (key==="skills" || key==="motion") {go("use-cases");return;}
  if (key==="tutorials") {go("marketing-studio");return;}
  if (key==="projects") {go("director");return;}
  if (key==="recast") {go("talking");return;}
  if (key==="templates") {go(key);return;}
  if (key==="apps") {go("use-cases");return;}
  if (key==="viral") { go("templates"); return; }
  if (key==="cinema") { go("director"); return; }
  const names={story:"故事视频",gta:"GTA电影",motion:"动作模仿",recast:"Recast",influencer:"AI网红"};
  mode="agent";
  selectedSkill=names[key] || "";
  if (view==="home") refresh(true);
  else {go("agent"); refresh(true);}
}
const heroModels = {
  "seed-audio":["audio","Seed Audio 1.5"], magi:["video","MAGI-2"], seedream:["image","Seedream 5.5"],
  "seedance-flash":["video","Seedance 2.5 Flash"], kling:["video","Kling 4.0"], "gpt-image":["image","GPT Image 2.5"],
  astra:["agent","GPT-6.2 Astra"], claude:["agent","Claude Fable 5.2"], gemini:["agent","Gemini 4 Argon"], deepseek:["agent","DeepSeek V4.1 Flash"]
};
function openHeroCard(card) {
  if (!card) return;
  const selection=heroModels[card.id];
  if (selection) {
    const [kind,model]=selection;
    if (model==="Seedance 2.5 Flash" && demoPlan==="免费版") {showPricing(model,kind);return;}
    mode=kind;setModel(model);
    if (kind==="agent") go("agent");
    else {refresh(true);window.scrollTo({top:0,behavior:"smooth"});}
    return;
  }
  if (["mcp","mcp-2","motion","recast","cinema","story","influencer","gta-film"].includes(card.id)) {
    quickOpen(({"mcp-2":"mcp","gta-film":"gta"})[card.id] || card.id);
    return;
  }
  previewItem(card);
}
function streamVideo(event, play) {
  const card=event.target.closest(".feature-card,.tile,.skill-card");
  if (!card || card.contains(event.relatedTarget)) return;
  const video=card.querySelector("video");
  if (play) video?.play().catch(()=>{});
  else video?.pause();
}
main.addEventListener("pointerover", event=>streamVideo(event,true));
main.addEventListener("pointerout", event=>streamVideo(event,false));

document.addEventListener("click", event=>{
  const trigger=event.target.closest("[data-action]");
  if (openMenu && !popover.contains(event.target) && trigger!==menuAnchor && trigger?.dataset.action!=="menu") closeMenu();
  if (!trigger) return;
  const {action:command,id,kind,menu,value,param,target}=trigger.dataset;
  if (trigger.tagName==="A") event.preventDefault();
  const item=catalog.get(id);
  if (unsupported.has(command) || (command==="set-locale" && value!=="简体中文")) { closeMenu(); flash(lc.UNSUPPORTED); return; }
  switch(command) {
    case "menu": showMenu(menu,trigger); break;
    case "goto": closeMenu(); go(value); break;
    case "mode":
      if (mode!==kind) {mode=kind;selectedSkill="";save("recent-mode",mode);refresh();}
      break;
    case "dismiss-banner": bannerVisible=false;save("banner-closed",true);refresh();break;
    case "toggle-sidebar": compact=!compact;save("compact",compact);refresh();break;
    case "expand": expanded=!expanded;refresh(true);break;
    case "audio": audio=!audio;lc.state.voiceOn=audio;refresh();break;
    case "choose-model":
      if (value==="Seedance 2.5 Flash" && demoPlan==="免费版") {showPricing(value,mode);break;}
      setModel(value);
      refresh();break;
    case "choose-type":
      if (mode!=="image" && modelUI.kindForType) mode=modelUI.kindForType(value);
      types[mode]=value;
      if (value==="Pollo Cinema") selectedModels.video="Pollo Cinema 1.0";
      params[mode]=modelUI.normalize(mode,selectedModels[mode],value,params[mode]);
      refresh(true);break;
    case "choose-param":
      if (param==="sound") audio=value==="true";
      params[mode][param]=["count","seconds"].includes(param)?Number(value):["sound","visibility","copyright"].includes(param)?value==="true":value;
      if (trigger.getAttribute("role")==="switch") {
        rerenderMenu(openMenu);
        popover.querySelector(`[data-param="${param}"]`)?.focus();
        break;
      }
      trigger.parentElement.querySelectorAll("[aria-pressed]").forEach(button=>button.setAttribute("aria-pressed",String(button===trigger)));
      if (menuAnchor && openMenu==="params") menuAnchor.textContent=selectedParameterText();
      break;
    case "set-execution": generation.execution=value;refresh();break;
    case "choose-skill": case "quick-skill":
      selectedSkill=selectedSkill===value?"":value;
      refresh(true);break;
    case "choose-space": space=value;refresh();break;
    case "upload": closeMenu();files.click();break;
    case "browse-assets": go("assets");break;
    case "remove-file": if (id==="lc-reference") {lc.state.reference=null;refresh(true);} else lc.removeAttachment(id);break;
    case "quick-link": quickOpen(id);break;
    case "section": section=value;refresh();break;
    case "category":
      category=value;
      main.querySelectorAll(".category-row [data-action=category]").forEach(button=>button.setAttribute("aria-current",String(button.dataset.value===value)));
      (document.getElementById(`category-${categories.indexOf(value)}`) || main.querySelector(`.categorised[data-name="${CSS.escape(value)}"]`))?.scrollIntoView({behavior:"smooth"});
      break;
    case "carousel-next": document.getElementById(target)?.scrollBy({left:420,behavior:"smooth"});break;
    case "apply-skill":
      if (item?.lcKind) {mode="agent";lc.useItem(item);refresh(true);document.getElementById("composer")?.scrollIntoView({block:"center",behavior:"smooth"});break;}
      if (item) {mode="agent";selectedSkill=item.title;refresh(true);document.getElementById("composer")?.scrollIntoView({block:"center",behavior:"smooth"});}
      break;
    case "preview-item": previewItem(item);break;
    case "hero-card": if (item?.lcKind) lcOpenItem(item); else openHeroCard(item);break;
    case "showcase-preview": if (item?.lcKind) previewItem(item); else showcasePreview(item);break;
    case "use-showcase":
      closeDialog();
      if (id==="motion" || id==="recast") showcaseUI.preset(id,value);
      quickOpen(id);break;
    case "use-template":
      if (item?.lcKind==="tutorial" || item?.lcKind==="person" || item?.lcKind==="color") {closeDialog();lcUseOther(item);break;}
      if (item?.lcKind) {lc.useItem(item);closeDialog();if (["home","create","video","agent"].includes(view)) refresh(true);else go("home");break;}
      if (item) {prompt=item.prompt || item.description || item.title;closeDialog();if (view==="home") refresh(true);else {go("create");refresh(true);}}
      break;
    case "close-dialog": closeDialog();break;
    case "new-space": simpleForm("创建空间","workspace","输入空间名称");break;
    case "new-draft": simpleForm("生成新视频","draft","描述你想做的视频，例如：30 秒新品发布视频");dialog.querySelector(".field")?.firstChild?.replaceWith("视频需求");dialog.querySelector(".field input").maxLength=2000;dialog.querySelector("[type=submit]")?.replaceChildren("生成");break;
    case "director-import": importTab="上传内容"; importFilter="全部"; importSelection=""; directorImport();break;
    case "director-import-tab": importTab=value; importFilter="全部"; importSelection=""; directorImport();break;
    case "director-import-filter": importFilter=value; importSelection=""; directorImport();break;
    case "director-pick": importSelection=importSelection===value ? "" : value; directorImport();break;
    case "director-import-confirm": {
      const choice=directorImportEntries().find(row=>row.id===importSelection);
      if (!choice) break;
      closeDialog();
      if (choice.lcLibrary) lc.useLibrary({itemIds:[choice.id]}).then(ok=>ok && go("home"));
      else location.hash=`director/${choice.id}`;
      break;
    }
    case "marketing-tool":
      mode="agent"; selectedSkill=value; refresh(true);
      document.getElementById("composer")?.scrollIntoView({block:"center",behavior:"smooth"});break;
    case "new-asset": simpleForm(elementTab==="元素"?"新建人物":"新建品牌色","asset",elementTab==="元素"?"输入人物名称":"输入颜色值和名称，例如 #FFD400 品牌主色");break;
    case "gallery-layout": galleryLayout=value;save("gallery-layout",value);refresh();break;
    case "gallery-export": {
      const ready=results.filter(row=>row.download);
      overlay("批量下载", ready.length ? `<div class="library-download-list">${ready.map(row=>`<a download="${escape(row.title)}.mp4" href="${escape(row.download)}">${glyph("down",15)}${escape(row.title)}</a>`).join("")}</div>` : "<p>暂无可下载的成片</p>");
      break;
    }
    case "set-gallery-filter": galleryFilter=value;refresh();break;
    case "set-gallery-size": gallerySize=value;refresh();break;
    case "resume-result": {
      const result=results.find(row=>row.id===id);
      if (result?.lc) {lcOpenResult(result);break;}
      if (result) previewItem(result);
      break;
    }
    case "template-filter":
      templateFilter=value;
      refresh();
      main.querySelector(".viral-templates")?.scrollIntoView({behavior:"smooth"});
      break;
    case "asset-filter": selectedAsset=value;libraryPicked.clear();refresh();break;
    case "library-tab":
      if (view==="elements") elementTab=value;
      else libraryTab=value;
      selectedAsset="";endLibrarySelection();refresh();break;
    case "library-select": if (librarySelection) endLibrarySelection(); else librarySelection=true;refresh();break;
    case "library-pick":
      if (libraryPicked.has(id)) libraryPicked.delete(id); else libraryPicked.add(id);
      refresh();main.querySelector(`.library-pick-card[data-id="${CSS.escape(id)}"]`)?.focus();break;
    case "library-favorite":
      favorites=[...new Set([...favorites,...libraryPicked])];save("favorites",favorites);
      endLibrarySelection();refresh();flash("已添加到收藏夹");break;
    case "library-remove":
      if (libraryItems().some(row=>row.lc && !row.lcLibrary)) {flash("LemonCut 暂不支持删除视频，只能删除资产库里的素材");break;}
      overlay("删除作品",`<p>删除所选的 ${libraryPicked.size} 项作品？</p><div class="dialog-controls">${action("取消","close-dialog","","pill")}${action("删除","library-confirm-remove","","primary")}</div>`);
      break;
    case "library-confirm-remove":
      if (libraryItems().every(row=>row.lcLibrary)) {
        const ids=libraryItems().map(row=>row.id);
        closeDialog();endLibrarySelection();
        lc.removeLibraryItems(ids).then(count=>{flash(`已从资产库删除 ${count} 项`);refresh();});
        break;
      }
      results=results.filter(row=>!libraryPicked.has(row.id));savedAssets=savedAssets.filter(row=>!libraryPicked.has(row.id));
      favorites=favorites.filter(id=>!libraryPicked.has(id));
      save("results",results);save("assets",savedAssets);save("favorites",favorites);
      closeDialog();endLibrarySelection();refresh();break;
    case "library-download":
      overlay("下载",`<div class="library-download-list">${libraryItems().filter(item=>item.download || item.src || uploadedUrls.has(item.id)).map(item=>`<a download="${escape(item.title)}" href="${escape(item.download||uploadedUrls.get(item.id)||item.src)}">${glyph("down",15)}${escape(item.title)}</a>`).join("") || "暂无可下载的作品"}</div>`);
      break;
    case "library-director": {
      const picked=libraryItems();
      const itemIds=picked.filter(row=>row.lcLibrary).map(row=>row.id);
      const videoIds=picked.filter(row=>row.lc && !row.lcLibrary && !row.lcBatch && row.status==="ready").map(row=>row.id);
      endLibrarySelection();
      lc.useLibrary({itemIds,videoIds}).then(ok=>ok ? go("home") : refresh());
      break;
    }
    case "app-category":
      appsCategory=value;refresh();break;
    case "app-tool":
      if (item?.lcKind) {lcOpenItem(item);break;}
      if (item) {
        selectedSkill=item.title;
        if (view==="video-effects" || view==="photo-effects") previewItem(item);
        else go(view==="image-use-cases" ? "image" : "agent");
      }
      break;
    case "referral": overlay("推荐有礼",'<p>分享邀请后可获得额度。</p>');break;
    case "account-settings": overlay(value||"我的账户",`<p>演示账户 · ${escape(demoPlan)}</p><p>可用 ${escape(demoCredits)} 额度</p>`);break;
    case "locale": overlay("语言",["简体中文","繁體中文","English"].map(name=>menuRow(name,"set-locale",name,name==="简体中文")).join(""));break;
    case "set-locale": localeName=value;save("locale",value);closeDialog();break;
    case "account-reward": {
      const claimed=load("claimed-credits",false);
      overlay(value,`<p>${claimed?"已领取":"领取免费积分"}</p>${claimed?"":action("领取","account-reward-confirm","","primary")}`);break;
    }
    case "account-reward-confirm":
      if (!load("claimed-credits",false)) {demoCredits+=1;save("demo-credits",demoCredits);save("claimed-credits",true);}
      closeDialog();refresh();flash("已领取");break;
    case "account-signout": overlay("退出登录",`<p>退出当前演示账户？</p><div class="dialog-controls">${action("取消","close-dialog","","pill")}${action("退出","close-dialog","","primary")}</div>`);break;
    case "help": case "social": overlay("Pollo AI","<p>这是本地模拟界面。</p>");break;
    case "pricing-dialog": showPricing("","");break;
    case "billing": planUI.chooseCycle(value); if (dialog.open) showPricing(); else refresh();break;
    case "pricing-credits": planUI.chooseCredits(trigger.dataset.plan,Number(value)); if (dialog.open) showPricing(); else refresh();break;
    case "pricing-packs": document.getElementById("pricing-packs")?.scrollIntoView({behavior:"smooth"});break;
    case "pricing-plan-top": (dialog.querySelector(".pricing-scroll") || window).scrollTo({top:0,behavior:"smooth"});break;
    case "pick-pricing-pack": planUI.choosePack(Number(value)); if (dialog.open) showPricing(); else refresh();break;
    case "simulate-pack": {
      const pack=planUI.selectedPack();
      overlay("积分包",`<p>${pack.amount} 额度 · 模拟充值</p><div class="dialog-controls">${action("返回","pricing-return","","pill")}${action("确认","confirm-pricing-pack","","primary")}</div>`);
      break;
    }
    case "confirm-pricing-pack": demoCredits+=planUI.selectedPack().amount;save("demo-credits",demoCredits);closeDialog();refresh();break;
    case "mock-plan":
      if (planUI.validPlan(value)) overlay("订阅方案",`<p>${escape(value)} · 模拟订阅</p><div class="dialog-controls">${action("返回","pricing-return","","pill")}${action("确认","plan-preview",`data-value="${escape(value)}"`,"primary")}</div>`);
      break;
    case "pricing-return": showPricing();break;
    default:
      if (command?.startsWith("lc-")) lcChoose(command,trigger);
      break;
    case "plan-preview":
      if (!planUI.validPlan(value)) break;
      demoPlan=value;save("demo-plan",demoPlan);
      if (requestedUpgradeModel) {mode=requestedUpgradeKind||mode;setModel(requestedUpgradeModel);}
      requestedUpgradeModel="";requestedUpgradeKind="";closeDialog();refresh();break;
  }
});
document.addEventListener("input", event=>{
  const input=event.target;
  if (input.matches("#composer textarea")) {
    prompt=input.value;
    input.form.querySelector(".send").disabled=!prompt.trim()&&!hasAttachments();
  }
  if (input.matches("[data-menu-search]:not([data-model-search])")) {
    const query=input.value.trim().toLowerCase();
    popover.querySelectorAll(".menu-row").forEach(button=>button.hidden=!button.textContent.toLowerCase().includes(query));
  }
  if (input.id==="param-seconds") {
    params[mode].seconds=Number(input.value);
    document.getElementById("seconds-value").textContent=input.value+"s";
    if (menuAnchor) menuAnchor.textContent=selectedParameterText();
  }
  if (input.id==="model-seed" && params[mode]) params[mode].seed=input.value;
  if (input.id==="thought-level") {
    generation.thought=Number(input.value);
    document.getElementById("thought-value").textContent=["快速","中等","高"][generation.thought];
  }
  if (input.id==="template-query") {
    templateQuery=input.value;
    document.getElementById("template-list").innerHTML=matchedTemplates().map(item=>tile(item,"template")).join("") || '<div class="subtle-empty">没有符合条件的模板</div>';
  }
});
document.addEventListener("submit",event=>{
  const form=event.target;
  if (form.id==="template-form") {event.preventDefault();main.querySelector(".viral-templates")?.scrollIntoView({behavior:"smooth"});return;}
  if (form.id==="composer") {event.preventDefault();addGeneration();return;}
  if (!form.dataset.form) return;
  event.preventDefault();
  const title=String(new FormData(form).get("title")||"").trim();
  if (!title) return;
  if (form.dataset.form==="workspace") {
    if (!spaces.includes(title)) spaces.push(title);
    save("spaces",spaces);
    space=title;
  } else if (form.dataset.form==="draft") {
    closeDialog();
    lc.create({text:title,kind:"video"}).then(started=>started && go("create"));
    return;
  } else if (form.dataset.form==="asset") {
    closeDialog();
    lc.createElement(elementTab,title).then(ok=>ok && refresh());
    return;
  }
  closeDialog();
  refresh();
  flash("已创建");
});
function importFiles(incoming) {
  const items=[...incoming].slice(0,10).filter(file=>/^(image|video)\//.test(file.type));
  if (!items.length) {flash("LemonCut 只支持图片或视频素材");return;}
  if (["assets","director"].includes(view)) {
    lc.uploadToLibrary(items,()=>{if (view==="director" && dialog.open) {importSelection=savedAssets[0]?.id || "";directorImport();}});
    return;
  }
  lc.uploadAttachments(items);
}
files.addEventListener("change",()=>{
  importFiles(files.files);
  files.value="";
});
dialog.addEventListener("dragover",event=>{
  if (event.target.closest(".import-drop")) event.preventDefault();
});
dialog.addEventListener("drop",event=>{
  if (!event.target.closest(".import-drop")) return;
  event.preventDefault();
  importFiles(event.dataTransfer.files);
});
document.addEventListener("keydown",event=>{
  if (event.key==="Escape" && openMenu) {const anchor=menuAnchor;closeMenu();anchor?.focus();}
  if (event.key==="Enter" && (event.metaKey||event.ctrlKey) && event.target.matches("#composer textarea")) {
    event.preventDefault();
    event.target.form.requestSubmit();
  }
});
window.addEventListener("resize",()=>{if(menuAnchor)locateMenu(menuAnchor);});
window.addEventListener("hashchange",updateRoute);
function lcOpenItem(item) {
  if (item.lcKind==="pending") {flash("正在读取 LemonCut 内容…");return;}
  previewItem(item);
}
function lcExample(target) {
  closeMenu();
  if (lcExamples[target]) {if (!["home","create","video","agent","marketing-studio"].includes(view)) go("home");setTimeout(()=>quickOpen(target));return;}
  if (target.startsWith("tutorial:")) {
    const tutorial=lc.data.tutorials[Number(target.split(":")[1])];
    if (!tutorial) {flash("正在读取 LemonCut 教程…");return;}
    const original=media.hero[Number(target.split(":")[1])] || media.hero[0] || {};
    previewItem({...lc.tutorialTile(tutorial),src:original.src,poster:original.poster,video:original.video});
    return;
  }
  if (target==="agent") {mode="agent";save("recent-mode",mode);go("agent");return;}
  go(target);
}
function lcChoose(command, trigger) {
  if (command==="lc-open-video") {closeDialog();location.hash=`director/${trigger.dataset.value}`;return;}
  if (command==="lc-example") {lcExample(trigger.dataset.value);return;}
  if (command==="lc-guide") {overlay("使用说明",`<p>1. 在首页创作框写下视频需求，可以用工具栏选 Skill、风格、画幅时长和配音，用“+”上传参考素材。</p><p>2. 发送后智能体会规划并生成视频，进度显示在“新视频”的卡片里；它有问题会弹窗问你。</p><p>3. 点开成片进入“我的项目”：切换版本、导出下载、复制链接；在版本菜单里选“修改视频”继续对话修改。</p><p>4. 风格库、Skill 风格包、人物口播里点“使用”，就会带进创作框。素材、人物、品牌色在资产库管理。</p>`);return;}
  if (command==="lc-theme") {const current=(()=>{try{return localStorage.getItem("mc-theme")||"dark";}catch{return "dark";}})();overlay("主题",[["浅色","light"],["深色","dark"],["跟随系统","system"]].map(([name,value])=>menuRow(name,"lc-set-theme",value,value===current)).join(""));return;}
  if (command==="lc-set-theme") {const value=trigger.dataset.value;try{localStorage.setItem("mc-theme",value);}catch{}const light=value==="system"?matchMedia("(prefers-color-scheme: light)").matches:value==="light";document.documentElement.classList.toggle("mc-light",light);closeDialog();return;}
  if (command==="lc-batches") {closeMenu();libraryTab="智能体";go("assets");return;}
  const result=lc.choose(command,trigger.dataset);
  if (result==="refresh") {closeMenu();refresh(true);}
  else if (result==="close") closeMenu();
  else if (result==="menu" && openMenu) {
    const name=openMenu;
    rerenderMenu(name);
    if (name==="params" && menuAnchor) menuAnchor.textContent=selectedParameterText();
    if (name==="advanced") {
      audio=lc.state.voiceOn;
      const button=main.querySelector("#composer [data-action=audio]");
      if (button) {button.innerHTML=glyph("music")+escape(lc.labels.audio(audio));button.setAttribute("aria-pressed",String(audio));}
    }
  }
}
function lcUseOther(item) {
  if (item.lcKind==="tutorial") {templateFilter="全部";go("templates");return;}
  if (item.lcKind==="person") {
    const itemIds=lc.data.library.items.filter(row=>row.personId===item.id).map(row=>row.id);
    if (!itemIds.length) {flash("这个人物还没有素材，请先在资产库给素材标记人物");return;}
    lc.useLibrary({itemIds}).then(ok=>ok && go("home"));
    return;
  }
  flash("品牌色已保存在 LemonCut 资产库");
}
async function lcOpenResult(result) {
  if (result.lcBatch) {
    const batch=await lc.batchDetail(result.id);
    if (batch) overlay(batch.title || "批量任务",`${(batch.items||[]).map(row=>menuRow(`${row.index+1}. ${row.title} · ${row.status}`,row.videoId?"lc-open-video":"close-dialog",row.videoId||"",false,"video")).join("") || "<p>暂无条目</p>"}`);
    return;
  }
  const job=lc.jobs.find(row=>row.id===result.id);
  if (job?.ask) {overlay(...job.ask);return;}
  if (job) {
    if (job.failed) overlay("生成失败",`<p>${escape(job.text)}</p><div class="dialog-controls">${action("关闭","close-dialog","","pill")}</div>`);
    else flash(job.text || "视频还在生成中");
    return;
  }
  location.hash=`director/${result.id}`;
}
lc.connect({
  flash,
  changed: () => {
    if (/^#director\/[\w-]+/.test(location.hash) && !directorId) {updateRoute();return;}
    if (directorId) return;
    if (dialog.open && dialog.className==="dr-import") {syncLemonCut();directorImport();}
    const typing=document.activeElement?.matches?.("#composer textarea");
    refresh(typing);
  },
  job: item => {
    const card=main.querySelector(`.result-card[data-id="${CSS.escape(item.id)}"] .poster.symbol`);
    if (card) card.textContent=item.text;
  },
  attachments: () => {
    const box=document.querySelector("#composer .attachments");
    if (box) box.outerHTML=attachments();
    const send=document.querySelector("#composer .send");
    if (send) send.disabled=!prompt.trim()&&!hasAttachments();
  },
  video: item => director.lcVideo?.(item),
  overlay,
  closeDialog
});
director.connect({
  getDrafts: () => drafts,
  saveDraft: item => {
    const index=drafts.findIndex(row=>row.id===item.id);
    if (index===-1) drafts.unshift(item);
    else drafts[index]=item;
    save("drafts",drafts);
  },
  open: id => { location.hash=`director/${id}`; },
  back: () => go("director"),
  flash
});
updateRoute();
lc.load();
