"use strict";

const page = document.getElementById("replica-screen");
const portals = document.getElementById("replica-portals");
const fileInput = document.getElementById("replica-upload");
const params = new URLSearchParams(location.search);
const html = document.documentElement;
const state = {
  lang: params.get("lang") === "en" ? "en" : "zh",
  signedIn: params.get("session") !== "guest",
  route: "home",
  promoDismissed: false,
  bannerDismissed: false,
  dark: (() => { try { const q = new URLSearchParams(location.search).get("theme"); if (q === "light" || q === "dark") localStorage.setItem("mc-theme", q); const t = localStorage.getItem("mc-theme") || "dark"; return t === "system" ? !matchMedia("(prefers-color-scheme: light)").matches : t !== "light"; } catch { return true; } })(),
  prompt: "",
  confirmation: "Always ask",
  filter: "Trending",
  project: "",
  projectSessions: new Map(),
  attachments: [],
  assets: [],
  folders: [],
  assetQuery: "",
  assetType: "All",
  assetLayout: "Original",
  selectAssets: false,
  anchor: null,
  selected: {},
};

const zh = {
  Home: "首页", Agent: "Agent", Videos: "视频", Images: "图片", Audio: "音频", Studio: "工作室",
  Assets: "素材库", "Get App": "下载 App", "Log in": "登录", Language: "语言", Dark: "深色",
  Light: "浅色", "User Guide": "使用指南", "Chat for free, pay for generation only": "免费对话，仅为生成付费",
  "Director Mode": "导演模式", "Remix a link": "翻拍链接", "Talking-head editor": "口播剪辑",
  "Viral Templates": "爆款模板", "All styles": "全部风格", Skills: "技能", Styles: "风格",
  Skill: "技能", Style: "画风", "Confirm mode": "确认模式", "Always ask": "每次确认",
  Auto: "自动", "Describe what you want to create...": "描述你想生成的内容...",
  Trending: "热门", Christmas: "圣诞节", Pets: "萌宠", Dance: "舞蹈", Game: "游戏风",
  Stories: "故事", "Product Ads": "产品广告", Avatar: "数字人", Portraits: "人像写真",
  Effects: "特效", Memes: "搞笑整活", Celebrations: "庆祝", Tutorial: "教程", Explainers: "科普解说",
  Animation: "动画", Illustration: "插画", "3D & Handmade": "3D 与手工", "Photo & Cinematic": "摄影与电影",
  "Use this template": "使用此模板", "Compare prices": "比较价格", "Get 55% OFF now": "立即享受 55% 优惠",
  "Subscribe now": "立即订阅", "Subscribe now →": "立即订阅 →", Unlimited: "无限生成", "Ends in": "还剩",
  "Upscale": "超分", Reshoot: "重拍", "Multi-shot": "多镜头", "Start/End Frames": "首尾帧",
  "Image Edit Tools": "图片编辑工具", "Generate Video": "生成视频", "Generate Image": "生成图片",
  "Good morning, let's start creating": "上午好，开始创作吧", References: "参考素材", All: "全部",
  "Generate Audio": "生成音频", Voice: "声音", Image: "图片", Prompt: "提示词",
  "Asset library": "素材库", Folders: "文件夹", "New folder": "新建文件夹", "Search assets": "搜索素材",
  "Add assets": "添加素材", "Type: All": "类型：全部", Select: "选择", Original: "原始比例",
  Square: "方形", "No assets": "暂无素材", Characters: "角色", Products: "产品", Unsorted: "未分类",
  Close: "关闭", "Add reference": "添加参考内容", Send: "发送",
};
const rawToLocal = new Map(Object.entries(zh).map(([english, chinese]) => [chinese, english]));
rawToLocal.set("技能", "Skills");
rawToLocal.set("画风", "Styles");

const routes = new Map([["Agent", "home"], ["Home", "home"], ["Videos", "video"], ["Images", "image"], ["Audio", "audio"], ["Assets", "assets"]]);
const studioRoutes = new Map([["Avatar","studio-avatar"],["Cinematic","studio-cinematic"],["Anime","studio-anime"],["Motion","studio-motion"],["Marketing","studio-marketing"]]);
const studioChoices = new Map();
const templateCategories = ["Christmas", "Pets", "Dance", "Game", "Stories", "Product Ads", "Avatar", "Portraits", "Effects", "Memes", "Celebrations", "Tutorial", "Explainers"];
const projectFixtures = [
  { title: "冬日片段", date: "12月5日" },
  { title: "未命名项目", date: "12月4日" },
];

const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();
const translate = value => state.lang === "zh" ? (zh[value] ?? value) : value;
const local = (en, cn) => state.lang === "zh" ? cn : en;
const getTemplate = name => document.getElementById(`screen-${name}`);
const buttonName = element => element.dataset.replicaLabel || element.getAttribute("aria-label") || clean(element.textContent);
const actionButton = (text, action) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = text;
  button.dataset.localAction = action;
  return button;
};

function localize(root) {
  for (const element of root.querySelectorAll('[style*="url("]')) {
    const current = element.getAttribute("style");
    const absolute = current.replace(/url\(["']?(\.\/assets\/[^"'\)]+)["']?\)/g, (_, path) =>
      `url("${new URL(path, document.baseURI).href}")`
    );
    if (absolute !== current) element.setAttribute("style", absolute);
  }
  root.querySelectorAll("button, [role=button], [role=option], a").forEach(element => {
    const label = element.getAttribute("aria-label") || clean(element.textContent);
    const canonical = label === "图片" && element.closest("aside") ? "Images" : rawToLocal.get(label) || label;
    element.dataset.replicaLabel ||= canonical;
  });
  if (state.lang !== "zh") return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const value = clean(node.nodeValue);
    if (zh[value]) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), zh[value]);
  }
  root.querySelectorAll("[aria-label], [placeholder]").forEach(element => {
    for (const name of ["aria-label", "placeholder"]) {
      const value = element.getAttribute(name);
      if (zh[value]) element.setAttribute(name, zh[value]);
    }
  });
}

function syncUrl() {
  const url = new URL(location.href);
  url.searchParams.set("lang", state.lang);
  url.searchParams.set("session", state.signedIn ? "demo" : "guest");
  url.hash = state.route === "home" ? "" : state.route;
  if (url.href !== location.href) history.pushState({}, "", url);
}

