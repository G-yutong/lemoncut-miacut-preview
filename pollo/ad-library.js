"use strict";

window.polloAdLibrary = (() => {
  const adverts = [
    ["Rhinokey","🇬🇧",22,"9.6M","25","00:57","2026.09.14–2026.12.05","TikTok"],
    ["AJ Collection's","🇰🇿",112,"9.5M","63.6K","00:27","2026.03.08–2026.12.05","Facebook"],
    ["Silvercut","🇺🇸",176,"9.5M","66.2K","00:58","2024.08.20–2026.12.05","Facebook"],
    ["Beautiful Earth Boutique","🇺🇸",154,"9.5M","10.3K","00:22","2026.04.22–2026.12.05","TikTok"],
    ["Pilgrim","🇺🇸",45,"9.4M","62","00:31","2026.07.01–2026.12.05","TikTok"],
    ["Achilles","🇨🇦",200,"9.4M","41.3K","00:36","2026.03.12–2026.12.05","Facebook"],
    ["ZiviFashion","🇮🇳",36,"9.4M","18.4K","00:29","2026.09.19–2026.12.05","TikTok"],
    ["7th Avenue","🇺🇸",620,"9.4M","4.1K","00:32","2025.01.05–2026.12.05","Facebook"],
    ["Becoming the Ultimate Human with Gary Brecka","🇨🇦",239,"9.3M","65","00:26","2025.12.17–2026.12.05","Facebook"],
    ["AlphaInfuse","🇺🇸",51,"9.3M","9.7K","00:48","2026.08.01–2026.12.05","TikTok"]
  ].map(([name, flag, days, views, likes, duration, date, platform], id) => ({id,name,flag,days,views,likes,duration,date,platform}));
  const sortNames = ["广告浏览量","首次出现","互动量","点赞数","评论","分享","广告投放天数"];
  const initial = {
    platform: "全部", date: "任何时间", country: "所有国家/地区", media: "所有广告类型",
    views: "任何", days: "任何", likes: "点赞数", comments: "评论", shares: "分享",
    language: "任何", call: "任何", gender: "任何", age: "任何", landing: "任何",
    format: "视频时长", quality: "质量", resolution: "分辨率", size: "尺寸", spend: "任何", rate: "任何",
    ai: "全部", store: "电子商务平台", product: "产品类别"
  };
  const tags = ["非品牌广告","广告产品","TikTok 小店产品","含应用","含重定向链接","新广告","首次广告","重复广告","真人广告"];
  const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  let input = "";
  let query = "";
  let popup = "";
  let filters = {...initial};
  let pending = {...initial};
  let more = false;
  let sort = "广告浏览量";
  let descending = true;
  let selected = null;
  let modal = "";
  let helper;

  const title = name => escape(name);
  const choose = (name, value, pressed) =>
    `<button type="button" data-ad="${name}" data-value="${escape(value)}" aria-pressed="${pressed}">${escape(value)}</button>`;
  function segment(label, key, choices) {
    return `<fieldset><legend>${label}</legend><div class="ad-options">${choices.map(value => choose(key, value, pending[key] === value)).join("")}</div></fieldset>`;
  }

  function select(label, key, choices, hideLabel = false) {
    return `<label class="ad-select"><span ${hideLabel ? 'class="visually-hidden"' : ""}>${label}</span><select data-ad-param="${key}">${choices.map(option =>
      `<option ${option === pending[key] ? "selected" : ""}>${escape(option)}</option>`).join("")}</select></label>`;
  }

  const switches = items => `<div class="ad-options ad-toggles">${items.map(label =>
    choose("tag", label, !!pending[label])).join("")}</div>`;
  const volume = ["任何","1K+","10K+","100K+","1M+"];
  function advanced() {
    return `${select("语言","language",["任何","英语","中文","西班牙语","法语","日语"])}
      ${select("行动号召按钮","call",["任何","立即购物","了解更多","下载","立即注册"])}
      ${segment("观众","gender",["任何","男性","女性"])}
      ${select("年龄","age",["任何","18–24","25–34","35–44","45–54","55+"])}
      ${segment("着陆页网址","landing",["任何","着陆链接","无着陆链"])}
      ${switches(tags.slice(0,5))}
      <div class="ad-select-block"><span>格式/时长/分辨率</span>
      ${select("视频时长","format",["视频时长","0–15秒","15–30秒","30–60秒"],true)}
      ${select("质量","quality",["质量","标清","高清"],true)}
      ${select("分辨率","resolution",["分辨率","720p","1080p"],true)}
      ${select("尺寸","size",["尺寸","横屏","竖屏","方形"],true)}</div>
      ${select("广告支出（美元）","spend",["任何","$100+","$500+","$1000+"])}
      ${select("预计转化率","rate",["任何","1%+","3%+","5%+"])}
      <fieldset><legend>广告标签</legend>${switches(tags.slice(5))}</fieldset>
      ${segment("AI创意","ai",["全部","AI生成","非AI"])}
      <div class="ad-select-block"><span>详细分类</span>
        ${select("电子商务平台","store",["电子商务平台","Shopify","Amazon","TikTok Shop"],true)}
        ${select("产品类别","product",["产品类别","美妆","服饰","家居","电子产品"],true)}
      </div>`;
  }

  function filtersPopup() {
    return `<section class="ad-filters" aria-label="筛选器"><div class="ad-filter-content">
      ${segment("平台","platform",["全部","TikTok","Facebook"])}
      ${segment("日期范围","date",["任何时间","过去7天","过去30天","过去6个月","去年"])}
      ${select("国家/地区","country",["所有国家/地区","美国","英国","加拿大","印度","哈萨克斯坦"])}
      ${select("广告类型","media",["所有广告类型","视频","图片","轮播"])}
      ${select("广告浏览量","views",volume)}
      <div class="ad-options ad-view-chips">${volume.slice(1).map(value => choose("views",value,pending.views===value)).join("")}</div>
      ${select("广告投放天数","days",["任何","7+","30+","90+","180+"])}
      <div class="ad-select-block"><span>互动（点赞/评论/分享）</span>
        ${select("点赞数","likes",["点赞数",...volume.slice(1)],true)}${select("评论","comments",["评论",...volume.slice(1)],true)}${select("分享","shares",["分享",...volume.slice(1)],true)}
      </div>
      <button type="button" data-ad="advanced" aria-expanded="${more}">高级设置 ${helper("chevron",14)}</button>
      ${more ? advanced() : ""}</div>
      <footer><button data-ad="clear" type="button">清除</button><button data-ad="cancel" type="button">取消</button><button data-ad="save" type="button">保存</button></footer>
    </section>`;
  }

  const amount = value => parseFloat(value) * (value.endsWith("M") ? 1000000 : value.endsWith("K") ? 1000 : 1);
  function visibleAds() {
    const flags = {美国:"🇺🇸",英国:"🇬🇧",加拿大:"🇨🇦",印度:"🇮🇳",哈萨克斯坦:"🇰🇿"};
    const rows = adverts.filter(ad =>
      ad.name.toLowerCase().includes(query.toLowerCase()) &&
      (filters.platform === initial.platform || ad.platform === filters.platform) &&
      (!flags[filters.country] || ad.flag === flags[filters.country]) &&
      (filters.days === "任何" || ad.days >= parseInt(filters.days,10)) &&
      (filters.views === "任何" || amount(ad.views) >= amount(filters.views.replace("+",""))) &&
      (filters.likes === "点赞数" || amount(ad.likes) >= amount(filters.likes.replace("+","")))
    );
    const compare = {
      首次出现: (a,b) => a.date.localeCompare(b.date),
      广告投放天数: (a,b) => a.days-b.days,
      广告浏览量: (a,b) => amount(a.views)-amount(b.views)
    }[sort] || ((a,b) => amount(a.likes)-amount(b.likes));
    return rows.sort((a,b) => (descending ? -1 : 1) * compare(a,b));
  }

  function cards() {
    const gallery = window.polloMedia?.sections?.motion?.gallery || [];
    return visibleAds().map(ad => {
      const art = gallery[ad.id];
      const image = art?.poster ? `<div class="ad-blur" style="background-image:url('${escape(art.poster)}')"></div><img src="${escape(art.poster)}" alt="">` : "";
      const video = art?.video ? `<video src="${escape(art.video)}" playsinline muted preload="none" hidden></video>` : "";
      return `<article class="ad-card">
        <div class="ad-thumbnail">${image}${video}<span class="ad-date">${ad.date}</span><span class="ad-duration">${ad.duration}</span>
        <button class="ad-play" type="button" data-ad="play" data-value="${ad.id}" aria-label="预览 ${escape(ad.name)}">${helper("play",17)}</button>
        <div class="ad-media-tools"><button type="button" data-ad="mute" aria-label="取消静音预览" aria-pressed="false">${helper("mute",15)}</button><button type="button" data-ad="speed" aria-label="更改预览速度">1.0X</button></div></div>
        <div class="ad-card-caption"><strong>${escape(ad.name)} ${ad.flag}</strong><div class="ad-metrics"><span><b>${ad.days}</b>投放天数</span><span><b>${ad.views}</b>曝光量</span><span><b>${ad.likes}</b>点赞数</span></div>
        <div class="ad-card-actions"><button data-ad="analyse" data-value="${ad.id}" type="button">分析</button><button data-ad="clone" data-value="${ad.id}" type="button">克隆</button></div>
        </div></article>`;
    }).join("") || '<div class="ad-empty">暂无符合条件的广告</div>';
  }

  function body() {
    return `<div class="ad-heading"><button type="button" data-action="goto" data-value="marketing-studio" aria-label="返回">${helper("right",19)}</button>
        <h1>快速发现值得加大投放的高效社交广告</h1></div>
      <form class="ad-search"><input name="query" type="search" placeholder="按关键词、品牌、产品或网址搜索广告" value="${escape(input)}">
        <button type="button" data-ad="filters" aria-expanded="${popup==="filters"}">${helper("tune",17)} 筛选器</button>
        <button class="ad-search-submit" type="submit">${helper("search",16)}搜索 ${helper("coins",12)}3</button>${popup === "filters" ? filtersPopup() : ""}</form>
      <div class="ad-toolbar"><button type="button" data-ad="sort-menu" aria-expanded="${popup==="sort"}">${helper("list",15)}排序方式: <strong>${escape(sort)}</strong>${helper("chevron",12)}</button>
        ${popup === "sort" ? `<div class="ad-sort-menu">${sortNames.map(name => choose("sort",name,sort===name)).join("")}<hr>${["升序","降序"].map(name=>choose("direction",name,descending===(name==="降序"))).join("")}</div>` : ""}
      </div><div class="ad-grid">${cards()}</div>`;
  }

  function detail(open, ad) {
    let box = document.querySelector(".ad-detail");
    if (!open) { box?.close(); box?.remove(); return; }
    if (!box) {
      box = document.createElement("dialog");
      box.className = "ad-detail";
    }
    const item = window.polloMedia?.sections?.motion?.gallery?.[ad.id];
    box.innerHTML = `<header><h2>${title(ad.name)}</h2><button data-ad="close" type="button" aria-label="关闭">${helper("close",18)}</button></header>
      <div class="ad-detail-content">${item?.video ? `<video src="${escape(item.video)}" poster="${escape(item.poster || "")}" controls preload="metadata" playsinline></video>` : item?.poster ? `<img src="${escape(item.poster)}" alt="">` : ""}
      <p>${modal==="analyse" ? `投放天数 ${ad.days} · 曝光量 ${ad.views} · 点赞数 ${ad.likes}` : `${ad.platform} · ${ad.date}`}</p></div>`;
    box.addEventListener("close", () => box.remove(), {once:true});
    document.body.append(box);
    box.showModal();
  }

  function bind(container, onClone) {
    const section = container.querySelector(".ad-library");
    if (!section) return;
    const refresh = () => {
      const lastScroll=section.querySelector(".ad-filter-content")?.scrollTop || 0;
      section.innerHTML = body();
      const scroller=section.querySelector(".ad-filter-content");
      if (scroller) scroller.scrollTop=lastScroll;
    };
    section.addEventListener("input", event => {
      if (event.target.name === "query") input=event.target.value;
    });
    section.addEventListener("change", event => {
      if (event.target.dataset.adParam) pending[event.target.dataset.adParam]=event.target.value;
    });
    section.addEventListener("submit", event => {
      if (!event.target.matches(".ad-search")) return;
      event.preventDefault();
      query=input.trim();
      popup="";
      refresh();
    });
    section.addEventListener("click", event => {
      const element=event.target.closest("[data-ad]");
      if (!element) return;
      const {ad:command,value}=element.dataset;
      if (command==="clone") { onClone(adverts[Number(value)].name); return; }
      if (["play","mute","speed"].includes(command)) {
        const player=element.closest(".ad-thumbnail")?.querySelector("video");
        if (!player) {
          if (command==="play") {modal="detail";selected=adverts[Number(value)];detail(true,selected);}
          return;
        }
        if (command==="play") {
          if (!player.paused) {player.pause();element.innerHTML=helper("play",17);}
          else {
            player.hidden=false;
            player.play().then(()=>{element.innerHTML=helper("pause",17);}).catch(()=>{player.hidden=true;});
          }
        }
        if (command==="mute") {
          player.muted=!player.muted;
          element.innerHTML=helper(player.muted?"mute":"volume",15);
          element.setAttribute("aria-pressed",String(!player.muted));
        }
        if (command==="speed") {
          const rates=[1,1.25,1.5,2,.5];
          player.playbackRate=rates[(rates.indexOf(player.playbackRate)+1)%rates.length];
          element.textContent=`${player.playbackRate.toFixed(player.playbackRate===1.25?2:1)}X`;
        }
        return;
      }
      if (command==="detail" || command==="analyse") {
        modal=command;
        selected=adverts[Number(value)];
        detail(true,selected);
        return;
      }
      if (command==="filters") {
        pending={...filters};
        popup=popup==="filters"?"":"filters";
      } else if (command==="cancel") popup="";
      else if (command==="clear") pending={...initial};
      else if (command==="save") { filters={...pending}; popup=""; }
      else if (command==="advanced") more=!more;
      else if (command==="sort-menu") popup=popup==="sort"?"":"sort";
      else if (command==="sort") { sort=value; popup=""; }
      else if (command==="direction") { descending=value==="降序"; popup=""; }
      else if (command==="tag") pending[value]=!pending[value];
      else if (Object.hasOwn(pending,command)) pending[command]=value;
      refresh();
    });
    section.addEventListener("keydown", event => {
      if (event.key==="Escape" && popup) { popup="";refresh(); }
    });
  }

  document.addEventListener("click",event => {
    if (event.target.closest(".ad-detail [data-ad=close]")) detail(false,selected);
  });

  return {
    render(glyph) { helper=glyph; return `<section class="ad-library">${body()}</section>`; },
    bind
  };
})();
