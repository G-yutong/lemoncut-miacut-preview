/* Local-only project canvas. The application handles the surrounding login and home navigation. */
"use strict";
const roIcons = {
  back: '<path d="m15 18-6-6 6-6M9 12h11"/>',
  menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
  moon: '<path d="M20 15A8 8 0 1 1 9 4a7 7 0 0 0 11 11Z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  spark: '<path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7ZM20 4v4M18 6h4"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a1.5 1.5 0 0 0 1-2.6l-.4-.4a1 1 0 0 1 .7-1.7H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3Z"/><path d="M7.5 10h.1m3-3h.1m3.7 0h.1m3 3h.1"/>',
  send: '<path d="M12 19V5m-5 5 5-5 5 5"/>',
  sync: '<path d="M20 7V3m0 4h-4M4 17v4m0-4h4M5 9a7.5 7.5 0 0 1 13-3l2 1M19 15a7.5 7.5 0 0 1-13 3l-2-1"/>',
  cloud: '<path d="M7 18a5.5 5.5 0 1 1 .2-11A6.1 6.1 0 0 1 19 11a3.8 3.8 0 0 1 .7 7.5M10 16l2.2 2.3 4.1-4.5"/>',
  export: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10H3z"/><path d="M12 16v-5m-3 2.5 3-3 3 3"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  select: '<path d="m5 3 14 10-7 1-3 6-4-17Z"/>',
  pan: '<path d="M8 14V7a1.5 1.5 0 0 1 3 0v4-6a1.5 1.5 0 0 1 3 0v6-4a1.5 1.5 0 0 1 3 0v5-2a1.5 1.5 0 0 1 3 0v4a8 8 0 0 1-8 8h-1c-2.5 0-4-2-5-4l-2-3a1.6 1.6 0 0 1 2-2Z"/>',
  arrange: '<path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/>',
  fit: '<path d="M3 9V3h6m12 6V3h-6M3 15v6h6m12-6v6h-6"/>',
  zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  text: '<path d="M4 5h16M12 5v14m-4 0h8"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m4 17 5-5 3 3 3-4 5 6M8 8h.1"/>',
  video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3V9Z"/>',
  audio: '<path d="M3 12h2m2-4v8m4-12v16m4-14v12m4-8v4m2-2h1"/>',
  assets: '<path d="m12 2 9 5-9 5-9-5 9-5Zm9 10-9 5-9-5m0 5 9 5 9-5"/>',
  person: '<circle cx="12" cy="8" r="3"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  cube: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9v9m-8-13.5 8 4.5 8-4.5"/>',
  tray: '<path d="M3 13 6 5h12l3 8v6H3zM3 13h5l2 3h4l2-3h5"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  minus: '<path d="M5 12h14"/>',
  chevron: '<path d="m10 6 6 6-6 6"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  align: '<path d="M4 6h16M4 12h11M4 18h14"/>',
  bullet: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.1M4 12h.1M4 18h.1"/>',
  number: '<path d="M9 6h11M9 12h11M9 18h11M4 5h1v3M3 11h2v1l-2 2h2M3 17h2v3H3"/>',
  quote: '<path d="M9 6H4v7h3c0 2-1 4-3 5m14-12h-5v7h3c0 2-1 4-3 5"/>',
  pencil: '<path d="m4 16-1 5 5-1L20 8l-4-4L4 16Zm10-10 4 4"/>',
  upload: '<path d="M12 16V3M8 7l4-4 4 4M4 15v6h16v-6"/>',
  chatAdd: '<path d="M20 11a8 8 0 0 1-12 7L4 20l1-5a8 8 0 1 1 15-4Zm-11 0h6m-3-3v6"/>',
  paste: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 4h6v4H9zm0 9h6m-6 4h4"/>',
  replace: '<path d="M4 9h15m-4-4 4 4-4 4M20 15H5m4 4-4-4 4-4"/>',
  crop: '<path d="M6 3v13a2 2 0 0 0 2 2h13M3 6h13a2 2 0 0 1 2 2v13m3-18L9 15"/>',
  keyboard: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 10h.1m3 0h.1m3 0h.1m3 0h.1m3 0h.1m-10 4h8"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3m3 0-1 13H7L6 7m4 4v5m4-5v5"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  brush: '<path d="M9 17c-.3 2.7-2 3.5-5 3.5.8-.8 1-1.4 1-2.4 0-1.7 1.4-3.1 3-3.1.5 0 1 .1 1.4.4L20 4l-1-1L7.5 14.8"/>',
  undo: '<path d="M4 10h11a5 5 0 1 1 0 10h-3M4 10l5-5m-5 5 5 5"/>',
  redo: '<path d="M20 10H9a5 5 0 1 0 0 10h3m8-10-5-5m5 5-5 5"/>',
  eraser: '<path d="m15 4 5 5a2 2 0 0 1 0 3l-6 6H9l-5-5a2 2 0 0 1 0-3l6-6a3.6 3.6 0 0 1 5 0ZM7 8l9 9M13 18h8"/>',
  plane: '<path d="m21 3-6.5 18-3.5-8-8-3.5L21 3ZM11 13l5-5"/>',
};
function roSvg(icon, size = 20) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${roIcons[icon] || ""}</svg>`;
}

function mountRenoiseCanvas(container, state, ui) {
  const {local, openOverlay, closeOverlay, fileInput, go, rerender, saveProject, stateChanged} = ui;
  const frame = state.canvasSession ||= {nodes: [], x: 0, y: 0, zoom: 1, width: 380, collapsed: false, tool: "select", messages: []};
  frame.links ||= [];
  const exportItems = frame.exportItems ||= new Set();
  const words = {
    back: local("Back", "返回"), palette: local("Styles", "画风"), spark: local("Skills", "技能"),
    hint: local("Double-click or right-click the canvas to create a node", "双击或右键画布创建节点"),
    text: local("Text", "文本"), image: local("Image", "图片"), video: local("Video", "视频"),
    audio: local("Audio", "音频"), assets: local("Add from asset library", "从素材库添加"),
  };
  const possible = ["text","image","video","audio","spark","assets"];
  const view = document.createElement("main");
  view.className = "rc-workbench";
  view.style.setProperty("--rc-talk", `${frame.width}px`);
  view.dataset.collapsed = String(frame.collapsed);
  const ic = (action, icon, label, extra = "", size = 20) =>
    `<button type="button" class="rc-icon ${extra}" data-canvas-action="${action}" aria-label="${label}" title="${label}">${roSvg(icon,size)}</button>`;
  view.innerHTML = `
    <aside class="rc-rail" aria-label="${local("Workbench navigation", "工作台导航")}">
      ${ic("back","back",words.back,"rc-back",20)}
      <div class="rc-rail-footer">
        ${ic("theme","moon",local("Appearance","切换主题"))}
        <button type="button" class="rc-avatar" data-canvas-action="account" aria-label="${local("Account","账号")}">R<span class="rc-avatar-discount">55% OFF</span></button>
      </div>
    </aside>
    <section class="rc-chat" aria-label="${local("Conversation","对话")}">
      <div class="rc-chat-head"><h2>Agent</h2>${ic("chat-menu","menu",local("Chat","聊天"))}</div>
      <div class="rc-transcript" aria-live="polite"></div>
      <form class="rc-composer">
        <div class="rc-composer-chips"></div>
        <textarea aria-label="${local("Project prompt","项目提示词")}" placeholder="${local("Describe what you want to create...", "描述你想生成的内容...")}"></textarea>
        <div class="rc-composer-actions">
          ${ic("attachment","plus",local("Add reference","添加参考内容"),"",17)}
          <button type="button" class="rc-pill" data-canvas-action="skills">${roSvg("spark",15)}<span>${words.spark}</span></button>
          <button type="button" class="rc-pill" data-canvas-action="styles">${roSvg("palette",15)}<span>${words.palette}</span></button>
          <button type="button" class="rc-confirm" data-canvas-action="confirm"></button>
          ${ic("send","send",local("Send","发送"),"rc-send",16)}
        </div>
      </form>
    </section>
    <div tabindex="0" role="separator" aria-orientation="vertical" aria-label="${local("Drag to resize conversation", "拖动调整对话宽度")}" class="rc-splitter"></div>
    <button type="button" class="rc-collapse" data-canvas-action="collapse"></button>
    <section class="rc-stage" aria-label="${local("Canvas", "画布")}" tabindex="0" data-tool="select">
      <div class="rc-hint">${roSvg("select",17)}<span>${words.hint}</span></div><div class="rc-node-layer"></div>
      <div class="rc-canvas-actions">
        ${ic("sync","cloud",local("View sync details: Synced","查看同步详情：已同步"))}
        <button type="button" class="rc-export" data-canvas-action="export">${roSvg("export",17)}${local("Export","导出")}</button>
      </div>
      <div class="rc-toolbar" role="toolbar" aria-label="${local("Canvas tools","画布工具")}">
        ${ic("nodes","plus",local("Create node","创建节点"))}
        ${ic("select","select",local("Select (V)","选择 (V)"))}
        ${ic("pan","pan",local("Pan (hold Space)","Pan（按住 Space）"))}
        ${ic("arrange","arrange",local("Auto arrange","智能整理"))}
        ${ic("fit","fit",local("Fit to screen","适应屏幕"))}
        ${ic("zoom","zoom",local("Zoom. Hold Cmd and scroll to adjust","缩放. 按住 Cmd + 滚轮快速调整"))}
      </div>
    </section>`;
  container.replaceChildren(view);
  const stage = view.querySelector(".rc-stage");
  const layer = view.querySelector(".rc-node-layer");
  const hint = view.querySelector(".rc-hint");
  const prompt = view.querySelector("textarea");
  const transcript = view.querySelector(".rc-transcript");
  const split = view.querySelector(".rc-splitter");
  const collapse = view.querySelector(".rc-collapse");
  const confirmation = view.querySelector(".rc-confirm");
  const sendButton = view.querySelector('[data-canvas-action="send"]');
  const attached = view.querySelector(".rc-composer-chips");
  let subMenu = null;
  let selected = frame.selected;
  const selectedIds = new Set(frame.selectedIds || (selected ? [selected.id] : []));
  const history = frame.history ||= { undo: [], redo: [] };
  let drag = null;
  let spaceHeld = false;
  const sourceInput = document.createElement("input");
  sourceInput.type = "file";
  sourceInput.hidden = true;
  view.append(sourceInput);
  let chooseFile = null;
  let cropDraft = null;
  prompt.value = state.prompt;

  function snapshotNodes() {
    return {nodes: frame.nodes.map(node => ({...node})), links: frame.links.map(link => ({...link}))};
  }

  function remember() {
    history.undo.push(snapshotNodes());
    if (history.undo.length > 40) history.undo.shift();
    history.redo.length = 0;
  }

  function restoreHistory(direction) {
    const chosen = history[direction];
    const next = chosen.pop();
    if (!next) return;
    history[direction === "undo" ? "redo" : "undo"].push(snapshotNodes());
    frame.nodes = next.nodes || next;
    frame.links = next.links || [];
    selected = frame.selected = null;
    selectedIds.clear();
    setSelection();
    renderNodes();
  }

  function setSelection() {
    frame.selectedIds = [...selectedIds];
    for (const card of layer.querySelectorAll(".rc-node")) {
      card.dataset.selected = String(selectedIds.has(card.dataset.nodeId));
    }
    renderLinks();
  }

  function updateFrame() {
    const tool = spaceHeld ? "pan" : frame.tool;
    stage.dataset.tool = tool;
    for (const name of ["select", "pan"]) {
      view.querySelector(`[data-canvas-action="${name}"]`).setAttribute("aria-pressed", String(name === tool));
    }
    layer.style.transform = `translate(${frame.x}px,${frame.y}px) scale(${frame.zoom})`;
    layer.style.setProperty("--rc-inverse", 1 / frame.zoom);
  }

  function updateTranscript() {
    transcript.replaceChildren(...frame.messages.map(message => {
      const custom = ui.messageElement?.(message, frame);
      if (custom) return custom;
      const bubble = document.createElement("p");
      bubble.className = "rc-message";
      bubble.dataset.role = message.role;
      bubble.textContent = message.text;
      return bubble;
    }));
    transcript.scrollTop = transcript.scrollHeight;
  }

  function updateComposer() {
    confirmation.textContent = state.confirmation === "Always ask" ? local("Always ask","每次确认") : local("Auto","自动");
    confirmation.setAttribute("aria-label", local("Confirm mode","确认模式"));
    sendButton.disabled = !prompt.value.trim();
    attached.replaceChildren();
    const addChip = (name, remove, thumb) => {
      const chip = document.createElement("span");
      chip.className = thumb ? "replica-attachment" : "replica-selection";
      if (thumb) {
        const image = new Image();
        image.alt = "";
        image.src = thumb;
        chip.append(image);
      }
      const label = document.createElement("span");
      label.textContent = name;
      const close = document.createElement("button");
      close.type = "button";
      close.textContent = "×";
      close.setAttribute("aria-label", local("Remove","移除"));
      close.addEventListener("click", event => {
        event.stopPropagation();
        remove();
        updateComposer();
      });
      chip.append(label, close);
      attached.append(chip);
      return name;
    };
    for (const name of ["skill","style"]) {
      if (state.selected[name]) addChip(state.selected[name], () => { delete state.selected[name]; });
    }
    for (const extra of ui.extraChips?.() || []) addChip(extra.name, extra.remove);
    for (const [index, file] of state.attachments.entries()) {
      addChip(file.name, () => {
        const [removed] = state.attachments.splice(index, 1);
        if (!removed.borrowed) URL.revokeObjectURL(removed.url);
      }, file.kind.startsWith("image/") ? file.url : "");
    }
  }

  function collapseConversation(next = !frame.collapsed) {
    frame.collapsed = next;
    view.dataset.collapsed = String(next);
    const label = next ? local("Expand conversation","展开对话") : local("Collapse conversation","收起对话");
    collapse.title = label;
    collapse.setAttribute("aria-label", label);
    collapse.setAttribute("aria-expanded", String(!next));
    collapse.textContent = next ? "›" : "‹";
  }

  function dismissMenu() {
    if (subMenu?.hasAttribute("data-zoom-pane")) view.querySelector('[data-canvas-action="zoom"]').setAttribute("aria-expanded","false");
    if (subMenu?.hasAttribute("data-sync-pane")) view.querySelector('[data-canvas-action="sync"]').setAttribute("aria-expanded","false");
    if (subMenu?.dataset.openControl) stage.querySelector(`[data-selected="true"] [data-canvas-action="${subMenu.dataset.openControl}"]`)?.setAttribute("aria-expanded","false");
    subMenu?.remove();
    stage.querySelector(".rc-connection-guide")?.remove();
    subMenu = null;
  }

  function paneTitle(title, action) {
    const header = document.createElement("header");
    header.className = "rc-pane-heading";
    const label = document.createElement("h2");
    label.textContent = title;
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.dataset.canvasAction = action;
    close.setAttribute("aria-label", action === "close-export" ? local("Close export","关闭导出") : local("Close","关闭"));
    header.append(label, close);
    return header;
  }

  function queuedMedia() {
    return frame.nodes.filter(node => node.asset && exportItems.has(node.id));
  }

  function exportFilename(node) {
    const extension = node.asset.name.split(".").at(-1).toLowerCase();
    return `${node.type}-${node.id.slice(0,8)}.${/^[a-z0-9]{1,8}$/.test(extension) ? extension : "png"}`;
  }

  function downloadAsset(node) {
    const link = document.createElement("a");
    link.href = node.asset.downloadUrl || node.asset.url;
    link.download = exportFilename(node);
    link.click();
  }

  function setExport(open) {
    frame.exportOpen = open;
    stage.querySelector(".rc-export-panel")?.remove();
    view.querySelector('[data-canvas-action="export"]').setAttribute("aria-expanded", String(open));
    if (!open) return;
    const media = queuedMedia();
    const drawer = document.createElement("section");
    drawer.className = "rc-export-panel";
    drawer.setAttribute("aria-label", local("Export","导出"));
    const header = paneTitle(local("Export","导出"),"close-export");
    const count = document.createElement("span");
    count.className = "rc-export-count";
    count.textContent = String(media.length);
    header.querySelector("h2").insertAdjacentHTML("afterbegin",roSvg("export",18));
    header.querySelector("h2").append(count);
    const content = document.createElement("div");
    content.className = "rc-export-body";
    if (!media.length) {
      content.innerHTML = roSvg("export",36);
      const note = document.createElement("p");
      note.textContent = local("No export assets yet. Select “Add to export” in a media node’s toolbar.", "暂无导出素材。 在媒体节点工具栏点击「添加到导出」。");
      content.append(note);
    } else {
      content.dataset.hasMedia = "true";
      for (const node of media) {
        const row = document.createElement("div");
        row.className = "rc-export-item";
        const thumbnail = document.createElement("div");
        thumbnail.className = "rc-export-thumbnail";
        if (node.type === "image") {
          const image = new Image();
          image.alt = "";
          image.src = node.asset.url;
          thumbnail.append(image);
        } else thumbnail.innerHTML = roSvg(node.type,20);
        const details = document.createElement("div");
        details.className = "rc-export-details";
        const name = document.createElement("p");
        name.textContent = name.title = exportFilename(node);
        const status = document.createElement("p");
        const ready = document.createElement("span");
        ready.textContent = local("Ready","已就绪");
        const bytes = node.asset.bytes;
        status.append(ready, bytes ? ` · ${(bytes / 1024).toFixed(1)} KB` : "");
        details.append(name,status);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.dataset.canvasAction = "remove-export";
        remove.dataset.nodeId = node.id;
        remove.innerHTML = roSvg("trash",14);
        remove.title = local("Remove from export","从导出中移除");
        remove.setAttribute("aria-label",remove.title);
        row.append(thumbnail,details,remove);
        content.append(row);
      }
    }
    const footer = document.createElement("footer");
    const download = document.createElement("button");
    download.type = "button";
    download.dataset.canvasAction = "download-all";
    download.disabled = !media.length;
    download.innerHTML = roSvg("download",18);
    download.append(local("Download all","全部下载"));
    footer.append(download);
    drawer.append(header, content, footer);
    stage.append(drawer);
  }

  function setChatPane(open) {
    frame.chatOpen = open;
    view.querySelector(".rc-chat-pane")?.remove();
    if (!open) return;
    const pane = document.createElement("section");
    pane.className = "rc-chat-pane";
    pane.setAttribute("aria-label",local("Chat","聊天"));
    pane.append(paneTitle(local("Chat","聊天"),"close-chat"));
    ui.chatPane?.(pane, frame);
    view.querySelector(".rc-chat").append(pane);
  }

  function syncDetails(button) {
    if (subMenu?.hasAttribute("data-sync-pane")) { dismissMenu(); return; }
    dismissMenu();
    const status = document.createElement("div");
    status.className = "rc-sync-detail";
    status.dataset.syncPane = "true";
    status.setAttribute("aria-label",local("Sync status","同步状态"));
    const heading = document.createElement("strong");
    heading.textContent = local("Synced","已同步");
    const caption = document.createElement("p");
    caption.textContent = local("All changes have been saved to the cloud.", "所有修改均已保存到云端。");
    status.append(heading, caption);
    stage.append(status);
    subMenu = status;
    button.setAttribute("aria-expanded","true");
  }

  function zoomMenu(button) {
    if (subMenu?.hasAttribute("data-zoom-pane")) { dismissMenu(); return; }
    dismissMenu();
    const panel = document.createElement("div");
    panel.className = "rc-popover rc-zoom-pane";
    panel.dataset.zoomPane = "";
    const heading = document.createElement("label");
    const range = document.createElement("input");
    range.type = "range";
    range.min = ".2";
    range.max = "3";
    range.step = ".01";
    range.value = frame.zoom;
    range.id = "rc-scale-range";
    range.setAttribute("aria-label",local("Zoom","缩放"));
    heading.htmlFor = range.id;
    const amount = document.createElement("output");
    amount.textContent = `${Math.round(frame.zoom * 100)}%`;
    heading.append(local("Zoom","缩放"), amount);
    range.addEventListener("input", () => {
      zoomTo(Number(range.value));
      amount.textContent = `${Math.round(frame.zoom * 100)}%`;
      range.setAttribute("aria-valuetext",amount.textContent);
    });
    range.setAttribute("aria-valuetext",amount.textContent);
    panel.append(heading, range);
    stage.append(panel);
    subMenu = panel;
    range.focus();
    button.setAttribute("aria-expanded","true");
  }

  function menu(items, {x,y}, heading = "", variant = "") {
    dismissMenu();
    const el = document.createElement("div");
    el.className = "rc-popover";
    if (variant) el.dataset.menuVariant = variant;
    el.setAttribute("role","menu");
    if (heading) {
      const title = document.createElement("h3");
      title.textContent = heading;
      el.append(title);
    }
    for (const item of items) {
      if (item.divider) {
        const rule = document.createElement("div");
        rule.className = "rc-popover-divider";
        rule.setAttribute("role","separator");
        el.append(rule);
      }
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role","menuitem");
      if (item.icon) button.innerHTML = roSvg(item.icon,16);
      button.append(document.createTextNode(item.label));
      if (item.submenu) {
        button.setAttribute("aria-haspopup","menu");
        button.insertAdjacentHTML("beforeend",roSvg("chevron",14));
        button.lastElementChild.classList.add("rc-popover-chevron");
      }
      if (item.shortcut) {
        const shortcut = document.createElement("kbd");
        shortcut.textContent = item.shortcut;
        button.append(shortcut);
      }
      button.addEventListener("click", event => {
        event.stopPropagation();
        if (!item.submenu) dismissMenu();
        item.select(button);
      });
      el.append(button);
    }
    view.append(el);
    const bounds = el.getBoundingClientRect();
    el.style.left = `${Math.min(innerWidth - bounds.width - 8,Math.max(8,variant === "connector" ? x - bounds.width - 16 : x))}px`;
    el.style.top = `${Math.max(8, (y + bounds.height > innerHeight - 8 ? y - bounds.height : y))}px`;
    subMenu = el;
  }

  function nodeDimensions(node) {
    if (node.type === "image") return [992, node.height || (node.asset ? 550 : 1764)];
    return [992, 550];
  }

  function renderLinks() {
    const svg = layer.querySelector(".rc-links");
    if (!svg) return;
    const entries = new Map(frame.nodes.map(node => [node.id,node]));
    const drawings = [];
    for (const link of frame.links) {
      const from = entries.get(link.from);
      const to = entries.get(link.to);
      if (!from || !to) continue;
      const [fromWidth,fromHeight] = nodeDimensions(from);
      const [,toHeight] = nodeDimensions(to);
      const x1 = from.x + fromWidth + 40;
      const y1 = from.y + fromHeight / 2;
      const x2 = to.x - 40;
      const y2 = to.y + toHeight / 2;
      const bend = Math.max(50, Math.abs(x2-x1) * .52);
      const active = selectedIds.has(from.id) || selectedIds.has(to.id);
      drawings.push(`<g class="${active ? "rc-link-active" : ""}"><path d="M${x1} ${y1} C${x1+bend} ${y1},${x2-bend} ${y2},${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="16"/><circle cx="${x2}" cy="${y2}" r="16"/></g>`);
    }
    svg.innerHTML = drawings.join("");
  }

  function filePicker(accept, onChange) {
    sourceInput.accept = accept;
    sourceInput.value = "";
    chooseFile = onChange;
    sourceInput.click();
  }

  sourceInput.addEventListener("change", () => {
    const file = sourceInput.files[0];
    if (file) chooseFile?.(file);
    chooseFile = null;
  });

  function attachNodeFile(node, file) {
    if (!file.type.startsWith(`${node.type}/`)) return;
    remember();
    const asset = {name:file.name, kind:file.type, url:URL.createObjectURL(file), bytes:file.size};
    node.asset = asset;
    node.promptOpen = false;
    renderNodes();
    if (node.type === "image") {
      const preview = new Image();
      preview.onload = () => {
        if (node.asset !== asset || !frame.nodes.includes(node)) return;
        asset.width = preview.naturalWidth;
        asset.height = preview.naturalHeight;
        node.height = Math.max(160, 992 * asset.height / asset.width);
        renderNodes();
        fitNodes();
        if (frame.exportOpen) setExport(true);
      };
      preview.src = asset.url;
    }
  }

  function previewImage(node) {
    if (cropDraft) return;
    const dialog = document.createElement("dialog");
    dialog.className = "rc-image-preview";
    dialog.setAttribute("aria-label",local("Image preview","图片预览"));
    dialog.innerHTML = `<button type="button" class="rc-icon" aria-label="${local("Close","关闭")}">${roSvg("close",22)}</button>`;
    const preview = new Image();
    preview.alt = "";
    preview.src = node.asset.url;
    dialog.append(preview);
    dialog.querySelector("button").addEventListener("click",()=>dialog.close());
    dialog.addEventListener("keydown",event=>event.stopPropagation());
    dialog.addEventListener("close",()=>dialog.remove());
    view.append(dialog);
    dialog.showModal();
  }

  function imageEditor(node, mode, title) {
    const dialog = document.createElement("dialog");
    dialog.className = "rc-image-preview rc-media-editor";
    dialog.dataset.mode = mode;
    dialog.setAttribute("aria-labelledby","rc-media-editor-title");
    dialog.innerHTML = `
      <header class="rc-media-editor-header">
        <button type="button" class="rc-icon" aria-label="${local("Close","关闭")}">${roSvg("close",22)}</button>
        <h2 id="rc-media-editor-title"></h2>
      </header>
      <div class="rc-media-editor-stage"></div>
      <footer class="rc-media-editor-footer"></footer>`;
    const close = dialog.querySelector("button");
    close.addEventListener("click",()=>dialog.close());
    dialog.querySelector("h2").textContent = title;
    const stage = dialog.querySelector(".rc-media-editor-stage");
    const footer = dialog.querySelector(".rc-media-editor-footer");
    const picture = document.createElement("div");
    picture.className = "rc-media-editor-picture";
    const media = new Image();
    media.alt = mode === "upscale" ? title : "";
    media.draggable = false;
    media.src = node.asset.url;
    const syncRatio = () => {
      const ratio = media.naturalWidth / media.naturalHeight;
      if (Number.isFinite(ratio)) dialog.style.setProperty("--edit-image-ratio",ratio);
      if (media.naturalWidth) dialog.style.setProperty("--edit-image-width",`${media.naturalWidth}px`);
    };
    media.addEventListener("load",syncRatio);
    if (media.complete) syncRatio();
    picture.append(media);
    stage.append(picture);
    if (mode === "outpaint") setupImageExpand(picture,footer);
    else if (mode === "upscale") setupImageUpscale(stage);
    else setupMaskBrush(picture,footer,mode === "erase");
    dialog.addEventListener("keydown",event=>event.stopPropagation());
    dialog.addEventListener("close",()=>{
      dialog.remove();
      view.querySelector('[data-selected="true"] [data-canvas-action="node-edit"]')?.focus({preventScroll:true});
    });
    view.append(dialog);
    dialog.showModal();
  }

  function setupMaskBrush(picture, footer, erasing) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.classList.add("rc-media-mask");
    svg.setAttribute("viewBox","0 0 1000 1000");
    svg.setAttribute("preserveAspectRatio","none");
    svg.setAttribute("aria-hidden","true");
    picture.append(svg);
    footer.innerHTML = `
      <div class="rc-media-editor-pill rc-media-brush-size">
        ${roSvg("brush",23)}<input type="range" min="4" max="80" value="26" aria-label="${local("Brush size","笔刷大小")}">
      </div>
      <div class="rc-media-editor-pill rc-media-brush-ops">
        <button type="button" data-mask="undo" aria-label="${local("Undo","撤销")}" disabled>${roSvg("undo",21)}</button>
        <button type="button" data-mask="redo" aria-label="${local("Redo","重做")}" disabled>${roSvg("redo",21)}</button>
        <span class="rc-media-editor-divider"></span>
        <button type="button" data-mask="clear" disabled>${local("Clear","清空")}</button>
      </div>
      ${erasing ? `<button type="button" class="rc-media-editor-primary" data-mask="erase" disabled>${roSvg("eraser",20)}${local("Start erasing","开始擦除")}</button>` : ""}`;
    const size = footer.querySelector("input");
    const undo = footer.querySelector('[data-mask="undo"]');
    const redo = footer.querySelector('[data-mask="redo"]');
    const clear = footer.querySelector('[data-mask="clear"]');
    const erase = footer.querySelector('[data-mask="erase"]');
    let history = [[]];
    let pending = [];
    let active = null;
    const update = () => {
      const current = history.at(-1);
      svg.replaceChildren(...current.map(stroke=>stroke.path));
      undo.disabled = history.length < 2;
      redo.disabled = !pending.length;
      clear.disabled = !current.length;
      if (erase) erase.disabled = !current.length;
      size.style.setProperty("--range-progress",`${100*(Number(size.value)-Number(size.min))/(Number(size.max)-Number(size.min))}%`);
    };
    const point = event => {
      const {left,top,width,height}=svg.getBoundingClientRect();
      return [(event.clientX-left)*1000/width,(event.clientY-top)*1000/height];
    };
    svg.addEventListener("pointerdown",event=>{
      if (event.button !== 0) return;
      const path = document.createElementNS(svg.namespaceURI,"path");
      path.setAttribute("stroke-width",size.value);
      const [x,y] = point(event);
      const commands = [`M${x} ${y}l0.01 0`];
      path.setAttribute("d",commands[0]);
      active = {path,commands};
      history.push([...history.at(-1),active]);
      pending = [];
      svg.setPointerCapture(event.pointerId);
      update();
    });
    svg.addEventListener("pointermove",event=>{
      if (!active) return;
      const [x,y] = point(event);
      active.commands.push(`L${x} ${y}`);
      active.path.setAttribute("d",active.commands.join(""));
    });
    for (const eventName of ["pointerup","pointercancel"]) svg.addEventListener(eventName,()=>{active=null;});
    size.addEventListener("input",update);
    footer.addEventListener("click",event=>{
      const button = event.target.closest("[data-mask]");
      if (!button || button.disabled) return;
      const action = button.dataset.mask;
      if (action === "undo") pending.push(history.pop());
      else if (action === "redo") history.push(pending.pop());
      else if (action === "clear") { history.push([]); pending = []; }
      else if (action === "erase") { history = [[]]; pending = []; }
      update();
    });
    update();
  }

  function setupImageUpscale(stage) {
    const options = document.createElement("aside");
    options.className = "rc-media-upscale-options";
    options.innerHTML = `
      <div class="rc-media-upscale-card">
        <h3>${local("Resolution","分辨率")}</h3>
        <div class="rc-media-upscale-resolutions" role="group" aria-label="${local("Target resolution","目标分辨率")}">
          ${["1080P","2K","4K"].map(value=>`<button type="button" aria-pressed="${value==="4K"}">${value}</button>`).join("")}
        </div>
      </div>
      <button type="button" class="rc-media-upscale-start" aria-label="${local("Get more credits","获取更多积分")}">${roSvg("plane",22)}<strong>${local("Start upscaling","开始超分")}</strong><span>1/0 ⓒ</span></button>`;
    const buttons = [...options.querySelectorAll("[aria-pressed]")];
    options.addEventListener("click", event=>{
      const selected = event.target.closest("[aria-pressed]");
      if (selected) buttons.forEach(button=>button.setAttribute("aria-pressed",String(button===selected)));
    });
    stage.append(options);
  }

  function setupImageExpand(picture,footer) {
    const ratios = ["1:1","3:2","2:3","3:4","4:3","16:9","9:16","21:9"];
    let factor = 1;
    let ratio = "";
    let resolution = "1K";
    picture.classList.add("rc-media-expand-frame");
    const frame = document.createElement("div");
    frame.className = "rc-media-expand-drag";
    frame.innerHTML = ["nw","ne","sw","se","top","right","bottom","left"].map(direction=>
      `<span class="rc-media-expand-handle" data-expand-direction="${direction}" aria-hidden="true"></span>`).join("");
    picture.append(frame);
    footer.innerHTML = `
      <div class="rc-media-expand-anchor">
        <div class="rc-media-editor-pill rc-media-expand-reset">
          <button type="button" data-expand="reset">${roSvg("replace",18)}${local("Reset to original size","还原原始尺寸")}</button>
          <span class="rc-media-editor-divider"></span>
          <button type="button" data-expand="presets" aria-label="${local("Expansion factor","扩展倍数")}" aria-expanded="false">${roSvg("down",15)}</button>
        </div>
        <div class="rc-media-expand-menu" data-expand-menu="presets" hidden>
          <h3>${local("Expansion factor","扩展倍数")}</h3>
          <div>${[1,1.5,2,3].map(scale=>`<button type="button" data-expand-factor="${scale}" aria-pressed="${scale===1}">${scale===1 ? local("Original","原始") : `${scale}×`}</button>`).join("")}</div>
        </div>
      </div>
      <div class="rc-media-expand-anchor">
        <button type="button" class="rc-media-editor-pill rc-media-expand-config" data-expand="settings" aria-expanded="false">${roSvg("image",17)}<span></span></button>
        <div class="rc-media-expand-menu" data-expand-menu="settings" hidden>
          <h3>${local("Select aspect ratio","选择比例")}</h3>
          <div>${ratios.map(value=>`<button type="button" data-expand-ratio="${value}" aria-pressed="false">${value}</button>`).join("")}</div>
          <h3>${local("Select resolution","选择分辨率")}</h3>
          <div>${["1K","2K","4K"].map(value=>`<button type="button" data-expand-resolution="${value}" aria-pressed="${value==='1K'}">${value}</button>`).join("")}</div>
        </div>
      </div>
      <div class="rc-media-expand-prompt">
        <input aria-label="${local("Describe what to add (optional)","描述要补充的内容（可选）")}" placeholder="${local("Describe what to add (optional)","描述要补充的内容（可选）")}">
        <button type="button" aria-label="${local("Get more credits","获取更多积分")}" disabled>${roSvg("plane",21)} <span>8/0 ⓒ</span></button>
      </div>`;
    const menus = [...footer.querySelectorAll("[data-expand-menu]")];
    const settings = footer.querySelector('[data-expand="settings"] span');
    const update = () => {
      const [w,h] = ratio.split(":").map(Number);
      const media = picture.querySelector("img");
      const originalRatio = media.naturalWidth / media.naturalHeight || 16/9;
      const aspect = ratio ? w/h : originalRatio;
      picture.style.setProperty("--expand-ratio",aspect);
      picture.style.setProperty("--expand-image-size",`${100*Math.min(1, aspect/originalRatio)/factor}%`);
      settings.textContent = `${ratio || local("Original ratio","原比例")} · ${resolution}`;
      for (const selected of footer.querySelectorAll("[aria-pressed]")) {
        const {expandFactor,expandRatio,expandResolution} = selected.dataset;
        selected.setAttribute("aria-pressed",String(Number(expandFactor)===factor || expandRatio===ratio || expandResolution===resolution));
      }
    };
    const toggle = menuName => {
      for (const menu of menus) {
        menu.hidden = menu.dataset.expandMenu !== menuName || !menu.hidden;
        footer.querySelector(`[data-expand="${menu.dataset.expandMenu}"]`).setAttribute("aria-expanded",String(!menu.hidden));
      }
    };
    footer.addEventListener("click",event=>{
      const {expand,expandFactor,expandRatio,expandResolution}=event.target.closest("button")?.dataset || {};
      if (expand==="reset") { factor=1; ratio=""; toggle(""); }
      else if (expand==="presets" || expand==="settings") toggle(expand);
      else if (expandFactor) { factor=Number(expandFactor); toggle(""); }
      else if (expandRatio) ratio=expandRatio;
      else if (expandResolution) resolution=expandResolution;
      update();
    });
    let resizing = null;
    frame.addEventListener("pointerdown",event=>{
      const direction = event.target.dataset.expandDirection;
      if (!direction || event.button!==0) return;
      const horizontal = direction === "right" || direction === "left" || direction.length===2;
      const sign = direction === "left" || direction === "top" || direction.endsWith("w") ? -1 : 1;
      resizing = {factor, origin:horizontal ? event.clientX : event.clientY, size:horizontal ? picture.clientWidth : picture.clientHeight,horizontal,sign};
      frame.setPointerCapture(event.pointerId);
    });
    frame.addEventListener("pointermove",event=>{
      if (!resizing) return;
      const current = resizing.horizontal ? event.clientX : event.clientY;
      factor = Math.max(1,Math.min(3,resizing.factor + (current - resizing.origin) * resizing.sign / resizing.size));
      update();
    });
    for (const eventName of ["pointerup","pointercancel"]) frame.addEventListener(eventName,()=>{resizing=null;});
    picture.querySelector("img").addEventListener("load",update);
    update();
  }

  function finishCrop() {
    if (cropDraft) Object.assign(frame,cropDraft.viewport);
    cropDraft = null;
    renderNodes();
    updateFrame();
    stage.focus({preventScroll:true});
  }

  function beginCrop(node, card) {
    const image = card.querySelector("img");
    if (!image?.naturalWidth) return;
    const viewport = {x:frame.x,y:frame.y,zoom:frame.zoom};
    cropDraft = {node, width:image.naturalWidth, height:image.naturalHeight, x:.05, y:.05, w:.90, h:.90, ratio:null, viewport};
    const [width,height] = nodeDimensions(node);
    const stageBounds = stage.getBoundingClientRect();
    frame.zoom = Math.min(1, .60 * stageBounds.width / width, .60 * stageBounds.height / height);
    frame.x = stageBounds.width/2 - (node.x+width/2)*frame.zoom;
    frame.y = stageBounds.height/2 - (node.y+height/2)*frame.zoom;
    renderNodes();
    updateFrame();
    layer.querySelector(".rc-crop-selection")?.focus({preventScroll:true});
  }

  function applyCrop(body) {
    const crop = cropDraft;
    if (!crop || !body.querySelector("img")?.complete) return;
    const {node, x, y, w, h, width, height} = crop;
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(w * width));
    canvas.height = Math.max(1, Math.round(h * height));
    const context = canvas.getContext("2d");
    if (!context) { finishCrop(); return; }
    context.drawImage(body.querySelector("img"),x * width,y * height,w * width,h * height,0,0,canvas.width,canvas.height);
    canvas.toBlob(blob=>{
      if (!blob || cropDraft !== crop || !frame.nodes.includes(node)) return;
      remember();
      node.asset = {
        ...node.asset, url:URL.createObjectURL(blob), kind:blob.type,
        name:node.asset.name.replace(/\.[^.]+$/,"") + ".png",
        bytes:blob.size, width:canvas.width, height:canvas.height,
      };
      node.height = 992 * canvas.height / canvas.width;
      finishCrop();
      if (frame.exportOpen) setExport(true);
    },"image/png");
  }

  function mountCrop(body, dock) {
    const draft = cropDraft;
    const selection = document.createElement("div");
    selection.className = "rc-crop-selection";
    selection.tabIndex = 0;
    selection.setAttribute("role","group");
    selection.setAttribute("aria-label","Use the arrow keys to move the crop selection area");
    const directions = [
      ["nw","north west"],["n","north"],["ne","north east"],["e","east"],["se","south east"],["s","south"],["sw","south west"],["w","west"],
    ];
    for (const [direction,name] of directions) {
      const handle = document.createElement("button");
      handle.type = "button";
      handle.className = "rc-crop-handle";
      handle.dataset.direction = direction;
      const keys = direction.length === 1 ? "up and down arrow keys" : "arrow keys";
      handle.setAttribute("aria-label",`Use the ${keys} to move the ${name} drag handle to change the crop selection area`);
      selection.append(handle);
    }
    body.append(selection);
    const bar = document.createElement("section");
    bar.className = "rc-crop-bar";
    bar.setAttribute("role","status");
    const ratios = [[0,0],[1,1],[4,3],[3,4],[16,9],[9,16],[21,9]];
    bar.innerHTML = `
      <button type="button" class="rc-crop-icon" data-crop-action="cancel" aria-label="${local("Cancel","取消")}" title="${local("Cancel","取消")}">${roSvg("close",17)}</button>
      <span class="rc-node-tool-divider"></span><span class="rc-crop-title">${local("Crop","裁剪")}</span>
      <div class="rc-crop-menu-anchor">
        <button type="button" class="rc-crop-chip" data-crop-action="ratio" aria-expanded="false" aria-haspopup="menu">
          <span>${local("Aspect ratio","宽高比")}</span>${roSvg("down",12)}
        </button>
        <div class="rc-crop-menu" role="menu" hidden>
          ${ratios.map(([w,h])=>`<button type="button" role="menuitem" data-crop-ratio="${w}:${h}">${w ? `${w} : ${h}` : local("Original aspect ratio","原图比例")}</button>`).join("")}
          <div class="rc-crop-custom">
            <input type="number" min="1" max="999" step="1" aria-label="${local("Width","宽")}" placeholder="${local("W","宽")}">
            <span>:</span>
            <input type="number" min="1" max="999" step="1" aria-label="${local("Height","高")}" placeholder="${local("H","高")}">
          </div>
        </div>
      </div>
      <output class="rc-crop-chip rc-crop-dimensions"></output><span class="rc-crop-spacer"></span>
      <div class="rc-crop-menu-anchor">
        <button type="button" class="rc-crop-icon" data-crop-action="shortcuts" aria-label="${local("Keyboard shortcuts","快捷键")}" aria-expanded="false" title="${local("Keyboard shortcuts","快捷键")}">${roSvg("keyboard",17)}</button>
        <div class="rc-crop-shortcuts" hidden>
          <strong>${local("Keyboard shortcuts","快捷键")}</strong>
          <span>${local("Confirm","确认")} <kbd>Enter</kbd></span>
          <span>${local("Cancel","取消")} <kbd>Esc</kbd></span>
        </div>
      </div>
      <button type="button" class="rc-crop-icon rc-crop-confirm" data-crop-action="confirm" aria-label="${local("Confirm","确认")}" title="${local("Confirm","确认")}">${roSvg("check",17)}</button>`;
    dock.append(bar);
    const chip = bar.querySelector('[data-crop-action="ratio"]');
    const ratioMenu = bar.querySelector(".rc-crop-menu");
    const shortcuts = bar.querySelector(".rc-crop-shortcuts");
    const shortcutsButton = bar.querySelector('[data-crop-action="shortcuts"]');
    const dimensions = bar.querySelector(".rc-crop-dimensions");
    const fields = [...ratioMenu.querySelectorAll("input")];
    const clamp = (n,lo,hi)=>Math.max(lo,Math.min(n,hi));
    const update = () => {
      selection.style.left = `${draft.x*100}%`;
      selection.style.top = `${draft.y*100}%`;
      selection.style.width = `${draft.w*100}%`;
      selection.style.height = `${draft.h*100}%`;
      dimensions.textContent = `${Math.round(draft.w*draft.width)} × ${Math.round(draft.h*draft.height)}`;
    };
    const setRatio = (width,height) => {
      const original = width === 0;
      const ratio = original ? 1 : width * draft.height / (height * draft.width);
      draft.ratio = ratio;
      draft.w = Math.min(.9,.9*ratio);
      draft.h = draft.w/ratio;
      draft.x = (1-draft.w)/2;
      draft.y = (1-draft.h)/2;
      chip.querySelector("span").textContent = original ? local("Original aspect ratio","原图比例") : `${width} : ${height}`;
      update();
    };
    const nudge = (start,direction,dx,dy) => {
      const min = .025;
      if (!direction) {
        draft.x = clamp(start.x+dx,0,1-start.w);
        draft.y = clamp(start.y+dy,0,1-start.h);
        update();
        return;
      }
      let l = start.x, t = start.y, r = start.x+start.w, b = start.y+start.h;
      if (direction.includes("w")) l = clamp(l+dx,0,r-min);
      if (direction.includes("e")) r = clamp(r+dx,l+min,1);
      if (direction.includes("n")) t = clamp(t+dy,0,b-min);
      if (direction.includes("s")) b = clamp(b+dy,t+min,1);
      if (draft.ratio) {
        const ratio = draft.ratio;
        const centerX = (l+r)/2, centerY = (t+b)/2;
        const width = Math.abs(dx)>Math.abs(dy) ? r-l : (b-t)*ratio;
        const maxWidth = 2*Math.min(centerX,1-centerX,centerY*ratio,(1-centerY)*ratio);
        draft.w = clamp(width,Math.min(min,maxWidth),maxWidth);
        draft.h = draft.w/ratio;
        draft.x = centerX-draft.w/2;
        draft.y = centerY-draft.h/2;
      } else Object.assign(draft,{x:l,y:t,w:r-l,h:b-t});
      update();
    };
    let cropPointer = null;
    selection.addEventListener("pointerdown", event=>{
      if (event.button !== 0) return;
      event.stopPropagation();
      const bounds = body.getBoundingClientRect();
      cropPointer = {start:{...draft}, x:event.clientX, y:event.clientY,
        direction:event.target.dataset.direction || "", width:bounds.width, height:bounds.height};
      selection.setPointerCapture(event.pointerId);
    });
    selection.addEventListener("pointermove",event=>{
      if (!cropPointer) return;
      const {start,direction,x,y,width,height} = cropPointer;
      nudge(start,direction,(event.clientX-x)/width,(event.clientY-y)/height);
    });
    for (const name of ["pointerup","pointercancel"]) selection.addEventListener(name,()=>{cropPointer=null;});
    selection.addEventListener("keydown",event=>{
      const amount = event.shiftKey ? 10 : 1;
      const delta = {ArrowLeft:[-amount,0],ArrowRight:[amount,0],ArrowUp:[0,-amount],ArrowDown:[0,amount]}[event.key];
      if (!delta) return;
      event.preventDefault();
      event.stopPropagation();
      nudge({...draft},event.target.dataset.direction || "",delta[0]/draft.width,delta[1]/draft.height);
    });
    bar.addEventListener("click",event=>{
      event.stopPropagation();
      const button = event.target.closest("button");
      if (!button) return;
      const action = button.dataset.cropAction;
      if (action === "cancel") finishCrop();
      else if (action === "confirm") applyCrop(body);
      else if (action === "ratio") {
        ratioMenu.hidden = !ratioMenu.hidden;
        chip.setAttribute("aria-expanded",String(!ratioMenu.hidden));
      } else if (action === "shortcuts") {
        shortcuts.hidden = !shortcuts.hidden;
        shortcutsButton.setAttribute("aria-expanded",String(!shortcuts.hidden));
      } else if (button.dataset.cropRatio) {
        setRatio(...button.dataset.cropRatio.split(":").map(Number));
        ratioMenu.hidden = true;
        chip.setAttribute("aria-expanded","false");
        chip.focus();
      }
    });
    fields.forEach(field=>field.addEventListener("input",()=>{
      const [width,height] = fields.map(input=>input.valueAsNumber);
      if (width > 0 && width <= 999 && height > 0 && height <= 999) setRatio(width,height);
    }));
    dock.dataset.cropping = "true";
    update();
  }

  function renderNodes() {
    const cards = frame.nodes.map(node => {
      const card = document.createElement("article");
      card.className = "rc-node";
      card.dataset.nodeId = node.id;
      card.dataset.type = node.type;
      card.dataset.selected = String(selectedIds.has(node.id));
      card.style.left = `${node.x}px`;
      card.style.top = `${node.y}px`;
      const [width,height] = nodeDimensions(node);
      card.style.setProperty("--node-width", `${width}px`);
      card.style.setProperty("--node-height", `${height}px`);
      const label = node.label || words[node.type];
      const body = document.createElement("div");
      body.className = "rc-node-body";
      card.innerHTML = `<header class="rc-node-head">${roSvg(node.type === "text" ? "align" : node.type,13)}<span>${label}</span></header>
        ${ic("connect-left","plus",local("Create preceding node","创建前置节点"),"rc-node-port rc-port-left",46)}
        ${ic("connect-right","plus",local("Create next node","创建后续节点"),"rc-node-port rc-port-right",46)}`;
      const controls = document.createElement("div");
      controls.className = "rc-node-dock";
      const toolbar = document.createElement("div");
      toolbar.className = "rc-node-toolbar";
      toolbar.setAttribute("role","toolbar");
      toolbar.setAttribute("aria-label",local("Node toolbar","节点工具栏"));
      controls.append(toolbar);
      if (node.type === "text" || node.type === "spark") {
        const editor = document.createElement("div");
        editor.className = "rc-node-editor";
        editor.dataset.placeholder = local("Enter text…","输入文本…");
        editor.setAttribute("role","textbox");
        editor.setAttribute("aria-label",label);
        editor.setAttribute("aria-multiline","true");
        editor.contentEditable = "true";
        editor.spellcheck = false;
        if (node.html) editor.innerHTML = node.html;
        else editor.textContent = node.text || "";
        body.append(editor);
        let beganEdit = false;
        editor.addEventListener("focus", () => { beganEdit = false; });
        editor.addEventListener("input", () => {
          if (!beganEdit) { remember(); beganEdit = true; }
          node.html = editor.innerHTML;
          node.text = editor.innerText;
        });
        editor.addEventListener("paste", event => {
          event.preventDefault();
          document.execCommand("insertText", false, event.clipboardData.getData("text/plain"));
        });
        const actions = [
          ["formatBlock","H1","一级标题","h1"],["formatBlock","H2","二级标题","h2"],["formatBlock","H3","三级标题","h3"],
          ["formatBlock","align","正文","p",true],["bold","B","加粗"],["italic","I","斜体","",true],
          ["insertUnorderedList","bullet","无序列表"],["insertOrderedList","number","有序列表"],
          ["formatBlock","quote","引用","blockquote",true],["insertHorizontalRule","minus","分割线"],
        ];
        actions.forEach(([command, symbol, title, value, divider]) => {
          const button = document.createElement("button");
          button.type = "button";
          button.innerHTML = roIcons[symbol] ? roSvg(symbol,16) : symbol.replace(/H([123])/,"H<sub>$1</sub>");
          button.className = `rc-node-format ${symbol === "italic" || symbol === "I" ? "rc-node-italic" : ""}`;
          button.title = symbol === "H1" || symbol === "H2" || symbol === "H3" ? symbol : local(command,title);
          button.setAttribute("aria-label", button.title);
          button.addEventListener("mousedown", event => event.preventDefault());
          button.addEventListener("click", () => {
            if (document.activeElement !== editor) editor.focus({preventScroll:true});
            document.execCommand(command,false,value);
          });
          toolbar.append(button);
          if (divider) toolbar.append(Object.assign(document.createElement("span"),{className:"rc-node-tool-divider"}));
        });
      } else {
        if (node.asset) {
          const tag = node.type === "image" ? "img" : node.type === "video" ? "video" : "audio";
          const media = document.createElement(tag);
          media.src = node.asset.url;
          media.draggable = false;
          if (tag !== "img") media.controls = true; else media.alt = node.asset.name;
          if (node.asset.poster && tag === "video") media.poster = node.asset.poster;
          body.append(media);
        } else {
          body.innerHTML = `<span class="rc-node-empty">${roSvg(node.type,112)}</span>`;
        }
        const addToChat = `<button type="button" data-canvas-action="node-add-chat">${roSvg("chatAdd",16)}${local("Add to conversation","添加到对话")}</button>`;
        if (node.asset && node.type === "image") {
          const inExport = exportItems.has(node.id);
          const exportLabel = inExport ? local("Remove from export","从导出中移除") : local("Add to export","添加到导出");
          toolbar.innerHTML = `
            ${ic("add-node-file","replace",local("Replace","替换"),"",16)}
            ${ic("node-crop","crop",local("Crop","裁剪"),"",16)}
            <button type="button" data-canvas-action="node-edit" aria-label="${local("Edit","编辑")}" title="${local("Edit","编辑")}" aria-haspopup="menu" aria-expanded="false">${roSvg("pencil",16)}${roSvg("down",10)}</button>
            <span class="rc-node-tool-divider"></span>
            ${ic("node-download","download",local("Download","下载"),"",16)}
            ${ic("add-export","export",exportLabel,inExport ? "rc-node-in-export" : "",16)}
            <button type="button" data-canvas-action="node-save-asset" aria-label="${local("Add to asset library","添加至素材库")}" title="${local("Add to asset library","添加至素材库")}" aria-haspopup="menu" aria-expanded="false">${roSvg("assets",16)}${roSvg("down",10)}</button>
            <span class="rc-node-tool-divider"></span>
            ${addToChat}`;
          if (cropDraft?.node === node) {
            card.dataset.cropping = "true";
            mountCrop(body,controls);
          }
        } else {
          const uploadLabel = node.type === "image" ? local("Upload image","上传图片") : local("Upload media","上传素材");
          toolbar.innerHTML = `<button type="button" data-canvas-action="node-prompt" aria-expanded="${Boolean(node.promptOpen)}">${roSvg("pencil",16)}${local("Prompt","提示词")}</button>
            ${ic("add-node-file","upload",uploadLabel,"",16)}<span class="rc-node-tool-divider"></span>
            ${node.asset ? ic("add-export","export",local("Add to export","添加到导出"),"",16) : ""}
            ${addToChat}`;
        }
        if (node.type === "image" && !node.asset) {
          const panel = document.createElement("div");
          panel.className = "rc-node-prompt";
          panel.hidden = !node.promptOpen;
          panel.innerHTML = `<div class="rc-node-prompt-references">${frame.links.some(link=>link.to === node.id) ? `<span>${roSvg("paste",18)}</span>` : ""}
            <button type="button" data-canvas-action="node-reference" aria-label="${local("Add reference","添加参考")}" title="${local("Add reference","添加参考")}">${roSvg("plus",16)}</button>
            </div><textarea aria-label="${local("Describe the image you want to create","描述你想生成的画面")}" placeholder="${local("Describe the image you want to create","描述你想生成的画面")}"></textarea>
            <div class="rc-node-prompt-actions">
              <button type="button" data-canvas-action="node-model">${roSvg("audio",16)} Seedream 5.5</button>
              <button type="button" data-canvas-action="node-size">${roSvg("image",16)} <span></span></button>
              <button type="button" data-canvas-action="node-quantity" aria-label="${local("Output quantity","生成数量")}">${roSvg("assets",16)} ×<span></span></button>
              <button type="button" class="rc-node-generate" disabled>${roSvg("send",16)} 7/0 <span>©</span></button>
            </div>`;
          const textarea = panel.querySelector("textarea");
          textarea.value = node.prompt || "";
          textarea.addEventListener("input", () => { node.prompt = textarea.value; });
          panel.querySelector('[data-canvas-action="node-size"] span').textContent = `${node.ratio || "9:16"} · 1K · ${local("Opaque","不透明")}`;
          panel.querySelector('[data-canvas-action="node-quantity"] span').textContent = node.quantity || 1;
          controls.append(panel);
        }
      }
      card.append(body, controls);
      return card;
    });
    const connectors = document.createElementNS("http://www.w3.org/2000/svg","svg");
    connectors.classList.add("rc-links");
    connectors.setAttribute("aria-hidden","true");
    layer.replaceChildren(connectors,...cards);
    renderLinks();
    hint.hidden = Boolean(cards.length);
  }

  function addNode(type, clientX, clientY, options = {}) {
    const bounds = stage.getBoundingClientRect();
    const item = {id: Math.random().toString(36).slice(2,10), type};
    if (options.asset) item.asset = options.asset;
    const [width,height] = nodeDimensions(item);
    const x = clientX ?? bounds.left + bounds.width / 2 - 7;
    const y = clientY ?? bounds.top + bounds.height / 2;
    item.x = (x - bounds.left - frame.x) / frame.zoom - width / 2;
    item.y = (y - bounds.top - frame.y) / frame.zoom - height / 2;
    if (options.remember !== false) remember();
    if (options.connection) {
      const {node,direction} = options.connection;
      const [sourceWidth,sourceHeight] = nodeDimensions(node);
      item.x = direction === "right" ? node.x + sourceWidth + 258 : node.x - width - 258;
      item.y = node.y + (sourceHeight - height) / 2;
      frame.links.push(direction === "right" ? {from:node.id,to:item.id} : {from:item.id,to:node.id});
      item.promptOpen = type === "image";
    }
    frame.nodes.push(item);
    selected = frame.selected = item;
    selectedIds.clear();
    selectedIds.add(item.id);
    frame.selectedIds = [...selectedIds];
    renderNodes();
    if (options.connection || (type === "image" && !options.asset) || width > bounds.width - 80) fitNodes();
    return item;
  }

  function pickNodes(nodes = frame.nodes) {
    selectedIds.clear();
    nodes.forEach(node=>selectedIds.add(node.id));
    selected = frame.selected = nodes.at(-1) || null;
    setSelection();
    stage.focus({preventScroll:true});
  }

  function createNodeFromFile(file, anchor) {
    const type = file.type.split("/")[0];
    if (["image","video","audio"].includes(type)) {
      const node = addNode(type,anchor?.x,anchor?.y);
      attachNodeFile(node,file);
    } else if (type === "text" || /\.(txt|md)$/i.test(file.name)) {
      const node = addNode("text",anchor?.x,anchor?.y);
      file.text().then(content=>{
        if (frame.nodes.includes(node)) { node.text = content; renderNodes(); }
      });
    }
  }

  function nodeMenu(at, anchor = null, connection = null) {
    const types = connection ? possible.slice(0,4) : possible;
    const actions = types.map(type => {
      if (type === "assets") return {label:words.assets,icon:type,select:()=>showAssetLibrary(anchor)};
      if (type === "spark") return {label:words.spark,icon:type,divider:true,submenu:true,select:button=>openOverlay("skills",button)};
      return {label: words[type], icon: type, select: () => addNode(type, anchor?.x, anchor?.y,{connection})};
    });
    if (anchor && !connection) {
      actions.splice(actions.length-1,0,{label:local("Upload","上传"),icon:"upload",divider:true,select:()=>filePicker("image/*,video/*,audio/*,.txt,.md",file=>createNodeFromFile(file,anchor))});
      actions.push(
        {label:local("Paste","粘贴"),icon:"paste",divider:true,shortcut:"⌘V",select:async()=>{
          const content = await navigator.clipboard.readText().catch(()=>"");
          if (content) { addNode("text",anchor.x,anchor.y).text = content; renderNodes(); }
        }},
        {label:local("Select all","全选"),icon:"select",shortcut:"⌘A",select:()=>pickNodes()},
        {label:local("Fit to screen","适应屏幕"),icon:"fit",shortcut:"⌘0",select:fitNodes}
      );
    } else if (!connection) actions.at(-1).divider = true;
    menu(actions,at,local("Add node","添加节点"),connection ? "connector" : anchor ? "canvas" : "");
  }

  function showAssetLibrary(anchor) {
    const dialog = document.createElement("dialog");
    dialog.className = "rc-library";
    dialog.setAttribute("aria-labelledby","rc-library-title");
    dialog.innerHTML = `
      <header class="rc-library-head">
        <h2 id="rc-library-title">${local("Add assets from library","从素材库添加到画布")}</h2>
        <button type="button" class="rc-icon" data-library="close" aria-label="${local("Close","关闭")}">${roSvg("close",19)}</button>
      </header>
      <div class="rc-library-main">
        <nav class="rc-library-nav" role="tablist" aria-label="${local("Asset groups","素材分类")}">
          <button type="button" role="tab" data-folder="characters" aria-selected="false">${roSvg("person",17)}<span>${local("Characters","角色")}</span><output></output></button>
          <button type="button" role="tab" data-folder="products" aria-selected="false">${roSvg("cube",17)}<span>${local("Products","产品")}</span><output></output></button>
          <p>${local("Folders","文件夹")}</p>
          <button type="button" role="tab" data-folder="unsorted" aria-selected="true">${roSvg("tray",17)}<span>${local("Unsorted","未整理")}</span><output></output></button>
        </nav>
        <div class="rc-library-results">
          <label class="rc-library-search">${roSvg("zoom",18)}
            <input type="search" aria-label="${local("Search assets","搜索素材")}" placeholder="${local("Search assets","搜索素材")}">
          </label>
          <div class="rc-library-grid" aria-live="polite"></div>
        </div>
      </div>
      <footer class="rc-library-footer">
        <span class="rc-library-count" role="status"></span>
        <div class="rc-library-footer-actions">
          <div class="rc-library-scale">
            <button type="button" data-library="smaller" aria-label="${local("Smaller","缩小")}">${roSvg("minus",15)}</button>
            <input type="range" min="80" max="240" step="10" value="140" aria-label="${local("Thumbnail size","缩放")}">
            <button type="button" data-library="larger" aria-label="${local("Larger","放大")}">${roSvg("plus",15)}</button>
          </div>
          <button type="button" class="rc-library-cancel" data-library="close">${local("Cancel","取消")}</button>
          <button type="button" class="rc-library-add" data-library="add" disabled>${local("Add","添加")}</button>
        </div>
      </footer>`;
    view.append(dialog);
    const tabs = [...dialog.querySelectorAll("[data-folder]")];
    const search = dialog.querySelector('input[type="search"]');
    const scale = dialog.querySelector('input[type="range"]');
    const grid = dialog.querySelector(".rc-library-grid");
    const count = dialog.querySelector(".rc-library-count");
    const add = dialog.querySelector('[data-library="add"]');
    const selection = new Set();
    const assets = state.assets || [];
    let folder = "unsorted";
    const groupOf = asset => {
      const category = String(asset.category || "").toLowerCase();
      if (["角色","character","characters"].includes(category)) return "characters";
      if (["产品","product","products"].includes(category)) return "products";
      return "unsorted";
    };
    function updateSize() {
      grid.style.setProperty("--rc-library-thumb",`${scale.value}px`);
      scale.setAttribute("aria-valuetext",`${scale.value}px`);
    }
    function refresh() {
      const query = search.value.trim().toLocaleLowerCase();
      for (const tab of tabs) {
        tab.setAttribute("aria-selected",String(tab.dataset.folder === folder));
        tab.querySelector("output").textContent = String(assets.filter(asset => groupOf(asset) === tab.dataset.folder).length);
      }
      count.textContent = local(`Selected ${selection.size} / 20`,`已选 ${selection.size} 项 / 20`);
      add.disabled = selection.size === 0;
      grid.replaceChildren();
      const matches = assets.filter(asset => groupOf(asset) === folder && String(asset.name).toLocaleLowerCase().includes(query));
      if (!matches.length) {
        const empty = document.createElement("p");
        empty.className = "rc-library-empty";
        empty.textContent = local("No assets","暂无素材");
        grid.append(empty);
        return;
      }
      for (const asset of matches) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "rc-library-card";
        card.setAttribute("aria-pressed",String(selection.has(asset)));
        const cover = document.createElement("span");
        cover.className = "rc-library-cover";
        const kind = String(asset.kind || "").split("/")[0];
        if (kind === "image") {
          const picture = new Image();
          picture.alt = "";
          picture.src = asset.url;
          cover.append(picture);
        } else cover.innerHTML = roSvg(kind === "video" || kind === "audio" ? kind : "text",26);
        const label = document.createElement("span");
        label.className = "rc-library-media-name";
        label.textContent = asset.name;
        card.append(cover,label);
        card.addEventListener("click",() => {
          if (selection.has(asset)) selection.delete(asset);
          else if (selection.size < 20) selection.add(asset);
          card.setAttribute("aria-pressed", String(selection.has(asset)));
          count.textContent = local(`Selected ${selection.size} / 20`,`已选 ${selection.size} 项 / 20`);
          add.disabled = selection.size === 0;
        });
        grid.append(card);
      }
    }
    dialog.addEventListener("click", event => {
      event.stopPropagation();
      const control = event.target.closest("[data-library],[data-folder]");
      if (control?.dataset.folder) {
        folder = control.dataset.folder;
        refresh();
        return;
      }
      const action = control?.dataset.library;
      if (action === "close") dialog.close();
      else if (action === "smaller" || action === "larger") {
        scale.value = String(Number(scale.value) + (action === "smaller" ? -10 : 10));
        updateSize();
      } else if (action === "add" && selection.size) {
        const rect = stage.getBoundingClientRect();
        const x = anchor?.x ?? rect.left + rect.width / 2;
        const y = anchor?.y ?? rect.top + rect.height / 2;
        remember();
        [...selection].forEach((asset,index) => {
          const kind = String(asset.kind || "").split("/")[0];
          const type = ["image","audio","video"].includes(kind) ? kind : "image";
          addNode(type,x + (index % 3) * 1170 * frame.zoom,y + Math.floor(index / 3) * 730 * frame.zoom,{remember:false,asset});
        });
        if (selection.size > 1) fitNodes();
        dialog.close();
      } else if (event.target === dialog) {
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
      }
    });
    dialog.addEventListener("keydown",event => { if (event.key === "Escape") event.stopPropagation(); });
    dialog.addEventListener("close",() => { dialog.remove(); stage.focus({preventScroll:true}); });
    search.addEventListener("input",refresh);
    scale.addEventListener("input",updateSize);
    updateSize();
    refresh();
    dialog.showModal();
    search.focus();
  }

  function zoomTo(next, clientX = null, clientY = null) {
    const bounds = stage.getBoundingClientRect();
    const x = clientX === null ? bounds.width / 2 : clientX - bounds.left;
    const y = clientY === null ? bounds.height / 2 : clientY - bounds.top;
    const scale = Math.max(.2, Math.min(3, next));
    frame.x = x - (x - frame.x) * scale / frame.zoom;
    frame.y = y - (y - frame.y) * scale / frame.zoom;
    frame.zoom = scale;
    updateFrame();
  }

  function fitNodes() {
    if (!frame.nodes.length) {
      frame.x = frame.y = 0;
      frame.zoom = 1;
      updateFrame();
      return;
    }
    const minX = Math.min(...frame.nodes.map(node => node.x));
    const minY = Math.min(...frame.nodes.map(node => node.y));
    const maxX = Math.max(...frame.nodes.map(node => node.x + nodeDimensions(node)[0]));
    const maxY = Math.max(...frame.nodes.map(node => node.y + nodeDimensions(node)[1]));
    const { width, height } = stage.getBoundingClientRect();
    const openPrompt = frame.nodes.some(node => node.promptOpen && selectedIds.has(node.id));
    const reserved = openPrompt ? 420 : 100;
    frame.zoom = Math.max(.2, Math.min(1, (width - 80) / (maxX - minX), (height - reserved) / (maxY - minY)));
    frame.x = (width - (maxX + minX) * frame.zoom) / 2 - (openPrompt ? Math.min(width * .10,140) : 0);
    frame.y = (height - (maxY + minY) * frame.zoom - (openPrompt ? 270 : 0)) / 2;
    updateFrame();
  }

  function send() {
    const text = prompt.value.trim();
    if (!text) return;
    if (!frame.messages.length) saveProject(text);
    if (ui.send) {
      prompt.value = state.prompt = "";
      updateComposer();
      ui.send(text, frame);
      return;
    }
    frame.messages.push({role: "user", text});
    frame.messages.push({role: "agent", text: state.confirmation === "Always ask" ? local("Ready. Confirm when you want to proceed.", "已准备好，确认后继续生成。") : local("Draft created.", "已创建草稿。")});
    prompt.value = state.prompt = "";
    updateTranscript();
    updateComposer();
  }

  function menuAt(button) {
    const box = button.getBoundingClientRect();
    return {x:box.left, y:box.bottom + 6};
  }

  function toolbarMenu(button, items) {
    menu(items,menuAt(button),"","media");
    button.setAttribute("aria-expanded","true");
    subMenu.dataset.openControl = button.dataset.canvasAction;
  }

  view.addEventListener("click", event => {
    const button = event.target.closest("[data-canvas-action]");
    if (!button) { if (!event.target.closest(".rc-popover")) dismissMenu(); return; }
    event.stopPropagation();
    const action = button.dataset.canvasAction;
    if (subMenu?.dataset.openControl === action) { dismissMenu(); return; }
    if (!["nodes","zoom","sync"].includes(action)) dismissMenu();
    if (action === "back") go("home");
    else if (action === "theme") { state.dark = !state.dark; rerender(); }
    else if (action === "account") menu([{label:local("Free","免费"), select(){}},{label:local("Back to home","返回首页"),select:()=>go("home")}],menuAt(button));
    else if (action === "chat-menu") setChatPane(!frame.chatOpen);
    else if (action === "close-chat") setChatPane(false);
    else if (action === "collapse") collapseConversation();
    else if (action === "skills" || action === "styles") openOverlay(action,button);
    else if (action === "confirm") openOverlay("confirm",button);
    else if (action === "attachment") fileInput.click();
    else if (action === "send") send();
    else if (action === "sync") syncDetails(button);
    else if (action === "nodes") {
      if (subMenu) dismissMenu(); else nodeMenu(menuAt(button));
    }
    else if (action === "select" || action === "pan") { frame.tool = action; updateFrame(); }
    else if (action === "arrange") {
      if (frame.nodes.length) remember();
      const rowHeight = Math.max(562,...frame.nodes.map(node=>nodeDimensions(node)[1])) + 130;
      frame.nodes.forEach((node,index)=>{ node.x = 48 + index % 3 * 1170; node.y = 52 + Math.floor(index / 3) * rowHeight; });
      renderNodes();
      fitNodes();
    }
    else if (action === "fit") fitNodes();
    else if (action === "zoom") zoomMenu(button);
    else if (action === "export") setExport(!frame.exportOpen);
    else if (action === "close-export") setExport(false);
    else if (action === "remove-export") {
      exportItems.delete(button.dataset.nodeId);
      renderNodes();
      setExport(true);
    }
    else if (action === "download-all") {
      queuedMedia().forEach(downloadAsset);
    }
    else if (action === "add-export") {
      const id = button.closest("[data-node-id]").dataset.nodeId;
      const included = exportItems.has(id);
      if (included) exportItems.delete(id);
      else exportItems.add(id);
      renderNodes();
      if (!included || frame.exportOpen) setExport(true);
    }
    else if (button.closest(".rc-node")) {
      const card = button.closest("[data-node-id]");
      const node = frame.nodes.find(item=>item.id===card.dataset.nodeId);
      if (!node) return;
      if (action === "connect-left" || action === "connect-right") {
        const {left,top,width,height} = button.getBoundingClientRect();
        const direction = action === "connect-left" ? "left" : "right";
        const x = left + width / 2;
        const y = top + height / 2;
        const bounds = stage.getBoundingClientRect();
        nodeMenu({x,y:y - 60},null,{node,direction});
        const guide = document.createElement("div");
        guide.className = "rc-connection-guide";
        guide.dataset.direction = direction;
        guide.style.setProperty("--port-size",`${width * .56}px`);
        guide.style.left = `${x-bounds.left}px`;
        guide.style.top = `${y-bounds.top}px`;
        stage.append(guide);
      } else if (action === "add-node-file") {
        filePicker(`${node.type}/*`,file=>attachNodeFile(node,file));
      } else if (action === "node-download") {
        downloadAsset(node);
      } else if (action === "node-crop") {
        beginCrop(node,card);
      } else if (action === "node-edit") {
        toolbarMenu(button,[
          {mode:"inpaint",label:local("Inpaint","重绘"),icon:"pencil"},
          {mode:"erase",label:local("Erase","擦除"),icon:"eraser"},
          {mode:"outpaint",label:local("Expand","扩图"),icon:"fit"},
          {mode:"upscale",label:local("Upscale","图片超分"),icon:"image"},
        ].map(item=>({...item,select:()=>imageEditor(node,item.mode,item.label)})));
      } else if (action === "node-save-asset") {
        toolbarMenu(button,[
          [local("Unsorted","未整理"),"tray","unsorted"],
          [local("Characters","角色"),"person","characters"],
          [local("Products","产品"),"cube","products"],
        ].map(([label,icon,category])=>({label,icon,select:()=>{
          const library = state.assets ||= [];
          if (!library.some(asset=>asset.url === node.asset.url && asset.category === category)) {
            library.push({...node.asset, category, borrowed:true});
          }
        }})));
      } else if (action === "node-prompt" && node.type === "image") {
        node.promptOpen = !node.promptOpen;
        renderNodes();
        if (node.promptOpen) fitNodes();
      } else if (action === "node-add-chat") {
        if (node.asset && !state.attachments.some(asset=>asset.url === node.asset.url)) {
          state.attachments.push({...node.asset, borrowed:true});
          updateComposer();
        }
        prompt.focus();
      } else if (action === "node-reference") {
        menu([
          {label:local("Upload","上传"),icon:"upload",select:()=>filePicker("image/*",file=>{
            const chip = document.createElement("span");
            chip.title = file.name;
            chip.innerHTML = roSvg("image",17);
            button.before(chip);
          })},
          {label:words.assets,icon:"assets",select:()=>showAssetLibrary()},
        ],menuAt(button));
      } else if (action === "node-size") {
        menu(["9:16","16:9","1:1","4:3","3:4"].map(ratio=>({label:ratio,select:()=>{
          remember();
          node.ratio = ratio;
          if (!node.asset) {
            const [w,h] = ratio.split(":").map(Number);
            node.height = 992 * h / w;
          }
          renderNodes();
          fitNodes();
        }})),menuAt(button));
      } else if (action === "node-model") {
        menu([{label:"Seedream 5.5",icon:"audio",select(){}}],menuAt(button));
      } else if (action === "node-quantity") {
        menu([1,2,3,4].map(quantity=>({label:`×${quantity}`,select:()=>{node.quantity=quantity;renderNodes();}})),menuAt(button));
      }
    }
  });
  prompt.addEventListener("input",()=>{state.prompt = prompt.value; updateComposer();});
  prompt.addEventListener("keydown",event=>{if(event.key==="Enter"&&!event.shiftKey&&!event.isComposing){event.preventDefault();send();}});
  view.querySelector("form").addEventListener("submit",event=>{event.preventDefault();send();});
  const openAt = event => {
    if (event.target.closest(".rc-node,.rc-toolbar,.rc-canvas-actions,.rc-export-panel,.rc-popover,.rc-sync-detail")) return;
    event.preventDefault();
    event.stopPropagation();
    const point = {x:event.clientX,y:event.clientY};
    nodeMenu(point,point);
  };
  stage.addEventListener("dblclick", event=>{
    const card = event.target.closest(".rc-node[data-type=image]");
    const node = frame.nodes.find(item=>item.id===card?.dataset.nodeId);
    if (node?.asset && event.target.closest(".rc-node-body")) {
      event.preventDefault();
      previewImage(node);
    } else if (!cropDraft) openAt(event);
  });
  stage.addEventListener("contextmenu", openAt);
  stage.addEventListener("dragover", event => {
    if (event.dataTransfer?.types.includes("Files")) event.preventDefault();
  });
  stage.addEventListener("drop", event => {
    const files = [...(event.dataTransfer?.files || [])];
    const supported = files.filter(file => /^(image|video|audio|text)\//.test(file.type) || /\.(txt|md)$/i.test(file.name));
    if (!supported.length) return;
    event.preventDefault();
    remember();
    for (const [index,file] of supported.entries()) {
      const type = /^(image|audio|video)\//.test(file.type) ? file.type.split("/")[0] : "text";
      const position = [event.clientX + index * 24,event.clientY + index * 24];
      if (type === "text") {
        const node = addNode(type,...position,{remember:false});
        file.text().then(content => {
          if (frame.nodes.includes(node)) { node.text = content; renderNodes(); }
        });
      } else {
        addNode(type,...position,{remember:false,asset:{name:file.name,kind:file.type,url:URL.createObjectURL(file),bytes:file.size}});
      }
    }
  });
  stage.addEventListener("wheel", event => {
    if (cropDraft) { event.preventDefault(); return; }
    if (!event.ctrlKey && !event.metaKey && event.target.closest("[contenteditable],textarea,.rc-export-panel")) return;
    event.preventDefault();
    if (event.ctrlKey || event.metaKey) zoomTo(frame.zoom * (event.deltaY > 0 ? .94 : 1.06),event.clientX,event.clientY);
    else { frame.x -= event.deltaX; frame.y -= event.deltaY; updateFrame(); }
  },{passive:false});
  split.addEventListener("pointerdown",event=>{
    split.setPointerCapture(event.pointerId);
    drag = { type:"split", clientX:event.clientX, width:frame.width };
  });
  split.addEventListener("pointermove",event=>{
    if (drag?.type !== "split") return;
    frame.width = Math.min(innerWidth * .65, Math.max(260, drag.width + event.clientX - drag.clientX));
    view.style.setProperty("--rc-talk", `${frame.width}px`);
  });
  split.addEventListener("pointerup",()=>{drag=null;});
  split.addEventListener("pointercancel",()=>{drag=null;});
  split.addEventListener("keydown",event=>{
    if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    frame.width = Math.min(innerWidth * .65, Math.max(260, frame.width + (event.key==="ArrowLeft"?-12:12)));
    view.style.setProperty("--rc-talk", `${frame.width}px`);
  });
  stage.addEventListener("pointerdown",event=>{
    if (cropDraft) return;
    const card = event.target.closest("[data-node-id]");
    if (event.target.closest("button,textarea,video,audio") || event.button !== 0) return;
    if (frame.tool === "pan" || spaceHeld) {
      drag = {type:"pan",x:event.clientX,y:event.clientY,panX:frame.x,panY:frame.y};
    } else if (card) {
      selected=frame.selected=frame.nodes.find(node=>node.id===card.dataset.nodeId);
      if (event.shiftKey && selectedIds.has(selected.id)) selectedIds.delete(selected.id);
      else {
        if (!event.shiftKey && !selectedIds.has(selected.id)) selectedIds.clear();
        selectedIds.add(selected.id);
      }
      setSelection();
      if (event.target.closest(".rc-node-head") && selectedIds.has(selected.id)) {
        const moving = frame.nodes.filter(node=>selectedIds.has(node.id)).map(node=>({
          node,x:node.x,y:node.y,element:[...layer.children].find(element=>element.dataset.nodeId===node.id)
        }));
        drag={type:"node",moving,x:event.clientX,y:event.clientY,changed:false};
      }
    } else {
      selected=frame.selected=null;
      selectedIds.clear();
      setSelection();
    }
    if (drag) { stage.setPointerCapture(event.pointerId); stage.dataset.dragging = "true"; }
  });
  stage.addEventListener("pointermove",event=>{
    if (!drag) return;
    const {clientX,clientY}=event;
    if (drag.type==="pan"){frame.x=drag.panX+clientX-drag.x;frame.y=drag.panY+clientY-drag.y;updateFrame();}
    if (drag.type==="node"){
      if (!drag.changed) { remember(); drag.changed=true; }
      for (const item of drag.moving) {
        item.node.x=item.x+(clientX-drag.x)/frame.zoom;
        item.node.y=item.y+(clientY-drag.y)/frame.zoom;
        item.element.style.left=`${item.node.x}px`;
        item.element.style.top=`${item.node.y}px`;
      }
      renderLinks();
    }
  });
  const release=()=>{delete stage.dataset.dragging;drag=null;};
  stage.addEventListener("pointerup",release);
  stage.addEventListener("pointercancel",release);
  view.addEventListener("keydown",event=>{
    if (cropDraft) {
      if (event.key === "Escape") { event.preventDefault(); finishCrop(); }
      else if (event.key === "Enter" && !event.target.closest("button,input")) {
        event.preventDefault();
        applyCrop(layer.querySelector("[data-cropping=true] .rc-node-body"));
      }
      return;
    }
    if(event.key==="Escape"){dismissMenu();closeOverlay();if(frame.exportOpen)setExport(false);}
    if (event.target.closest("input,textarea,[contenteditable]")) return;
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "a") {
      event.preventDefault();
      pickNodes();
      return;
    }
    if ((event.metaKey || event.ctrlKey) && event.key === "0") {
      event.preventDefault();
      fitNodes();
      return;
    }
    if ((event.metaKey||event.ctrlKey) && event.key.toLowerCase()==="z") {
      event.preventDefault();
      restoreHistory(event.shiftKey ? "redo" : "undo");
      return;
    }
    if(event.key===" "){event.preventDefault();spaceHeld=true;updateFrame();}
    if(event.key.toLowerCase()==="v"){frame.tool="select";updateFrame();}
    if(["Delete","Backspace"].includes(event.key)&&selectedIds.size){
      event.preventDefault();
      remember();
      frame.nodes=frame.nodes.filter(node=>!selectedIds.has(node.id));
      frame.links=frame.links.filter(link=>!selectedIds.has(link.from) && !selectedIds.has(link.to));
      selectedIds.forEach(id=>exportItems.delete(id));
      selectedIds.clear();
      frame.selectedIds=[];
      selected=frame.selected=null;
      renderNodes();
      if (frame.exportOpen) setExport(true);
    }
  });
  view.addEventListener("keyup",event=>{if(event.key===" "){spaceHeld=false;updateFrame();}});
  renderNodes();
  updateFrame();
  updateTranscript();
  updateComposer();
  collapseConversation(frame.collapsed);
  setExport(Boolean(frame.exportOpen));
  setChatPane(Boolean(frame.chatOpen));
  stateChanged(updateComposer);
  ui.mounted?.({frame, view, prompt, updateTranscript, updateComposer, renderNodes, fitNodes, setExport, setChatPane, send});
}
