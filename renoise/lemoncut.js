"use strict";
// LemonCut 接入层：把 Renoise 原型里已有的按钮、弹层、列表接到 LemonCut 的真实接口上。
// 不新增版块，只替换已有容器里的内容、让已有按钮做真事。接口全部走同源相对路径（/api/*、/files/*），由 tools/lemoncut-proxy.mjs 转发。
// 依赖 interactive.js / workspace.js 的全局：state, page, portals, fileInput, go, render, openOverlay, closeOverlay, fallbackModal, popup ...

const LC_UNSUPPORTED = "LemonCut 暂不支持此功能";
const lc = {
  templates: [], skills: [], voices: [], talkings: [], tutorials: [], videos: [], batches: [],
  library: { items: [], people: [], brand: { colors: [], fonts: [] } }, prefs: null,
  opts: { templateId: null, skillIds: [], aspect: null, targetSeconds: null, voiceId: null, reference: null },
  librarySelection: [], assetFilter: "material", studioReference: null, canvas: null, loaded: false,
};
const LC_ORDER = ["techgreen", "warmorange", "cobaltline", "pixelsky", "softrainbow", "clearsky", "pixelcream", "mossforge",
  "bevelgrad", "posterblock", "brandbook", "bookpage", "prismmag", "fluidpsych", "mosaictile", "holopixel", "frostglass",
  "launch", "bignumber", "beforeafter", "steps"];
const LC_EXAMPLES = [
  "做一条 30 秒的竖屏新品发布视频，介绍可以折叠成手掌大小的便携水杯。开场用通勤包塞不下水杯的情景引出问题，中间展示折叠、展开和装水，结尾邀请观众了解新品。",
  "做一条给新手看的三步教程，演示如何给手机照片建一个旅行相册。第一步打开照片应用并选中旅行照片，第二步新建相册并用目的地命名，第三步把选中的照片加入相册并检查顺序。配上清晰的步骤字幕。",
  "用示例数据做一条 40 秒的增长故事，展示一家咖啡店的会员数从 1 月的 120 人增到 2 月的 180 人，3 月达到 300 人。用动态图表展示三个月的变化，点出 3 月增加了 120 人，画面标注数据为示例。",
];

/* ---------- 基础工具 ---------- */
const lcId = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const lcSleep = ms => new Promise(resolve => setTimeout(resolve, ms));
class LcError extends Error {
  constructor(message, status = 0, code = "") { super(message); this.status = status; this.code = code; }
}
async function lcApi(path, { method = "GET", body, raw = false, headers = {}, timeout = 20000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const init = { method, headers: { ...headers }, signal: controller.signal };
    if (body !== undefined) {
      if (raw) init.body = body;
      else { init.body = JSON.stringify(body); init.headers["content-type"] = "application/json"; }
    }
    const response = await fetch(path, init);
    const text = await response.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }
    if (!response.ok) {
      const message = data?.error?.message || (typeof data === "string" && data.trim() ? data.trim().slice(0, 160) : "");
      throw new LcError(message ? `LemonCut：${message}` : `LemonCut 请求失败（${response.status}）`, response.status, data?.error?.code || "");
    }
    return data;
  } catch (error) {
    if (error instanceof LcError) throw error;
    if (error.name === "AbortError") throw new LcError("LemonCut 响应超时，请稍后再试");
    throw new LcError("连不上 LemonCut 本地服务，请确认它在运行");
  } finally { clearTimeout(timer); }
}
function lcNotice(title, text) { fallbackModal(title, text); }
function lcUnsupported(name) { fallbackModal(name || "提示", LC_UNSUPPORTED); }
function lcFail(error, title = "LemonCut 出错了") { fallbackModal(title, error?.message || String(error)); }
function lcPickFile(accept, multiple = false) {
  return new Promise(resolve => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = accept;
    input.multiple = multiple;
    input.addEventListener("change", () => resolve([...input.files]), { once: true });
    input.click();
  });
}
const lcTemplate = id => lc.templates.find(item => item.id === id);
const lcVoice = id => lc.voices.find(item => item.id === id);
const lcDate = value => { const date = new Date(value); return Number.isNaN(+date) ? "" : `${date.getMonth() + 1}月${date.getDate()}日`; };
const lcStatus = { queued: "排队中", generating: "生成中", ready: "已完成", failed: "生成失败", canceled: "已取消" };
const lcStage = { skill: "编排画面", voice: "生成配音", render: "渲染视频" };

function lcSortedTemplates(category = "all") {
  const rank = id => { const index = LC_ORDER.indexOf(id); return index < 0 ? 99 : index; };
  return lc.templates.filter(item => item.enabled !== false && item.available !== false && (category === "all" || item.category === category))
    .sort((a, b) => rank(a.id) - rank(b.id));
}

/* ---------- 加载 LemonCut 数据 ---------- */
async function lcLoad() {
  const [templates, skills, voices, home] = await Promise.allSettled([
    lcApi("/api/templates"), lcApi("/api/skills"), lcApi("/api/voices"), lcApi("/api/home"),
  ]);
  const failed = [];
  if (templates.status === "fulfilled") lc.templates = templates.value || []; else failed.push(`风格模板（${templates.reason.message}）`);
  if (skills.status === "fulfilled") lc.skills = skills.value || []; else failed.push(`Skill（${skills.reason.message}）`);
  if (voices.status === "fulfilled") lc.voices = voices.value || []; else failed.push(`配音（${voices.reason.message}）`);
  if (home.status === "fulfilled") { lc.talkings = home.value?.talkings || []; lc.tutorials = home.value?.tutorials || []; }
  else failed.push(`人物口播（${home.reason.message}）`);
  lc.loaded = true;
  if (failed.length) lcNotice("LemonCut 数据没加载全", `以下内容读取失败：${failed.join("；")}`);
  await lcRefreshVideos(false);
}
async function lcRefreshVideos(showError = true) {
  try {
    const [videos, batches] = await Promise.all([lcApi("/api/videos"), lcApi("/api/agent/batches?limit=12")]);
    lc.videos = Array.isArray(videos) ? videos : [];
    lc.batches = batches?.batches || [];
    lc.videosError = "";
  } catch (error) {
    if (showError) lcFail(error, "最近项目读取失败");
    lc.videosError = error.message;
  }
  if (state.route === "home") lcRedrawRecents();
}

/* ---------- 发送用的选项 ---------- */
function lcSyncSelections() {
  if (!state.selected.skill) lc.opts.skillIds = [];
  if (!state.selected.style) lc.opts.templateId = null;
}
function lcOptions() {
  lcSyncSelections();
  const options = {};
  if (lc.opts.templateId) options.templateId = lc.opts.templateId;
  if (lc.opts.skillIds.length) options.skillIds = [...lc.opts.skillIds];
  if (lc.opts.aspect) options.aspect = lc.opts.aspect;
  if (lc.opts.targetSeconds) options.targetSeconds = lc.opts.targetSeconds;
  if (lc.opts.voiceId) options.voiceId = lc.opts.voiceId;
  if (lc.opts.reference) options.reference = { name: lc.opts.reference.name, captions: lc.opts.reference.captions };
  return options;
}
function lcExtraChips() {
  const chips = [];
  if (lc.opts.aspect) chips.push({ key: "aspect", name: `画幅 ${lc.opts.aspect}` });
  if (lc.opts.targetSeconds) chips.push({ key: "targetSeconds", name: `时长 ${lc.opts.targetSeconds} 秒` });
  if (lc.opts.voiceId) chips.push({ key: "voiceId", name: `配音 ${lcVoice(lc.opts.voiceId)?.name || lc.opts.voiceId}` });
  if (lc.opts.reference) chips.push({ key: "reference", name: `人物口播 ${lc.opts.reference.name}` });
  if (lc.librarySelection.length) chips.push({ key: "library", name: `素材库 ${lc.librarySelection.length} 项` });
  return chips.map(chip => ({ ...chip, remove: () => lcClearOption(chip.key) }));
}
function lcClearOption(key) {
  if (key === "library") {
    lc.librarySelection = [];
    state.assets.forEach(asset => { asset.selected = false; });
  } else lc.opts[key] = null;
}
function lcRefreshChips() {
  if (state.route === "project") state.updateProjectComposer?.();
  else displayAttachmentRows();
}
function lcSkillLabel() {
  return lc.opts.skillIds.map(id => lc.skills.find(skill => skill.id === id)?.name || id).join("、");
}

/* ---------- 包装 interactive.js 的函数（只换内容，不改布局） ---------- */
const lcBase = { render, openOverlay, displayAttachmentRows, addRecents, filterTemplates, chooseTemplate, renderProject, syncUrl, renderAssetCards, assetAction };

displayAttachmentRows = function lcDisplayAttachmentRows() {
  lcBase.displayAttachmentRows();
  if (state.route !== "home") return;
  const extras = lcExtraChips();
  if (!extras.length) return;
  let row = page.querySelector("[data-replica-attachments]");
  const editor = page.querySelector("[contenteditable=true]");
  if (!row && editor) {
    row = document.createElement("div");
    row.dataset.replicaAttachments = "";
    editor.before(row);
  }
  if (!row) return;
  for (const extra of extras) {
    const chip = document.createElement("span");
    chip.className = "replica-selection";
    chip.append(extra.name);
    chip.append(actionButton("×", `lc-remove:${extra.key}`));
    row.append(chip);
  }
};

render = function lcRender() {
  lcBase.render();
  if (state.route === "home") lcDecorateHome();
  if (state.route === "assets") lcDecorateAssets();
  if (state.route.startsWith("studio-")) lcDecorateStudio();
  if (["video", "image", "audio"].includes(state.route)) lcDecorateGenerator();
  if (state.route !== "project") lcRebrand();
};

syncUrl = function lcSyncUrl() {
  const url = new URL(location.href);
  url.searchParams.set("lang", state.lang);
  url.searchParams.set("session", state.signedIn ? "demo" : "guest");
  const videoId = state.route === "project" ? state.canvasSession?.lc?.videoId : null;
  if (videoId) url.searchParams.set("video", videoId); else url.searchParams.delete("video");
  url.hash = state.route === "home" ? "" : state.route;
  if (url.href !== location.href) history.pushState({}, "", url);
};

openOverlay = function lcOpenOverlay(name, anchor) {
  const opened = lcBase.openOverlay(name, anchor);
  if (!opened) return opened;
  if (name === "skills") lcFillSkills();
  else if (name.startsWith("styles")) lcFillStyles(name);
  else if (name === "confirm") lcFillConfirm();
  else if (name === "video-models") lcFillVideoModels();
  lcRebrand(portals);
  return opened;
};

/* ---------- 首页 ---------- */
function lcDecorateHome() {
  const badge = page.querySelector("[data-agent-mode-badge]");
  if (badge) badge.title = state.confirmation === "Auto" ? "自动：需要确认的改动直接执行" : "每次确认：需要确认的改动先问你";
  filterTemplates(state.filter);
  lcFillTrendingStyles();
  displayAttachmentRows();
}

// LemonCut 的条目（模板 / Skill / 人物口播 / 操作演示 / 配音）统一成卡片能用的样子
function lcItem(kind, item) {
  if (kind === "template") return { kind, id: item.id, title: item.name?.zh || item.id, desc: item.use?.zh || "", cta: "使用此模板" };
  if (kind === "skill") return { kind, id: item.id, title: item.name, desc: item.description || "", cta: "使用此 Skill" };
  if (kind === "talking") return { kind, id: item.id, title: item.nameZh || item.nameEn || item.id, desc: `${item.aspect} · ${item.duration} · 套用它的字幕和画幅做口播视频`, cta: "使用此口播" };
  if (kind === "tutorial") return { kind, id: item.id, title: item.titleZh || item.titleEn || item.id, desc: item.descriptionZh || "", cta: "看演示" };
  return { kind, id: item.id, title: item.name, desc: `${item.desc || item.lang || ""} · 点一下试听并选用`, cta: "试听并使用" };
}
const lcAll = {
  templates: () => lcSortedTemplates().map(item => lcItem("template", item)),
  skills: () => lc.skills.map(item => lcItem("skill", item)),
  talkings: () => lc.talkings.map(item => lcItem("talking", item)),
  tutorials: () => lc.tutorials.map(item => lcItem("tutorial", item)),
  voices: () => lc.voices.map(item => lcItem("voice", item)),
};
const lcShortSkill = index => (lc.skills[index]?.name || "Skill").split(/\s+/)[0];
// 爆款模板的 14 个分类标签 → 14 个 LemonCut 分类（数量不变）
const LC_CHIPS = [
  [() => "全部", () => lcAll.templates()],
  [() => "产品", () => lcSortedTemplates("product").map(item => lcItem("template", item))],
  [() => "讲解", () => lcSortedTemplates("explainer").map(item => lcItem("template", item))],
  [() => "数据", () => lcSortedTemplates("data").map(item => lcItem("template", item))],
  [() => "社媒", () => lcSortedTemplates("social").map(item => lcItem("template", item))],
  [() => "竖屏", () => lcSortedTemplates().filter(item => item.formats?.[0] === "9:16").map(item => lcItem("template", item))],
  [() => "横屏", () => lcSortedTemplates().filter(item => item.formats?.[0] === "16:9").map(item => lcItem("template", item))],
  [() => "Skill 风格包", () => lcAll.skills()],
  [() => lcShortSkill(0), () => lcAll.skills().slice(0, 1)],
  [() => lcShortSkill(1), () => lcAll.skills().slice(1, 2)],
  [() => lcShortSkill(2), () => lcAll.skills().slice(2, 3)],
  [() => "人物口播", () => lcAll.talkings()],
  [() => "操作演示", () => lcAll.tutorials()],
  [() => "配音", () => lcAll.voices()],
];
// 先放这一类，剩下的格子用其他 LemonCut 条目补满；实在不够的卡片保持原样但点了提示暂不支持
function lcFillList(primary) {
  const seen = new Set();
  const list = [];
  for (const item of [...primary, ...lcAll.templates(), ...lcAll.skills(), ...lcAll.talkings(), ...lcAll.tutorials()]) {
    const key = `${item.kind}:${item.id}`;
    if (!seen.has(key)) { seen.add(key); list.push(item); }
  }
  return list;
}
function lcMarkCard(card, item) {
  if (!item) { card.dataset.lcExtra = "1"; delete card.dataset.lcKind; return false; }
  delete card.dataset.lcExtra;
  card.dataset.lcKind = item.kind;
  card.dataset.lcId = item.id;
  card.dataset.replicaLabel = `lc-${item.kind}:${item.id}`;
  return true;
}
function lcUseItem(kind, id) {
  if (kind === "template") { const template = lcTemplate(id); if (template) lcUseTemplate(template); }
  else if (kind === "skill") { if (!lc.opts.skillIds.includes(id)) lcSkillAction(`skill:${id}`); }
  else if (kind === "talking") { const talking = lc.talkings.find(item => item.id === id); if (talking) lcUseTalking(talking); }
  else if (kind === "tutorial") { const tutorial = lc.tutorials.find(item => item.id === id); if (tutorial) lcTutorial(tutorial); }
  else if (kind === "voice") lcSkillAction(`voice:${id}`);
}
function lcTutorial(tutorial) {
  const box = document.createElement("div");
  const video = document.createElement("video");
  video.src = tutorial.video;
  video.poster = tutorial.poster || "";
  video.controls = true;
  video.playsInline = true;
  video.style.cssText = "width:100%;border-radius:14px;background:#000";
  const note = document.createElement("p");
  note.textContent = `${tutorial.descriptionZh || ""}（${tutorial.duration || ""}）`;
  box.append(video, note);
  fallbackModal(`操作演示 · ${tutorial.titleZh || tutorial.id}`, box);
}