function go(route, updateUrl = true) {
  state.route = route;
  closeOverlay();
  window.scrollTo(0, 0);
  render();
  if (updateUrl) syncUrl();
}

function displayAttachmentRows() {
  if (state.route === "project") {
    state.updateProjectComposer?.();
    return;
  }
  page.querySelectorAll("[data-replica-attachments]").forEach(row => row.remove());
  const editor = page.querySelector("[contenteditable=true]");
  if (!editor || !(state.attachments.length || (state.route === "home" && (state.selected.skill || state.selected.style)))) return;
  const row = document.createElement("div");
  row.dataset.replicaAttachments = "";
  for (const [index, item] of state.attachments.entries()) {
    const chip = document.createElement("span");
    chip.className = "replica-attachment";
    if (item.kind.startsWith("image/")) {
      const image = new Image();
      image.src = item.url;
      image.alt = "";
      chip.append(image);
    }
    chip.append(item.name);
    const remove = actionButton("×", `remove-file:${index}`);
    remove.setAttribute("aria-label", local("Remove file", "移除文件"));
    chip.append(remove);
    row.append(chip);
  }
  for (const key of ["skill", "style"]) {
    if (state.route !== "home" || !state.selected[key]) continue;
    const chip = document.createElement("span");
    chip.className = "replica-selection";
    chip.append(state.selected[key]);
    chip.append(actionButton("×", `remove-selection:${key}`));
    row.append(chip);
  }
  if (state.route === "home") editor.before(row);
  else editor.parentElement.before(row);
}

function addRecents() {
  const templates = page.querySelector("[data-project-viral-templates]");
  if (!templates || !state.signedIn) return;
  const section = document.createElement("section");
  section.className = "replica-recent w-full max-w-[1600px]";
  const heading = document.createElement("h2");
  heading.textContent = local("Recent projects", "最近项目");
  const grid = document.createElement("div");
  grid.className = "replica-recents-grid";
  const create = actionButton("", "new-project");
  create.className = "replica-project";
  create.innerHTML = `<span class="replica-project-thumbnail"><span class="replica-project-new"><i>＋</i>${local("New project", "新建项目")}</span></span>`;
  grid.append(create);
  const fixtures = [...projectFixtures];
  try { fixtures.unshift(...JSON.parse(localStorage.getItem("renoise-mock-projects") || "[]")); }
  catch { /* Display built-in fixtures when saved demo content is invalid. */ }
  for (const [index, item] of fixtures.slice(0, 4).entries()) {
    const card = actionButton("", `recent:${index}`);
    card.className = "replica-project";
    card.dataset.projectTitle = item.title;
    card.innerHTML = '<span class="replica-project-thumbnail"></span><span class="replica-project-name"></span><span class="replica-project-date"></span>';
    card.querySelector(".replica-project-name").textContent = item.title;
    card.querySelector(".replica-project-date").textContent = item.date;
    grid.append(card);
  }
  section.append(heading, grid);
  templates.before(section);
}

function showAccount() {
  if (!state.signedIn) return;
  const login = [...page.querySelectorAll("aside button")].find(button => buttonName(button) === "Log in");
  if (!login) return;
  login.nextElementSibling?.remove();
  const notices = actionButton("", "notices");
  notices.className = "replica-account-notices";
  notices.innerHTML = `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 17h14l-2-3v-3a5 5 0 0 0-10 0v3zM10 21h4"/></svg>${local("Notifications", "消息")}`;
  const account = actionButton("", "account");
  account.className = "replica-account";
  account.innerHTML = `<span class="replica-account-icon">R</span><span class="replica-account-name">${local("Demo account", "演示账号")}</span><span class="replica-account-plan">${local("Free", "免费")}</span>`;
  login.replaceWith(notices, account);
}

function editorReady() {
  const editor = page.querySelector("[data-agent-composer-editor]");
  if (!editor) return;
  if (state.prompt) editor.textContent = state.prompt;
  else if (state.lang === "zh" && !editor.parentElement.querySelector("[data-agent-composer-placeholder]")) {
    editor.replaceChildren();
    editor.dataset.localPlaceholder = "描述你想创作的内容…";
  }
  const placeholder = editor.parentElement.querySelector("[data-agent-composer-placeholder]");
  if (placeholder) {
    placeholder.hidden = Boolean(state.prompt);
    if (state.lang === "zh") (placeholder.querySelector("span") || placeholder).textContent = "添加旁白，让声音与视频画面和时长匹配，或用照片创建口播人物。";
  }
  const confirm = page.querySelector("[data-agent-mode-badge]");
  if (confirm) confirm.textContent = translate(state.confirmation);
}

function render() {
  html.lang = state.lang === "zh" ? "zh-CN" : "en";
  html.classList.toggle("dark", state.dark);
  html.dataset.theme = state.dark ? "dark" : "light";
  html.toggleAttribute("data-replica-project", state.route === "project");
  setStudioStyles(state.route);
  if (state.route === "project") {
    html.removeAttribute("data-top-banner");
    html.setAttribute("data-top-banner-skip", "");
    renderProject();
    return;
  }
  const narrowHome = state.route === "home" && matchMedia("(max-width: 600px)").matches;
  const template = narrowHome && getTemplate("mobile") ? getTemplate("mobile") :
    state.route === "home" && state.lang === "zh" && getTemplate("zh-home") ? getTemplate("zh-home") :
    getTemplate(state.route) || getTemplate("home");
  page.replaceChildren(template.content.cloneNode(true));
  if (state.bannerDismissed) page.querySelector(".magi2-top-banner")?.remove();
  html.toggleAttribute("data-top-banner", Boolean(page.querySelector(".magi2-top-banner")));
  html.toggleAttribute("data-top-banner-skip", !page.querySelector(".magi2-top-banner"));
  localize(page);
  showAccount();
  if (state.route === "home") {
    addRecents();
    editorReady();
    if (state.filter !== "Trending") filterTemplates(state.filter);
  }
  if (state.route.startsWith("studio-")) setupStudioComposer();
  if (state.route === "assets") {
    const createFolder = page.querySelector('nav [data-replica-label="New folder"]');
    for (const name of state.folders) {
      const folder = actionButton(name, "folder");
      folder.className = "replica-pill";
      createFolder?.after(folder);
    }
    renderAssetCards();
  }
  if (state.route === "login") {
    const back = actionButton(local("Back", "返回"), "home");
    back.className = "replica-skip";
    page.append(back);
  }
  displayAttachmentRows();
}

