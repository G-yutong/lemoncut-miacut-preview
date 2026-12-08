"use strict";

window.polloDirector = (() => {
  const paths = {
    back: '<path d="m14 6-6 6 6 6"/>', down: '<path d="m7 10 5 5 5-5"/>',
    keyboard: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M6 13h.01M10 13h.01M14 13h.01M18 13h.01M8 16h8"/>',
    play: '<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M8 5v14m8-14v14" stroke-width="3"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    eye: '<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/>',
    eyeoff: '<path d="m3 3 18 18M10 6c5-1 9 3 12 6a14 14 0 0 1-4 4M6 7a18 18 0 0 0-4 5c4 5 8 7 13 5"/>',
    fold: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16m6-11-3 3 3 3"/>',
    file: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    text: '<path d="M5 6h14m-7 0v13m-3 0h6"/>',
    at: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M15 9v5c0 3 4 3 5 0"/>',
    filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
    add: '<path d="M12 5v14M5 12h14"/>',
    split: '<path d="M12 4v16M9 8H4v8h5m6-8h5v8h-5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 3v6m4-6v6"/>',
    gap: '<path d="M3 6v12M21 6v12M7 12h10m-3-3 3 3-3 3m-4-6-3 3 3 3"/>',
    undo: '<path d="m8 6-4 4 4 4m-4-4h10a5 5 0 1 1 0 10h-3"/>',
    redo: '<path d="m16 6 4 4-4 4m4-4H10a5 5 0 1 0 0 10h3"/>',
    fit: '<path d="M8 4H4v4m12-4h4v4m0 8v4h-4m-8 0H4v-4m3-2h10v4H7z"/>',
    capture: '<path d="M4 7h4l2-3h4l2 3h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="3"/>',
    focus: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16m-16 4h16"/>',
    cc: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 10H7v4h3m7-4h-3v4h3"/>',
    video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
    lock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
    unlock: '<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6-2"/>',
    sound: '<path d="M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 0 1 0 8m2-10a9 9 0 0 1 0 12"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4zm13 1 4 4m0-4-4 4"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4 10-10"/>',
    dots: '<path d="M5 12h.01m7 0h.01m7 0h.01" stroke-width="3"/>'
  };
  const samples = [
    { id: "last-shot", title: "Last Shot", duration: 99.65 },
    { id: "pet-sofa", title: "Pet Sofa", duration: 78.75, endLabel: "01:18:75" }
  ];
  const captions = ["默认", "经典", "电影感", "现代电影级动漫风", "打字机", "编辑重点", "动感猛击", "霓虹辉光", "关键词放大", "方框", "高亮关键词", "大纲", "硬阴影", "漫画流行风", "复古终端", "手写发光", "对齐", "模拟", "存档", "灵气", "绽放", "蓝图", "公告栏", "署名", "粉笔", "电影感 II", "清晰度", "核心", "柔和"];
  const textStyles = [["Modern","Inter"],["IMPACT","Oswald"],["Cozy","Nunito Sans"],["Bouncy","DynaPuff"],["Elegant","Playfair Display"],["Technical","JetBrains Mono"]];
  const shortcuts = [
    ["播放/暂停", "Space"], ["上一帧 / 下一帧", "←", "→"], ["轻推选定片段", "⇧", "←/→"],
    ["分屏至播放头", "S"], ["修剪开头 / 结尾至播放头", "Q", "W"], ["删除间隙", "G"],
    ["截图", "⌘", "⌥", "G"], ["拷贝 / 粘贴 / 复制", "⌘", "C / V / D"],
    ["删除", "Delete/Backspace"], ["撤消", "⌘", "Z"], ["重做", "⌘", "⇧", "Z"],
    ["放大/缩小", "⌘", "+ / −"], ["缩放以适应", "⇧", "Z"], ["聚焦当前轨道 / 显示所有轨道", "⌘", "J"]
  ];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const glyph = (name, size = 16) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const icon = (command, label, symbol = command, disabled = false) => `<button type="button" data-dr="${command}" title="${label}" aria-label="${label}" ${disabled ? "disabled" : ""}>${glyph(symbol)}</button>`;
  const choice = (command, label, value, selected) => `<button type="button" data-dr="${command}" data-value="${escape(value)}" aria-pressed="${selected}">${escape(label)}</button>`;
  const button = (command, label, symbol, className = "", value = "") => `<button type="button" class="${className}" data-dr="${command}" data-value="${escape(value)}">${symbol ? glyph(symbol) : ""}${escape(label)}</button>`;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const format = (value, frame = false) => {
    const minutes = Math.floor(value / 60);
    const seconds = Math.floor(value % 60);
    const fields = [minutes, seconds];
    if (frame) fields.push(Math.floor((value % 1) * 60 + 0.001));
    return fields.map(number => String(number).padStart(2, "0")).join(":");
  };

  let environment;
  let stage;
  let state;
  let dialog;
  let activeDemo;
  let exampleMenu;
  let animation;
  let requestedVersion = 0;
  const lc = () => window.lemoncut;
  // LemonCut 视频在编辑器里只读：时间线一段 = 一个版本；不支持的剪辑动作给出提示
  const lcBlocked = new Set(["add-shot","split","copy","trash","gap","undo","redo","add-caption","asset-to-timeline","subtitle-delete","video-delete","new-element","save","episode"]);

  function sample(id) {
    const item = samples.find(row => row.id === id);
    if (!item) return null;
    const registry = window.polloMedia?.director;
    const media = Array.isArray(registry) ? registry.find(row => row.id === id) : registry?.[id];
    return { ...item, ...media };
  }

  function previewMedia(item, controls = false, frame = false) {
    const cover = frame ? item.frame || (!item.video ? item.poster : "") : item.poster;
    if (!item.video) return cover ? `<img src="${escape(cover)}" alt="">` : "";
    const restriction = item.noDownload ? ' controlslist="nodownload"' : "";
    return `<video src="${escape(item.video)}" ${cover ? `poster="${escape(cover)}"` : ""} playsinline preload="${frame ? "auto" : "metadata"}" ${controls ? "controls" : "muted"}${restriction}></video>`;
  }

  function cards(drafts) {
    const demo = row => `<article class="dr-example"><span class="dr-sample-label">示例</span>
      <button type="button" class="dr-example-play" data-dr="demo" data-value="${row.id}" aria-label="预览 ${escape(row.title)}">${row.poster ? `<img src="${escape(row.poster)}" alt="" loading="lazy">` : ""}<span>${glyph("play",22)}</span></button>
      <strong>${escape(row.title)}</strong><div class="dr-example-more">${icon("example-more", "更多", "dots")}</div></article>`;
    const project = row => `<article class="dr-example"><button class="dr-project-open" type="button" data-dr="open" data-value="${escape(row.id)}">${row.poster ? `<img src="${escape(row.poster)}" alt="">` : glyph("video", 28)}<span>${escape(row.title)}</span></button></article>`;
    return { demos: samples.map(({id}) => demo(sample(id))).join(""), projects: drafts.map(project).join("") };
  }

  function mountedDialog() {
    if (dialog?.isConnected) return dialog;
    dialog = document.createElement("dialog");
    dialog.className = "dr-dialog";
    dialog.setAttribute("aria-labelledby", "dr-dialog-title");
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const bounds = dialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
      dialog.replaceChildren();
      activeDemo = null;
    });
    document.body.append(dialog);
    return dialog;
  }

  function showDialog(title, body, type) {
    const element = mountedDialog();
    element.className = `dr-dialog dr-dialog--${type}`;
    element.innerHTML = `<header><h2 id="dr-dialog-title">${escape(title)}</h2>${icon("close", "关闭")}</header>${body}`;
    if (!element.open) element.showModal();
  }

  function showDemo(id) {
    activeDemo = sample(id);
    if (!activeDemo) return;
    showDialog(activeDemo.title, `<div class="dr-demo-media">${previewMedia(activeDemo, true)}</div>
      <footer>${button("open", "查看项目", "eye", "dr-neutral", id)}
      ${button("duplicate-project", "复制到我的项目", "copy", "dr-accent", id)}</footer>`, "demo");
    dialog.querySelector("video")?.play().catch(() => {});
  }

  function menuExample(trigger) {
    const anchor = trigger.parentElement;
    const id = anchor.closest(".dr-example").querySelector("[data-dr=demo]").dataset.value;
    const same = anchor.contains(exampleMenu);
    exampleMenu?.remove();
    if (same) { trigger.setAttribute("aria-expanded","false"); return; }
    const menu = document.createElement("div");
    menu.className = "dr-float dr-example-menu";
    menu.innerHTML = button("demo", "预览项目", "play", "", id) + button("duplicate-project", "复制到我的项目", "copy", "", id) + button("open", "查看文件", "file", "", id);
    exampleMenu = menu;
    anchor.append(menu);
    trigger.setAttribute("aria-expanded", "true");
  }

  function closeExampleMenu() {
    exampleMenu?.parentElement?.querySelector("[aria-expanded]")?.setAttribute("aria-expanded","false");
    exampleMenu?.remove();
    exampleMenu = undefined;
  }

  function showShortcuts() {
    showDialog("键盘快捷键", `<div class="dr-shortcut-list">${shortcuts.map(([label, ...keys]) =>
      `<div><span>${label}</span><span>${keys.map(key => `<kbd>${key}</kbd>`).join("")}</span></div>`).join("")}</div>`, "keys");
  }

  function readTracks(item) {
    const rows = item.clips || [];
    if (!rows.some(row => row.track)) return { clips: structuredClone(rows), captions: structuredClone(item.captions || []) };
    const clips = [];
    const captions = [];
    for (const row of rows) {
      const clip = { id: row.id, start: row.startSeconds, end: row.startSeconds + row.durationSeconds, title: row.text || item.title };
      if (row.track === "subtitles") captions.push(clip);
      else clips.push({ ...clip, poster: row.thumbnails?.[0] || "" });
    }
    return { clips, captions };
  }

  function lcClips(video) {
    let start = 0;
    return (video.versions || []).map(version => {
      const length = Math.max(1, Number(version.output?.duration) || 5);
      const clip = { id: `v${version.n}`, n: version.n, start, end: start + length, title: `V${version.n} · ${lc().versionText(version)}`, poster: version.status === "ready" ? lc().cover(video.id).poster || "" : "" };
      start += length;
      return clip;
    });
  }

  function lcProject(draft) {
    const clips = lcClips(draft.video);
    return {
      item: { id: draft.id, title: draft.title, lc: true, lcVideo: draft.video, duration: clips.at(-1)?.end || 0, assets: lc().libraryAssets() },
      panel: "files", fileTab: "全部", textTab: "自定义文本", pane: "", popup: "",
      time: 0, playing: false, speed: 1, scale: 1, ratio: "9:16", height: 192, episode: "",
      muted: false, hiddenTrack: false, locked: false, focused: false, selected: "", asset: "",
      clips, captions: [], addedAssets: [], past: [], future: [], clipboard: null, version: 0
    };
  }

  function applyVersion(n) {
    const video = state.item.lcVideo;
    const version = video.versions.find(row => row.n === n) || lc().readyVersion(video) || video.versions.at(-1);
    const clip = state.clips.find(row => row.n === version?.n);
    state.version = version?.n || 0;
    state.selected = clip?.id || "";
    state.item.video = version?.status === "ready" ? version.output?.videoUrl || "" : "";
    state.item.poster = version?.output?.posterUrl || "";
    state.item.offset = clip?.start || 0;
    state.episode = version ? `V${version.n} · ${lc().versionText(version)}` : "暂无版本";
    if (["9:16", "16:9"].includes(version?.aspect)) state.ratio = version.aspect;
  }

  function switchVersion(n, seekToStart = true) {
    stop();
    applyVersion(n);
    if (seekToStart) state.time = state.item.offset;
    state.popup = "";
    refreshHead();
    refreshPane();
    refreshTimeline();
  }

  function lcVideo(video) {
    if (!state?.item.lc || state.item.lcVideo.id !== video.id) return;
    state.item.lcVideo = video;
    state.clips = lcClips(video);
    state.item.duration = state.clips.at(-1)?.end || 0;
    const before = state.version;
    applyVersion(state.followVersion || state.version);
    if (state.version !== before) state.time = state.item.offset;
    if (!stage?.isConnected) return;
    refreshHead();
    if (!state.playing) refreshPane();
    refreshTimeline();
  }

  function followUpDialog() {
    showDialog("修改视频", `<form class="dr-form" data-dr-form="lc-follow"><label>告诉 Agent 怎么改（基于 V${state.version}）<input name="title" placeholder="例如：字幕再大一点，结尾加一句行动号召" required maxlength="2000"></label>
      <button class="dr-accent" type="submit">发送</button></form><p data-lc-log role="status"></p><div data-lc-ask></div>`, "small");
    dialog.querySelector("input").focus();
  }

  function sendFollowUp(form, text) {
    const box = dialog;
    const log = box.querySelector("[data-lc-log]");
    const ask = box.querySelector("[data-lc-ask]");
    const submit = form.querySelector("[type=submit]");
    const videoId = state.item.lcVideo.id;
    submit.disabled = true;
    const write = message => { if (log?.isConnected) log.textContent = message; };
    write("正在发送给 LemonCut Agent…");
    lc().followUp(videoId, text, {
      progress: write,
      ask: (title, html) => { if (ask?.isConnected) ask.innerHTML = html("dr"); else environment.flash("Agent 有问题需要回答，请重新打开“修改视频”"); },
      closeAsk: () => { if (ask?.isConnected) ask.innerHTML = ""; },
      fail: message => { write(message); submit.disabled = false; environment.flash(message, 6000); },
      reply: message => { write(`Agent：${message}`); submit.disabled = false; },
      ready: (video, version) => {
        if (state?.item.lcVideo?.id === videoId) state.followVersion = version.n;
        lcVideo(video);
        write(`新版本 V${version.n} 已生成`);
        environment.flash(`新版本 V${version.n} 已生成`);
        setTimeout(() => { if (box.open && log?.isConnected) box.close(); }, 900);
      }
    });
  }

  function projectState(id) {
    const demo = sample(id);
    const draft = environment.getDrafts().find(item => item.id === id);
    if (!demo && draft?.lc) return lcProject(draft);
    const source = draft?.example ? sample(draft.example) : null;
    const item = demo ? { ...demo, demo: true } : { ...source, ...draft };
    if (!item.id) return null;
    return {
      item,
      panel: "files", fileTab: "全部", textTab: "自定义文本", pane: "", popup: "",
      time: 0, playing: false, speed: 1, scale: 1, ratio: "16:9", height: 192, episode: "EP01 Untitled",
      muted: false, hiddenTrack: false, locked: false, focused: false, selected: "", asset: "",
      ...readTracks(item),
      addedAssets: [], past: [], future: [], clipboard: null
    };
  }

  function rail() {
    return `<aside class="dr-rail" aria-label="编辑器面板">${icon("fold", state.panel ? "折叠面板" : "展开面板")}
      ${[["files","文件","file"], ["text","文本","text"], ["elements","元素","at"]].map(([name,label,symbol]) =>
        `<button data-dr="panel" data-value="${name}" aria-label="${label}" title="${label}" aria-pressed="${state.panel === name}">${glyph(symbol, 19)}${label}</button>`).join("")}</aside>`;
  }

  function mediaDrawer() {
    const assets = [...(state.item.assets || []), ...state.addedAssets];
    const filters = ["全部","视频","图片","音频"];
    const types = { "视频":"video", "图片":"image", "音频":"audio" };
    let filtered = state.fileTab === "全部" ? assets : assets.filter(item => item.kind === types[state.fileTab]);
    if (state.fileSort === "名称") filtered = filtered.toSorted((a, b) => (a.title || a.name).localeCompare(b.title || b.name));
    if (state.fileSort === "最早上传") filtered = filtered.toReversed();
    const assetMenu = state.pane === "asset-filter"
      ? `<div class="dr-float dr-file-float">${["最新上传","最早上传","名称"].map(name =>
        choice("file-sort", name, name, name === (state.fileSort || "最新上传"))).join("")}</div>` : "";
    return `<div class="dr-drawer-header">${filters.map(label => choice("file-tab", label, label, state.fileTab === label)).join("")}${icon("asset-filter","筛选","filter")}${assetMenu}</div>
      <div class="dr-assets">${state.fileTab === "全部" ? `<button class="dr-add-asset" data-dr="upload" aria-label="上传文件" ${state.item.demo ? "disabled" : ""}>${glyph("add",22)}</button>` : ""}
      ${filtered.map((item, index) => `<button class="dr-asset" data-dr="asset" data-value="${escape(item.id || item.title)}" draggable="${!state.item.demo}" aria-label="预览 ${escape(item.title || item.name)}" title="${escape(item.title || item.name)}"
          aria-pressed="${state.asset === (item.id || item.title)}">${item.poster || item.src && item.kind === "image" ? `<img src="${escape(item.poster || item.src)}" alt="" loading="${index < 9 ? "eager" : "lazy"}">` : `<span class="dr-asset-placeholder">${glyph(item.kind === "audio" ? "sound" : "video", 21)}</span>`}
          ${item.kind === "video" ? `<span class="dr-media-badge">${glyph("play", 13)}</span>` : ""}</button>`).join("")}</div>`;
  }

  function textDrawer() {
    const custom = state.textTab === "自定义文本";
    const items = custom ? textStyles : captions.map(label => [label, ""]);
    return `<div class="dr-drawer-header dr-text-header">${["自定义文本","AI字幕"].map(label => choice("text-tab", label, label, custom === (label === "自定义文本"))).join("")}</div>
      <div class="dr-text-list">${custom ? `<button class="dr-text-default" data-dr="add-caption" data-value="默认文本" ${state.item.demo ? "disabled" : ""}>${glyph("add")}默认文本</button>` : ""}
      ${items.map(([label,font]) => `<button class="dr-text-style" data-dr="add-caption" data-value="${escape(label)}" ${state.item.demo ? "disabled" : ""} style="font-family:${font ? escape(font) : "inherit"},sans-serif"><strong>${escape(label)}</strong>${font ? `<small>${escape(font)}</small>` : ""}</button>`).join("")}</div>`;
  }

  function elementDrawer() {
    return `<div class="dr-drawer-header"><button data-dr="element-filter" aria-expanded="${state.pane === "element-filter"}">元素类别 ${glyph("down", 13)}</button></div>
      ${state.pane === "element-filter" ? `<div class="dr-float dr-element-float">${["全部","角色","商品","场景","其他"].map(label => choice("element-category", label, label, label === (state.elementFilter || "全部"))).join("")}</div>` : ""}
      <div class="dr-assets"><button class="dr-add-asset" data-dr="new-element" ${state.item.demo ? "disabled" : ""}>${glyph("add",22)}<span>新建</span></button></div>`;
  }

  function header() {
    return `<header class="dr-top">
      <div class="dr-top-main">${icon("leave", "返回", "back")}<strong title="${escape(state.item.title)}">${escape(state.item.title)}</strong>
        <span class="dr-divider"></span><div class="dr-menu-anchor"><button type="button" data-dr="episode-menu" aria-label="选择剧集" aria-expanded="${state.popup === "episode-menu"}">${escape(state.episode)}${glyph("down", 14)}</button>
        ${state.popup === "episode-menu" ? state.item.lc ? `<div class="dr-float dr-episode-menu"><span>选择版本</span>${state.item.lcVideo.versions.map(version => choice("lc-version", `V${version.n} · ${lc().versionText(version)}`, version.n, version.n === state.version)).join("")}${button("add-episode", "修改视频", "add")}${button("lc-copy-link", "复制链接", "copy")}</div>`
          : `<div class="dr-float dr-episode-menu"><span>选择剧集</span>${choice("episode", "EP01 Untitled", "EP01 Untitled", true)}${state.item.demo ? "" : button("add-episode", "添加剧集", "add")}</div>` : ""}</div>
        ${state.item.demo ? '<small>示例 · 只读</small>' : ""}
      </div>
      <div class="dr-top-actions">${icon("keys", "键盘快捷键", "keyboard")}${button("preview", "预览", "play", "dr-outline")}
        ${state.item.demo ? button("duplicate-project", "复制到我的项目", "copy", "dr-accent", state.item.id) : state.item.lc ? button("export", "导出", "check", "dr-accent") : button("save", "保存项目", "check", "dr-accent")}
      </div>
    </header>`;
  }

  function timelineToolbar() {
    const readOnly = !!state.item.demo;
    const endLabel = (state.item.timecode || state.item.endLabel) && Math.abs(duration() - state.item.duration) < .05 ? state.item.timecode || state.item.endLabel : format(duration(),true);
    return `<div class="dr-timeline-bar">
      <div class="dr-timeline-tools">${icon("add-shot","添加轨道","add",readOnly)}
        <span class="dr-divider"></span>${icon("undo","撤消","undo",readOnly || !state.past.length)}${icon("redo","重做","redo",readOnly || !state.future.length)}
        ${icon("split","分屏至播放头","split",readOnly)}${icon("copy","复制","copy",readOnly)}${icon("trash","删除","trash",readOnly)}${icon("gap","删除间隙","gap",readOnly)}</div>
      <div class="dr-play-controls">
        <div class="dr-menu-anchor"><button data-dr="speed" aria-label="播放速度" aria-expanded="${state.popup === "speed"}">${state.speed}x${glyph("down",12)}</button>
          ${state.popup === "speed" ? `<div class="dr-float dr-speed-menu">${[0.25,0.5,1,1.5,2].map(number => choice("rate", `${number}x`, number, number === state.speed)).join("")}</div>` : ""}</div>
        ${icon("play",state.playing ? "暂停" : "播放",state.playing ? "pause" : "play")}<span class="dr-time"><b data-dr-time>${format(state.time,true)}</b> / ${endLabel}</span>
      </div>
      <div class="dr-zoom-tools"><div class="dr-menu-anchor"><button class="dr-ratio" data-dr="ratios" ${readOnly ? "disabled" : ""}>${state.ratio}${glyph("down",12)}</button>
        ${state.popup === "ratios" ? `<div class="dr-float dr-speed-menu">${["16:9","9:16","1:1","4:3","3:4"].map(ratio => choice("ratio", ratio, ratio, ratio === state.ratio)).join("")}</div>` : ""}</div>
        <input type="range" data-dr-scale aria-label="时间轴缩放" min="1" max="4" step="0.1" value="${state.scale}">
        ${icon("fit", "缩放以适应")}${icon("capture", "截图", "capture", readOnly)}${icon("focus", state.focused ? "显示所有轨道" : "聚焦当前轨道")}
      </div>
    </div>`;
  }

  function duration() {
    return Math.max(0, state.item.duration || 0, ...state.clips.map(clip => clip.end), ...state.captions.map(clip => clip.end));
  }

  function timeline() {
    const spacing = 30 / Math.ceil(state.scale);
    const length = Math.max(1, duration());
    const ruler = Array.from({length: Math.floor(length / spacing) + 1}, (_, index) => index * spacing);
    const width = Math.max(1, state.scale) * 100;
    const percent = value => value / length * 100;
    const clips = (list, caption) => list.map(clip => `<button type="button" data-dr="clip" data-value="${escape(clip.id)}" aria-label="${escape(clip.title || "分镜")}" aria-disabled="${!!state.item.demo}" aria-pressed="${clip.id === state.selected}" class="dr-clip ${caption ? "dr-caption" : ""}"
      style="left:${percent(clip.start)}%;width:${percent(clip.end - clip.start)}%">${caption ? `<span>${escape(clip.title)}</span>` : clip.poster ? `<img src="${escape(clip.poster)}" alt="" draggable="false">` : ""}</button>`).join("");
    return `${timelineToolbar()}<div class="dr-timeline-main ${state.focused ? "dr-timeline-focused" : ""}">
      <div class="dr-track-labels"><div></div>
        <div class="dr-track-cc"><span title="Subtitles" aria-label="Subtitles">${glyph("cc")}</span>${icon("subtitle-lock", state.locked ? "解锁字幕" : "锁定字幕", state.locked ? "lock" : "unlock")}${icon("subtitle-eye", state.hiddenTrack ? "显示字幕" : "隐藏字幕", state.hiddenTrack ? "eyeoff" : "eye")}${icon("subtitle-delete", "删除字幕轨道", "trash", !!state.item.demo)}</div>
        <div class="dr-track-video"><span title="Video" aria-label="Video">${glyph("video")}</span>${icon("video-lock", state.videoLocked ? "解锁视频" : "锁定视频", state.videoLocked ? "lock" : "unlock")}${icon("mute", state.muted ? "取消静音" : "静音", state.muted ? "mute" : "sound")}${icon("video-delete", "删除视频轨道", "trash", !!state.item.demo)}</div>
      </div>
      <div class="dr-timeline-scroll"><div class="dr-timeline-sheet" style="--dr-scale:${width}%">
        <div class="dr-ruler" data-dr-ruler aria-label="时间轴刻度">${ruler.map(value => `<span style="left:${percent(value)}%">${format(value)}</span>`).join("")}</div>
        <div class="dr-caption-track">${state.hiddenTrack ? "" : clips(state.captions,true)}</div><div class="dr-video-track" data-dr-drop>${clips(state.clips,false)}</div>
        <button class="dr-shot" data-dr="add-shot" ${state.item.demo ? "disabled" : ""}>${glyph("add",13)}添加分镜</button>
        <div class="dr-playhead" style="left:${percent(state.time)}%"><span>${format(state.time)}</span></div>
      </div></div>
    </div>`;
  }

  function stageContent() {
    const selectedAsset = [...(state.item.assets || []), ...state.addedAssets].find(row => (row.id || row.title) === state.asset);
    const row = selectedAsset ? { ...selectedAsset, video: selectedAsset.kind === "video" && !selectedAsset.lcLibrary ? selectedAsset.src || selectedAsset.video : "" } : state.item;
    const label = {image:"图片",video:"视频",audio:"音频"}[selectedAsset?.kind];
    if (selectedAsset) return `<section class="dr-resource" aria-label="资源预览"><header><span>预览 - ${label} - ${escape(row.title)}</span>${icon("close-asset", "关闭预览", "close")}</header>
      <div class="dr-resource-view">${row.kind === "audio" && row.src ? `<audio src="${escape(row.src)}" controls preload="metadata"></audio>` : previewMedia(row, row.kind === "video")}</div>
      <footer><button data-dr="asset-to-timeline" ${state.item.demo ? "disabled" : ""}>${glyph("add")}添加到时间线</button>${icon("asset-more", "更多", "dots")}</footer>
      ${state.pane === "asset-more" ? `<div class="dr-float dr-resource-menu">${button("close-asset", "关闭预览", "close")}</div>` : ""}</section>`;
    return `<div class="dr-visual" style="--dr-ratio:${state.ratio.replace(":", "/")}">
      ${previewMedia(row, false, true)}<div class="dr-stage-caption" data-dr-caption hidden></div></div>`;
  }

  function workspace() {
    const content = { files: mediaDrawer, text: textDrawer, elements: elementDrawer }[state.panel];
    return `<section class="dr-workspace">${rail()}${content ? `<aside class="dr-drawer">${content()}</aside>` : ""}
      <div class="dr-stage" aria-label="画布">${stageContent()}</div></section>`;
  }

  function bindMedia() {
    const player = stage.querySelector("video");
    if (!player) return;
    player.muted = state.muted;
    player.playbackRate = state.speed;
    const offset = state.asset ? 0 : state.item.offset || 0;
    const sync = () => {
      if (!state.asset && Math.abs(player.currentTime - (state.time - offset)) > .12) player.currentTime = clamp(state.time - offset, 0, player.duration || state.time);
    };
    if (player.readyState) sync();
    else player.addEventListener("loadedmetadata", sync, {once: true});
    if (state.playing) player.play().catch(() => {});
  }

  function renderEditor(id, element) {
    if (!state || state.item.id !== id) {
      stop();
      state = projectState(id);
      if (state?.item.lc) { applyVersion(requestedVersion || state.item.lcVideo.activeVersion); state.time = state.item.offset; }
    }
    if (!state) return false;
    stage = element;
    stage.innerHTML = `<div class="dr-editor" style="--dr-timeline-height:${state.height}px">${header()}${workspace()}
      <div class="dr-resize" data-dr-resize role="separator" aria-label="调整时间轴高度"></div>
      <section class="dr-timeline" aria-label="时间轴">${timeline()}</section>
      <input type="file" data-dr-file hidden multiple accept="video/*,image/*,audio/*">
    </div>`;
    bindMedia();
    refreshTime();
    return true;
  }

  function refreshTimeline() {
    const target = stage.querySelector(".dr-timeline");
    const scroll = target.querySelector(".dr-timeline-scroll")?.scrollLeft || 0;
    target.innerHTML = timeline();
    target.querySelector(".dr-timeline-scroll").scrollLeft = scroll;
    refreshTime();
  }

  function refreshPane() {
    stage.querySelector(".dr-workspace").outerHTML = workspace();
    bindMedia();
    refreshTime();
  }

  function refreshHead() {
    stage.querySelector(".dr-top").outerHTML = header();
  }

  function refreshTime() {
    const current = stage?.querySelector("[data-dr-time]");
    if (!current || !state) return;
    current.textContent = format(state.time, true);
    const playhead = stage.querySelector(".dr-playhead");
    playhead.style.left = `${state.time / Math.max(1, duration()) * 100}%`;
    playhead.firstElementChild.textContent = format(state.time);
    if (state.item.lc && !state.asset) {
      const clip = state.clips.find(row => state.time >= row.start && state.time < row.end);
      if (clip && clip.n !== state.version) { applyVersion(clip.n); refreshHead(); refreshPane(); refreshTimeline(); return; }
    }
    const caption = stage.querySelector("[data-dr-caption]");
    const active = state.captions.find(clip => state.time >= clip.start && state.time < clip.end);
    if (!caption) return;
    caption.hidden = state.hiddenTrack || !active || !!state.asset;
    caption.textContent = active?.title || "";
  }

  function stop() {
    if (animation) cancelAnimationFrame(animation);
    animation = undefined;
    if (state) state.playing = false;
    stage?.querySelector("video")?.pause();
  }

  function leaveEditor() {
    stop();
    state = undefined;
    stage = undefined;
  }

  function seek(time) {
    state.time = clamp(time, 0, duration());
    const player = stage.querySelector("video");
    if (player?.readyState && !state.asset) player.currentTime = clamp(state.time - (state.item.offset || 0), 0, player.duration || state.time);
    refreshTime();
  }

  function togglePlay() {
    if (state.playing) {
      stop();
      refreshTimeline();
      return;
    }
    if (!duration()) return;
    if (state.time >= duration()) seek(0);
    state.asset = "";
    state.playing = true;
    refreshPane();
    refreshTimeline();
    let previous = performance.now();
    function tick(now) {
      if (!state?.playing) return;
      state.time = Math.min(duration(), state.time + (now - previous) * state.speed / 1000);
      previous = now;
      refreshTime();
      if (state.time >= duration()) {
        stop();
        refreshTimeline();
        return;
      }
      animation = requestAnimationFrame(tick);
    }
    animation = requestAnimationFrame(tick);
  }

  function saveProject() {
    if (!state || state.item.demo || state.item.lc) return;
    const current = environment.getDrafts().find(row => row.id === state.item.id);
    if (current) environment.saveDraft({ ...current, clips: state.clips, captions: state.captions });
  }

  function openProject(id) {
    if (dialog?.open) dialog.close();
    environment.open(id);
  }

  function copyProject(id) {
    if (sample(id)) { environment.flash(lc().UNSUPPORTED); return; }
    const source = sample(id);
    if (!source) return;
    const draft = { id: crypto.randomUUID(), title: source.title, poster: source.poster, example: source.id };
    environment.saveDraft(draft);
    openProject(draft.id);
  }

  const snapshot = () => structuredClone({ clips: state.clips, captions: state.captions });
  function record(change) {
    if (state.item.demo || state.item.lc) return;
    state.past.push(snapshot());
    change();
    state.future = [];
    saveProject();
    refreshTimeline();
  }

  function restore(undo) {
    const from = undo ? state.past : state.future;
    const to = undo ? state.future : state.past;
    if (state.item.demo || !from.length) return;
    to.push(snapshot());
    Object.assign(state, from.pop());
    state.selected = "";
    saveProject();
    refreshTimeline();
  }

  function addShot(asset, position) {
    if (state.videoLocked) return;
    record(() => {
      const start = position ?? Math.max(0, ...state.clips.map(clip => clip.end));
      const clip = { id: crypto.randomUUID(), start, end: start + (asset ? 5 : 4), title: asset?.title || "新分镜", poster: asset?.poster || (asset?.kind === "image" ? asset.src : "") };
      state.clips.push(clip);
      state.selected = clip.id;
    });
  }

  function addText(title) {
    if (state.item.demo || state.locked) return;
    showDialog("编辑文本", `<form class="dr-form" data-dr-form="caption"><label>文本<input name="title" value="${escape(title)}" required></label>
      <div>${button("close", "取消", "", "dr-outline")}<button class="dr-accent" type="submit">添加</button></div></form>`, "small");
    dialog.querySelector("input").select();
  }

  function selectedClip() {
    for (const [list, locked] of [[state.clips, state.videoLocked], [state.captions, state.locked]]) {
      const index = list.findIndex(clip => clip.id === state.selected);
      if (index !== -1 && !locked) return { list, index, clip: list[index] };
    }
    return {};
  }

  function editClip(command) {
    if (state.item.demo) return;
    if (command === "gap") {
      record(() => {
        let end = 0;
        state.clips.sort((a,b) => a.start - b.start).forEach(clip => {
          const length = clip.end - clip.start;
          clip.start = end;
          clip.end = end += length;
        });
      });
      return;
    }
    const { list, index, clip } = selectedClip();
    if (!clip) return;
    if (command === "copy") {
      state.clipboard = { ...clip, isCaption: list === state.captions };
      return;
    }
    if (["split","trim-start","trim-end"].includes(command) && (state.time <= clip.start || state.time >= clip.end)) return;
    record(() => {
      switch (command) {
        case "trash": list.splice(index, 1); state.selected = ""; break;
        case "split": list.splice(index + 1, 0, { ...clip, id: crypto.randomUUID(), start: state.time }); clip.end = state.time; break;
        case "trim-start": clip.start = state.time; break;
        case "trim-end": clip.end = state.time; break;
        case "earlier": case "later": {
          const offset = command === "earlier" ? -1 / 60 : 1 / 60;
          if (clip.start + offset >= 0) { clip.start += offset; clip.end += offset; }
          break;
        }
      }
    });
  }

  function pasteClip(duplicate = false) {
    if (state.item.demo) return;
    const choice = selectedClip();
    const source = duplicate ? choice.clip && { ...choice.clip, isCaption: choice.list === state.captions } : state.clipboard;
    if (!source || (source.isCaption ? state.locked : state.videoLocked)) return;
    const start = duplicate ? source.end : state.time;
    record(() => {
      const entry = { ...source, id: crypto.randomUUID(), start, end: start + source.end - source.start };
      (source.isCaption ? state.captions : state.clips).push(entry);
      state.selected = entry.id;
    });
  }

  function capture() {
    const media = stage.querySelector(".dr-visual img, .dr-visual video");
    const width = media?.naturalWidth || media?.videoWidth;
    const height = media?.naturalHeight || media?.videoHeight;
    if (!width || !height) return;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(media, 0, 0);
    if (state.item.noDownload && !state.asset) return;
    try {
      const link = document.createElement("a");
      link.download = `${state.item.title}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch { environment.flash("当前素材无法截图"); }
  }

  function selectAsset(id) {
    stop();
    state.asset = state.asset === id ? "" : id;
    refreshPane();
    refreshTimeline();
  }

  const actions = {
    leave: () => { saveProject(); environment.back(); },
    fold: () => { state.panel = state.panel ? "" : state.lastPanel || "files"; refreshPane(); },
    panel: name => { state.panel = name; state.lastPanel = name; state.pane = ""; refreshPane(); },
    "file-tab": tab => { state.fileTab = tab; state.pane = ""; refreshPane(); },
    "text-tab": tab => { state.textTab = tab; refreshPane(); },
    "asset-filter": () => { state.pane = state.pane ? "" : "asset-filter"; refreshPane(); },
    "element-filter": () => { state.pane = state.pane ? "" : "element-filter"; refreshPane(); },
    "file-sort": value => { state.fileSort = value; state.pane = ""; refreshPane(); },
    "element-category": value => { state.elementFilter = value; state.pane = ""; refreshPane(); },
    asset: selectAsset,
    upload: () => stage.querySelector("[data-dr-file]").click(),
    keys: showShortcuts,
    preview: () => showDialog(state.item.title, `<div class="dr-demo-media">${previewMedia(state.item, true)}</div>`, "demo"),
    "episode-menu": () => { state.popup = state.popup ? "" : "episode-menu"; refreshHead(); },
    episode: value => { state.episode = value; state.popup = ""; refreshHead(); },
    "add-episode": () => showDialog("添加剧集", `<form class="dr-form" data-dr-form="episode"><label>剧集名称<input name="title" placeholder="Untitled" required></label><button class="dr-accent" type="submit">添加</button></form>`, "small"),
    "new-element": () => showDialog("新建元素", `<form class="dr-form" data-dr-form="element"><label>名称<input name="title" required></label><button class="dr-accent" type="submit">创建</button></form>`, "small"),
    "add-caption": addText,
    "add-shot": () => addShot(),
    split: () => editClip("split"),
    copy: () => editClip("copy"),
    trash: () => editClip("trash"),
    gap: () => editClip("gap"),
    undo: () => restore(true),
    redo: () => restore(false),
    speed: () => { state.popup = state.popup ? "" : "speed"; refreshTimeline(); },
    rate: value => {
      state.speed = Number(value); state.popup = "";
      const player = stage.querySelector("video");
      if (player) player.playbackRate = state.speed;
      refreshTimeline();
    },
    play: togglePlay,
    ratios: () => { state.popup = state.popup ? "" : "ratios"; refreshTimeline(); },
    ratio: value => { state.ratio = value; state.popup = ""; refreshPane(); refreshTimeline(); },
    fit: () => { state.scale = 1; refreshTimeline(); },
    focus: () => { state.focused = !state.focused; refreshTimeline(); },
    capture,
    clip: id => { if (!state.item.demo) { state.selected = id; refreshTimeline(); } },
    "close-asset": () => { state.asset = ""; state.pane = ""; refreshPane(); },
    "asset-more": () => { state.pane = state.pane === "asset-more" ? "" : "asset-more"; refreshPane(); },
    "asset-to-timeline": () => {
      const source = [...(state.item.assets || []), ...state.addedAssets].find(row => (row.id || row.title) === state.asset);
      if (source) addShot(source);
    },
    mute: () => {
      const player = stage.querySelector("video");
      state.muted = !state.muted;
      if (player) player.muted = state.muted;
      refreshTimeline();
    },
    "subtitle-eye": () => { state.hiddenTrack = !state.hiddenTrack; refreshTimeline(); },
    "subtitle-lock": () => { state.locked = !state.locked; refreshTimeline(); },
    "video-lock": () => { state.videoLocked = !state.videoLocked; refreshTimeline(); },
    "subtitle-delete": () => record(() => { state.captions = []; }),
    "video-delete": () => record(() => { state.clips = []; }),
    save: () => { saveProject(); environment.flash("已保存"); },
    "lc-version": value => switchVersion(Number(value)),
    export: () => lc().download(state.item.lcVideo, state.version),
    "lc-copy-link": async () => {
      state.popup = "";
      refreshHead();
      const link = `${location.origin}${location.pathname}#director/${state.item.id}/v${state.version}`;
      try { await navigator.clipboard.writeText(link); environment.flash("已复制链接"); }
      catch { environment.flash(`无法写入剪贴板，请手动复制：${link}`, 6000); }
    }
  };

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-dr]");
    if (exampleMenu && !event.target.closest(".dr-example-more")) closeExampleMenu();
    if (!trigger) {
      if (state?.popup && !event.target.closest(".dr-menu-anchor, .dr-dialog")) {
        const episode = state.popup === "episode-menu";
        state.popup = "";
        if (episode) refreshHead();
        else refreshTimeline();
      }
      return;
    }
    const { dr, value } = trigger.dataset;
    if (dr === "example-more") { menuExample(trigger); return; }
    if (dr === "close") { dialog?.close(); return; }
    if (dr === "demo") { closeExampleMenu(); showDemo(value); return; }
    if (dr === "open") { closeExampleMenu(); openProject(value); return; }
    if (dr === "duplicate-project") { closeExampleMenu(); copyProject(value); return; }
    if (state?.item.lc && lcBlocked.has(dr)) { environment.flash(lc().UNSUPPORTED); return; }
    if (state?.item.lc && dr === "add-episode") { followUpDialog(); return; }
    if (state?.item.lc && dr === "clip") { const clip = state.clips.find(row => row.id === value); if (clip) switchVersion(clip.n); return; }
    if (state && actions[dr]) actions[dr](value);
    if (dr === "preview") dialog.querySelector("video")?.play().catch(() => {});
  });

  document.addEventListener("input", event => {
    if (!state || !event.target.matches("[data-dr-scale]")) return;
    state.scale = Number(event.target.value);
    stage.querySelector(".dr-timeline-sheet").style.setProperty("--dr-scale", `${state.scale * 100}%`);
  });

  document.addEventListener("change", event => {
    if (!state) return;
    if (event.target.matches("[data-dr-scale]")) refreshTimeline();
    if (!event.target.matches("[data-dr-file]") || state.item.demo) return;
    if (state.item.lc) {
      const files = [...event.target.files];
      event.target.value = "";
      lc().uploadToLibrary(files, () => { if (state?.item.lc) { state.item.assets = lc().libraryAssets(); refreshPane(); } });
      return;
    }
    const items = [...event.target.files].filter(file => /^(image|video|audio)\//.test(file.type));
    for (const file of items) {
      state.addedAssets.push({ id: crypto.randomUUID(), title: file.name, kind: file.type.split("/")[0], src: URL.createObjectURL(file) });
    }
    event.target.value = "";
    refreshPane();
  });

  document.addEventListener("submit", event => {
    const name = event.target.dataset.drForm;
    if (!name || !state) return;
    event.preventDefault();
    const value = new FormData(event.target).get("title").trim();
    if (!value) return;
    if (name === "lc-follow") { if (state.item.lc) sendFollowUp(event.target, value); return; }
    if (name === "caption") {
      record(() => { state.captions.push({ id: crypto.randomUUID(), start: state.time, end: state.time + 3, title: value }); });
    } else if (name === "episode") {
      state.episode = `EP02 ${value}`;
      state.popup = "";
      refreshHead();
    } else {
      state.addedAssets.push({ id: crypto.randomUUID(), title: value, kind: "image" });
      state.panel = "files";
      refreshPane();
    }
    dialog.close();
  });

  function timeAt(event, target) {
    const bounds = target.getBoundingClientRect();
    return clamp((event.clientX - bounds.left) / bounds.width * duration(), 0, duration());
  }

  document.addEventListener("pointerdown", event => {
    if (!state || event.button !== 0) return;
    const target = event.target.closest("[data-dr-resize], [data-dr-ruler]");
    if (!target) return;
    const resize = target.hasAttribute("data-dr-resize");
    const y = event.clientY;
    const height = state.height;
    if (!resize) seek(timeAt(event, target));
    target.setPointerCapture(event.pointerId);
    function move(next) {
      if (resize) {
        state.height = clamp(height + y - next.clientY, 150, window.innerHeight * .65);
        stage.firstElementChild.style.setProperty("--dr-timeline-height", `${state.height}px`);
      } else seek(timeAt(next, target));
    }
    function end() {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("lostpointercapture", end);
    }
    target.addEventListener("pointermove", move);
    target.addEventListener("lostpointercapture", end);
  });

  document.addEventListener("dragstart", event => {
    const item = event.target.closest(".dr-asset");
    if (item && state && !state.item.demo) event.dataTransfer.setData("text/x-pollo-asset", item.dataset.value);
  });
  document.addEventListener("dragover", event => {
    if (state && event.target.closest("[data-dr-drop]") && !state.item.demo) event.preventDefault();
  });
  document.addEventListener("drop", event => {
    const target = event.target.closest("[data-dr-drop]");
    if (!target || !state || state.item.demo) return;
    const id = event.dataTransfer.getData("text/x-pollo-asset");
    const row = [...(state.item.assets || []), ...state.addedAssets].find(item => (item.id || item.title) === id);
    if (row) { event.preventDefault(); addShot(row, timeAt(event, target)); }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && exampleMenu) closeExampleMenu();
    if (!state || dialog?.open || event.target.closest("input,textarea,[contenteditable]")) return;
    const meta = event.metaKey || event.ctrlKey;
    const key = event.key.toLowerCase();
    let action;
    if (key === " " && !event.target.closest("button")) action = togglePlay;
    else if (key === "arrowleft" || key === "arrowright") {
      const backward = key === "arrowleft";
      action = event.shiftKey ? () => editClip(backward ? "earlier" : "later") : () => seek(state.time + (backward ? -1 : 1) / 60);
    } else if (meta && key === "z") action = () => restore(!event.shiftKey);
    else if (meta && key === "c") action = () => editClip("copy");
    else if (meta && (key === "d" || key === "v")) action = () => pasteClip(key === "d");
    else if (meta && key === "j") action = actions.focus;
    else if (meta && (key === "+" || key === "=" || key === "-")) action = () => { state.scale = clamp(state.scale + (key === "-" ? -.2 : .2), 1, 4); refreshTimeline(); };
    else if (meta && event.altKey && key === "g" && !state.item.demo) action = capture;
    else if (!meta && event.shiftKey && key === "z") action = actions.fit;
    else if (!meta && !state.item.demo) {
      const keys = { s:"split", q:"trim-start", w:"trim-end", g:"gap", delete:"trash", backspace:"trash" };
      if (keys[key]) action = () => editClip(keys[key]);
    }
    if (action) { event.preventDefault(); action(); }
  });

  return {
    connect(handlers) { environment = handlers; },
    requestVersion(n) { requestedVersion = n || 0; if (state?.item.lc && n && stage?.isConnected && n !== state.version) switchVersion(n); },
    lcVideo,
    cards,
    render: renderEditor,
    leave: leaveEditor
  };
})();