// 「Trending Styles」（英文版和手机版首页才有）：图保持原样，文字换成 LemonCut 的 Skill 风格和风格模板
function lcFillTrendingStyles() {
  const shell = page.querySelector("[data-project-trending-styles]");
  if (!shell || !lc.loaded) return;
  const heading = shell.querySelector("h2");
  if (heading) heading.textContent = "热门风格";
  const items = lcFillList(lcAll.skills());
  [...shell.querySelectorAll("[data-project-trending-style]")].forEach((card, index) => {
    const item = items[index];
    if (!lcMarkCard(card, item)) return;
    card.setAttribute("aria-label", item.title);
    const texts = card.querySelectorAll("span.flex-1.flex-col > span");
    if (texts[0]) texts[0].textContent = item.title;
    if (texts[1]) texts[1].textContent = item.desc;
  });
}

// 我的项目（原「最近项目」）：卡片数量和原来一样是 2 张，缩略图保持原样（模拟模式的封面只是占位图，不放进来）
addRecents = function lcAddRecents() {
  const templates = page.querySelector("[data-project-viral-templates]");
  if (!templates || !state.signedIn) return;
  const section = document.createElement("section");
  section.className = "replica-recent w-full max-w-[1600px]";
  const heading = document.createElement("h2");
  heading.textContent = lc.videosError ? `我的项目（读取失败：${lc.videosError}）` : "我的项目";
  const grid = document.createElement("div");
  grid.className = "replica-recents-grid";
  const create = actionButton("", "new-project");
  create.className = "replica-project";
  create.innerHTML = '<span class="replica-project-thumbnail"><span class="replica-project-new"><i>＋</i>新建项目</span></span>';
  grid.append(create);
  for (const entry of lcProjects().slice(0, projectFixtures.length)) {
    const { item } = entry;
    const card = actionButton("", entry.kind === "video" ? `lc-video:${item.id}` : `lc-batch:${item.id}`);
    card.className = "replica-project";
    card.innerHTML = '<span class="replica-project-thumbnail"></span><span class="replica-project-name"></span><span class="replica-project-date"></span>';
    card.querySelector(".replica-project-name").textContent = entry.title;
    card.querySelector(".replica-project-date").textContent = entry.meta;
    grid.append(card);
  }
  section.append(heading, grid);
  templates.before(section);
};
function lcProjects() {
  return [
    ...lc.videos.map(video => ({ kind: "video", item: video, at: video.updatedAt || video.createdAt })),
    ...lc.batches.map(batch => ({ kind: "batch", item: batch, at: batch.updatedAt || batch.createdAt })),
  ].sort((a, b) => String(b.at).localeCompare(String(a.at))).map(entry => {
    const version = entry.kind === "video" ? lcCurrentVersion(entry.item) : null;
    const status = version ? lcStatus[version.status] || version.status : (entry.item.status || "");
    return { ...entry, title: entry.kind === "video" ? (entry.item.title || "未命名视频") : `批量 · ${entry.item.title || entry.item.id}`, meta: `${lcDate(entry.at)}${status ? ` · ${status}` : ""}` };
  });
}
function lcRedrawRecents() {
  if (state.route !== "home") return;
  page.querySelector(".replica-recent")?.remove();
  addRecents();
}
function lcCurrentVersion(video) {
  const versions = video?.versions || [];
  return versions.find(item => item.n === video.activeVersion) || versions.at(-1) || null;
}

// 爆款模板 → 风格模版：先按原来的方式换出这一类的原图卡片，再把文字和动作换成 LemonCut 条目
filterTemplates = function lcFilterTemplates(value) {
  const shell = page.querySelector("[data-project-viral-templates]");
  if (!shell) return;
  const order = ["Trending", ...templateCategories];
  if (!order.includes(value)) value = "Trending";
  // 「全部」就是当前页面模板里原有的那组卡片（手机版是手机版的那组），不重建；其他标签按原逻辑换组
  if (value !== "Trending" || state.filter !== "Trending") lcBase.filterTemplates(value);
  state.filter = value;
  const tabs = [...shell.querySelectorAll("button[aria-pressed]")];
  tabs.forEach((tab, index) => { if (LC_CHIPS[index] && lc.loaded) tab.textContent = LC_CHIPS[index][0](); });
  if (!lc.loaded) return;
  const index = order.indexOf(value);
  const items = lcFillList(LC_CHIPS[index]?.[1]() || []);
  const cards = [...shell.lastElementChild.querySelectorAll("button")].filter(card => card.querySelector("h3"));
  cards.forEach((card, position) => {
    const item = items[position];
    if (!lcMarkCard(card, item)) return;
    const title = card.querySelector("h3");
    if (title) title.textContent = item.title;
    const text = card.querySelector("p");
    if (text) text.textContent = item.desc;
    const use = card.querySelector("[data-showcase-card-template-overlay] span");
    if (use) use.textContent = item.cta;
    const image = card.querySelector("img");
    if (image) image.alt = item.title;
  });
};
chooseTemplate = function lcChooseTemplate(button) {
  if (!button.dataset.lcKind) return lcBase.chooseTemplate(button);
  lcUseItem(button.dataset.lcKind, button.dataset.lcId);
  page.querySelector("[data-agent-composer-editor]")?.scrollIntoView({ behavior: "smooth", block: "center" });
};
function lcUseTemplate(template) {
  lc.opts.templateId = template.id;
  state.selected.style = `风格 ${template.name?.zh || template.id}`;
  if (template.formats?.length && !template.formats.includes(lc.opts.aspect)) lc.opts.aspect = template.formats[0];
  if (!clean(state.prompt) && template.exampleScript?.zh && state.route === "home") setPrompt(clean(template.exampleScript.zh));
  lcRefreshChips();
}

/* ---------- 技能弹层：Skill / 画幅 / 时长 / 配音 ---------- */
function lcFillSkills() {
  const menu = portals.querySelector('[role="menu"]');
  const scroller = menu?.querySelector(".overflow-y-auto") || menu;
  if (!scroller) return;
  const groupPattern = scroller.querySelector("[data-agent-prompt-preset-group]");
  const patterns = scroller.querySelectorAll("button[role=menuitemradio]");
  const itemPattern = patterns[1] || patterns[0];
  if (!groupPattern || !itemPattern) return;
  const icons = [...scroller.querySelectorAll("button[role=menuitemradio] > span:first-child")].map(span => span.innerHTML);
  const check = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const groups = [
    ["Skill 风格", [
      ...lc.skills.map(skill => ({ label: skill.name, checked: lc.opts.skillIds.includes(skill.id), act: `skill:${skill.id}` })),
      { label: "上传 Skill 压缩包…", checked: false, act: "skill-upload" },
    ]],
    ["画幅", [["", "自动（AI 判断）"], ["9:16", "9:16 竖屏"], ["16:9", "16:9 横屏"]].map(([value, label]) => ({ label, checked: (lc.opts.aspect || "") === value, act: `aspect:${value}` }))],
    ["时长", [[0, "自动"], [15, "15 秒"], [30, "30 秒"], [60, "60 秒"]].map(([value, label]) => ({ label, checked: (lc.opts.targetSeconds || 0) === value, act: `seconds:${value}` }))],
    ["配音（点选即试听）", [{ label: "不指定（AI 自动）", checked: !lc.opts.voiceId, act: "voice:" },
      ...lc.voices.map(voice => ({ label: `${voice.name} · ${voice.desc || voice.lang || ""}`, checked: lc.opts.voiceId === voice.id, act: `voice:${voice.id}` }))]],
    ["清空", [{ label: "恢复默认（全部交给 AI）", checked: false, act: "reset" }]],
  ];
  const nodes = [];
  let iconIndex = 0;
  for (const [title, items] of groups) {
    const group = groupPattern.cloneNode(true);
    group.textContent = title;
    group.dataset.agentPromptPresetGroup = title;
    nodes.push(group);
    for (const item of items) {
      const button = itemPattern.cloneNode(true);
      button.dataset.lcItem = item.act;
      button.dataset.replicaLabel = `lc:${item.act}`;
      button.setAttribute("aria-checked", String(item.checked));
      button.classList.remove("bg-[color:var(--color-surface-subtle)]");
      const spans = button.querySelectorAll(":scope > span");
      if (spans[0] && icons.length) spans[0].innerHTML = icons[iconIndex++ % icons.length];
      if (spans[1]) spans[1].textContent = item.label;
      if (spans[2]) spans[2].innerHTML = item.checked ? check : "";
      nodes.push(button);
    }
  }
  if (!lc.loaded) {
    const wait = groupPattern.cloneNode(true);
    wait.textContent = "正在读取 LemonCut 选项…";
    nodes.unshift(wait);
  }
  scroller.replaceChildren(...nodes);
}
async function lcSkillAction(act) {
  const [kind, value = ""] = act.split(/:(.*)/s);
  if (kind === "skill") {
    const set = new Set(lc.opts.skillIds);
    if (set.has(value)) set.delete(value); else set.add(value);
    lc.opts.skillIds = [...set];
    if (lc.opts.skillIds.length) state.selected.skill = `Skill ${lcSkillLabel()}`; else delete state.selected.skill;
  } else if (kind === "aspect") lc.opts.aspect = value || null;
  else if (kind === "seconds") lc.opts.targetSeconds = Number(value) || null;
  else if (kind === "voice") {
    lc.opts.voiceId = value || null;
    const sample = lcVoice(value)?.sampleUrl;
    if (sample) new Audio(sample).play().catch(() => {});
  } else if (kind === "reset") {
    lc.opts = { templateId: null, skillIds: [], aspect: null, targetSeconds: null, voiceId: null, reference: null };
    delete state.selected.skill;
    delete state.selected.style;
  } else if (kind === "skill-upload") {
    closeOverlay();
    const [file] = await lcPickFile(".zip,application/zip");
    if (!file) return;
    try {
      const form = new FormData();
      form.append("file", file);
      const skill = await lcApi("/api/skills", { method: "POST", body: form, raw: true, timeout: 60000 });
      lc.skills = await lcApi("/api/skills");
      lcNotice("Skill 已上传", `「${skill?.name || file.name}」已加入技能列表，可在「技能」里勾选。`);
    } catch (error) { lcFail(error, "Skill 上传失败"); }
    return;
  }
  closeOverlay();
  lcRefreshChips();
}

/* ---------- 画风弹窗：LemonCut 风格模板（4 个分类页签） ---------- */
function lcFillStyles(name) {
  const dialog = portals.querySelector('[role="dialog"]');
  if (!dialog) return;
  const heading = dialog.querySelector("h2, h1");
  if (heading) heading.textContent = "风格模板";
  const tabNames = { "Animation": ["product", "产品"], "Illustration": ["explainer", "讲解"], "3D & Handmade": ["data", "数据"], "Photo & Cinematic": ["social", "社媒"] };
  for (const tab of dialog.querySelectorAll("button")) {
    const mapped = tabNames[buttonName(tab)];
    if (mapped) tab.textContent = mapped[1];
  }
  const category = { styles: "product", "styles-illustration": "explainer", "styles-handmade": "data", "styles-photo": "social" }[name] || "product";
  // 卡片图保持原样，只把名字和动作换成 LemonCut：先放这一类的模板，其余格子用其他模板和 Skill 补满
  const items = lcFillList(lcSortedTemplates(category).map(item => lcItem("template", item)));
  [...dialog.querySelectorAll("button:has(img)")].forEach((card, index) => {
    const item = items[index];
    if (!lcMarkCard(card, item)) return;
    card.setAttribute("aria-label", item.title);
    const title = card.querySelector(":scope > span:last-child");
    if (title) title.textContent = item.title;
    card.title = item.desc || item.title;
    const chosen = item.kind === "template" ? lc.opts.templateId === item.id : item.kind === "skill" && lc.opts.skillIds.includes(item.id);
    card.setAttribute("aria-pressed", String(chosen));
  });
}

/* ---------- 确认模式 ---------- */
function lcFillConfirm() {
  const options = [...portals.querySelectorAll('[role="option"]')];
  for (const option of options) {
    const auto = /^Auto/.test(buttonName(option));
    const [title, note] = option.querySelectorAll("span");
    if (note) note.textContent = auto ? "LemonCut 需要确认的改动（如整条重做）直接执行。" : "LemonCut 要改动视频前先问你，确认后才生成。";
    const selected = (state.confirmation === "Auto") === auto;
    option.setAttribute("aria-selected", String(selected));
    title?.classList.toggle("text-[color:var(--color-accent-default)]", selected);
    title?.classList.toggle("text-[color:var(--color-content-primary)]", !selected);
  }
}

/* ---------- 账号菜单：跨视频偏好（LemonCut /api/agent/preferences） ---------- */
async function lcAccountMenu(target) {
  let prefs = lc.prefs;
  try { prefs = lc.prefs = await lcApi("/api/agent/preferences"); } catch (error) { prefs = null; lc.prefsError = error.message; }
  const prefLabel = !prefs ? "跨视频偏好：读取失败" : !prefs.available ? "跨视频偏好：本地模式不可用" : `跨视频偏好：${prefs.enabled ? "已开启" : "已关闭"}`;
  const locales = { "简体中文": "zh-Hans", "繁體中文": "zh-Hant", "English": "en" };
  const mark = (label, on) => `${on ? "✓ " : ""}${label}`;
  const themes = ["浅色", "深色", "跟随系统"];
  const items = ["LemonCut 本地版", ...Object.keys(locales).map(label => mark(label, (lc.locale || "en") === locales[label])),
    ...themes.map(label => mark(label, (lc.theme || ({ light: "浅色", system: "跟随系统" }[(() => { try { return localStorage.getItem("mc-theme"); } catch { return ""; } })()] || "深色")) === label)), prefLabel, "退出登录"];
  popup("账号", items, target, async raw => {
    const item = raw.replace(/^✓ /, "");
    if (item === "退出登录") { state.signedIn = false; go("home"); }
    else if (locales[item]) {
      lc.locale = locales[item];
      if (item === "English" || state.lang === "en") { state.lang = item === "English" ? "en" : "zh"; go(state.route); }
      if (item === "繁體中文") lcNotice("语言", "Agent 会用繁體中文回复；本界面这次只做了简体中文。");
    } else if (themes.includes(item)) {
      lc.theme = item;
      try { localStorage.setItem("mc-theme", { "浅色": "light", "深色": "dark", "跟随系统": "system" }[item]); } catch {}
      state.dark = item === "深色" || (item === "跟随系统" && matchMedia("(prefers-color-scheme: dark)").matches);
      render();
    } else if (item === prefLabel) {
      if (!prefs) return lcNotice("跨视频偏好", lc.prefsError || "读取失败");
      if (!prefs.available) return lcNotice("跨视频偏好", "LemonCut 当前是本地模式（未登录账号），跨视频偏好不可用。登录账号后，Agent 会记住你常用的画幅、配音等设置。");
      try {
        lc.prefs = await lcApi("/api/agent/preferences", { method: "POST", body: { enabled: !prefs.enabled } });
        lcNotice("跨视频偏好", lc.prefs.enabled ? "已开启：Agent 会记住你的常用设置。" : "已关闭，已清空记住的设置。");
      } catch (error) { lcFail(error, "跨视频偏好保存失败"); }
    }
  });
}