function openOverlay(name, anchor) {
  closeOverlay();
  const template = getTemplate(name);
  if (!template) return false;
  state.anchor = anchor || null;
  portals.dataset.open = name;
  portals.append(template.content.cloneNode(true));
  localize(portals);
  const generatorPanel = /^(video|image)-(models|settings|outputs)$/.test(name);
  if (anchor && !name.startsWith("styles") && !name.endsWith("promo")) {
    anchor.setAttribute("aria-expanded", "true");
    if (!generatorPanel || window.innerWidth !== 1440 || window.innerHeight !== 960) {
      positionPopover(portals.firstElementChild, anchor);
    }
  }
  const dialog = portals.querySelector("[role=dialog]");
  if (dialog && !generatorPanel) {
    page.inert = true;
    document.body.style.overflow = "hidden";
    dialog.querySelector("button")?.focus({ preventScroll: true });
  }
  return true;
}

function closeOverlay() {
  if (!portals.childElementCount) return;
  if (portals.dataset.open?.endsWith("promo")) state.promoDismissed = true;
  state.anchor?.setAttribute("aria-expanded", "false");
  state.anchor = null;
  portals.replaceChildren();
  delete portals.dataset.open;
  page.inert = false;
  document.body.style.overflow = "";
  page.querySelectorAll('[aria-expanded=true][aria-haspopup]').forEach(button => {
    if (buttonName(button) !== "Studio") button.setAttribute("aria-expanded", "false");
  });
}

function positionPopover(popover, anchor) {
  if (!popover || !anchor) return;
  const rect = anchor.getBoundingClientRect();
  const width = popover.getBoundingClientRect().width;
  const height = popover.getBoundingClientRect().height;
  const right = Math.max(10, window.innerWidth - width - 10);
  const left = Math.max(10, Math.min(rect.left, right));
  const below = rect.bottom + 5;
  const top = below + height < window.innerHeight - 8 ? below : Math.max(8, rect.top - height - 5);
  Object.assign(popover.style, { position: "fixed", left: `${left}px`, top: `${top}px`, bottom: "auto", maxWidth: "calc(100vw - 20px)" });
}

function popup(label, options, anchor, callback) {
  closeOverlay();
  const panel = document.createElement("div");
  panel.className = "replica-popover";
  panel.setAttribute("role", "menu");
  panel.setAttribute("aria-label", label);
  for (const option of options) {
    const button = actionButton(translate(option), "popup-choice");
    button.setAttribute("role", "menuitem");
    button.addEventListener("click", () => {
      closeOverlay();
      callback(option);
    });
    panel.append(button);
  }
  portals.append(panel);
  positionPopover(panel, anchor);
}

function fallbackModal(title, contents) {
  closeOverlay();
  const backdrop = document.createElement("div");
  backdrop.className = "replica-backdrop";
  backdrop.dataset.localAction = "close-overlay";
  const panel = document.createElement("section");
  panel.className = "replica-modal";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", title);
  const header = document.createElement("header");
  header.className = "replica-modal-header";
  const name = document.createElement("h2");
  name.textContent = title;
  const close = actionButton("×", "close-overlay");
  close.setAttribute("aria-label", local("Close", "关闭"));
  header.append(name, close);
  panel.append(header);
  if (typeof contents === "string") {
    const message = document.createElement("p");
    message.textContent = contents;
    panel.append(message);
  } else panel.append(contents);
  portals.append(backdrop, panel);
  page.inert = true;
  document.body.style.overflow = "hidden";
  close.focus();
}

function toggleStudio(button) {
  const current = page.querySelector('nav[aria-label="Studio pages"]');
  if (current) {
    current.remove();
    button.setAttribute("aria-expanded", "false");
    return;
  }
  const template = getTemplate("studio-menu");
  if (!template) return;
  const nav = template.content.cloneNode(true);
  localize(nav);
  button.after(nav);
  button.setAttribute("aria-expanded", "true");
}

function setStudioStyles(route) {
  const wanted = typeof studioStyleSheets === "object" ? studioStyleSheets[route] || [] : [];
  for (const existing of document.querySelectorAll("link[data-studio-style]")) {
    if (!wanted.includes(existing.getAttribute("href"))) existing.remove();
  }
  for (const href of wanted) {
    if ([...document.querySelectorAll("link[rel=stylesheet]")].some(link => link.getAttribute("href") === href)) continue;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.studioStyle = "";
    document.head.append(link);
  }
}

function studioEditor() {
  return page.querySelector("main textarea, main [contenteditable=true]");
}

function studioLabel(button) {
  const captured = button.dataset.studioLabel;
  if (captured) return captured;
  const labels = /^(Presenter|Voice|Script|Format|Camera|Framing|Moves|Light|Look|Motion|Style|Product|Avatar|Reference)$/;
  const child = [...button.querySelectorAll("span")].find(node => !node.childElementCount && labels.test(clean(node.textContent)));
  if (child) return clean(child.textContent);
  const direct = buttonName(button);
  return labels.test(direct) ? direct : direct.match(/^(Presenter|Voice|Script|Format|Camera|Framing|Moves|Light|Look|Motion|Style|Product|Avatar|Reference)(?=\s)/)?.[1] || "";
}

function updateStudioSend() {
  const editor = studioEditor();
  const button = page.querySelector('main [data-replica-label="Send"]');
  const value = editor?.matches("textarea") ? editor.value : editor?.textContent;
  if (button) button.disabled = !clean(value);
  return clean(value);
}

function setupStudioComposer() {
  for (const button of page.querySelectorAll("main button")) {
    const label = studioLabel(button);
    if (label) button.dataset.studioLabel = label;
    const value = studioChoices.get(`${state.route}:${label}`);
    if (value) setStudioChoice(button, label, value);
  }
  const editor = studioEditor();
  if (editor?.matches("textarea") && state.prompt) editor.value = state.prompt;
  else if (editor && state.prompt) editor.textContent = state.prompt;
  updateStudioSend();
}

