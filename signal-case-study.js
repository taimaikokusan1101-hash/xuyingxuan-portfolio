(function () {
  const asset = (name) => `../assets/${name}`;

  const reveal = (scope) => {
    const targets = scope.querySelectorAll(".sn-reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08 });
    targets.forEach((target, index) => {
      target.style.transitionDelay = `${Math.min(index * 36, 200)}ms`;
      observer.observe(target);
    });
  };

  window.renderSignalNoiseCaseStudy = (root) => {
    if (!root) return;
    document.documentElement.classList.add("signal-case-theme");
    document.body.classList.add("signal-case-body");
    document.title = "创作流程及数据反馈 — 联名品牌短片";
    root.className = "signal-case";
    root.innerHTML = `
      <header class="sn-nav"><a href="../index.html">徐英轩</a><a href="./signal-noise.html">PROJECT OVERVIEW</a></header>
      <main class="sn-page">
        <section class="sn-titlebar sn-reveal">
          <div class="sn-titlebar__index"><span>06</span><p>CREATIVE PROCESS</p></div>
          <div class="sn-titlebar__main"><p class="sn-eyebrow">COMMERCIAL SHORT-FORM CASE STUDY</p><h1>创作流程及数据反馈</h1><h2>CREATIVE PROCESS &amp; PERFORMANCE</h2><div class="sn-titlebar__description"><p>This project combines AI character development, cinematic storytelling, and post-production to create a short-form branded visual narrative.</p><p>本项目通过AI人物开发、电影化叙事和后期合成，完成一支具有完整视觉风格和传播效果的商业短视频。</p></div></div>
        </section>

        <section class="sn-workflow">
          <header class="sn-section-heading sn-reveal"><p><span>01</span> CREATION WORKFLOW</p><small>角色研究、生成开发、镜头规划与后期制作</small></header>
          <div class="sn-steps sn-reveal">
            <article><span>01</span><h3>CHARACTER RESEARCH</h3><p>前期搜集原电影中的人物素材，分析人物的造型、动作、比例和视觉特征。</p></article>
            <article><span>02</span><h3>CHARACTER DEVELOPMENT</h3><p>将原始人物进行粘土风和Q版处理，并通过生成身体、头部和不同角度的三视图，确保角色在不同画面中的形象保持一致。</p></article>
            <article><span>03</span><h3>SHOT PLANNING</h3><p>根据故事内容规划每一个镜头，确定人物动作、场景、景别、机位和画面节奏。</p></article>
            <article><span>04</span><h3>PROMPT &amp; POST-PRODUCTION</h3><p>为每个镜头撰写生成提示词，完成画面筛选、局部修正、剪辑、字幕和最终输出。</p></article>
          </div>
          <p class="sn-workflow__route sn-reveal">CONCEPT <i>→</i> CHARACTER <i>→</i> SHOTS <i>→</i> PROMPTS <i>→</i> EDITING</p>
        </section>

        <section class="sn-approach sn-reveal">
          <div class="sn-approach__label"><p>CREATIVE<br>APPROACH</p></div>
          <div class="sn-approach__content"><div class="sn-approach__copy"><p>为了保证AI生成画面中的角色一致性，前期首先建立人物的身体比例、头部结构、面部特征和造型规范。</p><p>在此基础上，再对每个镜头进行单独规划，通过提示词控制人物、动作、场景和画面关系，最后通过后期剪辑统一整体节奏和视觉风格。</p><p class="sn-en">To maintain character consistency across AI-generated scenes, the project first established the character’s body proportions, facial structure, features, and styling system.</p><p class="sn-en">Each shot was then planned individually, with prompts controlling the character, action, environment, and visual relationships before final editing and refinement.</p></div><figure class="sn-approach__visual"><img alt="AI短视频创作流程节点图" data-src="../assets/signal-noise-creative-process.png" decoding="async" loading="lazy"><figcaption>CREATIVE PROCESS / VISUAL NODE MAP</figcaption></figure></div>
        </section>

        <section class="sn-performance">
          <header class="sn-section-heading sn-reveal"><p><span>02</span> PERFORMANCE FEEDBACK</p><small>The final short film was published on a personal social media account and received strong organic reach and engagement.</small></header>
          <p class="sn-performance__intro sn-reveal">短视频发布后获得了较好的自然传播效果，在曝光、观看和互动方面均取得了明显反馈。</p>
          <div class="sn-performance__grid">
            <div class="sn-metrics sn-reveal">
              <div><strong>195,104</strong><span>IMPRESSIONS</span></div>
              <div><strong>36,932</strong><span>VIEWS</span></div>
              <div><strong>469</strong><span>LIKES</span></div>
              <p>该作品在个人账号发布后获得了较高曝光，并通过短视频平台的自然推荐实现了较好的传播效果。观众反馈主要集中在人物设定、画面风格和故事反差上。数据截至 2026-11-29。</p>
              <p class="sn-en">Published through a personal social media account, the film achieved strong organic reach. Audience responses mainly focused on the character design, visual style, and narrative contrast.</p>
            </div>
            <div class="sn-evidence sn-reveal">
              <figure class="sn-evidence__main"><div><img data-src="${asset("aodesai-performance-data.png")}" alt="短视频平台核心数据截图" loading="lazy" decoding="async"></div><figcaption>SOCIAL MEDIA PERFORMANCE / ORGANIC REACH</figcaption></figure>
              <figure class="sn-evidence__post"><div><img data-src="${asset("aodesai-post-data.png")}" alt="短视频发布记录截图" loading="lazy" decoding="async"></div><figcaption>POST RECORD / ENGAGEMENT SNAPSHOT</figcaption></figure>
            </div>
          </div>
          <div class="sn-detail-strip sn-reveal"><div><span>COVER CTR</span><b>15.1%</b></div><div><span>AVERAGE WATCH TIME</span><b>4.1s</b></div><div><span>COMPLETION RATE</span><b>26.2%</b></div><div><span>2-SECOND EXIT</span><b>21.4%</b></div><div><span>FOLLOWERS</span><b>18</b></div><div><span>COMMENTS</span><b>33</b></div><div><span>SAVES</span><b>39</b></div><div><span>SHARES</span><b>598</b></div></div>
        </section>

        <footer class="sn-result sn-reveal"><div><p>RESULT</p></div><div><p>通过前期人物设定、镜头规划和后期剪辑，AI生成素材被进一步组织为完整的短视频叙事。作品不仅完成了视觉表达，也获得了真实的传播反馈。</p><p class="sn-en">Through character development, shot planning, and post-production editing, the AI-generated materials were shaped into a complete short-form visual narrative with measurable audience response.</p><ul><li>AI CHARACTER DESIGN</li><li>VISUAL STORYTELLING</li><li>POST-PRODUCTION</li><li>PERFORMANCE FEEDBACK</li></ul></div></footer>
      </main>`;
    reveal(root);
  };
})();