/* ---------- 快捷入口：导演模式 / 翻拍链接 / 口播剪辑 ---------- */
function lcQuickChip(name, button) {
  if (name === "Director Mode") {
    setPrompt(LC_EXAMPLES[0]);
    displayAttachmentRows();
  } else if (name === "Remix a link") {
    setPrompt("参考我上传的视频，做一条同款节奏和风格的新视频。");
    lcNotice("翻拍参考视频", "LemonCut 暂不支持直接粘贴链接翻拍。请点输入框左下角的「＋」上传参考视频，Agent 会按它的节奏和风格来做。");
  } else if (name === "Talking-head editor") {
    if (!lc.talkings.length) return lcNotice("人物口播", lc.loaded ? "LemonCut 里还没有人物口播案例。" : "正在读取 LemonCut 人物口播，请稍候再试。");
    popup("人物口播", lc.talkings.map(item => `${item.nameZh}（${item.aspect} · ${item.duration}）`), button, label => {
      const talking = lc.talkings.find(item => label.startsWith(item.nameZh));
      if (talking) lcUseTalking(talking);
    });
  }
}
function lcUseTalking(talking) {
  lc.opts.reference = { name: talking.nameZh || talking.nameEn || talking.id, captions: talking.captions || "" };
  if (talking.aspect) lc.opts.aspect = talking.aspect;
  if (state.route === "home" && !clean(state.prompt)) setPrompt("参考这条人物口播，用它的字幕做一条口播视频。");
  lcRefreshChips();
}

/* ---------- 画布（#project）：Agent 对话、版本节点、导出 ---------- */
renderProject = function lcRenderProject() {
  mountRenoiseCanvas(page, state, {
    local, openOverlay, closeOverlay, fileInput, go, rerender: render,
    saveProject: saveProjectTitle,
    stateChanged: update => { state.updateProjectComposer = update; },
    send: (text, frame) => lcSend(text, frame),
    messageElement: (message, frame) => lcMessageElement(message, frame),
    extraChips: () => lcExtraChips(),
    chatPane: (pane, frame) => lcChatPane(pane, frame),
    mounted: api => {
      lc.canvas = api;
      lcSyncVideoNodes(api.frame, false);
      const avatar = api.view.querySelector(".rc-avatar");
      if (avatar?.firstChild) avatar.firstChild.nodeValue = "L";
      const badge = api.view.querySelector(".rc-avatar-discount");
      if (badge) badge.textContent = "本地版";
      lcReplaceText(api.view.querySelector(".rc-composer"), LC_TEXT);
    },
  });
};
function lcFrameShown(frame) { return state.route === "project" && lc.canvas?.frame === frame; }
function lcRefreshTranscript(frame) { if (lcFrameShown(frame)) lc.canvas.updateTranscript(); }
function lcPush(frame, message) { frame.messages.push(message); lcRefreshTranscript(frame); return message; }
function lcEnsure(frame) { return (frame.lc ||= { sessionId: null, sessionKind: null, cursor: 0, state: "idle", pending: null, videoId: null, video: null }); }