function setStudioChoice(button, label, value) {
  studioChoices.set(`${state.route}:${label}`, value);
  button.dataset.studioLabel = label;
  const text = [...button.querySelectorAll("span")].filter(node => !node.childElementCount && clean(node.textContent));
  const suffix = text.at(-1);
  if (suffix && clean(suffix.textContent) !== label) suffix.textContent = value;
  button.setAttribute("aria-label", `${label} ${value}`);
}

function openStudioChoice(button, label) {
  const name = `${state.route}-${label.toLowerCase()}`;
  if (!openOverlay(name)) return false;
  state.anchor = button;
  button.setAttribute("aria-expanded", "true");
  return true;
}

function studioTemplate(button) {
  const title = button.querySelector("h3");
  const prompt = button.querySelector("p");
  if (!title && !button.closest("li")) return false;
  const editor = studioEditor();
  const value = clean(prompt?.textContent || title?.textContent || buttonName(button));
  if (!editor || !value) return false;
  state.prompt = value;
  if (editor.matches("textarea")) editor.value = value; else editor.textContent = value;
  updateStudioSend();
  editor.scrollIntoView({behavior:"smooth",block:"center"});
  editor.focus({preventScroll:true});
  return true;
}

function animeReference(button, name) {
  if (!/^Use .+ as a reference$/.test(name)) return false;
  const enabled = button.getAttribute("aria-pressed") !== "true";
  for (const item of page.querySelectorAll("main button[aria-pressed]")) {
    if (buttonName(item) !== name) continue;
    item.setAttribute("aria-pressed", String(enabled));
    item.classList.toggle("ast-picked-ring", enabled);
    const badge = [...item.querySelectorAll("span")].find(span => !span.childElementCount && /^(Use it|Added)$/.test(clean(span.textContent)));
    if (badge) {
      badge.textContent = enabled ? "Added" : "Use it";
      for (const name of ["bg-surface-canvas","text-content-primary","opacity-0","group-hover:opacity-100","max-md:opacity-100"]) badge.classList.toggle(name, !enabled);
      for (const name of ["bg-[color:var(--ast-accent)]","text-white","opacity-100"]) badge.classList.toggle(name, enabled);
    }
  }
  return true;
}

function motionChapter(button, name) {
  if (name !== "Logo reveal") return false;
  const main = button.closest("main");
  const timecode = [...main.querySelectorAll("span")].find(item => !item.childElementCount && /^\d\d:\d\d \/ 00:44$/.test(clean(item.textContent)));
  if (!timecode) return false;
  timecode.textContent = "00:07 / 00:44";
  const reel = timecode.parentElement.querySelector("video");
  if (reel && Number.isFinite(reel.duration)) reel.currentTime = 7;
  return true;
}

function studioOption(button) {
  const parent = button.closest('[role="dialog"], [role="listbox"], [role="menu"]');
  if (!parent) return false;
  const name = buttonName(button);
  const anchor = state.anchor;
  if (!anchor) return false;
  const label = studioLabel(anchor);
  const pending = parent.dataset.studioPending || "";
  if (/^(Your photo|Upload a file|Upload|Add reference)$/i.test(name)) { fileInput.click(); return true; }
  if (button.getAttribute("role") === "switch") {
    const next = button.getAttribute("aria-checked") !== "true";
    button.setAttribute("aria-checked", String(next));
    button.dataset.state = next ? "checked" : "unchecked";
    return true;
  }
  if (/^(Done|Apply|Use .+|Add script|Confirm|Save)$/i.test(name)) {
    const text = parent.querySelector("textarea")?.value?.trim();
    if (text || pending) {
      setStudioChoice(anchor, label, text ? text.slice(0, 24) : pending);
      if (label === "Presenter") {
        const picture = [...parent.querySelectorAll("button[aria-pressed=true]")].find(item => buttonName(item) === pending)?.querySelector("img");
        const emblem = anchor.querySelector("svg");
        if (picture && emblem) {
          const clone = picture.cloneNode(false);
          clone.alt = "";
          clone.style.cssText = "width:100%;height:100%;object-fit:cover;border-radius:inherit";
          emblem.replaceWith(clone);
        }
      }
    }
    closeOverlay();
    return true;
  }
  if (button.getAttribute("role") === "tab") {
    for (const tab of button.parentElement.querySelectorAll('[role="tab"]')) tab.setAttribute("aria-selected", String(tab === button));
    return true;
  }
  if (button.hasAttribute("aria-pressed")) {
    for (const sibling of button.parentElement.querySelectorAll("button[aria-pressed]")) sibling.setAttribute("aria-pressed", String(sibling === button));
    parent.dataset.studioPending = name;
    if (label === "Presenter") {
      const use = [...parent.querySelectorAll("button")].find(item => /^Use /.test(buttonName(item)));
      if (use) {
        use.textContent = `Use ${name}`;
        use.dataset.replicaLabel = `Use ${name}`;
        use.disabled = false;
      }
    }
    return true;
  }
  if (label === "Presenter" && name && !/^Describe one/i.test(name)) {
    setStudioChoice(anchor, label, name);
    closeOverlay();
    return true;
  }
  if (name) parent.dataset.studioPending = name;
  return Boolean(name);
}

function setPrompt(value) {
  state.prompt = value;
  const element = page.querySelector("[contenteditable=true]");
  if (element) {
    element.textContent = value;
    const placeholder = element.parentElement.querySelector("[data-agent-composer-placeholder]");
    if (placeholder) placeholder.hidden = Boolean(value);
    element.focus({ preventScroll: true });
  }
}

