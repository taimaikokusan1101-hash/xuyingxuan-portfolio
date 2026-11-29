(() => {
  const page = document.body.dataset.tinyPage || 'overview';
  const base = page === 'overview' ? '../../' : '../../../';
  const asset = (path) => base + 'assets/tiny-sprout/' + path;
  const image = (path, alt) => '<img alt="' + alt + '" loading="lazy" data-src="' + asset(path) + '" decoding="async">';
  const figure = (path, alt, className) => '<figure class="' + (className || '') + ' ts-reveal">' + image(path, alt) + '</figure>';
  const pageUrl = (name) => {
    if (page === 'overview') return name === 'overview' ? './index.html' : './' + name + '/index.html';
    return name === 'overview' ? '../index.html' : '../' + name + '/index.html';
  };
  const nav = () => [
    '<nav class="ts-nav">',
    '<a class="ts-nav__mark" href="' + base + 'index.html">TINY SPROUT<small>拙拙小芽宝</small></a>',
    '<div class="ts-nav__links">',
    '<a href="' + pageUrl('overview') + '">OVERVIEW</a>',
    '<a href="' + pageUrl('character') + '">CHARACTER</a>',
    '<a href="' + pageUrl('packaging') + '">PACKAGING</a>',
    '<a href="' + pageUrl('lifestyle') + '">LIFESTYLE</a>',
    '</div></nav>'
  ].join('');
  const footer = () => '<footer class="ts-footer"><span>TINY SPROUT · 拙拙小芽宝</span><span>GROW GENTLY · PROTECT SOFTLY</span></footer>';
  const sectionHead = (number, title, chinese, lead) => [
    '<div class="ts-eyebrow"><b>' + number + '</b><span>' + title + '</span></div>',
    '<h2 class="ts-heading">' + title + '<em>' + chinese + '</em></h2>',
    lead ? '<p class="ts-lead">' + lead + '</p>' : ''
  ].join('');
  const moments = (detail) => [
    '<section class="' + (detail ? 'ts-lifestyle-detail' : 'ts-moments ts-section') + '">',
    detail ? '' : sectionHead('06', 'RETRO CARE MOMENTS', '每一个细小的成长时刻，都值得被温柔照料。', 'Every little moment deserves gentle care.'),
    '<article class="ts-moment">',
    '<div class="ts-moment__title"><h3>BATH TIME<br><small>沐浴时光</small></h3><p>从第一次沐浴，到每天熟悉的洗护时光，温柔的护理成为成长中的日常仪式。<br>From the first bath to familiar everyday rituals, gentle care becomes part of growing up.</p></div>',
    '<div class="ts-moment__bath">',
    figure('lifestyle/03.png', 'Tiny Sprout product family in warm bathroom', 'wide'),
    figure('lifestyle/07.png', 'Baby in bath with Tiny Sprout products', 'small'),
    figure('lifestyle/10.png', 'Tiny Sprout care products by bathroom sink', 'small'),
    '</div></article>',
    '<article class="ts-moment">',
    '<div class="ts-moment__title"><h3>SOFT TOUCH<br><small>温柔抚触</small></h3><p>肌肤的触感记录着成长，每一次轻柔触碰，都是亲密关系的表达。<br>The skin remembers every stage of growth. Each gentle touch becomes a quiet expression of care.</p></div>',
    '<div class="ts-moment__touch">',
    figure('lifestyle/01.png', 'Baby holding Tiny Sprout soft cream'),
    figure('lifestyle/02.png', 'Baby and Tiny Sprout baby care product'),
    '</div></article>',
    '<article class="ts-moment">',
    '<div class="ts-moment__title"><h3>HOME MOMENTS<br><small>家的日常</small></h3><p>宝宝房、窗边、黄昏与日常护理，组成一家人的温柔仪式。</p></div>',
    '<div class="ts-moment__home">',
    figure('lifestyle/09.png', 'Tiny Sprout products in a warm baby room'),
    figure('lifestyle/04.png', 'Child holding Tiny Sprout care products by the window'),
    figure('lifestyle/08.png', 'Tiny Sprout product collection in bedroom light'),
    figure('lifestyle/12.png', 'Tiny Sprout products as a family ritual'),
    '</div>',
    '<div class="ts-film-caption">BABY ROOM · WINDOW LIGHT · DAILY CARE · FAMILY RITUAL</div>',
    '</article>',
    '<article class="ts-moment">',
    '<div class="ts-moment__title"><h3>GROWING TOGETHER<br><small>共同成长</small></h3><p>Tiny Sprout 不仅呵护孩子，也陪伴每一个正在学习成为父母的人。<br>Tiny Sprout cares for more than delicate skin. It also accompanies everyone who is learning how to care and grow.</p></div>',
    '<div class="ts-moment__growing-stills">' + figure('lifestyle/05.png', 'Tiny Sprout baby care at a sunset picnic') + figure('lifestyle/06.png', 'Tiny Sprout full care collection in warm home light') + '</div>',
    '<div class="ts-moment__grow">' + figure('lifestyle/11.png', 'Tiny Sprout products on a sunset picnic blanket') + '</div>',
    '</article>',
    '</section>'
  ].join('');
  const overview = () => [
    nav(),
    '<div class="ts-shell">',
    '<header class="ts-hero">',
    '<div class="ts-hero__image">' + image('brand/01.jpg', 'Tiny Sprout brand and product family') + '</div>',
    '<div class="ts-hero__text ts-reveal">',
    '<div><div class="ts-eyebrow"><b>PROJECT 01</b><span>BABY & MOTHER SKINCARE BRAND</span></div>',
    '<h1>TINY<br>SPROUT<br><span>拙拙小芽宝</span></h1></div>',
    '<div class="ts-hero__tagline">GROW GENTLY.<br>PROTECT SOFTLY.<br><br><small>初生万物，皆有拙趣。<br>温柔生长，柔软守护。</small><br><br><small>A gentle skincare world for newborns, children, and mothers.</small></div>',
    '<div class="ts-hero__types"><span>IP CHARACTER</span><span>PACKAGING DESIGN</span><span>PRODUCT VISUALIZATION</span><span>LIFESTYLE ART DIRECTION</span></div>',
    '</div></header>',
    '<section class="ts-section ts-philosophy">',
    sectionHead('01', 'BRAND PHILOSOPHY', '初生万物，皆有拙趣。', 'All new life grows in simple, innocent ways.'),
    '<div class="ts-philosophy__image ts-reveal">' + image('brand/02.jpg', 'Tiny Sprout brand philosophy') + '</div>',
    '<div class="ts-dual"><div><p>Tiny Sprout 秉持“温柔生长、柔软守护”的核心理念，坚持极简纯粹的天然零添加理念，以拙趣治愈的设计美学，呵护新生儿、敏感肌宝宝及孕哺期脆弱肌肤，陪伴每一段稚嫩、自然的成长时光。</p></div>',
    '<div><p>Tiny Sprout believes that every new life grows in simple and innocent ways.</p><p>Rooted in gentle care and quiet protection, the brand creates a pure and comforting skincare world for newborns, children, and mothers. Rather than pursuing perfection, Tiny Sprout embraces the imperfect beauty of growing life.</p></div></div>',
    '<div class="ts-keyline"><span>GROW GENTLY</span><span>PROTECT SOFTLY</span></div></section>',
    '<section class="ts-section ts-character">',
    sectionHead('02', 'FROM CHARACTER TO BRAND', '从一个稚拙而柔软的婴儿形象开始。', 'Rounded proportions, naive expressions, and hand-drawn lines establish the visual personality of Tiny Sprout.'),
    '<div class="ts-character__layout"><div class="ts-character__main ts-reveal">' + image('ip/01.png', 'Tiny Sprout IP character') + '</div>',
    '<div class="ts-character__tiles">' + figure('ip/02.png', 'Tiny Sprout character expression') + figure('ip/03.png', 'Tiny Sprout character pose') + figure('ip/04.png', 'Tiny Sprout character sitting') + figure('ip/05.png', 'Tiny Sprout character illustration') + figure('ip/06.png', 'Tiny Sprout character bathing') + '</div></div>',
    '<div class="ts-character__words"><span>INNOCENT</span><span>PLAYFUL</span><span>GENTLE</span></div></section>',
    '<section class="ts-section ts-needs">',
    sectionHead('03', 'USER & PRODUCT NEEDS', '呵护稚嫩肌肤，也照顾每一个照顾孩子的人。', 'Safe for delicate skin. Comforting for the whole family.'),
    '<div class="ts-needs__image ts-reveal">' + image('brand/03.jpg', 'Tiny Sprout user and product needs') + '</div>',
    '<div class="ts-personas"><article class="ts-persona"><h3>THE LITTLE ONES</h3><small>0–10 YEARS OLD</small><p>Sensitive skin<br>Seasonal dryness<br>Daily gentle care</p><p>0–10岁婴幼儿与儿童，肌肤脆弱，需要日常温和护理。</p></article>',
    '<article class="ts-persona"><h3>THE CAREGIVERS</h3><small>25–35 YEARS OLD</small><p>Ingredient-aware<br>Aesthetic-conscious<br>Quality-oriented</p><p>25–35岁年轻宝妈，关注成分安全，也重视生活质感。</p></article>',
    '<article class="ts-persona"><h3>THE WHOLE FAMILY</h3><small>ONE GENTLE SYSTEM</small><p>One gentle system<br>for multiple care moments.</p><p>一套温和的护理系统，覆盖亲子和全家日常使用场景。</p></article></div>',
    '<p class="ts-quote">Safe for delicate skin.<br>Comforting for the whole family.</p></section>',
    '<section class="ts-section ts-packaging">',
    sectionHead('04', 'PACKAGING DEVELOPMENT', '从平面设计到完整的母婴护理系统。', 'FROM FLAT DESIGN TO A CARE SYSTEM'),
    '<div class="ts-pack__feature"><div><p>包装设计以简洁的结构、柔和的奶油色和多彩的小面积点缀，建立轻松、温柔而具有识别度的母婴视觉系统。</p><p>The baby character becomes the central visual element, while different containers, colors, and product functions create a coherent skincare system.</p></div>',
    '<div class="ts-reveal">' + image('flat/overview-01.png', 'Tiny Sprout cleanser packaging flat design') + '</div></div>',
    '<div class="ts-pack__pair">' + figure('flat/overview-02.png', 'Tiny Sprout moisturizer flat packaging') + figure('flat/overview-03.png', 'Tiny Sprout lotion flat packaging') + '</div>',
    '<div class="ts-pack__triplet">' + figure('flat/overview-04.png', 'Tiny Sprout cream flat packaging') + figure('flat/overview-05.png', 'Tiny Sprout massage oil flat packaging') + figure('flat/overview-06.png', 'Tiny Sprout lip balm flat packaging') + '</div>',
    '<div class="ts-category-list"><span>CLEANSE · 洁面</span><span>MOISTURIZE · 保湿</span><span>PROTECT · 防护</span><span>SOOTHE · 舒缓</span><span>NOURISH · 滋养</span><span>CARE · 日常护理</span></div></section>',
    '<section class="ts-section ts-renders">',
    sectionHead('05', 'PRODUCT VISUALIZATION', '从包装平面，到可以被想象和触摸的产品实体。', 'FROM PACKAGING GRAPHICS TO A PHYSICAL OBJECT'),
    '<div class="ts-render-grid">' + figure('render/01.png', 'Tiny Sprout soft cream rendered product') + figure('render/02.png', 'Tiny Sprout cleanser rendered product') + figure('render/03.png', 'Tiny Sprout moisturizer rendered product') + figure('render/04.png', 'Tiny Sprout body lotion rendered product') + figure('render/05.png', 'Tiny Sprout massage oil rendered product') + figure('render/06.png', 'Tiny Sprout lip balm rendered product') + '</div>',
    '<div class="ts-render-note"><span>FORM · 形态</span><span>MATERIAL · 材质</span><span>FUNCTION · 功能</span></div>',
    '<p class="ts-lead">在完成平面包装设计后，通过产品建模与视觉渲染，进一步确认不同容器、瓶盖、色彩与插画之间的关系，使品牌视觉从平面延伸到真实的产品形态。</p></section>',
    moments(false),
    '<section class="ts-section ts-final">',
    sectionHead('07', 'FINAL BRAND WORLD', '为每一个稚嫩的开始，建立一个柔软而温暖的世界。', ''),
    '<div class="ts-final__images">' + figure('brand/04.jpg', 'Tiny Sprout product and user positioning') + figure('brand/05.jpg', 'Tiny Sprout final brand world') + '</div>',
    '<div class="ts-final__closing"><h2>A SOFT WORLD<br>FOR TENDER BEGINNINGS</h2><p>Tiny Sprout is a gentle visual world built around small beginnings, soft protection, and everyday growth.</p><p>Tiny Sprout 是一个围绕初生、守护与成长建立的温柔视觉世界。</p><strong>GROW GENTLY. · PROTECT SOFTLY.</strong></div></section>',
    '</div>',
    footer()
  ].join('');
  const subHero = (eyebrow, title, cn, lead) => [
    nav(), '<div class="ts-shell"><header class="ts-subhero">',
    '<div class="ts-eyebrow"><b>DETAIL PAGE</b><span>' + eyebrow + '</span></div>',
    '<h1>' + title + '<br><em>' + cn + '</em></h1><p>' + lead + '</p>',
    '<div class="ts-subnav"><a href="' + pageUrl('overview') + '">PROJECT OVERVIEW</a><a href="' + pageUrl('character') + '">CHARACTER</a><a href="' + pageUrl('packaging') + '">PACKAGING</a><a href="' + pageUrl('lifestyle') + '">LIFESTYLE</a></div>',
    '</header>'
  ].join('');
  const character = () => [
    subHero('02 · FROM CHARACTER TO BRAND', 'IP CHARACTER', '角色视觉设定', '一个简单、稚拙而柔软的婴儿形象，成为 Tiny Sprout 的情绪起点。'),
    '<section class="ts-detail-grid ts-detail-grid--ip">' + figure('ip/01.png', 'Tiny Sprout main IP character') + figure('ip/02.png', 'Tiny Sprout character pose') + figure('ip/03.png', 'Tiny Sprout character sitting') + figure('ip/04.png', 'Tiny Sprout character action') + figure('ip/05.png', 'Tiny Sprout character expression') + figure('ip/06.png', 'Tiny Sprout character bath scene') + '</section>',
    '<section class="ts-section ts-character"><div class="ts-detail-text"><div class="ts-eyebrow"><b>CHARACTER NOTES</b><span>VISUAL PERSONALITY</span></div><h2>Rounded, hand-drawn, and quietly playful.</h2><p>圆润的比例、天真的表情与手绘线条，建立起亲近却不过度幼稚的品牌视觉性格。角色在不同动作与表情中的延展，成为包装插画和生活场景的共同语言。</p><p>INNOCENT · PLAYFUL · GENTLE</p></div></section></div>',
    footer()
  ].join('');
  const packaging = () => [
    subHero('04–05 · PACKAGING SYSTEM', 'PACKAGING<br>SYSTEM', '包装系统与产品形态', '从平面版式、插画和色彩，到容器比例与材质的完整转化。'),
    '<section class="ts-pack-stage"><div class="ts-detail-text"><div class="ts-eyebrow"><b>FLAT DESIGN</b><span>LOGO · ILLUSTRATION · INFORMATION</span></div><h2>A gentle system for everyday care.</h2><p>简洁的结构、奶油色底与小面积的多彩圆点，使每个功能类别清晰可辨，同时保持同一品牌语言。</p></div>',
    '<div class="ts-pack-stage__flat">' + figure('flat/overview-01.png', 'Cleanser packaging flat design') + figure('flat/overview-02.png', 'Moisturizing cream flat design') + figure('flat/overview-03.png', 'Body lotion flat design') + figure('flat/overview-04.png', 'Baby soft cream flat design') + figure('flat/overview-05.png', 'Massage oil flat design') + figure('flat/overview-06.png', 'Lip balm flat design') + '</div>',
    '<div class="ts-category-list"><span>CLEANSE · 洁面</span><span>MOISTURIZE · 保湿</span><span>PROTECT · 防护</span><span>SOOTHE · 舒缓</span><span>NOURISH · 滋养</span><span>CARE · 日常护理</span></div></section>',
    '<section class="ts-section ts-renders">' + sectionHead('PRODUCT FORM', 'FROM GRAPHICS TO OBJECTS', '从平面视觉到可触摸的产品家族。', 'FORM · MATERIAL · FUNCTION') + '<div class="ts-render-grid">' + figure('render/01.png', 'Rendered soft cream') + figure('render/02.png', 'Rendered cleanser') + figure('render/03.png', 'Rendered moisturizer') + figure('render/04.png', 'Rendered body lotion') + figure('render/05.png', 'Rendered massage oil') + figure('render/06.png', 'Rendered lip balm') + '</div></section></div>',
    footer()
  ].join('');
  const lifestyle = () => [
    subHero('06 · LIFESTYLE ART DIRECTION', 'RETRO CARE<br>MOMENTS', '复古护理时刻', '黄昏暖光、柔和颗粒与真实的亲子陪伴，构成 Tiny Sprout 的生活方式延展。'),
    moments(true), '</div>', footer()
  ].join('');
  const layouts = { overview, character, packaging, lifestyle };
  document.getElementById('app').innerHTML = (layouts[page] || overview)();
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.ts-reveal').forEach((element) => revealObserver.observe(element));
})();
