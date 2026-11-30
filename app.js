const categories = [
  {
    index: "01",
    title: "AI VIDEO CREATION",
    chinese: "AI影像创作",
    projects: [
      { title: "吾茶白｜AI品牌宣传片", direction: "BEMYTEA · AI Brand Film", type: "品牌叙事 · IP角色叙事 · AI影像创作", href: "./collection/fountain-container.html", image: "./assets/optimized/bemytea/film/shots/07-1920-e97bb79e67.webp", mobileImage: "./assets/home-mobile/bemytea.webp" },
      { title: "奥德赛｜AI商业短视频", direction: "ODYSSEY · AI Commercial Short", type: "经典桥段再创作 · 品牌概念联名 · AI影像创作", href: "./collection/signal-noise.html", image: "./assets/ai-commercial-cover.webp", mobileImage: "./assets/home-mobile/aodesai.webp" },
      { title: "雨咪power｜猫粮产品TVC", direction: "YUMI POWER · Product Commercial", type: "幻想式开场 · 剧情反转 · AI动画创作", href: "./collection/mild-weather.html", image: "./assets/ai-brand-film/home-hover.webp", mobileImage: "./assets/home-mobile/yumi.webp" }
    ]
  },
  {
    index: "02",
    title: "COMMERCIAL VIDEO & CREATIVE PROCESS",
    chinese: "商业视频与创作流程",
    projects: [
      { title: "小红书 × 钛动｜海外短视频内容工作流", direction: "REDNOTE × TEC-DO · Short-form Content Workflow", type: "素材筛选 · AI辅助制作 · 内容质检", href: "./projects/xiaohongshu-tecdo/index.html", image: "./assets/xiaohongshu-tecdo/home-hover-new.webp", mobileImage: "./assets/home-mobile/xiaohongshu.webp" },
      { title: "携程 Trip TT｜剧情类商业短视频", direction: "TRIP TT · Narrative Commercial Shorts", type: "甲方脚本转化 · AI影像制作 · 广告情节融合", date: "2026", href: "./projects/trip-tt/index.html", image: "./assets/trip-tt/home-hover.webp", mobileImage: "./assets/home-mobile/trip-tt.webp" }
    ]
  },
  {
    index: "03",
    title: "CHARACTERS & VISUAL STORYTELLING",
    chinese: "角色与视觉叙事",
    projects: [
      { title: "NEON RESONANCE｜虚拟乐队视觉企划", direction: "Virtual Band · Character & Graphic Design", type: "成员角色设定 · 乐队平面视觉 · AI视觉创作", href: "./projects/neon-resonance/index.html", image: "./assets/neon-resonance/scenes/10-band.webp", mobileImage: "./assets/home-mobile/neon.webp" },
      { title: "莫光｜虚拟角色叙事视觉", direction: "MO GUANG · Character & Visual Narrative", type: "实验影像 · 感官叙事 · AI视觉创作", href: "./collection/the-listening-room.html", image: "./assets/mo-guang/1.jpg", mobileImage: "./assets/home-mobile/moguang.webp" }
    ]
  },
  {
    index: "04",
    title: "INTERACTIVE CREATION",
    chinese: "交互创作",
    projects: [
      { title: "TOWER BATTLE｜Vibe Coding 互动游戏", direction: "Interactive Game · AI-assisted Coding", type: "游戏视觉 · 玩法与交互实现 · 迭代修改", date: "2026", href: "./projects/tower-battle/index.html", image: "./assets/tower-battle/home-hover.jpg", mobileImage: "./assets/home-mobile/tower-battle.webp" }
    ]
  }
];

const desktopList = document.querySelector(".desktop-list");
const mobileGrid = document.querySelector(".mobile-grid");

const projectMarkup = (project, mobile = false) => {
  const visual = `<div class="project-image" aria-hidden="true"><img data-src="${mobile && project.mobileImage ? project.mobileImage : project.image}" alt="" decoding="async"${mobile ? ' loading="lazy"' : ''} /></div>`;
  const date = Object.prototype.hasOwnProperty.call(project, "date") ? project.date : "2026";
  const pending = project.pending || !project.href;
  const content = `
    <span class="project-name">${project.title}</span>
    <span class="project-direction">${project.direction}</span>
    <span class="project-meta">${project.type}${date ? `<span aria-hidden="true"> · </span>${date}` : ""}</span>`;

  if (mobile) {
    return pending
      ? `<article class="mobile-card mobile-card--pending" aria-label="${project.title}，案例整理中">${visual}<span class="mobile-card__copy">${content}</span></article>`
      : `<a class="mobile-card" href="${project.href}" aria-label="查看 ${project.title}">${visual}<span class="mobile-card__copy">${content}</span></a>`;
  }
  return pending
    ? `<article class="project-row project-row--pending" aria-label="${project.title}，案例整理中"><span class="project-copy">${content}</span><span class="project-wash" aria-hidden="true"></span>${visual}</article>`
    : `<a class="project-row" href="${project.href}" aria-label="查看 ${project.title}"><span class="project-copy">${content}</span><span class="project-wash" aria-hidden="true"></span>${visual}</a>`;
};

categories.forEach((category) => {
  desktopList.insertAdjacentHTML("beforeend", `
    <section class="project-column" aria-labelledby="category-${category.index}">
      <header class="category-heading">
        <p>${category.index} / ${category.title}</p>
        <h2 id="category-${category.index}">${category.chinese}</h2>
        <span>${String(category.projects.length).padStart(2, "0")} ${category.projects.length === 1 ? "PROJECT" : "PROJECTS"}</span>
      </header>
      <div class="project-column__list">${category.projects.map((project) => projectMarkup(project)).join("")}</div>
    </section>`);

  mobileGrid.insertAdjacentHTML("beforeend", `
    <section class="mobile-category" aria-labelledby="mobile-category-${category.index}">
      <header class="category-heading">
        <p>${category.index} / ${category.title}</p>
        <h2 id="mobile-category-${category.index}">${category.chinese}</h2>
        <span>${String(category.projects.length).padStart(2, "0")} ${category.projects.length === 1 ? "PROJECT" : "PROJECTS"}</span>
      </header>
      <div class="mobile-category__list">${category.projects.map((project) => projectMarkup(project, true)).join("")}</div>
    </section>`);
});

const menuButton = document.querySelector(".menu-button");
const menuPanel = document.querySelector(".menu-panel");
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menuPanel.classList.toggle("is-open", !expanded);
  menuPanel.setAttribute("aria-hidden", String(expanded));
});
menuPanel.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => menuButton.click()));

const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll(".mobile-card").forEach((card, index) => {
  card.style.transitionDelay = `${Math.min(index % 2, 1) * 80}ms`;
  observer.observe(card);
  if (card.classList.contains("mobile-card--pending")) return;
  card.addEventListener("click", (event) => {
    if (!card.classList.contains("is-active")) {
      event.preventDefault();
      if (card.classList.contains("is-loading")) return;
      document.querySelectorAll(".mobile-card.is-active").forEach((item) => item.classList.remove("is-active"));
      const image = card.querySelector("img[data-src]");
      const activate = () => {
        card.classList.remove("is-loading");
        card.removeAttribute("aria-busy");
        card.classList.add("is-active");
      };
      if (image && !(image.complete && image.currentSrc)) {
        card.classList.add("is-loading");
        card.setAttribute("aria-busy", "true");
        image.addEventListener("load", activate, { once: true });
        image.addEventListener("error", activate, { once: true });
        if (window.PortfolioMedia) window.PortfolioMedia.hydrateImage(image, false);
      } else {
        activate();
      }
    }
  });
});