function filterTemplates(value) {
  const shell = page.querySelector("[data-project-viral-templates]");
  if (!shell) return;
  state.filter = value;
  for (const tab of shell.querySelectorAll("button[aria-pressed]")) {
    const selected = buttonName(tab) === value;
    tab.setAttribute("aria-pressed", String(selected));
    tab.classList.toggle("border-accent-default", selected);
    tab.classList.toggle("text-accent-default", selected);
    tab.classList.toggle("text-small-strong", selected);
    tab.classList.toggle("text-small", !selected);
  }
  const previous = shell.lastElementChild;
  const source = state.lang === "zh" && getTemplate("zh-home") ? getTemplate("zh-home") : getTemplate("home");
  const original = source.content.querySelector("[data-project-viral-templates]")?.lastElementChild;
  if (!original) return;
  const categoryTemplate = getTemplate(`filter-${templateCategories.indexOf(value)}`);
  const group = categoryTemplate ? categoryTemplate.content.firstElementChild.cloneNode(true) : original.cloneNode(true);
  localize(group);
  if (!categoryTemplate && value !== "Trending") {
    const shown = {
      Christmas: /Christmas/i, Pets: /pet/i, Dance: /dance|twirl/i, Game: /game/i,
      "Product Ads": /product|melt/i, Avatar: /head|avatar/i, Portraits: /portrait|character/i,
      Effects: /swap|melt/i, Memes: /pet|skirt/i, Celebrations: /Christmas|Wink/i,
      Tutorial: /remake|guide/i, Explainers: /story|CG/i,
    }[value];
    if (shown) {
      const cards = [...group.querySelectorAll("[role=button]")];
      const matches = cards.filter(card => shown.test(card.textContent));
      if (matches.length) for (const card of cards) card.hidden = !matches.includes(card);
    }
  }
  if (previous) previous.replaceWith(group);
}

