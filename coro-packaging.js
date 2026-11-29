(function () {
  const src = (file) => `../assets/coro/${file}`;
  const image = (file, alt, extra = "") => `<img alt="${alt}" loading="lazy" ${extra} data-src="${src(file)}" decoding="async">`;

  const observe = (scope) => {
    const items = scope.querySelectorAll(".coro-reveal");
    if (!("IntersectionObserver" in window)) { items.forEach((item) => item.classList.add("is-visible")); return; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    items.forEach((item, index) => { item.style.transitionDelay = `${Math.min(index * 42, 220)}ms`; observer.observe(item); });
  };

  const prepare = (root, title) => {
    document.documentElement.classList.add("coro-theme");
    document.body.classList.add("coro-body");
    document.title = title;
    root.className = "coro";
  };

  const nav = (href, label) => `<header class="coro-nav"><a href="../index.html">徐英轩</a><a href="${href}">${label}</a></header>`;

  const project = () => `
    ${nav("../index.html", "HOME")}
    <main class="coro-project">
      <section class="coro-hero">
        <div class="coro-hero__heading coro-reveal"><p>PACKAGING DESIGN / 2026</p><h1>CORO<br><span>MATCHA</span></h1><strong>风味速溶黑咖啡包装系统</strong></div>
        <figure class="coro-hero__image">${image("3.jpg", "CORO MATCHA 咖啡包装系列", "fetchpriority=\"high\"")}</figure>
      </section>
      <section class="coro-project__intro coro-reveal"><p class="coro-index">01 / PACKAGING SYSTEM</p><div><h2>颜色、风味与日常饮用场景，<br>被组织为一套可识别的产品语言。</h2><p>通过橙色、蜜桃色与抹茶绿色的风味识别，CORO MATCHA 将包装从单品呈现延展为一组具有商业传播感的产品视觉。</p><a href="./case-study.html?project=soft-power">VIEW PRODUCT SCENE DEVELOPMENT <span>↘</span></a></div></section>
      <section class="coro-project__spread coro-reveal"><figure>${image("1.jpg", "CORO 咖啡品牌概念页")}</figure><figure>${image("2.jpg", "CORO 冻干黑咖啡产品介绍页")}</figure></section>
    </main>`;

  const archive = () => `
    ${nav("./soft-power.html", "PROJECT OVERVIEW")}
    <main class="coro-archive">
      <header class="coro-archive__masthead coro-reveal"><p>PACKAGING DESIGN / VISUAL EXTENSION</p><h1>CORO MATCHA</h1><div><span>FLAVORED BLACK COFFEE</span><span>ORANGE · PEACH · MATCHA</span></div></header>
      <section class="coro-system coro-reveal"><div><p class="coro-index">PACKAGING SYSTEM</p><h2>三种风味，<br>一套清晰的识别系统。</h2></div><div class="coro-system__visuals"><figure>${image("7.jpg", "CORO MATCHA 产品与条装包装")}</figure><figure>${image("8.jpg", "CORO MATCHA 三款风味包装")}</figure></div></section>

      <section class="coro-scenes">
        <header class="coro-scenes__heading coro-reveal"><p class="coro-index">05</p><div><p>PRODUCT SCENE DEVELOPMENT</p><h2>产品场景延展</h2><span>The packaging system was extended into a series of commercial product scenes, using different materials, lighting conditions, and lifestyle contexts to express the personality of each flavor.</span><span>在完成包装系统后，我进一步通过不同材质、光线和生活方式场景，将三种风味延展为具有商业传播感的产品视觉。</span></div></header>
        <div class="coro-scene-tags coro-reveal"><div><b>SOFT LUXURY</b><span>柔和轻奢</span></div><div><b>SUMMER LIFESTYLE</b><span>夏日生活方式</span></div><div><b>COLORFUL PRODUCT SYSTEM</b><span>多彩产品系统</span></div></div>

        <article class="coro-scene coro-scene--luxury">
          <figure class="coro-reveal">${image("10.png", "蓝色缎面与手持 CORO MATCHA 包装")}</figure>
          <div class="coro-scene__copy coro-reveal"><p class="coro-index">SCENE 01</p><h3>SOFT LUXURY</h3><p class="coro-lead">以天蓝色缎面、白色布料与女性手部细节，营造清新、治愈、柔和的轻奢产品氛围。</p><dl><div><dt>MATERIAL</dt><dd>Blue Satin · White Satin · Soft Skin</dd></div><div><dt>LIGHTING</dt><dd>Even Soft Light · No Hard Shadow</dd></div><div><dt>MOOD</dt><dd>Fresh · Gentle · Refined</dd></div></dl><details><summary>ART DIRECTION <span>+</span></summary><p>以丝绸光泽、自然褶皱、白色方圆美甲与浅景深建立触感。焦点始终落在手部与包装盒上，让低饱和蓝白空间衬托橙色包装的明亮感。</p></details></div>
        </article>

        <article class="coro-scene coro-scene--lineup">
          <div class="coro-scene__title coro-reveal"><p class="coro-index">SCENE 02</p><h3>FLAVOR LINEUP</h3><p>统一的陈列方式让不同风味能够被快速识别，同时保持完整的系列感。</p></div><figure class="coro-reveal">${image("5.jpg", "CORO MATCHA 三种风味产品系列")}</figure><div class="coro-flavors coro-reveal"><div><i class="orange"></i><b>ORANGE</b><span>橙色包装</span></div><div><i class="peach"></i><b>PEACH</b><span>黄色与粉色包装</span></div><div><i class="matcha"></i><b>MATCHA</b><span>抹茶绿色包装</span></div></div><p class="coro-lineup__summary coro-reveal">A unified display system makes flavor differences immediately visible.</p>
        </article>

        <article class="coro-scene coro-scene--summer">
          <div class="coro-scene__title coro-reveal"><p class="coro-index">SCENE 03</p><h3>SUMMER LIFESTYLE</h3></div><figure class="coro-reveal">${image("9.jpg", "CORO MATCHA 三款包装的手部互动场景")}</figure><div class="coro-scene--summer__copy coro-reveal"><p>通过自然手部动作，将包装从静态产品转化为轻松、年轻的日常饮用场景。</p><span>Blue sky, soft daylight, and a natural hand gesture turn the static package into a light and youthful everyday ritual.</span></div>
        </article>
      </section>

      <section class="coro-experience coro-reveal"><header><p>FROM PACKAGE TO EXPERIENCE</p><span>从包装到体验</span></header><div><article><b>01</b><h3>DEFINE THE FLAVOR</h3><p>通过色彩和包装版式建立风味识别。</p></article><article><b>02</b><h3>DESIGN THE SCENE</h3><p>根据产品调性选择材质、光线和生活方式。</p></article><article><b>03</b><h3>CREATE THE IMAGE</h3><p>通过AI生成、筛选和后期合成完成商业视觉。</p></article></div><footer><p>The product scenes are not independent images. They are visual extensions of the packaging system, designed to make the product more tangible, memorable, and emotionally accessible.</p><p>产品场景并不是独立的效果图，而是包装系统在不同材质、光线和使用情境中的视觉延伸，让产品更加具体、易记，也更容易建立情感联想。</p></footer></section>
    </main>`;

  window.renderCoroProject = (root) => { if (!root) return; prepare(root, "CORO MATCHA 咖啡包装 — 徐英轩"); root.innerHTML = project(); observe(root); };
  window.renderCoroArchive = (root) => { if (!root) return; prepare(root, "CORO MATCHA — Product Scene Development"); root.innerHTML = archive(); observe(root); };
  if (document.body.dataset.slug === "soft-power") {
    const entryScale = document.createElement("link");
    entryScale.rel = "stylesheet";
    entryScale.href = "../coro-overrides.css";
    document.head.appendChild(entryScale);
    window.renderCoroProject(document.getElementById("project"));
  }
})();