async function lcSend(text, frame) {
  const conv = lcEnsure(frame);
  const files = state.attachments.filter(item => item.file && !item.borrowed);
  const label = files.length ? `${text}\n📎 ${files.map(item => item.name).join("、")}` : text;
  lcPush(frame, { role: "user", text: label });
  // 有待回答的问题：把这句话当作文字回答
  if (conv.pending?.kind === "question" && !files.length) {
    const question = frame.messages.find(item => item.kind === "question" && item.q.questionId === conv.pending.questionId);
    return lcReply(frame, { questionId: conv.pending.questionId, text }, question);
  }
  if (conv.state === "running") return lcPush(frame, { role: "agent", text: "Agent 还在处理上一条，请等它完成后再发。" });
  try {
    await lcOpenSession(frame);
    const attachmentIds = [];
    for (const item of files) attachmentIds.push(await lcUpload(conv.sessionId, item.file, frame));
    if (lc.librarySelection.length) {
      const used = await lcApi("/api/library/use", { method: "POST", body: { sessionId: conv.sessionId, itemIds: lc.librarySelection } });
      for (const attachment of used?.attachments || []) attachmentIds.push(attachment.id);
      lcClearOption("library");
    }
    const body = { clientMessageId: lcId("msg"), text };
    if (conv.sessionKind === "draft") {
      const options = lcOptions();
      if (Object.keys(options).length) body.options = options;
      frame.lastOptions = options;
    }
    if (attachmentIds.length) body.attachmentIds = attachmentIds;
    frame.lastRequest = body;
    for (const item of files) URL.revokeObjectURL(item.url);
    state.attachments = state.attachments.filter(item => !files.includes(item));
    state.updateProjectComposer?.();
    const receipt = await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/messages`, { method: "POST", body });
    conv.state = receipt?.state || "running";
    conv.runId = receipt?.runId || conv.runId;
    lcPollEvents(frame);
  } catch (error) {
    lcPush(frame, { role: "agent", kind: "error", text: `没发出去：${error.message}` });
  }
}
async function lcOpenSession(frame) {
  const conv = lcEnsure(frame);
  const wantVideo = Boolean(conv.videoId);
  if (conv.sessionId && (conv.sessionKind === "video") === wantVideo) return;
  const target = wantVideo ? { kind: "video", videoId: conv.videoId } : { kind: "draft", clientSessionId: lcId("renoise") };
  const session = await lcApi("/api/agent/sessions", { method: "POST", body: { target, locale: lc.locale || "en" } });
  conv.sessionId = session.id;
  conv.sessionKind = target.kind;
  conv.cursor = session.lastSeq || 0;
  conv.state = session.state || "idle";
}
async function lcUpload(sessionId, file, frame) {
  const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : "";
  if (!kind) throw new LcError(`「${file.name}」不是图片或视频，LemonCut 只接受图片和视频素材`);
  const progress = frame ? lcPush(frame, { role: "agent", text: `正在上传素材「${file.name}」…` }) : null;
  const attachment = await lcApi("/api/agent/attachments", { method: "POST", body: { sessionId, clientUploadId: lcId("up"), name: file.name, kind, bytes: file.size } });
  const partBytes = attachment.partBytes || 8 * 1024 * 1024;
  const count = Math.max(1, Math.ceil(file.size / partBytes));
  for (let index = 0; index < count; index++) {
    const chunk = file.slice(index * partBytes, Math.min(file.size, (index + 1) * partBytes));
    await lcApi(`/api/agent/attachments/${encodeURIComponent(attachment.id)}/parts/${index}`, { method: "POST", body: chunk, raw: true, headers: { "content-type": "application/octet-stream" }, timeout: 120000 });
  }
  let current = await lcApi(`/api/agent/attachments/${encodeURIComponent(attachment.id)}/complete`, { method: "POST", body: {} });
  for (let tries = 0; current?.status === "processing" && tries < 120; tries++) {
    await lcSleep(1000);
    current = await lcApi(`/api/agent/attachments/${encodeURIComponent(attachment.id)}`);
  }
  if (current?.status === "failed") throw new LcError(`素材「${file.name}」处理失败：${current.error?.message || "请换一个文件"}`);
  if (current?.status !== "ready") throw new LcError(`素材「${file.name}」处理超时`);
  if (progress) { progress.text = `素材「${file.name}」已上传`; if (frame) lcRefreshTranscript(frame); }
  return attachment.id;
}

async function lcPollEvents(frame) {
  const conv = lcEnsure(frame);
  if (conv.polling || !conv.sessionId) return;
  conv.polling = true;
  let failures = 0;
  try {
    for (;;) {
      let pageData;
      try {
        pageData = await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/events?after=${conv.cursor}&limit=100`);
        failures = 0;
      } catch (error) {
        if (++failures >= 3) throw error;
        await lcSleep(1500);
        continue;
      }
      for (const event of pageData.events || []) lcHandleEvent(frame, event);
      conv.cursor = pageData.nextCursor ?? conv.cursor;
      const wasRunning = conv.state === "running";
      conv.state = pageData.state;
      if (wasRunning && pageData.state !== "running") lcRefreshTranscript(frame);
      if (pageData.hasMore) continue;
      if (pageData.state === "running") { await lcSleep(document.hidden ? 4000 : 1000); continue; }
      break;
    }
  } catch (error) {
    lcPush(frame, { role: "agent", kind: "error", text: `读取 Agent 进度失败：${error.message}` });
  } finally { conv.polling = false; }
}
function lcSteps(frame, runId) {
  const last = frame.messages.at(-1);
  if (last?.kind === "steps" && last.runId === runId) return last;
  return lcPush(frame, { role: "agent", kind: "steps", runId, lines: [] });
}
function lcHandleEvent(frame, event) {
  const conv = lcEnsure(frame);
  const detail = event.detail || {};
  switch (event.type) {
    case "message_received": case "attachment_roles": break;
    case "step_started": case "tool_called": {
      const steps = lcSteps(frame, event.runId);
      steps.lines.push(`· ${event.summary || detail.label || detail.actionLabel || "处理中"}`);
      lcRefreshTranscript(frame);
      break;
    }
    case "step_note": {
      const steps = lcSteps(frame, event.runId);
      if (detail.text) steps.lines.push(`  ${detail.text}`);
      lcRefreshTranscript(frame);
      break;
    }
    case "tool_result": {
      if (detail.status === "waiting") break;
      const steps = lcSteps(frame, event.runId);
      const extra = detail.templateName ? `（${detail.templateName}）` : detail.reason ? `（${detail.reason}）` : "";
      steps.lines.push(`  ${detail.status === "error" ? "⚠" : "✓"} ${event.summary || detail.actionLabel || "完成"}${extra}`);
      lcRefreshTranscript(frame);
      break;
    }
    case "reference_progress": {
      const steps = lcSteps(frame, event.runId);
      steps.lines.push(`· ${event.summary}${detail.progress != null ? ` ${Math.round(detail.progress * 100)}%` : ""}`);
      lcRefreshTranscript(frame);
      break;
    }
    case "suggestions": lcPush(frame, { role: "agent", kind: "suggestions", items: detail.items || [] }); break;
    case "ask_user":
      conv.pending = { kind: "question", questionId: detail.questionId };
      lcPush(frame, { role: "agent", kind: "question", q: detail, summary: event.summary, runId: event.runId });
      break;
    case "confirm_required": {
      conv.pending = { kind: "confirmation", confirmationId: detail.confirmationId };
      const message = lcPush(frame, { role: "agent", kind: "confirm", c: detail, runId: event.runId, summary: event.summary });
      if (state.confirmation === "Auto") lcConfirm(frame, message, true);
      break;
    }
    case "video_created": case "video_version_queued": {
      conv.videoId = detail.videoId;
      lcPush(frame, { role: "agent", kind: "video", videoId: detail.videoId, version: detail.version, summary: event.summary });
      if (lcFrameShown(frame)) syncUrl();
      lcPollVideo(frame);
      break;
    }
    case "batch_created":
      lcPush(frame, { role: "agent", text: `${event.summary || "已创建批次"}：共 ${detail.count} 条，进度可在首页「最近项目」查看。` });
      lcRefreshVideos(false);
      break;
    case "done":
      conv.pending = null;
      lcPush(frame, { role: "agent", text: detail.reply || event.summary || "完成" });
      break;
    case "error":
      conv.pending = null;
      lcPush(frame, { role: "agent", kind: "error", text: `${event.summary || "本轮操作未完成"}${detail.reason ? `：${detail.reason}` : ""}`, retryRunId: detail.retryable ? event.runId : null });
      break;
    default:
      if (event.summary) lcPush(frame, { role: "agent", text: event.summary });
  }
}
async function lcReply(frame, replyTo, question, attachmentIds) {
  const conv = lcEnsure(frame);
  try {
    const body = { clientMessageId: lcId("reply"), replyTo };
    if (attachmentIds?.length) body.attachmentIds = attachmentIds;
    await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/messages`, { method: "POST", body });
    if (question) question.answered = true;
    conv.pending = null;
    conv.state = "running";
    lcRefreshTranscript(frame);
    lcPollEvents(frame);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: `回答没发出去：${error.message}` }); }
}
async function lcConfirm(frame, message, accept) {
  const conv = lcEnsure(frame);
  try {
    await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/confirm`, { method: "POST", body: { clientRequestId: lcId("confirm"), runId: message.runId, confirmationId: message.c.confirmationId, accept } });
    message.decided = accept ? "已确认，开始生成" + (state.confirmation === "Auto" ? "（自动确认）" : "") : "已保留当前版本";
    conv.pending = null;
    conv.state = "running";
    lcRefreshTranscript(frame);
    lcPollEvents(frame);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: `确认没发出去：${error.message}` }); }
}
async function lcCancelRun(frame, runId) {
  const conv = lcEnsure(frame);
  try {
    await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/cancel`, { method: "POST", body: { clientRequestId: lcId("cancel"), runId } });
    lcPollEvents(frame);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: `停止失败：${error.message}` }); }
}
async function lcRetry(frame, message) {
  const conv = lcEnsure(frame);
  try {
    await lcApi(`/api/agent/sessions/${encodeURIComponent(conv.sessionId)}/messages`, { method: "POST", body: { clientMessageId: lcId("retry"), retryRunId: message.retryRunId } });
    message.retryRunId = null;
    conv.state = "running";
    lcRefreshTranscript(frame);
    lcPollEvents(frame);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: `重试失败：${error.message}` }); }
}

async function lcPollVideo(frame) {
  const conv = lcEnsure(frame);
  if (conv.videoPolling || !conv.videoId) return;
  conv.videoPolling = true;
  let failures = 0;
  try {
    for (;;) {
      try {
        conv.video = await lcApi(`/api/videos/${encodeURIComponent(conv.videoId)}`);
        failures = 0;
      } catch (error) {
        if (++failures >= 3) throw error;
        await lcSleep(1500);
        continue;
      }
      lcSyncVideoNodes(frame, true);
      lcRefreshTranscript(frame);
      const busy = (conv.video.versions || []).some(item => ["queued", "generating"].includes(item.status));
      if (!busy) break;
      await lcSleep(document.hidden ? 4000 : 1000);
    }
    lcRefreshVideos(false);
  } catch (error) {
    lcPush(frame, { role: "agent", kind: "error", text: `读取视频状态失败：${error.message}` });
  } finally { conv.videoPolling = false; }
}
function lcVersionLabel(version) {
  if (version.status === "generating") return `版本 ${version.n} · ${lcStage[version.stage] || "生成中"}${version.progress != null ? ` ${Math.round(version.progress * 100)}%` : ""}`;
  if (version.status === "ready") return `版本 ${version.n}${version.output?.duration ? ` · ${Math.round(version.output.duration)} 秒` : ""}`;
  return `版本 ${version.n} · ${lcStatus[version.status] || version.status}`;
}
function lcSyncVideoNodes(frame, redraw) {
  const video = frame.lc?.video;
  if (!video) return;
  let changed = false;
  let added = false;
  const relabel = [];
  for (const version of video.versions || []) {
    const id = `lc-${video.id}-v${version.n}`;
    let node = frame.nodes.find(item => item.id === id);
    if (!node) {
      const index = frame.nodes.filter(item => item.lcVideo).length;
      node = { id, type: "video", lcVideo: video.id, lcVersion: version.n, x: 48 + index * 1110, y: 52 };
      frame.nodes.push(node);
      changed = added = true;
    }
    const label = lcVersionLabel(version);
    if (node.label !== label) { node.label = label; relabel.push(node); }
    const output = version.output;
    if (version.status === "ready" && output?.videoUrl && node.asset?.url !== output.videoUrl) {
      node.asset = { name: `${(video.title || "lemoncut").slice(0, 24)}-v${version.n}.mp4`, kind: "video/mp4", url: output.videoUrl, poster: output.posterUrl, downloadUrl: output.downloadUrl, bytes: output.bytes };
      changed = true;
    }
  }
  if (frame.lc.title !== video.title && video.title) {
    frame.lc.title = video.title;
    if (state.canvasSession === frame) state.project = video.title;
  }
  if (!redraw || !lcFrameShown(frame)) return;
  if (changed) {
    lc.canvas.renderNodes();
    if (added) lc.canvas.fitNodes();
  } else {
    // 只是进度变了：就地改节点标题，不重建节点（避免打断正在播放的版本）
    for (const node of relabel) {
      const head = lc.canvas.view.querySelector(`.rc-node[data-node-id="${node.id}"] .rc-node-head span`);
      if (head) head.textContent = node.label;
    }
  }
}

function lcBubble(role) {
  const bubble = document.createElement("div");
  bubble.className = "rc-message";
  bubble.dataset.role = role;
  return bubble;
}
function lcPill(text, onClick, disabled = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "rc-pill";
  button.textContent = text;
  button.disabled = disabled;
  button.style.margin = "6px 6px 0 0";
  button.style.padding = "4px 10px";
  button.addEventListener("click", event => { event.stopPropagation(); onClick(); });
  return button;
}
function lcMessageElement(message, frame) {
  if (!message.kind) return null;
  const bubble = lcBubble(message.role);
  if (message.kind === "steps") {
    bubble.textContent = message.lines.join("\n") || "· 处理中…";
    const conv = frame.lc;
    if (conv?.state === "running" && frame.messages.at(-1) === message && message.runId) {
      bubble.append(document.createElement("br"), lcPill("停止本轮", () => lcCancelRun(frame, message.runId)));
    }
  } else if (message.kind === "error") {
    bubble.textContent = message.text;
    bubble.style.color = "var(--color-content-error, #c62828)";
    if (message.retryRunId) bubble.append(document.createElement("br"), lcPill("重试这一轮", () => lcRetry(frame, message)));
  } else if (message.kind === "suggestions") {
    bubble.append("接下来可以：");
    bubble.append(document.createElement("br"));
    for (const item of message.items) bubble.append(lcPill(item, () => { if (lc.canvas?.prompt) { lc.canvas.prompt.value = state.prompt = item; lc.canvas.updateComposer(); lc.canvas.prompt.focus(); } }));
  } else if (message.kind === "question") {
    const q = message.q;
    bubble.append(q.prompt || message.summary || "需要你补充信息");
    if (q.choices?.length) {
      bubble.append(document.createElement("br"));
      for (const choice of q.choices) {
        const pill = lcPill(choice.label, async () => {
          if (choice.id === "upload" && q.attachmentKind === "video") return lcAnswerWithVideo(frame, message, { questionId: q.questionId, choiceId: "upload" });
          lcReply(frame, { questionId: q.questionId, choiceId: choice.id }, message);
        }, message.answered);
        if (choice.description) pill.title = choice.description;
        bubble.append(pill);
      }
    } else if (q.questions?.length) {
      const form = document.createElement("form");
      const inputs = q.questions.map(item => {
        const field = document.createElement("label");
        field.style.display = "block";
        field.style.marginTop = "6px";
        field.append(item.label);
        const input = document.createElement("input");
        input.className = "rc-pill";
        input.style.cssText = "display:block;width:100%;margin-top:4px;padding:6px 10px;cursor:text";
        input.disabled = Boolean(message.answered);
        input.dataset.questionId = item.id;
        field.append(input);
        form.append(field);
        return input;
      });
      form.append(lcPill("发送回答", () => {
        const answers = Object.fromEntries(inputs.filter(input => clean(input.value)).map(input => [input.dataset.questionId, clean(input.value)]));
        if (Object.keys(answers).length) lcReply(frame, { questionId: q.questionId, answers }, message);
      }, message.answered));
      form.addEventListener("submit", event => event.preventDefault());
      bubble.append(form);
    } else if (q.attachmentKind === "video") {
      bubble.append(document.createElement("br"), lcPill("上传视频", () => lcAnswerWithVideo(frame, message, { questionId: q.questionId, text: "使用上传的视频" }), message.answered));
    }
    if (!message.answered && !q.questions?.length) {
      const hint = document.createElement("div");
      hint.style.cssText = "font-size:12px;opacity:.65;margin-top:6px";
      hint.textContent = "也可以直接在下方输入框回答。";
      bubble.append(hint);
    }
    if (message.answered) bubble.style.opacity = ".7";
  } else if (message.kind === "confirm") {
    const c = message.c;
    bubble.append(message.summary || "确认要这样改吗？");
    const changes = (c.changes || []).map(change => typeof change === "string" ? change : [change.segmentLabel, change.fieldLabel || change.label, change.before != null ? `「${change.before}」→「${change.after}」` : change.after].filter(Boolean).join(" "));
    if (changes.length) bubble.append(`\n${changes.map(item => `· ${item}`).join("\n")}`);
    if (c.targets?.length) bubble.append(`\n影响：${c.targets.map(item => `${item.title} 版本 ${item.version}`).join("、")}`);
    if (message.decided) bubble.append(`\n${message.decided}`);
    else {
      bubble.append(document.createElement("br"));
      bubble.append(lcPill("确认改动", () => lcConfirm(frame, message, true)), lcPill("保留当前版本", () => lcConfirm(frame, message, false)));
    }
  } else if (message.kind === "video") {
    const video = frame.lc?.video?.id === message.videoId ? frame.lc.video : null;
    const version = video?.versions?.find(item => item.n === message.version);
    const status = version ? lcVersionLabel(version) : `版本 ${message.version} · 排队中`;
    bubble.append(`${message.summary || "已提交生成"}：${video?.title ? `「${video.title}」` : ""}${status}`);
    if (version?.status === "ready") {
      bubble.append("\n成片已放到右侧画布，可直接播放。", document.createElement("br"));
      bubble.append(lcPill("下载", () => lcDownload(version)), lcPill("复制链接", () => lcCopyLink(message.videoId)));
    } else if (version?.status === "failed") {
      bubble.append(`\n${version.error || version.errorCode || "生成失败"}`);
      bubble.append(document.createElement("br"), lcPill("重试生成", () => lcVersionAction(frame, message.videoId, version.n, "retry")));
    } else if (version && ["queued", "generating"].includes(version.status)) {
      bubble.append(document.createElement("br"), lcPill("取消生成", () => lcVersionAction(frame, message.videoId, version.n, "cancel")));
    }
  } else return null;
  return bubble;
}
async function lcAnswerWithVideo(frame, message, replyTo) {
  const [file] = await lcPickFile("video/*");
  if (!file) return;
  try {
    const id = await lcUpload(lcEnsure(frame).sessionId, file, frame);
    lcReply(frame, replyTo, message, [id]);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: error.message }); }
}
async function lcVersionAction(frame, videoId, n, action) {
  try {
    await lcApi(`/api/agent/videos/${encodeURIComponent(videoId)}/versions/${n}/action`, { method: "POST", body: { clientRequestId: lcId(action), action } });
    lcPush(frame, { role: "agent", text: action === "retry" ? `已重新提交版本 ${n}` : `已取消版本 ${n}` });
    lcPollVideo(frame);
  } catch (error) { lcPush(frame, { role: "agent", kind: "error", text: `${action === "retry" ? "重试" : "取消"}失败：${error.message}` }); }
}
function lcDownload(version) {
  const url = version?.output?.downloadUrl || version?.output?.videoUrl;
  if (!url) return lcNotice("下载", "这个版本还没有可下载的成片。");
  const link = document.createElement("a");
  link.href = url;
  link.download = "";
  document.body.append(link);
  link.click();
  link.remove();
}
function lcVideoLink(videoId) {
  const url = new URL(location.href);
  url.search = "";
  url.searchParams.set("lang", "zh");
  url.searchParams.set("video", videoId);
  url.hash = "project";
  return url.href;
}
async function lcCopyLink(videoId) {
  const link = lcVideoLink(videoId);
  try { await navigator.clipboard.writeText(link); lcNotice("已复制链接", link); }
  catch { lcNotice("复制链接", `浏览器不允许自动复制，请手动复制：${link}`); }
}

// 「聊天」面板：这个视频的版本列表 + 下载 + 复制链接
function lcChatPane(pane, frame) {
  const body = document.createElement("div");
  body.style.cssText = "padding:12px;overflow:auto;max-height:calc(100% - 48px)";
  const video = frame.lc?.video;
  if (!video) {
    const empty = document.createElement("p");
    empty.className = "rc-message";
    empty.dataset.role = "agent";
    empty.textContent = "还没有生成视频。在下方输入需求发送后，版本会出现在这里。";
    body.append(empty);
  } else {
    const title = document.createElement("p");
    title.className = "rc-message";
    title.dataset.role = "agent";
    title.textContent = `「${video.title || "未命名视频"}」共 ${video.versions?.length || 0} 个版本`;
    body.append(title, lcPill("复制链接", () => lcCopyLink(video.id)));
    for (const version of [...(video.versions || [])].reverse()) {
      const row = document.createElement("div");
      row.className = "rc-message";
      row.dataset.role = "agent";
      row.append(lcVersionLabel(version) + (version.n === video.activeVersion ? " · 当前" : ""));
      row.append(document.createElement("br"));
      row.append(lcPill("在画布定位", () => {
        const node = frame.nodes.find(item => item.id === `lc-${video.id}-v${version.n}`);
        if (!node || !lc.canvas) return;
        lc.canvas.setChatPane(false);
        lc.canvas.fitNodes();
      }));
      if (version.status === "ready") row.append(lcPill("下载", () => lcDownload(version)));
      body.append(row);
    }
  }
  pane.append(body);
}

async function lcOpenVideo(videoId, initial) {
  const key = `lc:${videoId}`;
  let frame = state.projectSessions.get(key);
  if (!frame) {
    frame = { nodes: [], x: 0, y: 0, zoom: 1, width: 380, collapsed: false, tool: "select", messages: [] };
    lcEnsure(frame).videoId = videoId;
    state.projectSessions.set(key, frame);
  }
  state.project = frame.lc.title || "LemonCut 视频";
  state.canvasSession = frame;
  go("project", !initial);
  if (initial) syncUrl();
  if (!frame.lc.video) {
    try {
      frame.lc.video = await lcApi(`/api/videos/${encodeURIComponent(videoId)}`);
      const count = frame.lc.video.versions?.length || 0;
      lcPush(frame, { role: "agent", text: `已打开「${frame.lc.video.title || "未命名视频"}」，共 ${count} 个版本。想改哪里直接告诉我，比如“把配音换成男声”。` });
      const current = lcCurrentVersion(frame.lc.video);
      if (current) lcPush(frame, { role: "agent", kind: "video", videoId, version: current.n, summary: "当前版本" });
      lcSyncVideoNodes(frame, true);
      if (lcFrameShown(frame)) { lc.canvas.renderNodes(); lc.canvas.fitNodes(); }
      if ((frame.lc.video.versions || []).some(item => ["queued", "generating"].includes(item.status))) lcPollVideo(frame);
    } catch (error) {
      lcPush(frame, { role: "agent", kind: "error", text: `打不开这个视频：${error.message}` });
    }
  }
}
async function lcOpenBatch(batchId) {
  try {
    const batch = await lcApi(`/api/agent/batches/${encodeURIComponent(batchId)}`);
    const lines = (batch.items || []).map(item => `${item.index + 1}. ${item.title} · ${item.status}`).join("\n");
    lcNotice(`批量 · ${batch.title || batchId}`, lines || "这个批次还没有条目。");
  } catch (error) { lcFail(error, "批次读取失败"); }
}

// 首页 / 视频页 / 工作室 发送：新建画布并直接把需求发给 LemonCut Agent
function lcStartProject(text, extra = {}) {
  state.prompt = "";
  createProject();
  const frame = state.canvasSession;
  if (extra.exclusive) {
    // 视频页 / 工作室发送：只带这个页面自己的设置，不混入首页之前选的风格、Skill
    lc.opts = { templateId: null, skillIds: [], aspect: null, targetSeconds: null, voiceId: null, reference: null };
    delete state.selected.skill;
    if (!extra.keepStyle) delete state.selected.style;
  }
  if (extra.options) Object.assign(lc.opts, extra.options);
  state.updateProjectComposer?.();
  if (frame && lc.canvas?.frame === frame) {
    saveProjectTitle(text);
    lcSend(text, frame);
  }
  state.prompt = "";
}

/* ---------- 第二轮：品牌、导航、各版块文字换成 LemonCut（图片、视频素材一律保持原样） ---------- */
const LC_COMPETITOR = /Renoise(?:\.ai)?|MAGI-2|Seedance\s?\d(?:\.\d)?(?: (?:Flash|Mini))?|Seedream \d(?:\.\d)?|Seed Audio \d(?:\.\d)?/g;
const LC_NAV = { Agent: "首页", Videos: "新视频", Images: "风格库", Audio: "人物口播", Studio: "风格包", Assets: "资产库", "Asset library": "资产库", MCP: "我的项目", "Get App": "操作演示",
  Avatar: "口播视频", Cinematic: "杂志留白风", Anime: "稜光雜誌", Motion: "粗野海报风", Marketing: "产品宣传" };
const LC_STUDIO_PRESET = { "studio-avatar": null, "studio-cinematic": ["skill", "skill_preset_zine-calm"], "studio-anime": ["skill", "skill_preset_prismmag"], "studio-motion": ["skill", "skill_preset_poster-brutal"], "studio-marketing": ["template", "launch"] };
const lcMonthCount = () => { const now = new Date(); return lc.videos.filter(video => { const date = new Date(video.createdAt); return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth(); }).length; };
const LC_TEXT = {
  "免费对话，仅为生成付费": "一句话，做出能发的视频", "Chat for free, pay for generation only": "一句话，做出能发的视频",
  "添加旁白，让声音与视频画面和时长匹配，或用照片创建口播人物。": "写下想做的视频或贴一段文案，LemonCut 配好画面、字幕和配音。",
  "技能": "设置", "Skills": "设置", "画风": "风格", "Styles": "风格",
  "导演模式": "新品发布", "Director Mode": "新品发布", "翻拍链接": "参考同款", "Remix a link": "参考同款", "口播剪辑": "人物口播", "Talking-head editor": "人物口播",
  "爆款模板": "风格模版", "Viral Templates": "风格模版",
  "UNLIMITED · 55% OFF": "LemonCut 本地版", "4 days left": () => `本月 ${lcMonthCount()} 条`,
  "Welcome to Renoise": "欢迎使用 LemonCut", "Models": "风格库", "Features": "人物口播", "Creator": "Skill", "Affiliate": "操作演示", "Pricing": "使用说明", "Get Started": "开始创作",
  "AI Content Studio": "LemonCut", "for Creators and Businesses.": "一句话做出能发的视频。",
  "Kling 4.0": "风格模版", "Wan 3.0": "人物口播", "Midjourney V8.2": "Skill 风格包", "Veo": "操作演示", "MiniMax H3": "资产库", "GPT Image 2.6": "新视频", "Grok Image": "我的项目",
  "Output": "条数", "Opaque": "不透明", "描述你想创作的内容…": "写下想做的视频或贴一段文案…",
};
const LC_ROUTE_TEXT = {
  video: { "超分": "参考同款", "重拍": "人物口播", "Seedance 2.0": "风格：自动", "多镜头": "素材", "首尾帧": "参考",
    "Describe the video, type @ to reference assets...": "写下想做的视频，或贴一段文案…",
    "Go Cinematic with Seedance 2.0": () => lcNoWrap("30 秒新品发布"), "Upscale your video to 4K": () => lcNoWrap("把长文做成知识口播"), "Create a similar anime video": () => lcNoWrap("三步讲清一个教程"), "Create an ecommerce ad video": () => lcNoWrap("用数据讲一个增长故事") },
  image: { "图片编辑工具": "风格分类", "Seedream 5.5": "风格：自动", "无限生成": "跟随模版画幅", "Describe the image you want to create": "写下视频内容，用选中的风格来做", "生成图片": "用此风格生成" },
  audio: { "Seed Audio 1.5": "口播案例：自动", "Voice samples to match · 0/6": "参考配音 · 0/6", "提示词": "口播文案",
    "Write the exact lines to be spoken, e.g. A woman says: \"Let's go.\" You can add tone, emotion and background sounds.": "写下要说的话；不写就按口播案例的字幕来做。",
    "Follows content": "时长：自动", "生成音频": "生成口播视频",
    "Video": "新视频", "Turn text and images into cinematic videos": "一句话需求，自动配画面、字幕和配音",
    "图片": "风格库", "Generate and edit studio-quality images": "24 套风格模版，选一个直接用",
    "音频": "人物口播", "Create music from prompts and guide images": "真人口播案例，套用它的字幕、画幅和说话节奏，直接做成口播视频",
    "Canvas": "资产库", "Build, organize, and reuse your visual library": "素材、人物和品牌色集中管理" },
  assets: { "素材库": "资产库", "Asset library": "资产库" },
  "studio-avatar": { "The presenter you need,": "你要的口播视频，", "in one sentence.": "一句话就够了。", "Pick a use case. Make it yours.": "挑一个模版，换成你的内容。",
    "Open a template, swap in your presenter, change the words.": "打开模版，换上你的文案、配音和人物。", "Three steps to a finished video.": "三步做出成片。",
    "Choose or build a presenter": "选一个口播案例", "Write it, or let the Agent": "自己写，或交给 Agent", "Every size, ready to post": "横竖两版，直接发布",
    "One presenter. Six markets.": "一条口播，多种风格。", "One presenter. Every video, everywhere.": "一个工作台，做所有视频。",
    "On your phone": "在手机上", "In your browser": "在浏览器里", "In your agent": "在 Agent 里", "Your presenter is one sentence away.": "离成片只差一句话。" },
  "studio-cinematic": { "DIRECT THE FILM. THE AGENT SHOOTS IT SHOT BY SHOT.": "杂志留白风：AGENT 一镜一镜排好成片。", "GENRE RECIPES": "风格配方", "EVERY DIAL IS YOURS": "每个参数都能调", "CAMERA MOVES": "镜头运动", "SCREENING ROOM": "放映室" },
  "studio-anime": { "Write one line": "写一句话", "Lock the cast": "定好人物", "Draw the storyboard": "排好分镜", "Animate and cut": "动起来并剪好" },
  "studio-motion": { "A week's work in ten minutes": "一周的活，十分钟做完", "Motion": "动效" },
};
const LC_STUDIO_COMMON = { "Presenter": "人物", "Pick or upload": "选择或上传", "Script": "文案", "Write or ask Agent": "自己写或交给 Agent", "Format": "画幅",
  "Ratio & length": "画幅与时长", "Pick or clone": "选择音色", "Add effects": "加动效", "Pick a look": "选风格", "Camera": "镜头", "Framing": "构图", "Moves": "运镜", "Look": "色调", "Product": "产品", "Reference": "参考" };
// 中文标题每两个字连在一起、两字之间才可换行：窄屏下和原来英文标题按单词换行的节奏接近
const lcNoWrap = text => (text.match(/[\s\S]{1,2}/g) || []).map(pair => [...pair].join("\u2060")).join("\u200b");
function lcSidebar() { return page.querySelector('aside[class*="w-[160px]"]') || page.querySelector("aside"); }
function lcSetLeaf(element, text) {
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  let last = null;
  while (walker.nextNode()) if (clean(walker.currentNode.nodeValue)) last = walker.currentNode;
  if (last) last.nodeValue = last.nodeValue.replace(last.nodeValue.trim(), text);
  else element.append(text);
}
function lcReplaceText(root, map, skip) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    if (skip && node.parentElement?.closest(skip)) continue;
    const value = clean(node.nodeValue);
    if (!value) continue;
    let next = map[value];
    if (typeof next === "function") next = next();
    if (next != null) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), next);
    else if (LC_COMPETITOR.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(LC_COMPETITOR, "LemonCut");
    LC_COMPETITOR.lastIndex = 0;
  }
  for (const element of root.querySelectorAll("[placeholder], [aria-label], [title], img[alt], [data-local-placeholder]")) {
    if (skip && element.closest(skip)) continue;
    for (const attribute of ["placeholder", "aria-label", "title", "alt", "data-local-placeholder"]) {
      const value = element.getAttribute(attribute);
      if (!value) continue;
      const next = map[clean(value)];
      if (typeof next === "string") element.setAttribute(attribute, next);
      else if (LC_COMPETITOR.test(value)) element.setAttribute(attribute, value.replace(LC_COMPETITOR, "LemonCut"));
      LC_COMPETITOR.lastIndex = 0;
    }
  }
}
function lcLogo(root) {
  for (const logo of root.querySelectorAll('[role="img"][aria-label="Renoise"], [role="img"][aria-label="LemonCut"]')) {
    if (logo.dataset.lcLogo === (state.dark ? "dark" : "light")) continue;
    logo.dataset.lcLogo = state.dark ? "dark" : "light";
    logo.setAttribute("aria-label", "LemonCut");
    Object.assign(logo.style, { maskImage: "none", webkitMaskImage: "none", backgroundColor: "transparent", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" });
    logo.innerHTML = `<img src="assets/${state.dark ? "lemoncut-mark-on-dark" : "lemoncut-mark"}.svg" alt="" style="height:100%;width:auto;flex:none"><span style="font-weight:800;font-size:19px;line-height:1;letter-spacing:-.02em">LemonCut</span>`;
  }
}
function lcBanner(root) {
  const banner = root.querySelector(".magi2-top-banner button");
  if (!banner || banner.dataset.lcBanner) return;
  banner.dataset.lcBanner = "1";
  const leaves = [...banner.querySelectorAll("span")].filter(span => !span.childElementCount && clean(span.textContent));
  const map = { "无限生成": "新上线", "Unlimited": "新上线", "55% OFF": "LemonCut", "还剩": "已上线", "Ends in": "已上线", "立即订阅 →": "去看看 →", "Subscribe now →": "去看看 →" };
  for (const leaf of leaves) {
    const value = clean(leaf.textContent);
    if (map[value]) leaf.textContent = map[value];
    else if (LC_COMPETITOR.test(value)) leaf.textContent = "人物口播 · Skill 风格包";
    LC_COMPETITOR.lastIndex = 0;
  }
  const timer = banner.querySelector('[role="timer"]');
  const groups = timer?.querySelector('[aria-hidden="true"]')?.children || [];
  const facts = [[lc.skills.length, "包"], [lcSortedTemplates().length, "模板"], [lc.voices.length, "音色"], [lc.talkings.length, "口播"]];
  [...groups].forEach((group, index) => {
    const [value, unit] = facts[index] || [];
    if (value == null) return;
    const unitSpan = group.lastElementChild;
    const digits = [...group.querySelectorAll("span")].filter(span => !span.childElementCount && span !== unitSpan && /^\d$/.test(clean(span.textContent)));
    const text = String(Math.min(value, 10 ** digits.length - 1)).padStart(digits.length, "0");
    digits.forEach((digit, position) => { digit.textContent = text[position]; });
    if (unitSpan) unitSpan.textContent = unit;
  });
  timer?.setAttribute("aria-label", `已上线 ${facts.map(([value, unit]) => `${value} ${unit}`).join(" ")}`);
}
function lcRebrand(root = page) {
  lcLogo(root);
  lcBanner(root);
  const sidebar = root === page ? lcSidebar() : null;
  if (sidebar) {
    for (const button of sidebar.querySelectorAll("button, a, [role=button]")) {
      const label = LC_NAV[button.dataset.replicaLabel];
      if (label && !button.dataset.lcNav) { lcSetLeaf(button, label); button.dataset.lcNav = "1"; }
    }
    const notices = sidebar.querySelector(".replica-account-notices");
    if (notices) lcSetLeaf(notices, "使用说明");
    const name = sidebar.querySelector(".replica-account-name");
    if (name) name.textContent = "LemonCut 本地";
    const plan = sidebar.querySelector(".replica-account-plan");
    if (plan) plan.textContent = `本月 ${lcMonthCount()} 条`;
    const icon = sidebar.querySelector(".replica-account-icon");
    if (icon) icon.textContent = "L";
  }
  if (state.route.startsWith("studio-")) {
    for (const button of root.querySelectorAll("header button")) {
      const label = LC_NAV[button.dataset.replicaLabel];
      if (label && ["Avatar", "Cinematic", "Anime", "Motion", "Marketing"].includes(button.dataset.replicaLabel)) lcSetLeaf(button, label);
    }
  }
  lcReplaceText(root, { ...LC_TEXT, ...(state.route.startsWith("studio-") ? LC_STUDIO_COMMON : {}), ...(LC_ROUTE_TEXT[state.route] || {}) }, root === page ? 'aside[class*="w-[160px]"]' : null);
}

toggleStudio = (base => function lcToggleStudio(button) {
  base(button);
  const nav = page.querySelector('nav[aria-label="Studio pages"]');
  if (!nav) return;
  for (const item of nav.querySelectorAll("button, a")) { const label = LC_NAV[item.dataset.replicaLabel]; if (label) lcSetLeaf(item, label); }
})(toggleStudio);

/* ---------- 新视频（原「视频」页） ---------- */
function lcDecorateGenerator() {
  const panel = page.querySelector("main") || page;
  if (state.route === "video") {
    const picker = [...page.querySelectorAll("button")].find(item => item.dataset.mockModel === "yes" || /Seedance|风格：/.test(item.dataset.replicaLabel || ""));
    if (picker && lc.genTemplate) lcSetLeaf(picker, `风格：${lcTemplate(lc.genTemplate)?.name.zh || "自动"}`);
  }
  if (state.route === "image") lcDecorateStyleLibrary();
  if (state.route === "audio") lcDecorateTalkingPage();
  void panel;
}
function lcFillVideoModels() {
  const list = portals.querySelector('[role="listbox"]');
  if (!list) return;
  lcReplaceText(list, { "Featured models": "风格模版", "Search models": "搜索风格", "All models": "全部风格" });
  const items = [{ kind: "auto", id: "", title: "自动（AI 判断风格）", desc: "不指定风格，LemonCut 按内容自动挑选", cta: "" }, ...lcAll.templates()];
  [...list.querySelectorAll('[role="option"]')].forEach((option, index) => {
    const item = items[index];
    if (!item) { option.dataset.lcExtra = "1"; return; }
    option.dataset.lcId = item.id;
    option.dataset.lcKind = item.kind;
    const template = lcTemplate(item.id);
    const leaves = [...option.querySelectorAll("span")].filter(span => !span.childElementCount && clean(span.textContent));
    const values = [item.title, ...(leaves.length > 5 ? [template ? "模版" : "推荐", "本地"].slice(0, leaves.length - 5) : []),
      template ? template.formats.join(" / ") : "9:16 / 16:9", template ? `${template.minSeconds}–${template.maxSeconds}s` : "自动时长", "本地免费", item.desc];
    leaves.forEach((leaf, position) => { leaf.textContent = values[position] ?? leaf.textContent; });
    option.setAttribute("aria-selected", String((lc.genTemplate || "") === item.id));
  });
}
function lcGeneratorSend() {
  const editor = page.querySelector("main textarea, aside textarea, [contenteditable=true]");
  const text = clean(editor?.matches("textarea") ? editor.value : editor?.innerText) || clean(state.prompt);
  if (!text) return lcNotice("生成视频", "先写下想做的视频内容。");
  const settings = [...page.querySelectorAll("aside button")].map(item => clean(item.textContent)).find(value => /\d+:\d+/.test(value)) || "";
  const aspect = settings.match(/(9:16|16:9)/)?.[1];
  const seconds = Number(settings.match(/(\d+)s/)?.[1]) || null;
  const options = {};
  if (aspect) options.aspect = aspect;
  if (seconds) options.targetSeconds = Math.min(60, seconds);
  if (lc.genTemplate) options.templateId = lc.genTemplate;
  if (lc.opts.reference) options.reference = lc.opts.reference;
  if (/1:1/.test(settings)) lcNotice("画幅", "LemonCut 只支持 9:16 和 16:9，这次按 AI 自动判断画幅。");
  if (options.templateId) state.selected.style = `风格 ${lcTemplate(options.templateId)?.name.zh}`;
  lcStartProject(text, { options, exclusive: true, keepStyle: Boolean(options.templateId) });
}

/* ---------- 风格库（原「图片」页）：左边选风格写内容，右边 4 张原图卡片换成风格模版 ---------- */
function lcStyleLibraryItems() { return lcSortedTemplates(lc.imageCategory || "all"); }
function lcDecorateStyleLibrary() {
  const picker = [...page.querySelectorAll("button")].find(item => /Seedream|风格：/.test(item.dataset.replicaLabel || "") || item.dataset.lcRole === "style-picker");
  if (picker) {
    picker.dataset.lcRole = "style-picker";
    lcSetLeaf(picker, `风格：${lcTemplate(lc.imageTemplate)?.name.zh || "自动"}`);
  }
  const tools = [...page.querySelectorAll("button")].find(item => item.dataset.replicaLabel === "Image Edit Tools");
  if (tools) lcSetLeaf(tools, `风格分类：${{ all: "全部", product: "产品", explainer: "讲解", data: "数据", social: "社媒" }[lc.imageCategory || "all"]}`);
  const templates = lcStyleLibraryItems();
  [...page.querySelectorAll("main button")].filter(item => item.querySelector("h2")).forEach((card, index) => {
    const template = templates[index];
    if (!template) { card.dataset.lcExtra = "1"; return; }
    delete card.dataset.lcExtra;
    card.dataset.lcKind = "template";
    card.dataset.lcId = template.id;
    card.setAttribute("aria-label", template.name.zh);
    lcSetLeaf(card.querySelector("h2"), lcNoWrap(template.name.zh));
  });
}
function lcStyleLibrarySend() {
  const editor = page.querySelector("aside textarea, main textarea, [contenteditable=true]");
  const text = clean(editor?.matches("textarea") ? editor.value : editor?.innerText) || clean(state.prompt);
  const template = lcTemplate(lc.imageTemplate);
  if (!text) return lcNotice("用此风格生成", "先写下视频内容。");
  const options = {};
  if (template) options.templateId = template.id;
  const follow = [...page.querySelectorAll('aside [role="switch"]')][0]?.getAttribute("aria-checked") === "true";
  const settings = [...page.querySelectorAll("aside button")].map(item => clean(item.textContent)).find(value => /\d+:\d+/.test(value)) || "";
  const aspect = follow && template ? template.formats[0] : settings.match(/(9:16|16:9)/)?.[1];
  if (aspect) options.aspect = aspect;
  if (template) state.selected.style = `风格 ${template.name.zh}`;
  lcStartProject(text, { options, exclusive: true, keepStyle: Boolean(template) });
}

/* ---------- 人物口播（原「音频」页） ---------- */
function lcDecorateTalkingPage() {
  const picker = [...page.querySelectorAll("button")].find(item => item.dataset.replicaLabel === "Seed Audio 1.5" || item.dataset.lcRole === "talking-picker");
  if (picker) {
    picker.dataset.lcRole = "talking-picker";
    const talking = lc.talkings.find(item => item.id === lc.audioTalking);
    lcSetLeaf(picker, `口播案例：${talking?.nameZh || "自动"}`);
  }
  for (const tab of page.querySelectorAll("aside button")) {
    if (tab.dataset.replicaLabel === "Voice") lcSetLeaf(tab, "配音");
    if (tab.dataset.replicaLabel === "Image") lcSetLeaf(tab, "人物照片");
  }
  page.querySelectorAll('[aria-label^="The length follows"]').forEach(item => item.setAttribute("aria-label", "时长：不选就由 LemonCut 按内容决定"));
  const length = [...page.querySelectorAll("aside button")].find(item => item.dataset.replicaLabel === "Follows content" || /^The length follows/.test(item.dataset.replicaLabel || "") || item.dataset.lcRole === "talking-length");
  if (length) { length.dataset.lcRole = "talking-length"; length.setAttribute("aria-label", "时长：不选就由 LemonCut 按内容决定"); lcSetLeaf(length, `时长：${lc.audioSeconds ? `${lc.audioSeconds} 秒` : "自动"}`); }
}
function lcTalkingSend() {
  const editor = page.querySelector("aside textarea, main textarea");
  const talking = lc.talkings.find(item => item.id === lc.audioTalking) || lc.talkings[0];
  const text = clean(editor?.value) || (talking ? `参考人物口播「${talking.nameZh}」，用它的字幕做一条口播视频。` : "");
  if (!text) return lcNotice("生成口播视频", "先写下要说的话。");
  const options = {};
  if (talking) { options.reference = { name: talking.nameZh, captions: talking.captions || "" }; if (talking.aspect) options.aspect = talking.aspect; }
  if (lc.audioSeconds) options.targetSeconds = lc.audioSeconds;
  lcStartProject(text, { options, exclusive: true });
}

/* ---------- 工作室 → Skill 风格包：标题、导航、模板卡片文字换成 LemonCut，图和视频保持原样 ---------- */
function lcDecorateStudio() {
  if (state.route !== "studio-avatar" || !lc.loaded) return;
  const items = lcFillList(lcAll.talkings());
  [...page.querySelectorAll("main button")].filter(item => item.querySelector("h3")).forEach((card, index) => {
    const item = items[index];
    if (!lcMarkCard(card, item)) return;
    card.querySelector("h3").textContent = item.title;
    const text = card.querySelector("p");
    if (text) text.textContent = item.desc;
  });
}
function lcStudioPick(kind, id) {
  if (kind === "tutorial") return lcUseItem(kind, id);
  lc.studioPick = { kind, id };
  const editor = studioEditor();
  const template = kind === "template" ? lcTemplate(id) : null;
  const skill = kind === "skill" ? lc.skills.find(item => item.id === id) : null;
  const talking = kind === "talking" ? lc.talkings.find(item => item.id === id) : null;
  const value = talking ? `参考人物口播「${talking.nameZh}」，用它的字幕做一条 ${talking.duration} 的口播视频。`
    : template ? `用「${template.name.zh}」风格做一条视频：${clean(template.exampleScript?.zh || template.use?.zh || "").slice(0, 80)}`
    : `用「${skill?.name || id}」Skill 风格做一条视频：`;
  state.prompt = value;
  if (editor?.matches("textarea")) editor.value = value; else if (editor) editor.textContent = value;
  updateStudioSend();
  editor?.scrollIntoView({ behavior: "smooth", block: "center" });
}
function lcStudioSend() {
  const editor = studioEditor();
  const text = clean(editor?.matches("textarea") ? editor.value : editor?.textContent);
  if (!text) return;
  const options = {};
  const [kind, id] = lc.studioPick ? [lc.studioPick.kind, lc.studioPick.id] : LC_STUDIO_PRESET[state.route] || [];
  if (kind === "template" && lcTemplate(id)) { options.templateId = id; state.selected.style = `风格 ${lcTemplate(id).name.zh}`; }
  if (kind === "skill") options.skillIds = [id];
  if (kind === "talking") {
    const talking = lc.talkings.find(item => item.id === id);
    if (talking) { options.reference = { name: talking.nameZh, captions: talking.captions || "" }; if (talking.aspect) options.aspect = talking.aspect; }
  }
  lc.studioPick = null;
  lcStartProject(text, { options, exclusive: true, keepStyle: Boolean(options.templateId) });
  if (options.skillIds) { state.selected.skill = `Skill ${lcSkillLabel()}`; state.updateProjectComposer?.(); }
}

/* ---------- 我的项目（MCP 位）/ 操作演示（下载 App 位）/ 使用说明（消息位）/ Skill 风格包管理 ---------- */
function lcProjectsModal() {
  const box = document.createElement("div");
  box.style.cssText = "display:grid;gap:6px;max-height:60vh;overflow:auto";
  const projects = lcProjects();
  if (!projects.length) box.append(Object.assign(document.createElement("p"), { textContent: lc.videosError ? `读取失败：${lc.videosError}` : "还没有项目。在首页写一句话发送，就会出现在这里。" }));
  for (const entry of projects) {
    const row = actionButton(`${entry.title} · ${entry.meta}`, entry.kind === "video" ? `lc-video:${entry.item.id}` : `lc-batch:${entry.item.id}`);
    row.className = "replica-pill";
    box.append(row);
  }
  fallbackModal(`我的项目（${projects.length}）`, box);
  lcRefreshVideos(false);
}
function lcTutorialsModal() {
  const box = document.createElement("div");
  box.style.cssText = "display:grid;gap:8px";
  if (!lc.tutorials.length) box.append(Object.assign(document.createElement("p"), { textContent: "LemonCut 里还没有操作演示。" }));
  for (const tutorial of lc.tutorials) {
    const row = actionButton(`${tutorial.titleZh} · ${tutorial.duration}`, "");
    row.className = "replica-pill";
    row.addEventListener("click", event => { event.stopPropagation(); lcTutorial(tutorial); });
    box.append(row);
  }
  fallbackModal("操作演示", box);
}
function lcHelp() {
  lcNotice("使用说明", "1. 在首页写一句话（或贴一段文案）发送，LemonCut Agent 会自动配好画面、字幕和配音。\n2. 「设置」里选 Skill、画幅、时长和配音；「风格」里选风格模版。\n3. 成片出现在画布上，可直接播放、下载；在左边继续说要改什么，会生成新版本。\n4. 「资产库」放素材、人物和品牌色，选中后发送就会一起交给 Agent。");
}
async function lcSkillsModal() {
  const box = document.createElement("div");
  box.style.cssText = "display:grid;gap:8px;max-height:60vh;overflow:auto";
  const draw = () => {
    box.replaceChildren();
    for (const skill of lc.skills) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:6px;flex-wrap:wrap";
      row.append(Object.assign(document.createElement("strong"), { textContent: skill.name }), document.createTextNode(skill.preset ? " · 预设" : ""));
      const preset = actionButton(skill.preset ? "取消预设" : "设为预设", "");
      preset.className = "replica-pill";
      preset.addEventListener("click", async event => {
        event.stopPropagation();
        try { await lcApi(`/api/skills/${encodeURIComponent(skill.id)}/preset`, { method: "POST", body: { preset: !skill.preset } }); lc.skills = await lcApi("/api/skills"); draw(); }
        catch (error) { lcFail(error, "Skill 设置失败"); }
      });
      row.append(preset);
      if (!skill.builtin) {
        const remove = actionButton("删除", "");
        remove.className = "replica-pill";
        remove.addEventListener("click", async event => {
          event.stopPropagation();
          try { await lcApi(`/api/skills/${encodeURIComponent(skill.id)}`, { method: "DELETE" }); lc.skills = await lcApi("/api/skills"); draw(); }
          catch (error) { lcFail(error, "Skill 删除失败"); }
        });
        row.append(remove);
      }
      box.append(row);
    }
    const upload = actionButton("＋ 上传 Skill 压缩包", "");
    upload.className = "replica-pill";
    upload.addEventListener("click", event => { event.stopPropagation(); lcSkillAction("skill-upload"); });
    box.append(upload);
  };
  draw();
  fallbackModal("Skill 风格包", box);
}

/* ---------- 素材库（#assets）：LemonCut 资产库 ---------- */
async function lcLoadLibrary() {
  try { lc.library = await lcApi("/api/library"); lc.libraryError = ""; }
  catch (error) { lc.libraryError = error.message; lcFail(error, "素材库读取失败"); }
  lcLibraryToAssets();
  if (state.route === "assets") lcDecorateAssets(true);
}
function lcLibraryToAssets() {
  const selected = new Set(lc.librarySelection);
  state.assets = (lc.library.items || []).map(item => ({ name: item.name, kind: `${item.kind}/lemoncut`, url: item.thumbnailUrl, lcItem: item, selected: selected.has(item.id), borrowed: true }));
}
function lcDecorateAssets(skipLoad) {
  if (!skipLoad) lcLoadLibrary();
  const library = lc.library;
  const counts = { Characters: library.items.filter(item => item.personId).length, Products: library.items.filter(item => item.category === "logo").length, Unsorted: library.items.filter(item => item.category === "material" && !item.personId).length };
  const labels = { Characters: "人物", Products: "Logo", Unsorted: "未归类素材" };
  const filters = { Characters: "people", Products: "logo", Unsorted: "material" };
  const selectedClass = "bg-[color:var(--color-surface-subtle)]";
  let unsorted = null;
  const setRow = (button, text, count, selected) => {
    const spans = button.querySelectorAll(":scope > span");
    if (spans[1]) spans[1].textContent = text;
    if (spans[2]) spans[2].textContent = String(count);
    button.classList.toggle(selectedClass, selected);
    button.toggleAttribute("aria-current", selected);
  };
  for (const button of page.querySelectorAll("nav button")) {
    const name = buttonName(button);
    const key = Object.keys(counts).find(item => name.startsWith(item));
    if (!key) continue;
    if (key === "Unsorted") unsorted = button;
    setRow(button, labels[key], counts[key], lc.assetFilter === filters[key]);
  }
  // 文件夹 = LemonCut 人物分组：照「未分类」那一行的样子列在文件夹列表里
  page.querySelectorAll("[data-lc-person]").forEach(item => item.remove());
  page.querySelectorAll('nav [data-local-action="folder"]').forEach(item => item.remove());
  if (unsorted) {
    let anchor = unsorted;
    for (const person of library.people || []) {
      const row = unsorted.cloneNode(true);
      row.dataset.localAction = `lc-person:${person.id}`;
      row.dataset.replicaLabel = `lc-person:${person.id}`;
      row.dataset.lcPerson = person.id;
      setRow(row, person.name, person.count, lc.assetFilter === `person:${person.id}`);
      anchor.after(row);
      anchor = row;
    }
  }
  renderAssetCards();
}
renderAssetCards = function lcRenderAssetCards() {
  const filter = lc.assetFilter;
  const all = state.assets;
  state.assets = all.filter(asset => {
    const item = asset.lcItem;
    if (!item) return true;
    if (filter === "people") return Boolean(item.personId);
    if (filter === "logo") return item.category === "logo";
    if (filter === "material") return item.category === "material" && !item.personId;
    if (filter.startsWith("person:")) return item.personId === filter.slice(7);
    return true;
  });
  const shown = state.assets;
  try { lcBase.renderAssetCards(); } finally { state.assets = all; }
  const empty = page.querySelector("main [data-lc-empty]") || [...page.querySelectorAll("main div, main p, main span")].find(node => !node.childElementCount && ["No assets", "暂无素材"].includes(clean(node.textContent)));
  const list = page.querySelector(".replica-asset-cards");
  if (empty) {
    empty.dataset.lcEmpty = "1";
    if (list && list.previousElementSibling !== empty) empty.after(list);
    empty.hidden = Boolean(list);
    empty.style.display = list ? "none" : "";
    if (!list) empty.textContent = lc.libraryError ? `素材库读取失败：${lc.libraryError}` : all.length ? "这个分类下暂无素材" : "暂无素材，点「添加素材」上传图片或视频";
  }
  const matching = shown.filter(asset => asset.name.toLocaleLowerCase().includes(state.assetQuery.toLocaleLowerCase())
    && (state.assetType === "All" || asset.kind.startsWith(state.assetType.toLocaleLowerCase() + "/")));
  for (const [index, card] of [...page.querySelectorAll(".replica-local-asset")].entries()) {
    const asset = matching[index];
    if (!asset?.lcItem) continue;
    card.addEventListener("click", event => {
      if (state.selectAssets) {
        event.stopImmediatePropagation();
        asset.selected = !asset.selected;
        card.setAttribute("aria-pressed", String(asset.selected));
        const set = new Set(lc.librarySelection);
        if (asset.selected) set.add(asset.lcItem.id); else set.delete(asset.lcItem.id);
        lc.librarySelection = [...set];
        return;
      }
      event.stopImmediatePropagation();
      lcAssetDetail(asset.lcItem);
    }, { capture: true });
  }
};
function lcAssetDetail(item) {
  const form = document.createElement("form");
  form.style.display = "grid";
  form.style.gap = "10px";
  const preview = new Image();
  preview.src = item.thumbnailUrl;
  preview.alt = "";
  preview.style.cssText = "max-width:100%;max-height:200px;border-radius:12px;object-fit:contain";
  const name = document.createElement("input");
  name.className = "replica-folder-name";
  name.value = item.name;
  name.setAttribute("aria-label", "名称");
  const category = document.createElement("select");
  category.className = "replica-folder-name";
  category.innerHTML = '<option value="material">素材</option><option value="logo">Logo</option>';
  category.value = item.category;
  const person = document.createElement("select");
  person.className = "replica-folder-name";
  person.innerHTML = '<option value="">不归入人物</option>' + (lc.library.people || []).map(p => `<option value="${p.id}">${p.name.replace(/</g, "&lt;")}</option>`).join("");
  person.value = item.personId || "";
  const info = document.createElement("p");
  info.textContent = `${item.kind === "video" ? "视频" : "图片"} · ${(item.bytes / 1024 / 1024).toFixed(2)} MB${item.width ? ` · ${item.width}×${item.height}` : ""}`;
  const save = actionButton("保存", "");
  save.type = "submit";
  save.className = "replica-pill";
  const remove = actionButton("从素材库移除", "");
  remove.className = "replica-pill";
  form.append(preview, info, name, category, person, save, remove);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      await lcApi(`/api/library/items/${encodeURIComponent(item.id)}`, { method: "POST", body: { name: clean(name.value) || item.name, category: category.value, personId: person.value || null } });
      closeOverlay();
      lcLoadLibrary();
    } catch (error) { lcFail(error, "保存失败"); }
  });
  remove.addEventListener("click", async event => {
    event.stopPropagation();
    try {
      await lcApi(`/api/library/items/${encodeURIComponent(item.id)}/remove`, { method: "POST", body: {} });
      closeOverlay();
      lcLoadLibrary();
    } catch (error) { lcFail(error, "移除失败"); }
  });
  fallbackModal(item.name, form);
}
async function lcAddAssets() {
  const files = await lcPickFile("image/*,video/*", true);
  if (!files.length) return;
  const empty = page.querySelector("[data-lc-empty]");
  try {
    const session = await lcApi("/api/agent/sessions", { method: "POST", body: { target: { kind: "draft", clientSessionId: lcId("library") }, locale: "en" } });
    for (const [index, file] of files.entries()) {
      if (empty) empty.textContent = `正在上传 ${index + 1}/${files.length}：${file.name}`;
      const attachmentId = await lcUpload(session.id, file, null);
      const body = { attachmentId };
      if (lc.assetFilter === "logo") body.category = "logo";
      if (lc.assetFilter.startsWith("person:")) body.personId = lc.assetFilter.slice(7);
      await lcApi("/api/library/adopt", { method: "POST", body });
    }
    await lcLoadLibrary();
  } catch (error) { lcFail(error, "素材上传失败"); lcLoadLibrary(); }
}
function lcNewPerson() {
  const form = document.createElement("form");
  const text = document.createElement("input");
  text.className = "replica-folder-name";
  text.placeholder = "人物名称（作为文件夹）";
  text.required = true;
  const submit = actionButton("创建", "");
  submit.type = "submit";
  submit.className = "replica-pill";
  form.append(text, submit);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const name = clean(text.value);
    if (!name) return;
    try {
      const person = await lcApi("/api/library/people", { method: "POST", body: { name } });
      closeOverlay();
      lc.assetFilter = `person:${person.id}`;
      lcLoadLibrary();
    } catch (error) { lcFail(error, "新建失败"); }
  });
  fallbackModal("新建文件夹（人物）", form);
  text.focus();
}
function lcBrandDialog() {
  const form = document.createElement("form");
  form.style.display = "grid";
  form.style.gap = "8px";
  const colors = [...(lc.library.brand?.colors || [])];
  const list = document.createElement("div");
  const draw = () => {
    list.replaceChildren(...colors.map((color, index) => {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:8px;margin-bottom:6px";
      const swatch = document.createElement("input");
      swatch.type = "color";
      swatch.value = color.hex;
      swatch.addEventListener("input", () => { color.hex = swatch.value; });
      const label = document.createElement("input");
      label.className = "replica-folder-name";
      label.value = color.name || "";
      label.placeholder = "颜色名称";
      label.addEventListener("input", () => { color.name = label.value; });
      const remove = actionButton("×", "");
      remove.addEventListener("click", event => { event.stopPropagation(); colors.splice(index, 1); draw(); });
      row.append(swatch, label, remove);
      return row;
    }));
  };
  draw();
  const add = actionButton("＋ 添加颜色", "");
  add.className = "replica-pill";
  add.addEventListener("click", event => { event.stopPropagation(); colors.push({ hex: "#e6ff3d", name: "" }); draw(); });
  const fonts = document.createElement("p");
  fonts.textContent = `品牌字体：${(lc.library.brand?.fonts || []).map(font => font.name).join("、") || "暂无"}（字体上传 LemonCut 有接口，本界面没有位置）`;
  const save = actionButton("保存品牌色", "");
  save.type = "submit";
  save.className = "replica-pill";
  form.append(list, add, fonts, save);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    try {
      await lcApi("/api/library/brand/colors", { method: "POST", body: { colors: colors.map(color => ({ hex: color.hex, name: clean(color.name) || color.hex })) } });
      closeOverlay();
      lcLoadLibrary();
      lcNotice("品牌色", "已保存。");
    } catch (error) { lcFail(error, "品牌色保存失败"); }
  });
  fallbackModal("品牌色与字体", form);
}
assetAction = function lcAssetAction(name, button) {
  if (name === "Add assets") { lcAddAssets(); return true; }
  if (name === "New folder") { lcNewPerson(); return true; }
  if (/^Type:/.test(name)) {
    popup("类型", ["All", "Image", "Video", "品牌色与字体…"], button, option => {
      if (option === "品牌色与字体…") return lcBrandDialog();
      state.assetType = option;
      replaceButtonLabel(button, "类型：" + translate(option));
      button.dataset.replicaLabel = "Type: " + option;
      renderAssetCards();
    });
    return true;
  }
  if (/^(Characters|Products|Unsorted)/.test(name)) {
    lc.assetFilter = name.startsWith("Characters") ? "people" : name.startsWith("Products") ? "logo" : "material";
    lcDecorateAssets(true);
    return true;
  }
  if (name === "Select") {
    const result = lcBase.assetAction(name, button);
    if (!state.selectAssets && lc.librarySelection.length) lcNotice("已选素材", `已选 ${lc.librarySelection.length} 项素材，回到首页发送需求时会一起交给 LemonCut。`);
    return result;
  }
  return lcBase.assetAction(name, button);
};

/* ---------- 模板详情弹窗（原 Renoise 点模板卡片的「做同款」页；素材用卡片原图原片） ---------- */
const LC_PIP_PORTRAITS = ["eae60b6ded01.webp", "84e3b96cbd68.webp", "50d8281850a4.webp", "ec1fcd562c6a.webp", "7914e87679fc.webp"];
const LC_ICON = {
  upload: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
  library: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  sound: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  muted: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>',
  spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.3L20.5 10.5 14.2 12.7 12 19l-2.2-6.3L3.5 10.5l6.3-2.2z"/></svg>',
};
function lcModalStyles() {
  if (document.getElementById("lc-template-modal-style")) return;
  const style = document.createElement("style");
  style.id = "lc-template-modal-style";
  style.textContent = `
.lc-tpl{position:fixed;inset:0;z-index:10000;background:#0B1015;color:#fff;overflow:auto;font-family:inherit}
.lc-tpl *{box-sizing:border-box}
.lc-tpl button{font:inherit;color:inherit;cursor:pointer}
.lc-tpl :focus-visible{outline:2px solid #D6FF3D;outline-offset:2px}
.lc-tpl-bar{position:relative;height:64px;display:flex;align-items:center;justify-content:center}
.lc-tpl .lc-tpl-close{position:absolute;left:16px;top:10px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06);font-size:24px;line-height:1}
.lc-tpl-close:hover{background:rgba(255,255,255,.12)}
.lc-tpl-brand{display:flex;align-items:center;gap:7px;height:24px;font-weight:800;font-size:19px;letter-spacing:-.02em}
.lc-tpl-brand img{height:24px;width:auto}
.lc-tpl-body{display:flex;justify-content:center;align-items:flex-start;gap:150px;padding:28px 24px 56px}
.lc-tpl-media{position:relative;flex:none;width:320px;height:570px}
.lc-tpl-frame{width:100%;height:100%;border-radius:24px;overflow:hidden;background:#1A2330}
.lc-tpl-frame video,.lc-tpl-frame img{width:100%;height:100%;object-fit:cover;display:block}
.lc-tpl-sound{position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:0;background:rgba(11,16,21,.55);display:grid;place-items:center}
.lc-tpl-pip{position:absolute;right:-12px;bottom:28px;width:115px;height:115px;border:2px solid #fff;border-radius:6px;object-fit:cover;background:#1A2330;box-shadow:0 8px 24px rgba(0,0,0,.35)}
.lc-tpl-panel{width:360px;flex:none;display:flex;flex-direction:column;gap:18px}
.lc-tpl-title{margin:0;font-size:36px;line-height:1.15;font-weight:700;color:#fff}
.lc-tpl-desc{margin:0;font-size:14.5px;line-height:1.6;color:#9AA4B1;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
.lc-tpl-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.lc-tpl .lc-tpl-actions button{height:54px;border-radius:18px;background:transparent;border:1px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;font-weight:600}
.lc-tpl-actions button:first-child{border-style:dashed}
.lc-tpl-actions button:hover{background:rgba(255,255,255,.06)}
.lc-tpl-prompt{position:relative;height:260px;border-radius:24px;background:rgba(255,255,255,.07);padding:14px 16px 52px;display:flex;flex-direction:column;gap:8px}
.lc-tpl-chips{display:flex;flex-wrap:wrap;gap:6px}
.lc-tpl-chip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 8px 0 3px;border-radius:999px;background:rgba(255,255,255,.1);font-size:12px;max-width:100%}
.lc-tpl-chip img{width:22px;height:22px;border-radius:50%;object-fit:cover}
.lc-tpl-chip button{border:0;background:none;font-size:14px;opacity:.7;padding:0 2px}
.lc-tpl-prompt textarea{flex:1;min-height:0;resize:none;border:0;background:transparent;color:#fff;font:inherit;font-size:14.5px;line-height:1.6;outline:none}
.lc-tpl-prompt textarea::placeholder{color:#9AA4B1}
.lc-tpl .lc-tpl-confirm{position:absolute;right:14px;bottom:14px;height:26px;padding:0 10px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:transparent;font-size:12px;color:#9AA4B1}
.lc-tpl .lc-tpl-make{height:54px;border:0;border-radius:999px;background:#D6FF3D;color:#0B1015 !important;font-weight:700;font-size:16px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 0 0 6px rgba(214,255,61,.16),0 8px 28px rgba(214,255,61,.25)}
.lc-tpl-make:disabled{opacity:.6;cursor:default}
.lc-tpl-note{margin:-6px 0 0;font-size:12px;color:#9AA4B1;min-height:18px}
.lc-tpl-picker{position:absolute;inset:auto 0 auto 0;z-index:2;margin-top:4px;padding:12px;border-radius:18px;background:#1A2330;border:1px solid rgba(255,255,255,.2);box-shadow:0 16px 40px rgba(0,0,0,.45)}
.lc-tpl-picker-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-height:220px;overflow:auto}
.lc-tpl-picker-grid button{position:relative;aspect-ratio:1;border-radius:10px;overflow:hidden;border:2px solid transparent;padding:0;background:#0B1015}
.lc-tpl-picker-grid button[aria-pressed="true"]{border-color:#D6FF3D}
.lc-tpl-picker-grid img{width:100%;height:100%;object-fit:cover}
.lc-tpl-picker footer{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:#9AA4B1}
.lc-tpl .lc-tpl-picker footer button{height:30px;padding:0 14px;border-radius:999px;border:0;background:#D6FF3D;color:#0B1015 !important;font-weight:700}
.lc-tpl-wrap{position:relative}
@media (max-width:760px){.lc-tpl-body{flex-direction:column;align-items:center;gap:28px;padding:16px 16px 40px}.lc-tpl-media{width:min(320px,calc(100vw - 56px));height:auto;aspect-ratio:9/16}.lc-tpl-panel{width:100%;max-width:360px}.lc-tpl-title{font-size:30px}}
`;
  document.head.append(style);
}
function lcTemplateModalOpen(card, item) {
  lcModalStyles();
  document.getElementById("lc-template-modal")?.remove();
  const template = item.kind === "template" ? lcTemplate(item.id) : null;
  const talking = item.kind === "talking" ? lc.talkings.find(entry => entry.id === item.id) : null;
  const skill = item.kind === "skill" ? lc.skills.find(entry => entry.id === item.id) : null;
  const voice = item.kind === "voice" ? lcVoice(item.id) : null;
  const cards = [...page.querySelectorAll("[data-project-viral-templates] [data-lc-kind]")];
  const portrait = `./assets/${LC_PIP_PORTRAITS[Math.max(0, cards.indexOf(card)) % LC_PIP_PORTRAITS.length]}`;
  const videoSrc = card.querySelector("video")?.getAttribute("src");
  const posterSrc = card.querySelector("img")?.getAttribute("src");
  const prompt = template ? clean(template.exampleScript?.zh || template.use?.zh || "")
    : talking ? `参考人物口播「${talking.nameZh}」，用它的字幕做一条 ${talking.duration} 的口播视频。`
    : skill ? `用「${skill.name}」Skill 风格做一条视频：`
    : voice ? `用「${voice.name}」配音做一条视频：` : "";
  const modal = document.createElement("div");
  modal.id = "lc-template-modal";
  modal.className = "lc-tpl";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-label", item.title);
  modal.innerHTML = `
    <div class="lc-tpl-bar"><button type="button" class="lc-tpl-close" aria-label="关闭">×</button>
      <div class="lc-tpl-brand"><img src="assets/lemoncut-mark-on-dark.svg" alt="">LemonCut</div></div>
    <div class="lc-tpl-body">
      <div class="lc-tpl-media"><div class="lc-tpl-frame"></div>
        <button type="button" class="lc-tpl-sound" aria-label="打开声音">${LC_ICON.muted}</button>
        <img class="lc-tpl-pip" alt="参考照片"></div>
      <div class="lc-tpl-panel">
        <h2 class="lc-tpl-title"></h2><p class="lc-tpl-desc"></p>
        <div class="lc-tpl-wrap"><div class="lc-tpl-actions">
          <button type="button" data-tpl="upload">${LC_ICON.upload}从本地上传</button>
          <button type="button" data-tpl="library">${LC_ICON.library}浏览素材</button></div></div>
        <div class="lc-tpl-prompt"><div class="lc-tpl-chips"></div>
          <textarea aria-label="视频需求" placeholder="写下想做的视频内容…"></textarea>
          <button type="button" class="lc-tpl-confirm" data-tpl="confirm"></button></div>
        <button type="button" class="lc-tpl-make" data-tpl="make">${LC_ICON.spark}做同款</button>
        <p class="lc-tpl-note" aria-live="polite"></p>
      </div></div>`;
  const frame = modal.querySelector(".lc-tpl-frame");
  let video = null;
  if (videoSrc) {
    video = document.createElement("video");
    Object.assign(video, { src: videoSrc, muted: true, loop: true, autoplay: true, playsInline: true });
    if (posterSrc) video.poster = posterSrc;
    frame.append(video);
  } else if (posterSrc) frame.append(Object.assign(new Image(), { src: posterSrc, alt: "" }));
  const sound = modal.querySelector(".lc-tpl-sound");
  if (!video) sound.hidden = true;
  modal.querySelector(".lc-tpl-title").textContent = item.title;
  modal.querySelector(".lc-tpl-desc").textContent = item.desc;
  const textarea = modal.querySelector("textarea");
  textarea.value = prompt;
  const pip = modal.querySelector(".lc-tpl-pip");
  const chips = modal.querySelector(".lc-tpl-chips");
  const note = modal.querySelector(".lc-tpl-note");
  const confirmPill = modal.querySelector(".lc-tpl-confirm");
  const drawConfirm = () => { confirmPill.textContent = state.confirmation === "Auto" ? "自动" : "每次确认"; };
  const drawAttachments = () => {
    chips.replaceChildren();
    const local = state.attachments.filter(entry => entry.file);
    const picked = (lc.library.items || []).filter(entry => lc.librarySelection.includes(entry.id));
    const firstImage = local.find(entry => entry.kind.startsWith("image/"))?.url || picked[0]?.thumbnailUrl;
    pip.src = firstImage || portrait;
    pip.alt = firstImage ? "已选参考照片" : "示例参考照片";
    const addChip = (name, thumb, remove) => {
      const chip = document.createElement("span");
      chip.className = "lc-tpl-chip";
      if (thumb) chip.append(Object.assign(new Image(), { src: thumb, alt: "" }));
      chip.append(name);
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "×";
      close.setAttribute("aria-label", `移除 ${name}`);
      close.addEventListener("click", () => { remove(); drawAttachments(); });
      chip.append(close);
      chips.append(chip);
    };
    for (const entry of local) addChip(entry.name, entry.kind.startsWith("image/") ? entry.url : "", () => {
      state.attachments = state.attachments.filter(other => other !== entry);
      URL.revokeObjectURL(entry.url);
    });
    for (const entry of picked) addChip(`资产库 · ${entry.name}`, entry.thumbnailUrl, () => {
      lc.librarySelection = lc.librarySelection.filter(id => id !== entry.id);
      lcLibraryToAssets();
    });
  };
  drawConfirm();
  drawAttachments();
  const scrollY = window.scrollY;
  const close = () => {
    video?.pause();
    modal.remove();
    page.inert = false;
    document.body.style.overflow = "";
    html.style.overflow = "";
    document.removeEventListener("keydown", onKey, true);
    window.scrollTo(0, scrollY);
    displayAttachmentRows();
    card.focus?.({ preventScroll: true });
  };
  const onKey = event => {
    if (event.key !== "Escape") return;
    event.stopImmediatePropagation();
    const picker = modal.querySelector(".lc-tpl-picker");
    if (picker) picker.remove(); else close();
  };
  document.addEventListener("keydown", onKey, true);
  modal.addEventListener("click", async event => {
    if (event.target === modal || event.target.classList.contains("lc-tpl-body")) { close(); return; }
    const button = event.target.closest("button");
    if (!button || !modal.contains(button)) return;
    if (button.classList.contains("lc-tpl-close")) return close();
    if (button === sound) {
      video.muted = !video.muted;
      sound.innerHTML = video.muted ? LC_ICON.muted : LC_ICON.sound;
      sound.setAttribute("aria-label", video.muted ? "打开声音" : "关闭声音");
      return;
    }
    const action = button.dataset.tpl;
    if (action === "upload") {
      const files = await lcPickFile("image/*,video/*", true);
      for (const file of files) state.attachments.push({ name: file.name, kind: file.type, url: URL.createObjectURL(file), file });
      if (files.length) note.textContent = `已添加 ${files.length} 个素材，做同款时会一起上传给 LemonCut。`;
      drawAttachments();
    } else if (action === "library") {
      lcTemplateLibraryPicker(modal, () => drawAttachments());
    } else if (action === "confirm") {
      state.confirmation = state.confirmation === "Auto" ? "Always ask" : "Auto";
      drawConfirm();
    } else if (action === "make") {
      const text = clean(textarea.value);
      if (!text) { note.textContent = "先写下想做的视频内容。"; textarea.focus(); return; }
      const options = {};
      if (template) { options.templateId = template.id; if (template.formats?.length) options.aspect = template.formats[0]; state.selected.style = `风格 ${template.name.zh}`; }
      if (skill) options.skillIds = [skill.id];
      if (voice) options.voiceId = voice.id;
      if (talking) { options.reference = { name: talking.nameZh, captions: talking.captions || "" }; if (talking.aspect) options.aspect = talking.aspect; }
      video?.pause();
      modal.remove();
      page.inert = false;
      document.body.style.overflow = "";
      html.style.overflow = "";
      document.removeEventListener("keydown", onKey, true);
      lcStartProject(text, { options, exclusive: true, keepStyle: Boolean(template) });
      if (skill) { state.selected.skill = `Skill ${lcSkillLabel()}`; state.updateProjectComposer?.(); }
    }
  });
  document.body.append(modal);
  page.inert = true;
  document.body.style.overflow = "hidden";
  html.style.overflow = "hidden";
  modal.querySelector(".lc-tpl-close").focus({ preventScroll: true });
  video?.play().catch(() => {});
}
async function lcTemplateLibraryPicker(modal, changed) {
  modal.querySelector(".lc-tpl-picker")?.remove();
  const wrap = modal.querySelector(".lc-tpl-wrap");
  const picker = document.createElement("div");
  picker.className = "lc-tpl-picker";
  picker.innerHTML = '<div class="lc-tpl-picker-grid"></div><footer><span>正在读取资产库…</span><button type="button">完成</button></footer>';
  wrap.append(picker);
  picker.querySelector("footer button").addEventListener("click", event => { event.stopPropagation(); picker.remove(); });
  try { lc.library = await lcApi("/api/library"); lcLibraryToAssets(); }
  catch (error) { picker.querySelector("footer span").textContent = `资产库读取失败：${error.message}`; return; }
  const items = lc.library.items || [];
  picker.querySelector("footer span").textContent = items.length ? `点选要用的素材（已选 ${lc.librarySelection.length}）` : "资产库还没有素材，可先「从本地上传」";
  const grid = picker.querySelector(".lc-tpl-picker-grid");
  for (const entry of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.title = entry.name;
    button.setAttribute("aria-label", entry.name);
    button.setAttribute("aria-pressed", String(lc.librarySelection.includes(entry.id)));
    button.append(Object.assign(new Image(), { src: entry.thumbnailUrl, alt: "" }));
    button.addEventListener("click", event => {
      event.stopPropagation();
      const set = new Set(lc.librarySelection);
      if (set.has(entry.id)) set.delete(entry.id); else set.add(entry.id);
      lc.librarySelection = [...set];
      lcLibraryToAssets();
      button.setAttribute("aria-pressed", String(set.has(entry.id)));
      picker.querySelector("footer span").textContent = `点选要用的素材（已选 ${set.size}）`;
      changed();
    });
    grid.append(button);
  }
}

/* ---------- 点击拦截（捕获阶段，先于 interactive.js 处理） ---------- */
document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target : event.target?.parentElement;
  if (!target) return;
  const button = target.closest("button, a, [role=button], [role=option], [data-local-action]");
  if (!button || !button.closest("#replica-screen,#replica-portals")) return;
  const stop = () => { event.preventDefault(); event.stopImmediatePropagation(); };
  const action = button.dataset.localAction || "";
  const name = buttonName(button);

  if (action.startsWith("lc-video:")) { stop(); lcOpenVideo(action.slice(9)); return; }
  if (action.startsWith("lc-batch:")) { stop(); lcOpenBatch(action.slice(9)); return; }
  if (action.startsWith("lc-remove:")) { stop(); lcClearOption(action.slice(10)); lcRefreshChips(); return; }
  if (action.startsWith("lc-person:")) { stop(); lc.assetFilter = `person:${action.slice(10)}`; lcDecorateAssets(true); return; }
  if (action.startsWith("remove-selection:")) { const key = action.split(":")[1]; if (key === "skill") lc.opts.skillIds = []; if (key === "style") lc.opts.templateId = null; return; }
  if (action === "account" || button.dataset.canvasAction === "account") { stop(); lcAccountMenu(button); return; }
  if (action === "notices") { stop(); lcHelp(); return; }

  const overlay = portals.dataset.open || "";
  if (button.closest("#replica-portals")) {
    if (overlay === "skills" && button.dataset.lcItem) { stop(); lcSkillAction(button.dataset.lcItem); return; }
    if (overlay.startsWith("styles") && (button.dataset.lcKind || button.dataset.lcExtra)) {
      stop();
      closeOverlay();
      if (button.dataset.lcExtra) lcUnsupported(name);
      else lcUseItem(button.dataset.lcKind, button.dataset.lcId);
      return;
    }
    if (overlay === "video-models" && button.dataset.lcExtra) { stop(); lcUnsupported(name); return; }
    if (overlay === "video-models" && button.dataset.lcKind) { lc.genTemplate = button.dataset.lcId || null; return; }
    if (overlay.endsWith("promo") && !["Close", "关闭"].includes(name)) { stop(); lcUnsupported("订阅与价格"); return; }
    return;
  }
  if (state.route === "login") return;
  if (name === "MCP") { stop(); lcProjectsModal(); return; }
  if (name === "Get App") { stop(); lcTutorialsModal(); return; }
  if (name === "User Guide") { stop(); lcHelp(); return; }
  if (button.closest(".magi2-top-banner") && name !== "Close") { stop(); go("audio"); return; }
  if (/UNLIMITED/.test(name)) { stop(); lcHelp(); return; }
  if (state.route.startsWith("studio-") && button.closest("header")) {
    const target = { Models: () => go("image"), Features: () => go("audio"), Creator: lcSkillsModal, Affiliate: lcTutorialsModal, Pricing: lcHelp, "Get Started": () => go("home") }[name];
    if (target) { stop(); target(); return; }
  }
  if (["Director Mode", "Remix a link", "Talking-head editor"].includes(name)) { stop(); lcQuickChip(name, button); return; }
  if (button.closest("[data-project-viral-templates], [data-project-trending-styles]") && (button.dataset.lcKind || button.dataset.lcExtra)) {
    stop();
    if (button.dataset.lcExtra) { lcUnsupported(name); return; }
    // 风格模版网格：和原站一样先打开模板详情（做同款）弹窗
    if (button.closest("[data-project-viral-templates]") && button.dataset.lcKind !== "tutorial") {
      const item = lcFillList([]).concat(lcAll.voices()).find(entry => entry.kind === button.dataset.lcKind && entry.id === button.dataset.lcId);
      if (item) { lcTemplateModalOpen(button, item); return; }
    }
    lcUseItem(button.dataset.lcKind, button.dataset.lcId);
    if (button.dataset.lcKind !== "tutorial") page.querySelector("[data-agent-composer-editor]")?.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // 发送
  if (name === "Send" && state.route === "home" && state.signedIn) {
    stop();
    const text = clean(state.prompt);
    if (!text) return;
    lcStartProject(text);
    return;
  }
  if (state.route.startsWith("studio-") && button.closest("main")) {
    if (button.dataset.lcExtra) { stop(); lcUnsupported(name); return; }
    if (button.dataset.lcKind) { stop(); lcStudioPick(button.dataset.lcKind, button.dataset.lcId); return; }
    if (name === "Send" && state.signedIn && updateStudioSend()) { stop(); lcStudioSend(); return; }
  }
  if (state.route === "video" && name === "Generate Video" && state.signedIn) { stop(); lcGeneratorSend(); return; }
  if (state.route === "image" && name === "Generate Image" && state.signedIn) { stop(); lcStyleLibrarySend(); return; }
  if (state.route === "audio" && name === "Generate Audio" && state.signedIn) { stop(); lcTalkingSend(); return; }
  if (state.route === "video" && name === "Upscale") { stop(); setPrompt("参考我上传的视频，做一条同款节奏和风格的新视频。"); fileInput.click(); return; }
  if (state.route === "video" && name === "Reshoot") { stop(); lcQuickChip("Talking-head editor", button); return; }
  if (state.route === "video" && button.closest("main") && button.querySelector("h2")) {
    stop();
    const cards = [...page.querySelectorAll("main button")].filter(item => item.querySelector("h2"));
    setPrompt(LC_EXAMPLES[cards.indexOf(button) % LC_EXAMPLES.length] || clean(button.querySelector("h2").textContent));
    return;
  }
  if (state.route === "image") {
    if (button.dataset.lcRole === "style-picker") {
      stop();
      const templates = lcStyleLibraryItems();
      popup("风格", ["自动（AI 判断）", ...templates.map(item => item.name.zh)], button, label => {
        lc.imageTemplate = templates.find(item => item.name.zh === label)?.id || null;
        lcDecorateStyleLibrary();
      });
      return;
    }
    if (name === "Image Edit Tools") {
      stop();
      const categories = { "全部": "all", "产品": "product", "讲解": "explainer", "数据": "data", "社媒": "social" };
      popup("风格分类", Object.keys(categories), button, label => { lc.imageCategory = categories[label]; lcDecorateStyleLibrary(); });
      return;
    }
    if (button.closest("main") && button.querySelector("h2")) {
      stop();
      if (button.dataset.lcExtra) return lcUnsupported(name);
      lc.imageTemplate = button.dataset.lcId;
      lcDecorateStyleLibrary();
      page.querySelector("aside textarea")?.focus();
      return;
    }
  }
  if (state.route === "audio") {
    if (button.dataset.lcRole === "talking-picker") {
      stop();
      popup("人物口播案例", ["自动（第一条案例）", ...lc.talkings.map(item => item.nameZh)], button, label => {
        lc.audioTalking = lc.talkings.find(item => item.nameZh === label)?.id || null;
        lcDecorateTalkingPage();
      });
      return;
    }
    if (button.dataset.lcRole === "talking-length") {
      stop();
      popup("时长", ["自动", "15 秒", "30 秒", "60 秒"], button, label => { lc.audioSeconds = Number.parseInt(label, 10) || null; lcDecorateTalkingPage(); });
      return;
    }
    if (button.closest("main") && button.querySelector("h2")) {
      stop();
      const cards = [...page.querySelectorAll("main button")].filter(item => item.querySelector("h2"));
      go(["video", "image", "audio", "assets"][cards.indexOf(button)] || "home");
      return;
    }
  }
}, true);

/* ---------- 启动 ---------- */
(async () => {
  try { await lcLoad(); } catch (error) { lcFail(error, "连不上 LemonCut"); }
  const videoId = new URLSearchParams(location.search).get("video");
  if (state.route === "project" && videoId) lcOpenVideo(videoId, true);
  else render();
})();