function chooseTemplate(button) {
  const title = button.querySelector("h3")?.textContent || buttonName(button);
  setPrompt(button.querySelector("p")?.textContent || title);
  page.querySelector("[data-agent-composer-editor]")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function renderProject() {
  mountRenoiseCanvas(page, state, {
    local, openOverlay, closeOverlay, fileInput, go, rerender: render,
    saveProject: saveProjectTitle,
    stateChanged: update => { state.updateProjectComposer = update; },
  });
}

function createProject(title = "") {
  state.project = title || local("New project", "新建项目");
  state.canvasSession = state.projectSessions.get(title) || null;
  go("project");
  if (title) state.projectSessions.set(title, state.canvasSession);
}

function saveProjectTitle(value) {
  if (state.project === local("New project", "新建项目")) {
    state.project = value.slice(0, 30);
    state.projectSessions.set(state.project, state.canvasSession);
    try {
      const entries = JSON.parse(localStorage.getItem("renoise-mock-projects") || "[]");
      entries.unshift({ title: state.project, date: new Date().toLocaleDateString(html.lang) });
      localStorage.setItem("renoise-mock-projects", JSON.stringify(entries.slice(0, 12)));
    } catch { /* The mock remains usable when storage isn't available. */ }
  }
}

function setStyleCategory(button) {
  const sourceName = buttonName(button);
  const capturedName = {
    Animation: "styles",
    Illustration: "styles-illustration",
    "3D & Handmade": "styles-handmade",
    "Photo & Cinematic": "styles-photo",
  }[sourceName];
  if (capturedName && getTemplate(capturedName)) {
    openOverlay(capturedName);
    return;
  }
  const dialog = button.closest('[role="dialog"]');
  if (!dialog) return;
  const firstCard = dialog.querySelector('button[aria-label]:not([aria-label="Close"])');
  if (!firstCard) return;
  const categories = ["Animation", "Illustration", "3D & Handmade", "Photo & Cinematic"];
  for (const tab of dialog.querySelectorAll("button")) {
    if (!categories.includes(buttonName(tab))) continue;
    const selected = sourceName === buttonName(tab);
    tab.setAttribute("aria-pressed", String(selected));
    tab.classList.toggle("border-accent-default", selected);
    tab.classList.toggle("text-accent-default", selected);
  }
  const grid = firstCard.parentElement;
  const available = [...page.querySelectorAll('button[aria-label]')].filter(item => item.querySelector("img") && item.querySelector("p") && !item.closest("aside"));
  const original = getTemplate("styles")?.content.querySelector('[role="dialog"] button[aria-label]:not([aria-label="Close"])')?.parentElement;
  const match = {
    Illustration: /painting|watercolor|gouache|comic|outline/i,
    "3D & Handmade": /3d|knit|stitched|clay|felt|vinyl/i,
    "Photo & Cinematic": /film|photo|realist|fashion/i,
  }[sourceName];
  if (match && available.length) {
    const current = [...grid.children];
    const cards = available.filter(item => match.test(buttonName(item))).slice(0, 15);
    if (!cards.length) return;
    const pattern = current[0];
    grid.replaceChildren(...cards.map(card => {
      const clone = pattern.cloneNode(true);
      const desired = buttonName(card);
      clone.setAttribute("aria-label", desired);
      clone.dataset.replicaLabel = desired;
      const picture = clone.querySelector("img");
      if (picture) picture.src = card.querySelector("img").src;
      const title = clone.querySelector("p,span:last-child");
      if (title) title.textContent = desired;
      return clone;
    }));
  } else if (original) grid.replaceChildren(...[...original.children].map(card => card.cloneNode(true)));
}

function generatorMenu(name, button) {
  const modelNames = state.route === "audio" ? ["Seed Audio 1.5"] : state.route === "video"
    ? ["Seedance 2.0", "MAGI-2", "Seedance 2.5", "Kling 4.0", "Wan 3.0", "Veo", "MiniMax H3"]
    : ["Seedream 5.5", "GPT Image 2.6", "Midjourney V8.2", "GPT Image 2.5", "Grok Image"];
  if (modelNames.includes(name) || button.dataset.mockModel === "yes") {
    if (openOverlay(`${state.route}-models`, button)) return true;
    popup(local("Models", "模型"), modelNames, button, model => replaceButtonLabel(button, model, "mockModel"));
  } else if (name === "Output" || /^Output/.test(name)) {
    if (openOverlay(`${state.route}-outputs`, button)) return true;
    popup(local("Output", "输出数量"), ["×1","×2","×3","×4"], button, value => replaceButtonLabel(button, `Output ${value}`));
  } else if (/\d+:\d+/.test(name) && button.closest("aside")) {
    if (openOverlay(`${state.route}-settings`, button)) return true;
    popup(local("Settings", "生成设置"), ["9:16 · 720P · 5s","16:9 · 720P · 5s","1:1 · 720P · 5s"], button, value => replaceButtonLabel(button, value));
  } else if (name === "Image Edit Tools") {
    popup(local("Image Edit Tools", "图片编辑工具"), ["Extend image","Remove object","Background changer","Image enhancer"], button, value => setPrompt(value));
  } else if (name === "All") {
    popup(local("All", "生成状态"), ["All","Completed","In progress"], button, value => replaceButtonLabel(button, value));
  } else if (["Upscale","Reshoot"].includes(name)) {
    const upload = actionButton(local("Upload file", "上传文件"), "open-files");
    upload.className = "replica-pill";
    fallbackModal(translate(name), upload);
  } else if (["Multi-shot","Start/End Frames"].includes(name)) {
    for (const peer of button.parentElement.querySelectorAll("button")) {
      const active = peer === button;
      peer.setAttribute("aria-pressed", String(active));
      peer.style.backgroundColor = active ? "var(--color-surface-canvas, #fff)" : "";
    }
  } else return false;
  return true;
}

function setAudioTab(button, name) {
  for (const other of button.parentElement.querySelectorAll("button")) {
    const selected = other === button;
    other.setAttribute("aria-pressed", String(selected));
    other.style.backgroundColor = selected ? "var(--color-surface-canvas, #fff)" : "";
  }
  const panel = button.closest("aside");
  const upload = [...panel.querySelectorAll("button")].find(item => ["Add voice", "Add image"].includes(buttonName(item)));
  if (!upload) return;
  const isVoice = name === "Voice";
  upload.dataset.replicaLabel = isVoice ? "Add voice" : "Add image";
  upload.setAttribute("aria-label", isVoice ? local("Add voice", "添加声音") : local("Add image", "添加图片"));
  const label = [...panel.querySelectorAll("p")].find(item => item.dataset.audioReference || item.textContent.includes("samples to match"));
  if (label) {
    label.dataset.audioReference = "true";
    label.textContent = isVoice ? local("Voice samples to match · 0/6", "参考声音 · 0/6") : local("Reference image", "参考图片");
  }
}

function renderAssetCards() {
  const main = page.querySelector("main");
  if (!main) return;
  main.querySelector(".replica-asset-cards")?.remove();
  const empty = [...main.querySelectorAll("div, p")].find(node =>
    !node.childElementCount && ["No assets","暂无素材"].includes(clean(node.textContent))
  );
  const assets = state.assets.filter(asset => {
    const matchesQuery = asset.name.toLocaleLowerCase().includes(state.assetQuery.toLocaleLowerCase());
    const matchesType = state.assetType === "All" || asset.kind.startsWith(state.assetType.toLocaleLowerCase() + "/");
    return matchesQuery && matchesType;
  });
  if (empty) empty.hidden = Boolean(assets.length);
  if (!assets.length) return;
  const list = document.createElement("div");
  list.className = "replica-asset-cards";
  list.dataset.layout = state.assetLayout;
  for (const asset of assets) {
    const card = actionButton("", "asset-card");
    card.className = "replica-local-asset";
    card.setAttribute("aria-pressed", String(Boolean(asset.selected)));
    if (asset.kind.startsWith("image/")) {
      const preview = new Image();
      preview.src = asset.url;
      preview.alt = "";
      card.append(preview);
    } else {
      const preview = document.createElement("span");
      preview.className = "replica-local-asset-icon";
      preview.textContent = asset.kind.startsWith("video/") ? "▶" : "◇";
      card.append(preview);
    }
    const caption = document.createElement("span");
    caption.textContent = asset.name;
    card.append(caption);
    card.addEventListener("click", () => {
      if (!state.selectAssets) { fallbackModal(asset.name, asset.kind || local("Asset", "素材")); return; }
      asset.selected = !asset.selected;
      card.setAttribute("aria-pressed", String(asset.selected));
    });
    list.append(card);
  }
  if (empty) empty.after(list);
  else main.append(list);
}

function assetAction(name, button) {
  if (name === "Add assets") fileInput.click();
  else if (name === "New folder") {
    const form = document.createElement("form");
    const text = document.createElement("input");
    text.className = "replica-folder-name";
    text.placeholder = local("Folder name", "文件夹名称");
    text.required = true;
    const submit = actionButton(local("Create", "创建"), "");
    submit.type = "submit";
    submit.className = "replica-pill";
    form.append(text, submit);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const folderName = clean(text.value);
      if (!folderName) return;
      state.folders.push(folderName);
      const folder = actionButton(folderName, "folder");
      folder.className = "replica-pill";
      button.after(folder);
      closeOverlay();
    });
    fallbackModal(translate("New folder"), form);
    text.focus();
  } else if (/^Type:/.test(name)) {
    popup(local("Type", "类型"), ["All", "Image", "Video", "Audio"], button, option => {
      state.assetType = option;
      replaceButtonLabel(button, local("Type: ", "类型：") + translate(option));
      button.dataset.replicaLabel = "Type: " + option;
      renderAssetCards();
    });
  } else if (name === "Select") {
    state.selectAssets = !state.selectAssets;
    button.setAttribute("aria-pressed", String(state.selectAssets));
  } else if (name === "Original" || name === "Square") {
    state.assetLayout = name;
    for (const peer of button.parentElement.querySelectorAll("button")) peer.setAttribute("aria-pressed", String(peer === button));
    renderAssetCards();
  } else if (/^(Characters|Products|Unsorted)/.test(name)) {
    for (const peer of button.closest("nav")?.querySelectorAll("button") || []) peer.toggleAttribute("aria-current", peer === button);
  } else return false;
  return true;
}

function replaceButtonLabel(button, label, stateKey) {
  const child = [...button.childNodes].reverse().find(node => node.nodeType === Node.TEXT_NODE && clean(node.textContent));
  const span = button.querySelector("span:not(:has(svg))");
  if (child) child.textContent = label;
  else if (span) span.textContent = label;
  else button.append(document.createTextNode(label));
  button.dataset.replicaLabel = label;
  if (stateKey) button.dataset[stateKey] = "yes";
}

