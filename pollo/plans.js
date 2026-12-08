"use strict";

window.polloPlans = (() => {
  const plans = [
    { name: "基础版", monthly: "15.00", annual: "12.00", credits: [400], parallel: 2 },
    { name: "Pro", monthly: "29.00", annual: "14.50", credits: [800, 2000, 3000], parallel: 3 },
    { name: "至尊版", monthly: "129.00", annual: "99.00", credits: [5000, 8000, 12000], parallel: 5 }
  ];
  const credits = new Map(plans.map(plan => [plan.name, plan.credits[0]]));
  const offers = [
    ["Grok Imagine Image", 365], ["Wan 3.0", 7], ["MiniMax H3", 7], ["LemonCut 智能体", 7],
    ["GPT Image 2.5", 10], ["Nano Banana Pro", 10], ["Seedream 5.0 Lite", 365],
    ["Seedream 4.5", 365], ["Kling V3 Omni Image", 365], ["GPT Image 2", 365], ["Nano Banana 2", 365]
  ];
  const packs = [
    {amount:300,price:18},{amount:800,price:36,previous:48,discount:25},
    {amount:2000,price:72,previous:120,discount:40},{amount:5000,price:165,previous:300,discount:45},
    {amount:10000,price:300,previous:600,discount:50},{amount:20000,price:480,previous:1200,discount:60}
  ];

  let yearly = true;
  let pack = packs[2];
  const format = amount => amount.toLocaleString("en-US");
  const compact = amount => amount >= 1000 ? `${amount / 1000}K` : amount;

  function render(glyph, account = "免费版") {
    const cards = plans.map(plan => {
      const highlighted = plan.name === "Pro";
      const quantity = credits.get(plan.name);
      const facts = [
        `${format(quantity)} 额度/月`, `最多 ${format(quantity / 5)} 视频/月`, `最多 ${format(quantity)} 张图片/月`,
        `${plan.parallel} 个并行任务`, "可使用所有模型", "可使用 LemonCut 全部风格模板",
        "解锁移动端和网页端的全部功能", "更快的生成速度", "无水印输出",
        plan.parallel === 2 ? "标准支持" : "优先客服支持"
      ];
      return `<article class="pricing-card ${highlighted ? "pricing-featured" : ""}">
        ${highlighted ? '<div class="pricing-ribbon">最受欢迎</div>' : ""}
        <h3>${plan.name}${highlighted && yearly ? "<em>限时抢购 50% 折扣</em>" : ""}</h3>
        <div class="pricing-cost"><b>$${yearly ? plan.annual : plan.monthly}</b><span>${yearly ? `<del>$${plan.monthly}</del> / 月<br>按年计费` : "/ 月"}</span></div>
        <div class="pricing-credits">${plan.credits.length === 1 ? glyph("check",16) + "每月包含 400 额度" : plan.credits.map(amount =>
          `<button type="button" data-action="pricing-credits" data-plan="${plan.name}" data-value="${amount}" aria-pressed="${quantity === amount}">${compact(amount)}</button>`).join("")}</div>
        <button class="pricing-buy" type="button" data-action="mock-plan" data-value="${plan.name}">立即购买</button>
        <ul>${facts.map(fact => `<li>${glyph("check",15)}${fact}</li>`).join("")}
        <li>${glyph("check",15)}<button type="button" data-action="pricing-packs">购买附加额度包</button></li></ul>
        <div class="pricing-offers"><strong>无限及免费生成</strong><details><summary>了解更多</summary><ul>${(plan.parallel === 5 ? offers : offers.slice(0,1)).map(([name,days]) => `<li>${name}<span>${days}天无限次生成</span></li>`).join("")}</ul></details>
        <p>Grok Imagine Image<span>365天无限次生成</span></p></div>
      </article>`;
    }).join("");
    return `<header class="pricing-head"><h2 id="dialog-title">套餐与定价</h2><p>超过 100 万创意团队、营销人员和设计师的首选</p>
      <div class="pricing-cycle"><button type="button" data-action="billing" data-value="month" aria-pressed="${!yearly}">每月</button>
      <button type="button" data-action="billing" data-value="year" aria-pressed="${yearly}">年付 <small>最高可享 50% 优惠</small></button></div></header>
      <div class="pricing-cards">${cards}</div>
      <section id="pricing-packs" class="pricing-packs"><h3>积分包</h3><h2>需要更多额度？随时充值</h2>
        <p>需要 Pro（2,000 额度或更高）或 Ultra。附加额度永不过期。</p>
        <div class="pricing-pack-grid">${packs.map(item=>`<button type="button" data-action="pick-pricing-pack" data-value="${item.amount}" aria-pressed="${pack===item}">
          ${item.discount ? `<span>${item.discount}% 折扣</span>` : ""}<strong>${format(item.amount)}</strong><b>$${item.price.toFixed(2)}</b>${item.previous ? `<del>$${format(item.previous)}</del>` : ""}</button>`).join("")}</div>
        <div class="pricing-pack-summary"><div><strong>已选择：${format(pack.amount)} 额度 · $${pack.price}</strong><p>最多可生成 ${format(pack.amount/5)} 个视频 · $${(pack.price/pack.amount).toFixed(3)}/额度</p></div>
          <button type="button" data-action="${account==="至尊版" || account==="Pro" && credits.get("Pro")>=2000 ? "simulate-pack" : "pricing-plan-top"}">${account==="至尊版" || account==="Pro" && credits.get("Pro")>=2000 ? "购买" : "升级解锁"}</button><button type="button" data-action="pricing-plan-top">返回</button></div>
      </section>
      <footer class="pricing-disclosure"><p>以上价格不含增值税及地方税，具体税费将于结算时计算。</p><p>在访问高峰期，无限制使用可能会触发动态限速。</p><p>支持以下安全支付方式：</p></footer>`;
  }

  return {
    render,
    validPlan: name => credits.has(name),
    selectedPack: () => pack,
    choosePack(amount) { pack=packs.find(item=>item.amount===amount) || pack; },
    chooseCycle: cycle => { yearly = cycle === "year"; },
    chooseCredits(name, amount) {
      const plan = plans.find(row => row.name === name);
      if (plan?.credits.includes(amount)) credits.set(name, amount);
    }
  };
})();
