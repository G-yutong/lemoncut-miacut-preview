"use strict";

// LemonCut 接入层：页面里的按钮、弹层、列表沿用 Pollo 原样，数据和动作改为调用 LemonCut（同源 /api、/files，经本地转发工具）。
window.lemoncut = (() => {
  const UNSUPPORTED = "LemonCut 暂不支持此功能";
  const uid = () => crypto.randomUUID();
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
  const hooks = { flash() {}, changed() {}, job() {}, attachments() {}, video() {}, overlay() {}, closeDialog() {} };

  async function api(path, { method = "GET", body, raw, timeout = 20000 } = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeout);
    let response;
    try {
      const headers = raw ? { "content-type": "application/octet-stream" } : body !== undefined ? { "content-type": "application/json" } : {};
      response = await fetch(path, { method, headers, signal: controller.signal, body: raw ?? (body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined) });
    } catch (error) {
      throw new Error(error.name === "AbortError" ? "LemonCut 响应超时，请稍后重试" : "无法连接 LemonCut 本地服务，请确认服务已启动");
    } finally { clearTimeout(timer); }
    const text = await response.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch {}
    if (!response.ok) {
      const message = json?.error?.message || (!json && text && /[一-鿿]/.test(text) ? text.slice(0, 120) : "");
      const readable = message && /[一-鿿]/.test(message) ? message : response.status >= 500 ? `LemonCut 服务内部错误${message ? "（" + message + "）" : ""}` : `LemonCut 请求失败${message ? "：" + message : ""}`;
      const error = new Error(`${readable}（${response.status}）`);
      error.status = response.status;
      error.code = json?.error?.code;
      throw error;
    }
    return json;
  }

  // ---------- 数据 ----------
  const data = { templates: [], skills: [], voices: [], talkings: [], tutorials: [], videos: [], batches: [], library: { items: [], people: [], brand: { colors: [], fonts: [] } }, loaded: false };
  const sources = {
    templates: ["/api/templates", "风格模板"], skills: ["/api/skills", "Skill"], voices: ["/api/voices", "配音"],
    home: ["/api/home", "首页内容"], videos: ["/api/videos", "我的项目"], library: ["/api/library", "资产库"], batches: ["/api/agent/batches?limit=12", "批量任务"]
  };
  function assign(key, value) {
    if (key === "home") { data.talkings = value?.talkings || []; data.tutorials = value?.tutorials || []; }
    else if (key === "batches") data.batches = value?.batches || [];
    else if (key === "library") data.library = { items: value?.items || [], people: value?.people || [], brand: { colors: value?.brand?.colors || [], fonts: value?.brand?.fonts || [] } };
    else data[key] = Array.isArray(value) ? value : [];
  }
  async function load(keys = Object.keys(sources), quiet = false) {
    const settled = await Promise.allSettled(keys.map(key => api(sources[key][0])));
    const failures = [];
    settled.forEach((result, index) => {
      const key = keys[index];
      if (result.status === "rejected") failures.push(`${sources[key][1]}：${result.reason.message}`);
      else assign(key, result.value);
    });
    data.loaded = true;
    if (failures.length) hooks.flash(`LemonCut 加载失败 · ${failures.join("；")}`, 6000);
    if (!quiet || !failures.length) hooks.changed();
    return !failures.length;
  }

  const templateName = item => item?.name?.zh || item?.name?.en || item?.id || "";
  const templateUse = item => item?.use?.zh || item?.use?.en || "";
  const templateSample = (item, aspect) => {
    const sample = item?.sample?.[aspect] || item?.sample?.[item?.formats?.[0]] || null;
    return sample && typeof sample === "object" ? sample : null;
  };
  const categoryNames = { product: "产品介绍", explainer: "知识讲解", data: "数据展示", social: "社交快闪" };
  const templateTile = item => {
    const sample = templateSample(item, state.aspect);
    return { id: item.id, title: templateName(item), description: templateUse(item), poster: sample?.posterUrl || "", src: sample?.posterUrl || "", video: sample?.videoUrl || "", lcKind: "template", category: item.category };
  };
  const skillTile = item => ({ id: item.id, title: item.name, description: item.description || "", lcKind: "skill" });
  const talkingTile = item => ({ id: item.id, title: item.nameZh || item.nameEn, description: `人物口播参考 · ${item.duration || ""} · ${item.aspect || ""}`, poster: item.poster, src: item.poster, video: item.video, lcKind: "talking", aspect: item.aspect });
  const tutorialTile = item => ({ id: item.id, title: item.titleZh || item.titleEn, description: item.descriptionZh || item.descriptionEn || "", poster: item.poster, src: item.poster, video: item.video, lcKind: "tutorial" });

  // ---------- 原版配图 ----------
  // 第二轮（用户 2026-12-07：“尽可能还有原本的视觉感受”“素材不用替换成lemon cut里面的”）：
  // 所有图片、视频封面、轮播和展示区素材都用原版的，只把品牌、文字、去向和动作换成 LemonCut。
  // 唯一例外：成片播放器播放用户在 LemonCut 生成的视频（那是功能本身）。
  const visualKeys = ["src", "poster", "video", "mobileSrc", "grid", "width", "height", "columns", "index"];
  const visuals = item => Object.fromEntries(visualKeys.filter(key => item?.[key] !== undefined).map(key => [key, item[key]]));
  const originalImages = () => {
    const media = window.polloMedia || {};
    return [...(media.templates || []), ...(media.hero || []), ...Object.values(media.skills || {}).flat()].filter(item => item.src || item.poster);
  };
  const hash = text => [...String(text)].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);
  function cover(id) {
    const list = originalImages();
    const item = list.length ? list[hash(id) % list.length] : null;
    return item ? { src: item.src || item.poster, poster: item.poster || item.src, video: "" } : {};
  }
  // LemonCut 能放进卡片的全部内容：教程 → 口播 → Skill → 模板（按类别）
  function pool() {
    const order = ["explainer", "product", "social", "data"];
    return [
      ...data.tutorials.map(tutorialTile),
      ...data.talkings.map(talkingTile),
      ...data.skills.map(skillTile),
      ...[...data.templates].sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category)).map(templateTile)
    ];
  }
  // 说明文字压到和原版差不多长，卡片高度不变
  const clip = (text, max = 26) => { const value = String(text || "").replace(/\s+/g, " ").trim(); return value.length > max ? value.slice(0, max) + "…" : value; };
  const textOf = item => ({ id: item.id, title: item.title, description: clip(item.description), fullDescription: item.description, lcKind: item.lcKind, aspect: item.aspect, category: item.category });
  // 原版卡片保留图片与位置，文字换成 LemonCut 内容；LemonCut 条目不够时循环使用
  function dress(originals, list = pool(), offset = 0) {
    return originals.map((original, index) => {
      if (!list.length) return { ...visuals(original), id: `pending-${index}`, title: "", description: "", lcKind: "pending" };
      return { ...visuals(original), ...textOf(list[(index + offset) % list.length]) };
    });
  }

  function templates(filter = "全部", query = "") {
    const map = { 产品介绍: "product", 知识讲解: "explainer", 数据展示: "data", 社交快闪: "social" };
    let rows;
    if (filter === "Skill 风格") rows = data.skills.map(skillTile);
    else if (filter === "人物口播") rows = data.talkings.map(talkingTile);
    else rows = data.templates.filter(item => !map[filter] || item.category === map[filter]).map(templateTile);
    const words = query.trim().toLowerCase();
    const originals = window.polloMedia?.templates || [];
    const dressed = rows.map((row, index) => ({ ...row, src: "", poster: "", video: "", ...(originals.length ? visuals(originals[index % originals.length]) : {}) }));
    return words ? dressed.filter(row => row.title.toLowerCase().includes(words)) : dressed;
  }

  // ---------- 视频 / 项目 ----------
  const latestVersion = video => video?.versions?.at(-1);
  const activeVersion = video => video?.versions?.find(row => row.n === video.activeVersion) || latestVersion(video);
  const readyVersion = video => [...(video?.versions || [])].reverse().find(row => row.status === "ready" && row.output?.videoUrl);
  const stageNames = { skill: "生成画面", voice: "生成配音", render: "渲染视频" };
  function versionText(version) {
    if (!version) return "";
    if (version.status === "ready") return "已完成";
    if (version.status === "failed") return `生成失败${version.error ? "：" + version.error : version.errorCode ? "（" + version.errorCode + "）" : ""}`;
    if (version.status === "canceled") return "已取消";
    const progress = Number.isFinite(version.progress) ? ` ${Math.round(version.progress * 100)}%` : "";
    return `${version.status === "queued" ? "排队中" : stageNames[version.stage] || "生成中"}${progress}`;
  }
  const jobs = [];
  function videoResult(video) {
    const head = latestVersion(video);
    const ready = readyVersion(video);
    const busy = head && ["queued", "generating"].includes(head.status);
    return {
      id: video.id, kind: "video", title: video.title || "未命名视频", lc: true,
      status: busy || !ready ? "pending" : "ready", text: busy ? "生成中… " + versionText(head) : !ready ? versionText(head) || "暂无成片" : "",
      ...cover(video.id),
      download: ready?.output?.downloadUrl || ""
    };
  }
  function results() {
    const hidden = new Set(jobs.map(job => job.videoId).filter(Boolean));
    const batchRows = data.batches.map(batch => ({ id: batch.id, kind: "agent", title: batch.title || "批量任务", lc: true, lcBatch: true, status: ["ready", "partial"].includes(batch.status) ? "ready" : "pending", text: `批量 · ${batch.status}` }));
    return [...jobs.map(job => ({ ...job })), ...data.videos.filter(video => !hidden.has(video.id)).map(videoResult), ...batchRows];
  }
  const projects = () => data.videos.map(video => ({ id: video.id, title: video.title || "未命名视频", poster: cover(video.id).poster || "", lc: true, video }));
  const videoById = id => data.videos.find(video => video.id === id);
  function storeVideo(video) {
    const index = data.videos.findIndex(row => row.id === video.id);
    if (index === -1) data.videos.unshift(video); else data.videos[index] = video;
    hooks.video(video);
  }
  async function refreshVideo(id) {
    const video = await api(`/api/videos/${encodeURIComponent(id)}`);
    storeVideo(video);
    return video;
  }
  async function pollVideo(id, n, onUpdate) {
    const started = Date.now();
    let failures = 0;
    while (Date.now() - started < 15 * 60 * 1000) {
      try {
        const video = await refreshVideo(id);
        failures = 0;
        const version = (n && video.versions.find(row => row.n === n)) || latestVersion(video);
        onUpdate?.(video, version);
        if (!version || ["ready", "failed", "canceled"].includes(version.status)) return { video, version };
      } catch (error) {
        if (++failures >= 5) throw new Error(`读取视频进度失败：${error.message}`);
      }
      await sleep(1000);
    }
    throw new Error("视频生成超时，请稍后到“我的项目”查看");
  }
  function download(video, n) {
    const version = (n && video?.versions?.find(row => row.n === n)) || readyVersion(video);
    const url = version?.status === "ready" ? version.output?.downloadUrl : "";
    if (!url) { hooks.flash("这个版本还没有可下载的成片"); return false; }
    const link = document.createElement("a");
    link.href = url;
    link.download = `${video.title || "LemonCut"}-v${version.n}.mp4`;
    document.body.append(link);
    link.click();
    link.remove();
    return true;
  }

  // ---------- 创作参数 ----------
  const state = { skillIds: [], templateId: "", voiceId: "", voiceOn: true, aspect: "9:16", seconds: 0, reference: null };
  const durations = [0, 15, 30, 60];
  const skillById = id => data.skills.find(item => item.id === id);
  const templateById = id => data.templates.find(item => item.id === id);
  const voice = () => data.voices.find(item => item.id === state.voiceId) || data.voices[0];
  // 工具栏按钮里的文字保持和原来差不多长，避免创作框换行
  const short = (text, max = 6) => {
    const value = String(text || "").trim();
    const head = /[\u4e00-\u9fff]/.test(value) ? value.split(/\s+/)[0] : value;
    return head.length > max ? head.slice(0, max) + "…" : head;
  };
  const voiceShort = item => short(String(item?.name || "").split("·").at(-1), 6);
  const labels = {
    skill: (empty = "不使用 Skill") => short(skillById(state.skillIds[0])?.name, 6) || empty,
    style: () => templateById(state.templateId) ? short(templateName(templateById(state.templateId)), 4) : "风格",
    params: () => `${state.aspect} / ${state.seconds ? state.seconds + "s" : "自动"}`,
    audio: on => on ? voiceShort(voice()) || "开启" : "自动配音"
  };
  function options() {
    const result = { aspect: state.aspect };
    if (state.seconds) result.targetSeconds = state.seconds;
    if (state.templateId) result.templateId = state.templateId;
    if (state.skillIds.length) result.skillIds = [...state.skillIds];
    if (state.voiceOn && voice()) result.voiceId = voice().id;
    if (state.reference) result.reference = { ...state.reference };
    return result;
  }

  // 菜单内容：沿用原弹层的结构与类名，只换选项
  const ratioShape = value => {
    const [width, height] = value.split(":").map(Number);
    const scale = 20 / Math.max(width, height);
    return `<i class="ratio-preview" aria-hidden="true" style="--ratio-w:${Math.round(width * scale)}px;--ratio-h:${Math.round(height * scale)}px"></i>`;
  };
  function choiceRow(action, value, label, active, glyph, extra = "", searchText = label) {
    return `<button class="menu-row model-choice" type="button" data-action="${action}" data-value="${esc(value)}" data-model-search-row data-search-text="${esc(searchText)}" aria-pressed="${active}" ${extra}>
      <span class="model-choice-content"><span class="model-choice-heading"><span class="model-choice-name">${esc(label)}</span></span></span>
      ${active ? `<span class="model-choice-check">${glyph("check", 15)}</span>` : ""}</button>`;
  }
  function menu(name, glyph) {
    if (name === "type") {
      return `<div class="model-mode-picker">${[["", "不使用 Skill"], ...data.skills.map(item => [item.id, item.name])].map(([id, label]) => {
        const active = id ? state.skillIds.includes(id) : !state.skillIds.length;
        return `<button class="menu-row model-choice" type="button" data-action="lc-skill" data-value="${esc(id)}" aria-pressed="${active}">${glyph("book", 18)}<span class="model-choice-name">${esc(label)}</span>${active ? `<span class="model-choice-check">${glyph("check", 14)}</span>` : ""}</button>`;
      }).join("")}<button class="menu-row model-choice" type="button" data-action="lc-skill-upload" aria-pressed="false">${glyph("up", 18)}<span class="model-choice-name">上传 Skill</span></button></div>`;
    }
    if (name === "model") {
      const groups = Object.entries(categoryNames).map(([key, title], index) => {
        const rows = data.templates.filter(item => item.category === key);
        if (!rows.length) return "";
        return `<details class="model-provider" data-model-provider ${rows.some(item => item.id === state.templateId) ? "open" : ""}>
          <summary class="menu-row model-provider-name"><span class="model-badge" aria-hidden="true">${glyph("template", 16)}</span>
            <span class="model-choice-content"><span class="model-choice-heading"><span class="model-choice-name">${esc(title)}</span></span><span class="model-choice-details">${rows.length} 套模板</span></span>${glyph("right", 14)}</summary>
          <div class="model-variants" id="model-variants-${index}">${rows.map(item => choiceRow("lc-style", item.id, templateName(item), item.id === state.templateId, glyph, "", `${title} ${templateName(item)} ${templateUse(item)}`)).join("")}</div></details>`;
      }).join("");
      return `<div class="model-picker model-picker-video">
        <div class="model-search-box">${glyph("search", 16)}<input class="menu-search model-search" type="search" data-model-search data-menu-search placeholder="搜索风格…" aria-label="搜索风格" autocomplete="off"></div>
        <section data-model-section aria-labelledby="featured-models"><h3 id="featured-models" class="menu-title">推荐</h3>
          ${choiceRow("lc-style", "", "AI 自动判断风格", !state.templateId, glyph, "", "AI 自动 默认")}
          ${data.skills.map(item => choiceRow("lc-skill", item.id, `Skill · ${item.name}`, state.skillIds.includes(item.id), glyph, "", `skill ${item.name} ${item.description || ""}`)).join("")}</section>
        <section data-model-section aria-labelledby="all-models"><h3 id="all-models" class="menu-title">全部风格模板</h3>${groups}</section>
        <p class="model-empty" data-model-empty hidden role="status">未找到匹配的风格</p></div>`;
    }
    if (name === "params") {
      const inert = (legend, values, current) => `<fieldset class="model-field"><legend>${legend}</legend><div class="option-row model-options">${values.map(value =>
        `<button class="option" type="button" disabled title="${UNSUPPORTED}" aria-pressed="${value === current}">${esc(value)}</button>`).join("")}</div></fieldset>`;
      return `<div class="menu-body model-config model-config-video model-config-params">
        <fieldset class="model-field"><legend>长宽比</legend><div class="option-row model-options model-options-ratio">${["9:16", "16:9"].map(value =>
          `<button class="option" type="button" data-action="lc-param" data-param="aspect" data-value="${value}" aria-pressed="${state.aspect === value}">${ratioShape(value)}${value}</button>`).join("")}</div></fieldset>
        <fieldset class="model-field"><legend>视频长度</legend><div class="option-row model-options model-options-seconds">${durations.map(value =>
          `<button class="option" type="button" data-action="lc-param" data-param="seconds" data-value="${value}" aria-pressed="${state.seconds === value}">${value ? value + "s" : "自动"}</button>`).join("")}</div></fieldset>
        ${inert("分辨率", ["480p", "720p", "1080p"], "720p")}${inert("输出数量", ["1", "2", "3", "4"], "1")}</div>`;
    }
    if (name === "advanced") {
      const current = voice();
      return `<div class="model-mode-picker">${data.voices.map(item => {
        const active = state.voiceOn && current?.id === item.id;
        return `<button class="menu-row model-choice" type="button" data-action="lc-voice" data-value="${esc(item.id)}" title="${esc(item.desc || "")}" aria-pressed="${active}">${glyph("music", 18)}<span class="model-choice-name">${esc(item.name)}</span>${active ? `<span class="model-choice-check">${glyph("check", 14)}</span>` : ""}</button>`;
      }).join("") || '<p class="model-empty" role="status">暂无可用配音</p>'}
        <button class="menu-row model-choice" type="button" data-action="lc-voice-sample" aria-pressed="false" ${current?.sampleUrl ? "" : "disabled"}>${glyph("play", 18)}<span class="model-choice-name">试听：${esc(current?.name || "—")}</span></button></div>`;
    }
    if (name === "skills") {
      return `<input class="menu-search" data-menu-search placeholder="搜索技能" aria-label="搜索技能">
        ${[["", "不使用 Skill"], ...data.skills.map(item => [item.id, item.name])].map(([id, label]) => {
          const active = id ? state.skillIds.includes(id) : !state.skillIds.length;
          return `<button class="menu-row" type="button" data-action="lc-skill" data-value="${esc(id)}" aria-selected="${active}">${glyph("spark", 15)}${esc(label)}${active ? `<span>${glyph("check", 13)}</span>` : ""}</button>`;
        }).join("")}`;
    }
    return null;
  }

  let samplePlayer;
  function choose(command, dataset) {
    const { value, param } = dataset;
    switch (command) {
      case "lc-skill": state.skillIds = !value || state.skillIds.includes(value) ? [] : [value]; return "refresh";
      case "lc-style": state.templateId = value; { const formats = templateById(value)?.formats; if (formats?.length && !formats.includes(state.aspect)) state.aspect = formats[0]; } return "refresh";
      case "lc-param":
        if (param === "aspect" && ["9:16", "16:9"].includes(value)) state.aspect = value;
        if (param === "seconds" && durations.includes(Number(value))) state.seconds = Number(value);
        return "menu";
      case "lc-voice": state.voiceId = value; state.voiceOn = true; return "menu";
      case "lc-voice-sample": {
        const current = voice();
        if (!current?.sampleUrl) { hooks.flash("这个配音没有试听文件"); return ""; }
        samplePlayer?.pause();
        samplePlayer = new Audio(current.sampleUrl);
        samplePlayer.play().then(() => hooks.flash(`正在试听：${current.name}`)).catch(error => hooks.flash(`试听失败：${error.message || "无法播放"}`));
        return "";
      }
      case "lc-skill-upload": uploadSkill(); return "close";
    }
    return "";
  }
  function uploadSkill() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".zip,.md,.skill";
    input.addEventListener("change", async () => {
      const file = input.files?.[0];
      if (!file) return;
      const form = new FormData();
      form.append("file", file);
      try {
        const skill = await api("/api/skills", { method: "POST", body: form, timeout: 60000 });
        await load(["skills"], true);
        if (skill?.id) state.skillIds = [skill.id];
        hooks.flash(`Skill 已上传：${skill?.name || file.name}`);
        hooks.changed();
      } catch (error) { hooks.flash(`上传 Skill 失败：${error.message}`, 6000); }
    }, { once: true });
    input.click();
  }
  function useItem(item) {
    if (!item) return false;
    if (item.lcKind === "template") {
      state.templateId = item.id;
      const formats = templateById(item.id)?.formats;
      if (formats?.length) state.aspect = formats[0];
      hooks.flash(`已选用风格：${item.title}`);
      return true;
    }
    if (item.lcKind === "skill") { state.skillIds = [item.id]; hooks.flash(`已选用 Skill：${item.title}`); return true; }
    if (item.lcKind === "talking") {
      const source = data.talkings.find(row => row.id === item.id);
      if (!source) return false;
      state.reference = { name: source.nameZh || source.nameEn, captions: source.captions || "" };
      if (["9:16", "16:9"].includes(source.aspect)) state.aspect = source.aspect;
      hooks.flash(`已把人物口播「${state.reference.name}」加为参考`);
      return true;
    }
    return false;
  }

  // ---------- 素材上传 ----------
  let draft = null;
  const attachments = [];
  async function ensureDraft() {
    if (!draft) draft = api("/api/agent/sessions", { method: "POST", body: { target: { kind: "draft", clientSessionId: uid() }, locale: window.MC_LANG === "zh" ? "zh-Hans" : "en" } }).catch(error => { draft = null; throw error; });
    return draft;
  }
  async function uploadFile(file, sessionId, row, onProgress) {
    const kind = file.type.startsWith("video/") ? "video" : file.type.startsWith("image/") ? "image" : "";
    if (!kind) throw new Error("只支持图片或视频");
    let remote = await api("/api/agent/attachments", { method: "POST", body: { sessionId, clientUploadId: uid(), name: file.name, kind, bytes: file.size } });
    row.lcId = remote.id;
    const size = remote.partBytes || 8 * 1024 * 1024;
    const have = new Set((remote.parts || []).map(part => part.index));
    const count = Math.max(1, Math.ceil(file.size / size));
    for (let index = 0; index < count; index++) {
      if (!have.has(index)) await api(`/api/agent/attachments/${remote.id}/parts/${index}`, { method: "POST", raw: file.slice(index * size, (index + 1) * size), timeout: 120000 });
      row.progress = (index + 1) / count;
      onProgress();
    }
    row.status = "processing";
    onProgress();
    remote = await api(`/api/agent/attachments/${remote.id}/complete`, { method: "POST", body: {} });
    const started = Date.now();
    while (remote.status === "processing" && Date.now() - started < 180000) {
      await sleep(1000);
      remote = await api(`/api/agent/attachments/${remote.id}`);
    }
    if (remote.status !== "ready") throw new Error(remote.error?.message || "素材处理失败");
    return remote;
  }
  function uploadAttachments(files) {
    for (const file of files) {
      const row = { id: uid(), name: file.name, kind: file.type.split("/")[0], status: "uploading", progress: 0, lcId: "" };
      attachments.push(row);
      hooks.attachments();
      (async () => {
        try {
          const session = await ensureDraft();
          await uploadFile(file, session.id, row, hooks.attachments);
          row.status = "ready";
        } catch (error) {
          row.status = "failed";
          row.error = error.message;
          hooks.flash(`素材「${file.name}」上传失败：${error.message}`, 6000);
        }
        hooks.attachments();
      })();
    }
  }
  async function removeAttachment(id) {
    const index = attachments.findIndex(row => row.id === id);
    if (index === -1) return;
    const [row] = attachments.splice(index, 1);
    hooks.attachments();
    if (row.lcId && row.status !== "failed") {
      try { await api(`/api/agent/attachments/${row.lcId}/remove`, { method: "POST", body: {} }); }
      catch (error) { hooks.flash(`移除素材失败：${error.message}`); }
    }
  }
  function attachmentLabel(row) {
    if (row.reference) return `口播参考 · ${row.name}`;
    if (row.status === "uploading") return `${row.name} · ${Math.round(row.progress * 100)}%`;
    if (row.status === "processing") return `${row.name} · 处理中`;
    if (row.status === "failed") return `${row.name} · 失败`;
    return row.name;
  }
  function composerAttachments() {
    const rows = attachments.map(row => ({ id: row.id, name: attachmentLabel(row), title: row.error || row.name }));
    if (state.reference) rows.unshift({ id: "lc-reference", name: `口播参考 · ${state.reference.name}`, title: state.reference.captions });
    return rows;
  }
  async function uploadToLibrary(files, done) {
    const list = [...files].filter(file => /^(image|video)\//.test(file.type));
    if (!list.length) { hooks.flash("资产库只支持图片或视频"); return; }
    hooks.flash(`正在上传 ${list.length} 个素材到 LemonCut 资产库…`);
    let session;
    try { session = await api("/api/agent/sessions", { method: "POST", body: { target: { kind: "draft", clientSessionId: `library-${uid()}` }, locale: window.MC_LANG === "zh" ? "zh-Hans" : "en" } }); }
    catch (error) { hooks.flash(`上传失败：${error.message}`, 6000); return; }
    let added = 0;
    for (const file of list) {
      try {
        const row = { progress: 0 };
        const remote = await uploadFile(file, session.id, row, () => {});
        await api("/api/library/adopt", { method: "POST", body: { attachmentId: remote.id } });
        added++;
      } catch (error) { hooks.flash(`素材「${file.name}」上传失败：${error.message}`, 6000); }
    }
    await load(["library"], true);
    if (added) hooks.flash(`已上传 ${added} 个素材到资产库`);
    done?.();
    hooks.changed();
  }
  async function useLibrary({ itemIds = [], videoIds = [] }) {
    if (!itemIds.length && !videoIds.length) { hooks.flash("没有可用的素材"); return false; }
    try {
      const session = await ensureDraft();
      const result = await api("/api/library/use", { method: "POST", body: { sessionId: session.id, ...(itemIds.length ? { itemIds } : {}), ...(videoIds.length ? { videoIds } : {}) } });
      for (const item of result?.attachments || []) {
        if (!attachments.some(row => row.lcId === item.id)) attachments.push({ id: uid(), name: item.name, kind: item.kind, status: item.status === "ready" ? "ready" : "processing", progress: 1, lcId: item.id });
      }
      hooks.attachments();
      hooks.flash(`已加入 ${result?.attachments?.length || 0} 个素材到创作框`);
      return true;
    } catch (error) { hooks.flash(`使用素材失败：${error.message}`, 6000); return false; }
  }

  // ---------- 资产库：人物与品牌色 ----------
  const swatch = hex => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320"><rect width="320" height="320" fill="${hex}"/></svg>`)}`;
  function libraryAssets() {
    return data.library.items.map(item => ({ id: item.id, title: item.name, name: item.name, kind: item.kind, src: item.thumbnailUrl, poster: item.thumbnailUrl, lc: true, lcLibrary: true }));
  }
  function elements() {
    return [
      ...data.library.people.map(person => ({ id: person.id, title: `${person.name} · ${person.count} 个素材`, tab: "元素", category: "角色", lcKind: "person" })),
      ...data.library.brand.colors.map(color => ({ id: color.hex, title: `${color.name || "品牌色"} ${color.hex}`, src: swatch(color.hex), tab: "品牌工具箱", category: "风格", lcKind: "color" }))
    ];
  }
  async function createElement(tab, text) {
    try {
      if (tab === "元素") {
        await api("/api/library/people", { method: "POST", body: { name: text } });
        hooks.flash(`已创建人物：${text}`);
      } else {
        const match = text.match(/#?([0-9a-f]{6}|[0-9a-f]{3})\b/i);
        if (!match) { hooks.flash("请输入颜色值，例如 #FFD400 品牌主色", 4000); return false; }
        const raw = match[1].length === 3 ? match[1].split("").map(char => char + char).join("") : match[1];
        const hex = `#${raw.toUpperCase()}`;
        const name = text.replace(match[0], "").trim() || "品牌色";
        const colors = [...data.library.brand.colors.filter(color => color.hex.toUpperCase() !== hex), { hex, name }];
        await api("/api/library/brand/colors", { method: "POST", body: { colors } });
        hooks.flash(`已保存品牌色：${name} ${hex}`);
      }
      await load(["library"], true);
      return true;
    } catch (error) { hooks.flash(`保存失败：${error.message}`, 6000); return false; }
  }
  async function removeLibraryItems(ids) {
    let removed = 0;
    for (const id of ids) {
      try { await api(`/api/library/items/${encodeURIComponent(id)}/remove`, { method: "POST", body: {} }); removed++; }
      catch (error) { hooks.flash(`删除失败：${error.message}`, 6000); }
    }
    await load(["library"], true);
    return removed;
  }

  // ---------- Agent ----------
  const pendingAsks = new Map();
  function pendingHTML(event, ctx, variant) {
    const v = variant === "dr" ? { row: "dr-outline", primary: "dr-accent", secondary: "dr-outline", form: "dr-form", field: "" } : { row: "menu-row", primary: "primary", secondary: "pill", form: "", field: "field" };
    const key = uid();
    pendingAsks.set(key, { ctx, event });
    const detail = event.detail;
    if (event.type === "confirm_required") {
      const changes = (detail.changes || []).map(change => typeof change === "string" ? change : [change.segmentLabel || change.label, change.fieldLabel, change.before && change.after ? `${change.before} → ${change.after}` : change.after].filter(Boolean).join(" · "));
      return `<p>${esc(event.summary || "Agent 准备修改，请确认：")}</p>${changes.length ? `<ul>${changes.map(text => `<li>${esc(text)}</li>`).join("")}</ul>` : ""}
        <div class="dialog-controls"><button type="button" class="${v.secondary}" data-lc="confirm" data-key="${key}" data-value="false">不修改</button><button type="button" class="${v.primary}" data-lc="confirm" data-key="${key}" data-value="true">确认修改</button></div>`;
    }
    if (detail.questions?.length) {
      return `<form class="${v.form}" data-lc-form="answers" data-key="${key}">${detail.questions.map(question => `<label class="${v.field}">${esc(question.label)}<input name="${esc(question.id)}" required maxlength="2000"></label>`).join("")}
        <div class="dialog-controls"><button class="${v.primary}" type="submit">回复 Agent</button></div></form>`;
    }
    if (detail.attachmentKind) {
      return `<p>${esc(detail.prompt || event.summary)}</p><p>需要上传视频作为参考：请关闭此窗口，用创作框左侧“+”上传后重新发送。</p>
        ${(detail.choices || []).map(choice => `<button type="button" class="${v.row}" data-lc="choice" data-key="${key}" data-value="${esc(choice.id)}">${esc(choice.label)}${choice.description ? ` · ${esc(choice.description)}` : ""}</button>`).join("")}`;
    }
    return `<p>${esc(detail.prompt || event.summary)}</p>${(detail.choices || []).map(choice => `<button type="button" class="${v.row}" data-lc="choice" data-key="${key}" data-value="${esc(choice.id)}">${esc(choice.label)}${choice.description ? ` · ${esc(choice.description)}` : ""}</button>`).join("")}
      <form class="${v.form}" data-lc-form="text" data-key="${key}"><label class="${v.field}">或者直接回复<input name="text" maxlength="2000" placeholder="输入你的回答"></label><div class="dialog-controls"><button class="${v.primary}" type="submit">回复 Agent</button></div></form>`;
  }
  async function reply(key, body) {
    const ask = pendingAsks.get(key);
    if (!ask) return;
    pendingAsks.delete(key);
    const { ctx, event } = ask;
    ctx.surface.closeAsk();
    ctx.progress("已回复，Agent 继续处理…");
    try {
      if (event.type === "confirm_required") {
        await api(`/api/agent/sessions/${ctx.sessionId}/confirm`, { method: "POST", body: { clientRequestId: uid(), runId: event.runId, confirmationId: event.detail.confirmationId, accept: body.accept } });
      } else {
        await api(`/api/agent/sessions/${ctx.sessionId}/messages`, { method: "POST", body: { clientMessageId: uid(), replyTo: { questionId: event.detail.questionId, ...body } } });
      }
    } catch (error) { ctx.fail(`回复 Agent 失败：${error.message}`); }
  }
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-lc]");
    if (!trigger) return;
    const { lc, key, value } = trigger.dataset;
    if (lc === "confirm") reply(key, { accept: value === "true" });
    if (lc === "choice") reply(key, { choiceId: value });
  });
  document.addEventListener("submit", event => {
    const form = event.target.closest("form[data-lc-form]");
    if (!form) return;
    event.preventDefault();
    event.stopPropagation();
    const values = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, String(value).trim()]));
    if (form.dataset.lcForm === "answers") reply(form.dataset.key, { answers: values });
    else if (values.text) reply(form.dataset.key, { text: values.text });
  }, true);

  async function follow(ctx, cursor) {
    const started = Date.now();
    let failures = 0;
    let ended = false;
    while (!ctx.finished) {
      if (Date.now() - started > 15 * 60 * 1000) { ctx.fail("Agent 处理超时"); return; }
      let page;
      try { page = await api(`/api/agent/sessions/${ctx.sessionId}/events?after=${cursor}&limit=100`); failures = 0; }
      catch (error) {
        if (++failures >= 5) { ctx.fail(`读取 Agent 进度失败：${error.message}`); return; }
        await sleep(2000);
        continue;
      }
      for (const event of page.events || []) {
        const detail = event.detail || {};
        switch (event.type) {
          case "step_started": ctx.progress(detail.label || event.summary); break;
          case "step_note": ctx.progress(detail.text || event.summary); break;
          case "tool_called": ctx.progress(detail.actionLabel || event.summary); break;
          case "tool_result": case "reference_progress": if (event.summary) ctx.progress(event.summary); break;
          case "ask_user": case "confirm_required": ctx.progress(event.type === "ask_user" ? "Agent 有问题需要你回答" : "Agent 等待你确认修改"); ctx.surface.ask(event.type === "ask_user" ? "Agent 提问" : "确认修改", (variant) => pendingHTML(event, ctx, variant)); break;
          case "video_created": case "video_version_queued": ctx.video(detail.videoId, detail.version); break;
          case "batch_created": ctx.progress(`已创建批量任务（${detail.count || 0} 条）`); load(["batches"], true); break;
          case "done": ended = true; ctx.done(detail, event); break;
          case "error": ended = true; ctx.fail(`Agent 出错：${detail.reason || event.summary || detail.code}`); break;
        }
      }
      cursor = page.nextCursor ?? cursor;
      if (page.hasMore) continue;
      if (ended && !["running", "waiting_question", "waiting_confirmation"].includes(page.state)) return;
      if (!ended && ["error", "canceled"].includes(page.state)) { ctx.fail(page.state === "canceled" ? "Agent 已取消" : "Agent 运行出错"); return; }
      await sleep(page.state === "running" ? 1000 : 1500);
    }
  }
  function runContext(sessionId, surface, handlers) {
    const ctx = {
      sessionId, surface, finished: false, videoId: "",
      progress: text => { if (text && !ctx.finished) handlers.progress(String(text)); },
      fail: message => { if (ctx.finished) return; ctx.finished = true; handlers.fail(message); },
      done: (detail, event) => {
        if (ctx.videoId || ["submitted", "new_video"].includes(detail.outcome) && detail.videoId) { if (!ctx.videoId) ctx.video(detail.videoId, detail.version); return; }
        if (detail.batchId) { ctx.finished = true; handlers.reply(detail.reply || "已创建批量任务，可在“智能体”里查看"); return; }
        ctx.finished = true;
        handlers.reply(detail.reply || event.summary || "Agent 已完成，没有生成新视频");
      },
      video: (videoId, version) => {
        if (!videoId || ctx.videoId) return;
        ctx.videoId = videoId;
        handlers.video(videoId);
        pollVideo(videoId, version, (video, row) => ctx.finished || handlers.progress(versionText(row)))
          .then(({ video, version: row }) => {
            ctx.finished = true;
            if (row?.status === "ready") handlers.ready(video, row);
            else handlers.fail(versionText(row) || "视频生成失败");
          })
          .catch(error => ctx.fail(error.message));
      }
    };
    return ctx;
  }

  // 首页创作：进度放在原有的“生成中…”结果卡里，提问/确认用原有对话框
  async function create({ text, kind }) {
    if (kind === "image") { hooks.flash(`${UNSUPPORTED}（图片生成）`); return false; }
    if (attachments.some(row => ["uploading", "processing"].includes(row.status))) { hooks.flash("素材还在上传处理，请稍候再发送"); return false; }
    const ready = attachments.filter(row => row.status === "ready" && row.lcId);
    const body = { clientMessageId: uid(), text, options: options(), ...(ready.length ? { attachmentIds: ready.map(row => row.lcId) } : {}) };
    const job = { id: `job-${uid()}`, kind: kind === "agent" ? "agent" : "video", title: text || "新视频", status: "pending", text: "生成中… 连接 LemonCut", lc: true, lcJob: true, request: body };
    jobs.unshift(job);
    const sessionPromise = draft || ensureDraft();
    draft = null;
    attachments.splice(0);
    state.reference = null;
    hooks.attachments();
    const update = text => { job.text = text; hooks.job(job); };
    const finish = () => { const index = jobs.indexOf(job); if (index !== -1) jobs.splice(index, 1); };
    (async () => {
      let session;
      try {
        session = await sessionPromise;
        job.sessionId = session.id;
        const receipt = await api(`/api/agent/sessions/${session.id}/messages`, { method: "POST", body });
        job.runId = receipt.runId;
        update("生成中… Agent 正在理解需求");
      } catch (error) {
        job.status = "failed"; job.failed = true; update(`创建失败：${error.message}`);
        hooks.flash(`创建视频失败：${error.message}`, 6000);
        return;
      }
      const surface = {
        ask: (title, html) => { job.ask = [title, html("app")]; hooks.overlay(...job.ask); },
        closeAsk: () => { job.ask = null; hooks.closeDialog(); }
      };
      const ctx = runContext(session.id, surface, {
        progress: text => update(`生成中… ${text}`),
        video: videoId => { job.videoId = videoId; update("生成中… 已提交渲染"); },
        ready: video => { finish(); load(["videos"], true).then(() => { hooks.changed(); hooks.flash(`视频已生成：${video.title || ""}`); }); },
        fail: message => { job.status = "failed"; job.failed = true; update(message); hooks.flash(message, 6000); },
        reply: message => { job.status = "failed"; job.failed = true; update(`Agent：${message}`); hooks.overlay("Agent 回复", `<p>${esc(message)}</p>`); }
      });
      follow(ctx, 0);
    })();
    return true;
  }

  // 成片页的追问：在 Director 的“添加剧集”对话框里进行
  async function followUp(videoId, text, surface) {
    let session;
    try {
      session = await api("/api/agent/sessions", { method: "POST", body: { target: { kind: "video", videoId }, locale: window.MC_LANG === "zh" ? "zh-Hans" : "en" } });
      await api(`/api/agent/sessions/${session.id}/messages`, { method: "POST", body: { clientMessageId: uid(), text } });
    } catch (error) { surface.fail(`发送失败：${error.message}`); return; }
    surface.progress("Agent 正在理解修改要求…");
    const ctx = runContext(session.id, surface, {
      progress: surface.progress,
      video: () => surface.progress("已提交新版本，正在生成…"),
      ready: (video, version) => surface.ready(video, version),
      fail: surface.fail,
      reply: surface.reply
    });
    ctx.video = ((original) => (id, version) => { if (id === videoId) original(id, version); })(ctx.video);
    follow(ctx, session.lastSeq || 0);
  }

  async function batchDetail(id) {
    try { return await api(`/api/agent/batches/${encodeURIComponent(id)}`); }
    catch (error) { hooks.flash(`读取批量任务失败：${error.message}`, 6000); return null; }
  }

  return {
    UNSUPPORTED, api, data, state, hooks, load, labels, menu, choose, useItem, templates, templateTile, skillTile, talkingTile, tutorialTile, categoryNames,
    pool, dress, cover, monthCount: () => { const now = new Date(); return data.videos.filter(video => { const at = new Date(video.createdAt); return at.getFullYear() === now.getFullYear() && at.getMonth() === now.getMonth(); }).length; },
    results, projects, videoById, refreshVideo, readyVersion, activeVersion, latestVersion, versionText, download, jobs,
    attachments, composerAttachments, uploadAttachments, removeAttachment, uploadToLibrary, useLibrary, libraryAssets, elements, createElement, removeLibraryItems,
    create, followUp, pendingHTML, batchDetail,
    connect(next) { Object.assign(hooks, next); }
  };
})();