function replaceSettingValue(button, pattern, value) {
  const leaf = [...button.querySelectorAll("span")].find(item => !item.childElementCount && pattern.test(clean(item.textContent)));
  if (leaf) leaf.textContent = value;
  else replaceButtonLabel(button, clean(button.textContent).replace(pattern, value));
  button.dataset.replicaLabel = clean(button.textContent);
}

function makeGenerationChoice(panel, button) {
  const anchor = state.anchor;
  if (!anchor) return;
  if (panel.endsWith("-models") && button.getAttribute("role") === "option") {
    const title = button.querySelector('[class*="text-body-strong"], [class*="font-semibold"]')?.textContent;
    replaceButtonLabel(anchor, clean(title || button.getAttribute("data-model-value") || buttonName(button)), "mockModel");
    closeOverlay();
  } else if (panel.endsWith("-outputs") && button.getAttribute("role") === "option") {
    const value = clean(button.textContent);
    replaceSettingValue(anchor, /^×\d+$/, value);
    anchor.dataset.replicaLabel = "Output";
    closeOverlay();
  } else if (panel.endsWith("-settings")) {
    const name = buttonName(button);
    if (button.getAttribute("role") === "switch") {
      const next = button.getAttribute("aria-checked") !== "true";
      button.setAttribute("aria-checked", String(next));
      button.dataset.state = next ? "checked" : "unchecked";
      return;
    }
    for (const peer of button.parentElement.querySelectorAll("button")) {
      peer.setAttribute("aria-pressed", String(peer === button));
      peer.style.backgroundColor = peer === button ? "var(--color-surface-popover-strong, #e6e6e6)" : "";
    }
    if (/^\d+:\d+$/.test(name)) replaceSettingValue(anchor, /^\d+:\d+$/, name);
    else if (/^(\d+P|\d+K)$/i.test(name)) replaceSettingValue(anchor, /^(\d+P|\d+K)$/i, name);
    else if (/^(Opaque|Transparent)$/i.test(name)) replaceSettingValue(anchor, /^(Opaque|Transparent)$/i, name);
  }
}

function promoName() {
  if (state.lang === "zh" && getTemplate("zh-promo")) return "zh-promo";
  return getTemplate("mobile-promo") && matchMedia("(max-width: 600px)").matches ? "mobile-promo" : "promo";
}

function localAction(target) {
  const action = target.dataset.localAction;
  if (!action) return false;
  if (action === "new-project" || action.startsWith("recent:")) createProject(target.dataset.projectTitle);
  else if (action === "home") go("home");
  else if (action === "open-files") fileInput.click();
  else if (action === "close-overlay") closeOverlay();
  else if (action === "notices") fallbackModal(local("Notifications", "消息"), local("No notifications", "暂无消息"));
  else if (action === "account") {
    const appearance = state.dark ? local("Light", "浅色") : local("Dark", "深色");
    popup(local("Account", "账号"), [local("Free (demo)", "免费（演示）"), "简体中文", "English", appearance, local("Log out", "退出登录")], target, item => {
      if (item === local("Log out", "退出登录")) { state.signedIn = false; go("home"); }
      else if (item === "简体中文" || item === "English") { state.lang = item === "English" ? "en" : "zh"; go(state.route); }
      else if (item === appearance) { state.dark = !state.dark; render(); }
    });
  } else if (action.startsWith("remove-file:")) {
    const index = Number(action.split(":")[1]);
    const [item] = state.attachments.splice(index, 1);
    if (item) URL.revokeObjectURL(item.url);
    displayAttachmentRows();
  } else if (action.startsWith("remove-selection:")) {
    delete state.selected[action.split(":")[1]];
    displayAttachmentRows();
  } else if (action !== "popup-choice") return false;
  return true;
}

