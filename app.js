const confirmations = [
  {
    id: "count",
    title: "首批上架规模",
    description: "我建议先上 10 位明星，不是为了保守，而是为了验证 AI 在小样本里能否稳定输出可看内容。",
    options: ["10 位（推荐）", "15 位", "20 位"],
    selected: "10 位（推荐）",
  },
  {
    id: "source",
    title: "内容来源优先级",
    description: "第一阶段先以机场 / 私服图为主，因为内容密度更高，也更接近日常穿搭需求。",
    options: ["机场 + 私服（推荐）", "机场 + 私服 + 活动", "全都要"],
    selected: "机场 + 私服（推荐）",
  },
  {
    id: "review",
    title: "AI 结果校准方式",
    description: "建议首批只做抽样校验，不做重人工逐条审核，先看模型可用性和页面体验。",
    options: ["抽样校验（推荐）", "重点明星人工校验", "全部人工复核"],
    selected: "抽样校验（推荐）",
  },
];

const stars = [
  {
    name: "杨幂",
    reason: "机场图和私服内容量极高，用户认知强，适合做首页主入口。",
    tags: ["机场私服", "搜索量高", "内容稳定"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=high-end%20editorial%20portrait%20of%20a%20stylish%20Chinese%20female%20celebrity-inspired%20fashion%20figure%2C%20airport%20street%20style%2C%20designer%20coat%2C%20luxury%20bag%2C%20clean%20photography&image_size=portrait_4_3",
  },
  {
    name: "赵露思",
    reason: "甜感与日常感强，容易形成大范围模仿需求。",
    tags: ["日常感", "年轻用户", "高转评"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=soft%20fashion%20editorial%20portrait%20of%20a%20Chinese%20actress-inspired%20figure%2C%20casual%20street%20style%2C%20light%20coat%2C%20mini%20bag%2C%20natural%20urban%20background&image_size=portrait_4_3",
  },
  {
    name: "迪丽热巴",
    reason: "品牌感和辨识度强，适合测试高关注度内容的点击表现。",
    tags: ["辨识度高", "品牌感强", "话题性"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=luxury%20fashion%20portrait%20of%20a%20glamorous%20Chinese%20celebrity-inspired%20woman%2C%20black%20coat%2C%20statement%20handbag%2C%20urban%20night%20style%2C%20editorial%20lighting&image_size=portrait_4_3",
  },
  {
    name: "欧阳娜娜",
    reason: "年轻街头风明确，容易测出风格型搜索需求。",
    tags: ["街头风", "年轻化", "风格鲜明"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=young%20fashion%20editorial%20portrait%20of%20a%20Chinese%20celebrity-inspired%20girl%2C%20streetwear%20layers%2C%20boots%2C%20crossbody%20bag%2C%20cool%20city%20mood&image_size=portrait_4_3",
  },
  {
    name: "周雨彤",
    reason: "穿搭口碑稳定，适合验证风格型用户是否会收藏。",
    tags: ["穿搭口碑", "极简感", "收藏潜力"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=minimalist%20fashion%20portrait%20of%20a%20Chinese%20female%20celebrity-inspired%20figure%2C%20smart%20casual%20coat%2C%20leather%20bag%2C%20clean%20neutral%20editorial%20style&image_size=portrait_4_3",
  },
  {
    name: "白鹿",
    reason: "受众广，内容生态活跃，适合做泛流量样本。",
    tags: ["泛流量", "内容生态活跃", "受众广"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=bright%20fashion%20portrait%20of%20a%20Chinese%20actress-inspired%20woman%2C%20airport%20look%2C%20designer%20jacket%2C%20elegant%20boots%2C%20clean%20daylight&image_size=portrait_4_3",
  },
  {
    name: "虞书欣",
    reason: "甜酷和品牌混搭感强，适合测试风格标签与同款点击。",
    tags: ["甜酷", "品牌混搭", "风格强"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=playful%20fashion%20portrait%20of%20a%20Chinese%20celebrity-inspired%20woman%2C%20trendy%20luxury%20outfit%2C%20small%20bag%2C%20youthful%20editorial%20vibe&image_size=portrait_4_3",
  },
  {
    name: "宋妍霏",
    reason: "强风格标签明显，适合测试用户是否按风格而不是按明星找内容。",
    tags: ["强风格", "街拍感", "风格搜索"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=street%20fashion%20portrait%20of%20a%20Chinese%20female%20celebrity-inspired%20figure%2C%20bold%20layered%20outfit%2C%20boots%2C%20bag%2C%20magazine%20editorial&image_size=portrait_4_3",
  },
  {
    name: "刘雯",
    reason: "高质感样本，适合做成熟风格和高辨识单品测试。",
    tags: ["高质感", "成熟风格", "高辨识度"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=sophisticated%20fashion%20editorial%20portrait%20of%20a%20Chinese%20supermodel-inspired%20woman%2C%20tailored%20coat%2C%20luxury%20bag%2C%20refined%20street%20style&image_size=portrait_4_3",
  },
  {
    name: "金晨",
    reason: "日常穿搭接受度高，可作为轻奢和通勤风内容样本。",
    tags: ["通勤风", "轻奢感", "日常接受度高"],
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=clean%20fashion%20portrait%20of%20a%20Chinese%20celebrity-inspired%20woman%2C%20commuter%20style%2C%20neutral%20coat%2C%20structured%20bag%2C%20city%20street%20editorial&image_size=portrait_4_3",
  },
];

const feed = [
  {
    title: "杨幂机场私服",
    note: "黑色长外套 + 腋下包 + 短靴",
    badge: "高点击潜力",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=airport%20fashion%20editorial%20photo%20of%20a%20stylish%20Chinese%20woman%2C%20black%20long%20coat%2C%20designer%20shoulder%20bag%2C%20ankle%20boots%2C%20luxury%20street%20style&image_size=portrait_4_3",
  },
  {
    title: "赵露思日常穿搭",
    note: "浅色外套 + 小包 + 轻甜风",
    badge: "适合首屏",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=soft%20street%20style%20fashion%20photo%20of%20a%20young%20Chinese%20woman%2C%20light%20jacket%2C%20mini%20bag%2C%20gentle%20urban%20look%2C%20editorial&image_size=portrait_4_3",
  },
  {
    title: "周雨彤极简私服",
    note: "驼色外套 + 皮革手袋",
    badge: "收藏潜力",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=minimal%20fashion%20street%20style%20photo%20of%20a%20Chinese%20woman%2C%20camel%20coat%2C%20leather%20handbag%2C%20clean%20editorial%20composition&image_size=portrait_4_3",
  },
  {
    title: "欧阳娜娜街头感",
    note: "叠穿夹克 + 机能靴",
    badge: "风格搜索",
    image:
      "https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=urban%20streetwear%20fashion%20photo%20of%20a%20young%20Chinese%20woman%2C%20layered%20jacket%2C%20utility%20boots%2C%20crossbody%20bag%2C%20editorial%20street%20look&image_size=portrait_4_3",
  },
];

const items = [
  {
    id: "bag",
    title: "黑色腋下包",
    meta: ["同款", "包", "高优先级单品"],
    note: "适合验证用户是否会先点高辨识度配饰。",
  },
  {
    id: "coat",
    title: "长款深色外套",
    meta: ["同款", "外套", "首屏视觉主角"],
    note: "外套决定整张图的穿搭印象，适合放在第一屏。",
  },
  {
    id: "boots",
    title: "黑色短靴",
    meta: ["同款", "鞋", "补充点击点"],
    note: "鞋通常不是第一点击，但能测试完整拆解交互是否成立。",
  },
];

function renderConfirmations() {
  const root = document.getElementById("confirmations");
  root.innerHTML = confirmations
    .map(
      (item) => `
        <article class="confirmation-card">
          <span class="decision-card__label">需要确认</span>
          <strong>${item.title}</strong>
          <p>${item.description}</p>
          <div class="confirmation-card__options" data-id="${item.id}">
            ${item.options
              .map(
                (option) => `
                  <button class="${option === item.selected ? "is-selected" : ""}" type="button">
                    ${option}
                  </button>
                `
              )
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderStars() {
  const root = document.getElementById("stars");
  root.innerHTML = stars
    .map(
      (star) => `
        <article class="star-card">
          <img src="${star.image}" alt="${star.name} 风格样本" />
          <div class="star-card__body">
            <strong>${star.name}</strong>
            <p>${star.reason}</p>
            <div class="star-card__meta">
              ${star.tags.map((tag) => `<span>${tag}</span>`).join("")}
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFeed() {
  const root = document.getElementById("feed");
  root.innerHTML = feed
    .map(
      (card) => `
        <article class="feed-card">
          <img src="${card.image}" alt="${card.title}" />
          <div class="feed-card__body">
            <span class="badge">${card.badge}</span>
            <strong>${card.title}</strong>
            <p>${card.note}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderItems(activeId = "bag") {
  const root = document.getElementById("items");
  root.innerHTML = items
    .map(
      (item) => `
        <article class="item-card ${item.id === activeId ? "is-active" : ""}" data-item-card="${item.id}">
          <strong>${item.title}</strong>
          <div class="item-card__meta">
            ${item.meta.map((meta) => `<span>${meta}</span>`).join("")}
          </div>
          <p>${item.note}</p>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".hotspot").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.item === activeId);
  });
}

function bindEvents() {
  document.querySelectorAll(".confirmation-card__options").forEach((group) => {
    group.addEventListener("click", (event) => {
      const target = event.target.closest("button");
      if (!target) return;
      group.querySelectorAll("button").forEach((button) => button.classList.remove("is-selected"));
      target.classList.add("is-selected");
    });
  });

  document.querySelectorAll(".hotspot").forEach((button) => {
    button.addEventListener("click", () => {
      renderItems(button.dataset.item);
    });
  });
}

renderConfirmations();
renderStars();
renderFeed();
renderItems();
bindEvents();
