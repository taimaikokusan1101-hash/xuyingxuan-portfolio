(function () {
  const image = (name) => `../assets/mo-guang/${name}`;
  const img = (name, alt, extra = "") => `<img alt="${alt}" loading="lazy" ${extra} data-src="${image(name)}" decoding="async">`;

  const observeReveals = (scope) => {
    const items = scope.querySelectorAll(".mg-reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 36, 220)}ms`;
      observer.observe(item);
    });
  };

  const prepare = (root, title) => {
    document.documentElement.classList.add("mo-guang-theme");
    document.body.classList.add("mo-guang-body");
    document.title = title;
    root.className = "mo-guang";
  };

  const nav = (back, label) => `
    <header class="mg-nav">
      <a class="mg-nav__brand" href="../index.html">徐英轩</a>
      <a class="mg-nav__link" href="${back}">${label}</a>
    </header>`;

  const overviewCopy = `
    <p>莫光，意为“生来无光，与暗共生”。</p>
    <p>她先天双目失明，拥有重度白化与雀斑，颈部刻有致命位置的刺青。</p>
    <p>她无法通过视觉认识世界，只能依靠听觉、触觉、温度与痛觉感知一切。</p>
    <p>在长期的情感虐待与精神压迫中，她逐渐形成了对亲密关系的恐惧，并用自我隔绝保护自己不再受到伤害。</p>`;

  const projectMarkup = () => `
    ${nav("../index.html", "HOME")}
    <main class="mg-project-page">
      <section class="mg-project-hero">
        <figure class="mg-project-hero__image">${img("1.jpg", "莫光：废墟中的人物主视觉", "fetchpriority=\"high\"")}</figure>
        <div class="mg-project-hero__veil"></div>
        <div class="mg-project-hero__number">01 / 09</div>
        <div class="mg-project-hero__copy mg-reveal">
          <p class="mg-kicker">EXPERIMENTAL AI CHARACTER NARRATIVE</p>
          <h1><span>莫光</span>MO GUANG</h1>
          <p class="mg-project-hero__subtitle">生来无光，与暗共生</p>
          <p class="mg-project-hero__english">BORN WITHOUT LIGHT, LIVING WITH DARKNESS</p>
        </div>
        <p class="mg-scroll">SCROLL TO EXPLORE</p>
      </section>

      <section class="mg-project-intro mg-reveal">
        <div class="mg-section-label"><span>01</span><p>PROJECT<br>ENTRY</p></div>
        <div class="mg-project-intro__body">
          <p class="mg-lead">一个关于失明、创伤、自我隔绝以及渴望被爱的虚拟人物研究。</p>
          <p class="mg-muted">A virtual character study exploring blindness, trauma, self-isolation, and the painful desire to be loved.</p>
          <div class="mg-project-intro__rule"></div>
          <p class="mg-project-intro__meta">2026 · AI CHARACTER DESIGN · VISUAL STORYTELLING · CONCEPT ART · DIGITAL COMPOSITING</p>
          <a class="mg-enter" href="./case-study.html?project=the-listening-room">ENTER VISUAL NARRATIVE <span>↘</span></a>
        </div>
      </section>

      <section class="mg-project-preview mg-reveal" aria-label="项目视觉预览">
        <figure>${img("6.png", "莫光人物特征设定")}<figcaption>CHARACTER SYSTEM / FACIAL STRUCTURE</figcaption></figure>
        <div class="mg-project-preview__words"><span>SOUND</span><span>TOUCH</span><span>TEMPERATURE</span><span>PAIN</span></div>
        <figure>${img("4.jpg", "莫光碎裂镜面视觉")}<figcaption>VISUAL NARRATIVE / FRACTURED SELF</figcaption></figure>
      </section>
    </main>`;

  const sectionHeading = (number, title, chinese = "") => `
    <header class="mg-section-heading mg-reveal">
      <p class="mg-section-heading__number">${number}</p>
      <div><p class="mg-kicker">SECTION / ${number}</p><h2>${title}</h2>${chinese ? `<p class="mg-section-heading__chinese">${chinese}</p>` : ""}</div>
    </header>`;

  const feature = (number, file, title, description) => `
    <figure class="mg-feature mg-reveal">
      <div class="mg-feature__image">${img(file, `莫光人物特征 ${number}`)}</div>
      <figcaption><span>${number}</span><strong>${title}</strong>${description ? `<em>${description}</em>` : ""}</figcaption>
    </figure>`;

  const archiveMarkup = () => `
    ${nav("./the-listening-room.html", "PROJECT OVERVIEW")}
    <main class="mg-archive-page">
      <section class="mg-archive-hero">
        <figure class="mg-archive-hero__image">${img("1.jpg", "莫光首屏叙事主视觉", "fetchpriority=\"high\"")}</figure>
        <div class="mg-archive-hero__veil"></div>
        <p class="mg-archive-hero__number">01 / 09</p>
        <div class="mg-archive-hero__copy mg-reveal">
          <p class="mg-kicker">EXPERIMENTAL AI CHARACTER NARRATIVE</p>
          <h1><span>莫光</span>MO GUANG</h1>
          <p>生来无光，与暗共生</p>
          <small>BORN WITHOUT LIGHT, LIVING WITH DARKNESS</small>
        </div>
        <p class="mg-scroll">SCROLL TO EXPLORE</p>
      </section>

      <section class="mg-section mg-overview">
        ${sectionHeading("02", "PROJECT OVERVIEW")}
        <div class="mg-overview__content mg-reveal">
          <div class="mg-copy mg-copy--cn">${overviewCopy}</div>
          <div class="mg-copy mg-copy--en">
            <p>Mo Guang means “born without light, living with darkness.”</p>
            <p>Born blind and marked by albinism and freckles, she experiences the world through sound, touch, temperature, and pain.</p>
            <p>After years of emotional abuse, she develops a defensive distance from intimacy.</p>
            <p>Her isolation is not a lack of desire for love, but a response to the fear of being abandoned again.</p>
          </div>
          <dl class="mg-data-sheet">
            <div><dt>NAME</dt><dd>Mo Guang / 莫光</dd></div>
            <div><dt>CONDITION</dt><dd>Congenital Blindness</dd></div>
            <div><dt>SENSORY MEDIA</dt><dd>Sound · Touch · Temperature · Pain</dd></div>
            <div><dt>CORE CONFLICT</dt><dd>The desire to be loved versus the fear of being hurt</dd></div>
            <div><dt>VISUAL FORM</dt><dd>Ruins · Light · Fractured Mirror · Restraint</dd></div>
          </dl>
        </div>
      </section>

      <section class="mg-section mg-character">
        ${sectionHeading("03", "CHARACTER SYSTEM", "人物视觉系统")}
        <div class="mg-character__intro mg-reveal"><p>Before entering the narrative, Mo Guang is established through a controlled system of facial structure, skin texture, bodily marks, and sensory details.</p><p>在进入叙事之前，莫光先通过五官结构、皮肤质感、身体痕迹与感知特征被建立。</p></div>
        <div class="mg-character-grid">
          ${feature("FEATURE 01", "6.png", "FACIAL STRUCTURE", "Face · Albinism · Freckles")}
          <div class="mg-character-grid__secondary">
            ${feature("FEATURE 02", "7.png", "SKIN AND FRECKLES", "Texture and sensory detail")}
            ${feature("FEATURE 03", "8.png", "EYES AND GAZE", "Blindness and direction")}
            ${feature("FEATURE 04", "9.png", "NECK MARK / IDENTITY SYMBOL", "Body · Mark · Restraint")}
          </div>
        </div>
      </section>

      <section class="mg-section mg-sensory">
        ${sectionHeading("04", "SENSORY WORLD", "感知世界")}
        <div class="mg-sensory__main mg-reveal">
          <div class="mg-senses"><span>SOUND</span><span>TOUCH</span><span>TEMPERATURE</span><span>PAIN</span></div>
          <div class="mg-sensory__copy"><div class="mg-copy mg-copy--cn"><p>莫光无法通过视觉确认世界。</p><p>声音成为距离，触觉成为边界，温度成为方向，疼痛则成为她确认自身存在的方式。</p></div><div class="mg-copy mg-copy--en"><p>Mo Guang cannot confirm the world through sight.</p><p>Sound becomes distance. Touch becomes a boundary. Temperature becomes direction. Pain becomes proof of existence.</p></div></div>
        </div>
        <div class="mg-metaphors mg-reveal"><div><strong>RUINS</strong><p>The external form of her damaged inner world.</p></div><div><strong>LIGHT</strong><p>The more sacred the light appears, the more exposed and broken she becomes.</p></div><div><strong>FRACTURED MIRROR</strong><p>A fragmented self-image that can never be fully assembled.</p></div></div>
      </section>

      <section class="mg-section mg-narratives">
        ${sectionHeading("05", "VISUAL NARRATIVE", "视觉叙事")}
        <article class="mg-narrative mg-narrative--wide mg-reveal"><figure>${img("1.jpg", "身体成为容器")}</figure><div class="mg-narrative__caption"><p>01 — THE BODY AS A CONTAINER</p><h3>身体成为容器</h3><span>她被困在自己的身体里，也被困在别人赋予她的定义里。</span><small>She is trapped inside her own body, and inside the definitions imposed upon her.</small></div></article>
        <article class="mg-narrative mg-narrative--split mg-reveal"><div class="mg-narrative__text"><p>02 — INTERNAL STATES</p><div class="mg-keywords"><span>SUFFOCATION</span><span>ISOLATION</span><span>YEARNING</span><span>STIGMA</span><span>SHATTERED</span><span>PARANOIA</span></div><h3>情绪不再是抽象的心理状态，<br>而是逐渐浮现在身体表面的症状。</h3><small>Emotion is no longer an invisible state. It becomes a visible symptom on the surface of the body.</small></div><figure>${img("2.jpg", "莫光的内部情绪状态")}</figure></article>
        <article class="mg-narrative mg-narrative--wide mg-reveal"><figure>${img("3.jpg", "勒紧脖颈的绳索")}</figure><div class="mg-narrative__caption"><p>03 — THE ROPE THAT CHOKES</p><h3>刻在喉咙上的祈求，最终变成了勒紧脖颈的绳索。</h3><small>The plea carved into the throat becomes the very rope that chokes.</small></div></article>
        <article class="mg-narrative mg-narrative--offset mg-reveal"><div class="mg-narrative__text"><p>04 — THE FRACTURED SELF</p><h3>别试图拼凑我。<br>完整的我，比碎片更难直视。</h3><small>Do not attempt to piece me together. The whole is harder to look at than the fragments.</small></div><figure>${img("4.jpg", "莫光与碎裂镜面")}</figure></article>
        <article class="mg-narrative mg-narrative--center mg-reveal"><div class="mg-narrative__text"><p>05 — AFTER THE BREAK</p><h3>破碎之后留下的并不是答案，<br>而是一道拒绝消失的目光。</h3><small>What remains is not resolution, but a gaze that refuses to disappear.</small></div><figure>${img("5.jpg", "莫光在破碎之后")}</figure></article>
      </section>

      <section class="mg-section mg-process">
        ${sectionHeading("06", "CREATIVE PROCESS", "创作方法")}
        <div class="mg-process__flow mg-reveal"><div><b>CONCEPT DEVELOPMENT</b><span>概念设定</span></div><i>↓</i><div><b>CHARACTER SYSTEM</b><span>人物系统建立</span></div><i>↓</i><div><b>AI IMAGE GENERATION</b><span>AI图像生成</span></div><i>↓</i><div><b>IMAGE SELECTION</b><span>图像筛选</span></div><i>↓</i><div><b>DIGITAL COMPOSITING</b><span>数字合成</span></div><i>↓</i><div><b>TYPOGRAPHIC INTERVENTION</b><span>文字与画面介入</span></div><i>↓</i><div><b>FINAL VISUAL NARRATIVE</b><span>最终视觉叙事</span></div></div>
        <div class="mg-process__copy mg-reveal"><p>本项目并非单纯展示AI生成结果，而是通过人物设定、画面筛选、数字合成、文字介入与视觉统一，将生成的图像组织成具有连续叙事关系的视觉系统。</p><p>This project is not a presentation of isolated AI outputs. Through character development, image selection, digital compositing, typographic intervention, and visual consistency, the generated images are organized into a continuous narrative system.</p></div>
      </section>

      <section class="mg-closing mg-reveal"><figure>${img("4.jpg", "莫光结尾画面")}</figure><div class="mg-closing__veil"></div><div class="mg-closing__copy"><p>THE WHOLE IS HARDER TO LOOK AT<br>THAN THE FRAGMENTS.</p><h2>完整的我，<br>比碎片更难直视。</h2><small>MO GUANG / 莫光<br>Experimental AI Character Narrative<br>2026 · AI Character Design · Visual Storytelling · Digital Compositing</small><a href="../index.html">BACK TO PROJECTS</a></div></section>
    </main>`;

  window.renderMoGuangProject = (root) => {
    if (!root) return;
    prepare(root, "莫光 / MO GUANG — 徐英轩");
    root.innerHTML = projectMarkup();
    observeReveals(root);
  };

  window.renderMoGuangArchive = (root) => {
    if (!root) return;
    prepare(root, "莫光 / MO GUANG — Visual Narrative");
    root.innerHTML = archiveMarkup();
    observeReveals(root);
  };

  if (document.body.dataset.slug === "the-listening-room") {
    window.renderMoGuangProject(document.getElementById("project"));
  }
})();