document.addEventListener("click", event => {
  const target = event.target instanceof Element ? event.target : event.target.parentElement;
  if (target.matches('#replica-portals > [class*="inset-0"], #replica-portals > .ast-dialog-overlay')) { closeOverlay(); return; }
  const button = target.closest("button, a, [role=button], [role=option], [data-local-action]");
  if (portals.childElementCount && !target.closest("#replica-portals") && !page.inert && !button?.matches('[aria-expanded=true]')) closeOverlay();
  if (!button || !button.closest("#replica-screen,#replica-portals")) return;
  if (button.type === "submit" && button.closest("#replica-portals form")) return;
  event.preventDefault();
  if (localAction(button)) return;
  const name = buttonName(button);
  if (button.closest(".magi2-top-banner") && name === "Close") {
    state.bannerDismissed = true;
    page.querySelector(".magi2-top-banner")?.remove();
    html.removeAttribute("data-top-banner");
    html.setAttribute("data-top-banner-skip", "");
    return;
  }
  if (button.closest("#replica-portals")) {
    if (["Close","关闭"].includes(name)) { closeOverlay(); return; }
    const overlay = portals.dataset.open;
    if (overlay?.startsWith("studio-") && studioOption(button)) return;
    if (/^(video|image)-(models|settings|outputs)$/.test(overlay || "")) {
      makeGenerationChoice(overlay, button);
      return;
    }
    if (overlay === "skills") {
      state.selected.skill = name;
      closeOverlay();
      displayAttachmentRows();
      return;
    }
    if (overlay?.startsWith("styles")) {
      if (["Animation", "Illustration", "3D & Handmade", "Photo & Cinematic"].includes(name)) {
        setStyleCategory(button);
      } else {
        state.selected.style = name;
        closeOverlay();
        displayAttachmentRows();
      }
      return;
    }
    if (overlay === "confirm") {
      state.confirmation = /^Auto/.test(name) ? "Auto" : "Always ask";
      const badge = page.querySelector("[data-agent-mode-badge]");
      if (badge) badge.textContent = translate(state.confirmation);
      closeOverlay();
      displayAttachmentRows();
      return;
    }
    if (overlay?.endsWith("promo")) {
      fallbackModal(local("Compare prices", "比较价格"), local("Free · Standard · Pro · Unlimited", "免费 · 标准 · 专业 · 无限"));
      return;
    }
  }
  if (state.route === "login") {
    if (/google|email|continue|log in|sign up/i.test(name)) {
      state.signedIn = true;
      go("home");
    }
    return;
  }
  if (routes.has(name) && button.closest("aside")) { go(routes.get(name)); return; }
  if (name === "Studio" && button.closest("aside")) { toggleStudio(button); return; }
  if (button.closest('nav[aria-label="Studio pages"]')) {
    const route = studioRoutes.get(name);
    if (route && getTemplate(route)) { go(route); return; }
    fallbackModal(translate(name), local("Choose a model and start creating.", "选择模型，开始创作。"));
    return;
  }
  if (name === "Log in") { go("login"); return; }
  if (name === "Language") {
    popup(local("Language", "语言"), ["English", "简体中文"], button, option => {
      state.lang = option === "English" ? "en" : "zh";
      go(state.route);
    });
    return;
  }
  if (name === "Dark" || name === "Light") { state.dark = !state.dark; render(); return; }
  if (button.closest(".magi2-top-banner") || /UNLIMITED/.test(name)) {
    openOverlay(promoName());
    return;
  }
  if (name === "Skills") {
    if (portals.dataset.open === "skills") closeOverlay();
    else openOverlay("skills", button);
    return;
  }
  if (name === "Styles") { openOverlay("styles", button); return; }
  if (name === "Confirm mode") { openOverlay("confirm", button); return; }
  if (state.route.startsWith("studio-") && button.closest("main")) {
    const key = studioLabel(button);
    if (key && openStudioChoice(button, key)) return;
    if (state.route === "studio-anime" && animeReference(button, name)) return;
    if (state.route === "studio-motion" && motionChapter(button, name)) return;
    if (button.querySelector("h3") && studioTemplate(button)) return;
    if (name === "Send" && updateStudioSend()) {
      if (state.signedIn) createProject();
      else go("login");
      return;
    }
  }
  if (name === "Add reference") { fileInput.click(); return; }
  if (["Send","Generate Video","Generate Image","Generate Audio"].includes(name)) {
    if (!state.signedIn) go("login");
    else if (state.route === "home" && clean(state.prompt)) createProject();
    else if (state.route !== "home") fallbackModal(translate(name), local("Generation preview", "生成预览"));
    return;
  }
  if (["MCP", "User Guide", "Get App"].includes(name)) {
    fallbackModal(translate(name), local("Renoise", "Renoise"));
    return;
  }
  if (button.closest("[data-project-viral-templates]") && button.hasAttribute("aria-pressed")) { filterTemplates(name); return; }
  if (button.closest("[data-project-viral-templates]")) { chooseTemplate(button); return; }
  if (["Director Mode","Remix a link","Talking-head editor"].includes(name)) {
    state.selected.skill = translate(name);
    displayAttachmentRows();
    setPrompt(translate(name) + " ");
    return;
  }
  if (state.route === "assets" && assetAction(name, button)) return;
  if (["video", "image", "audio"].includes(state.route)) {
    if (name === "Add voice" || name === "Add image") { fileInput.click(); return; }
    if (state.route === "audio" && ["Voice", "Image"].includes(name) && button.closest("aside")) {
      setAudioTab(button, name);
      return;
    }
    if (generatorMenu(name, button)) return;
    if (button.getAttribute("role") === "switch") {
      const checked = button.getAttribute("aria-checked") !== "true";
      button.setAttribute("aria-checked", String(checked));
      button.dataset.state = checked ? "checked" : "unchecked";
      return;
    }
    if (button.querySelector("h2")) setPrompt(button.querySelector("h2").textContent);
  }
});

document.addEventListener("input", event => {
  const target = event.target;
  if (portals.dataset.open?.startsWith("studio-") && target.matches("#replica-portals textarea")) {
    const dialog = target.closest('[role="dialog"]');
    const apply = [...(dialog?.querySelectorAll("button") || [])].find(item => /^(Add script|Use this description)$/.test(buttonName(item)));
    if (apply) apply.disabled = !clean(target.value);
  }
  if (state.route.startsWith("studio-") && target === studioEditor()) {
    state.prompt = updateStudioSend();
    return;
  }
  if (target.matches('#replica-portals input[role=spinbutton]') && state.anchor) {
    const duration = Number(target.value);
    if (duration >= Number(target.getAttribute("aria-valuemin")) && duration <= Number(target.getAttribute("aria-valuemax"))) {
      replaceSettingValue(state.anchor, /^\d+s$/, `${duration}s`);
    }
    return;
  }
  if (state.route === "assets" && target.matches("main input[type=search], main input[placeholder]")) {
    state.assetQuery = target.value;
    renderAssetCards();
    return;
  }
  if (target.matches("[contenteditable=true]")) {
    state.prompt = clean(target.innerText);
    const placeholder = target.parentElement.querySelector("[data-agent-composer-placeholder]");
    if (placeholder) placeholder.hidden = Boolean(state.prompt);
    const send = page.querySelector('[data-replica-label="Send"]');
    if (send) send.disabled = !state.prompt;
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeOverlay();
  if (event.key !== "Enter" || event.isComposing || event.shiftKey) return;
  if (event.target.matches("[data-agent-composer-editor]")) {
    event.preventDefault();
    page.querySelector('[data-replica-label="Send"]')?.click();
  } else if (event.target.matches('[role="button"]:not(button)')) {
    event.preventDefault();
    event.target.click();
  }
});

document.addEventListener("submit", event => event.preventDefault());
fileInput.addEventListener("change", () => {
  const collection = state.route === "assets" ? state.assets : state.attachments;
  for (const file of fileInput.files) collection.push({ name: file.name, kind: file.type, url: URL.createObjectURL(file), file });
  fileInput.value = "";
  if (state.route === "assets") renderAssetCards();
  else displayAttachmentRows();
});

function routeFromUrl() {
  const target = location.hash.slice(1);
  if (target.startsWith("studio-") && getTemplate(target)) return target;
  return ["video","image","audio","assets","login","project"].includes(target) ? target : "home";
}

window.addEventListener("popstate", () => go(routeFromUrl(), false));
window.addEventListener("hashchange", () => {
  const route = routeFromUrl();
  if (state.route !== route) go(route, false);
});
matchMedia("(max-width: 600px)").addEventListener("change", render);
go(routeFromUrl(), false);
if (!state.signedIn && state.route === "home" && !state.promoDismissed) {
  openOverlay(promoName());
}
