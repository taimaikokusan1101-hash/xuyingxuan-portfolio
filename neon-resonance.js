(() => {
  const page = document.body.dataset.neonPage || "overview";
  const base = page === "overview" ? "../../" : "../../../";
  const asset = (file) => `${base}assets/neon-resonance/${file}`;
  const route = (name) => {
    const destinations = {
      overview: "index.html",
      characters: "characters/index.html",
      "visual-system": "visual-system/index.html",
      "poster-series": "poster-series/index.html",
      "world-building": "world-building/index.html"
    };
    if (page === "overview") return `./${destinations[name]}`;
    return name === "overview" ? "../index.html" : `../${destinations[name]}`;
  };

  const imgs = {
    zane: asset("characters/zane.jpg"),
    lilith: asset("characters/lilith.jpg"),
    blaze: asset("characters/blaze.jpg"),
    system: asset("system/visual-system.png"),
    video: asset("motion/moving-signal.mp4")
  };

  const cards = [
    ["ZANE", "GUITAR / SYNTH", "Logic / Cold / Precise", "zane", "signal-blue"],
    ["LILITH", "LEAD VOCAL / BASS", "Desire / Dangerous / Magnetic", "lilith", "signal-red"],
    ["BLAZE", "DRUMS / ELECTRONIC PERCUSSION", "Impact / Industrial / Explosive", "blaze", "signal-orange"]
  ];

  const posters = [
    ["ZANE", "RECKLESS STREET", "POST-ROCK STATIC · URBAN RUPTURE · COLD SIGNAL", "A weathered street poster that brings Zane’s restrained logic into an unstable urban frame.", "posters/01-zane-street.png"],
    ["LILITH", "TEEN T / RED FREQUENCY", "DESIRE · STICKER NOISE · DARK ROMANCE", "Lilith’s red frequency becomes a poster language of glossy material, warning marks and defiant pop graphics.", "posters/02-lilith-teen.png"],
    ["BLAZE", "PLAY WITH PURPOSE", "IMPACT · FIRE TRACE · PUNK DRIVE", "A high-contrast magazine cover where Blaze’s percussive energy is carried by black hardware and industrial orange.", "posters/03-blaze-play.png"],
    ["NEON RESONANCE", "THREE FREQUENCIES", "BAND SIGNAL · BLUE VOLTAGE · SHARED NOISE", "The complete group image resolves three distinctly coloured identities into one shared visual frequency.", "posters/04-band.png"],
    ["ZANE", "POP-PUNK", "LIQUID TYPE · ICE BLUE · SYNTHETIC PRESSURE", "Zane is staged inside an icy blue pop-punk universe where liquid typography and metal details set the pace.", "posters/05-zane-pop-punk.png"],
    ["LILITH", "DARK ROMANCE", "SIGNAL RED · HEART LOCK · DANGER", "A deep red portrait built around Lilith’s magnetic presence, sharp silhouette and unfiltered vocal charge.", "posters/06-lilith-dark-romance.png"]
  ];

  const scenes = [
    ["scenes/01-neon-lens.png", "ZANE / NEON LENS"],
    ["scenes/02-water-signal.png", "ZANE / WATER SIGNAL"],
    ["scenes/03-car.png", "ZANE + LILITH / BACKSEAT FRAME"],
    ["scenes/04-street-frame.png", "FULL BAND / STREET FRAME"],
    ["scenes/05-city-zine.png", "LILITH + BLAZE / CITY ZINE"],
    ["scenes/06-fire-close.png", "BLAZE / FIRE TRACE"],
    ["scenes/07-underpass.png", "ZANE + LILITH / UNDERPASS"],
    ["scenes/08-crossing.png", "BLAZE / CROSSING"],
    ["scenes/09-store.png", "ZANE + BLAZE / STORE TAKEOVER"],
    ["scenes/10-band.png", "FULL BAND / MOVING SIGNAL"],
    ["scenes/11-escalator.png", "LILITH / ESCALATOR"],
    ["scenes/12-lilith-chain.png", "LILITH / CHAIN SIGNAL"]
  ];

  const image = (src, alt, className = "") => `<img class="${className}" alt="${alt}" loading="lazy" decoding="async"  data-src="${src}" />`;
  const sectionHead = (number, title, text = "") => `
    <div class="nr-section-head reveal">
      <span class="nr-index">${number}</span>
      <div><p class="eyebrow">NEON RESONANCE / 2026</p><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>
    </div>`;
  const cardDeck = (compact = false) => `<div class="nr-card-deck ${compact ? "compact" : ""}">
    ${cards.map(([name, role, mood, id, colour]) => `<article class="nr-character-card ${colour} reveal">
      ${image(asset(`cards/${id}.png`), `${name} character card`)}
      <div class="nr-card-data"><span>${name}</span><small>${role}</small>${compact ? "" : `<em>${mood}</em>`}</div>
    </article>`).join("<i class=\"nr-connector\" aria-hidden=\"true\"></i>")}
  </div>`;
  const pageNav = () => `<nav class="nr-project-nav" aria-label="Project directory">
    <a class="${page === "overview" ? "active" : ""}" href="${route("overview")}">OVERVIEW</a>
    <a class="${page === "characters" ? "active" : ""}" href="${route("characters")}">CHARACTERS</a>
    <a class="${page === "visual-system" ? "active" : ""}" href="${route("visual-system")}">VISUAL SYSTEM</a>
    <a class="${page === "poster-series" ? "active" : ""}" href="${route("poster-series")}">POSTER SERIES</a>
    <a class="${page === "world-building" ? "active" : ""}" href="${route("world-building")}">WORLD-BUILDING</a>
    <a href="${route("world-building")}#motion">MOTION</a>
  </nav>`;
  const siteHeader = () => `<header class="nr-site-header"><a class="nr-wordmark" href="${route("overview")}" aria-label="Neon Resonance overview">NR/03</a><nav aria-label="Main navigation"><a href="${base}index.html">WORK</a><a href="${base}about.html">ABOUT</a><a href="#nr-contact">CONTACT</a></nav></header>${pageNav()}`;
  const footer = () => `<footer class="nr-footer" id="nr-contact"><p>THREE FREQUENCIES,<br>ONE RESONANCE.</p><div><span>ZANE / LILITH / BLAZE</span><span>NEON RESONANCE / 2026</span></div></footer>`;
  const media = (src, alt, extra = "") => `<figure class="nr-media ${extra}">${image(asset(src), alt)}</figure>`;

  const overview = () => `
    ${siteHeader()}
    <main>
      <section class="nr-hero nr-grid-bg" id="overview">
        <div class="nr-hero-copy reveal"><p class="eyebrow">SELF-INITIATED PROJECT / 2026</p><h1>NEON<br><i>RESONANCE</i></h1><p class="nr-hero-sub">THREE FREQUENCIES, ONE RESONANCE.</p><div class="nr-tags"><span>Virtual Band Identity</span><span>Post-Rock × Blurred Rap</span><span>Y2K Subculture</span><span>Self-Initiated Project / 2026</span></div></div>
        ${cardDeck()}
      </section>
      <section class="nr-section nr-archive" id="archive">
        ${sectionHead("01", "BAND ARCHIVE", "Neon Resonance is an experimental virtual band built from post-rock atmosphere, blurred rap attitude and Y2K cyberpunk subculture. Three contrasting identities share one unstable frequency.")}
        <div class="nr-band-roles">${cards.map(([name, role, mood, id, colour]) => `<article class="${colour} reveal"><span>${name}</span><h3>${role}</h3><p>${mood}</p></article>`).join("")}</div>
      </section>
      <section class="nr-section nr-concept" id="concept">
        ${sectionHead("02", "ONE BAND. THREE SIGNALS.", "霓虹共振将后摇的氛围感、模糊说唱的情绪张力与 Y2K 亚文化视觉结合在一起。三个性格、外形和音乐职能完全不同的角色，因为对同一种实验音景的热爱而组成乐队。")}
        <div class="nr-keywords reveal"><span>DISTORTED</span><span>REBELLIOUS</span><span>RESONANT</span></div>
      </section>
      <section class="nr-section nr-system" id="visual-system">
        ${sectionHead("03", "VISUAL IDENTITY SYSTEM")}
        <div class="nr-system-preview reveal">${image(imgs.system, "Neon Resonance visual identity system", "nr-system-image")}</div>
        <a class="nr-action reveal" href="${route("visual-system")}">VIEW VISUAL SYSTEM <b>→</b></a>
      </section>
      <section class="nr-section" id="poster-series">
        ${sectionHead("04", "CHARACTER POSTER SERIES")}
        <div class="nr-poster-grid">${posters.map(([name, title, , , src]) => `<a class="nr-poster-tile reveal" href="${route("poster-series")}">${image(asset(src), `${name} ${title} poster`)}<span>${name}</span></a>`).join("")}</div>
      </section>
      <section class="nr-section nr-world-preview" id="world-building">
        ${sectionHead("05", "WORLD-BUILDING", "The characters move beyond the studio and enter different visual worlds. Their identity remains consistent through color, silhouette, attitude and visual language.")}
        <div class="nr-scene-feature reveal">${media(scenes[0][0], scenes[0][1], "nr-scene-main")}<div class="nr-scene-side">${scenes.slice(1, 5).map(([src, label]) => media(src, label)).join("")}</div></div>
        <div class="nr-scene-strip">${scenes.slice(5, 9).map(([src, label]) => media(src, label, "reveal")).join("")}</div>
        <details class="nr-gallery reveal"><summary>OPEN EXTENDED SCENE GALLERY <b>+</b></summary><div>${scenes.slice(9).map(([src, label]) => media(src, label)).join("")}</div></details>
        <a class="nr-action reveal" href="${route("world-building")}">ENTER WORLD-BUILDING <b>→</b></a>
      </section>
      <section class="nr-section nr-motion" id="motion">
        ${sectionHead("06", "MOVING SIGNAL")}
        <div class="nr-video-wrap reveal"><video controls muted playsinline preload="none" aria-label="Moving Signal experimental music visual"><source type="video/mp4"  data-src="${imgs.video}" />Your browser does not support video playback.</video></div>
        <div class="nr-motion-meta reveal"><span>Experimental Music Visual</span><span>AI-generated Video</span><span>Concept / Art Direction / Editing</span><span>Y2K Cyberpunk / Alternative Subculture</span></div>
        <a class="nr-action reveal" href="#motion">WATCH THE FILM <b>→</b></a>
      </section>
    </main>${footer()}`;

  const characterRow = ({ id, name, role, tone, detail, base, poster, scene, colour }) => `<section class="nr-character-entry" id="${id}">
    <div class="nr-character-intro reveal"><p class="eyebrow">CHARACTER DATABASE / ${id.toUpperCase()}</p><h2 class="${colour}">${name}</h2><p class="nr-role">${role}</p><div class="nr-personality">${tone.map((item) => `<span>${item}</span>`).join("")}</div></div>
    <div class="nr-character-main reveal">${image(asset(base), `${name} base character image`)}</div>
    <div class="nr-detail-copy reveal"><p class="eyebrow">COSTUME & ACCESSORIES</p><p>${detail}</p></div>
    <div class="nr-character-media reveal"><div>${media(poster[0], `${name} character poster`)}</div><div>${media(scene[0], `${name} in scene`)}</div></div>
    <a class="nr-action reveal" href="#characters">BACK TO CHARACTER DATABASE <b>↑</b></a>
  </section>`;

  const characters = () => {
    const profiles = [
      { id: "zane", name: "ZANE", role: "GUITAR / SYNTHESIZER / ARRANGEMENT", tone: ["LOGIC", "COLD", "PRECISE"], detail: "A white shirt cuts through layered black utility trousers, metal eyewear and spiked headphones. Silver hardware carries Zane’s clear, engineered frequency.", base: "characters/zane.jpg", poster: ["posters/01-zane-street.png"], scene: ["scenes/01-neon-lens.png"], colour: "signal-blue" },
      { id: "lilith", name: "LILITH", role: "LEAD VOCAL / BASS", tone: ["DESIRE", "DANGEROUS", "MAGNETIC"], detail: "Glossy red sleeves, a heart-lock collar and sharp metal accents turn Lilith’s silhouette into a direct visual signal: dark romance with a dangerous pulse.", base: "characters/lilith.jpg", poster: ["posters/02-lilith-teen.png"], scene: ["scenes/11-escalator.png"], colour: "signal-red" },
      { id: "blaze", name: "BLAZE", role: "DRUMS / ELECTRONIC PERCUSSION", tone: ["IMPACT", "INDUSTRIAL", "EXPLOSIVE"], detail: "Layered black construction, chain hardware and orange flame boots give Blaze a low, forceful stance. Every material is tuned for an industrial strike.", base: "characters/blaze.jpg", poster: ["posters/03-blaze-play.png"], scene: ["scenes/08-crossing.png"], colour: "signal-orange" }
    ];
    return `${siteHeader()}<main><section class="nr-page-hero nr-grid-bg" id="characters"><p class="eyebrow">NEON RESONANCE / CHARACTER ARCHIVE</p><h1>CHARACTER<br><i>DATABASE</i></h1>${cardDeck(true)}</section><div class="nr-character-list">${profiles.map(characterRow).join("")}
      <section class="nr-development" aria-labelledby="development-title"><div class="reveal"><p class="eyebrow">CHARACTER DEVELOPMENT / LILITH</p><h2 id="development-title">FROM BASE BODY<br>TO FINAL CHARACTER</h2><div class="nr-process-steps"><span>01 / BASE BODY</span><span>02 / FACE & MAKEUP</span><span>03 / COSTUME & ACCESSORIES</span><span>04 / FINAL CHARACTER</span></div><p>The original development flow is retained as a staged design record rather than a decorative background.</p></div><figure class="nr-process-frame reveal">${image(asset("development/lilith-process.png"), "Lilith character development node graph")}<figcaption>ORIGINAL DEVELOPMENT FLOW / LILITH</figcaption></figure></section>
    </div></main>${footer()}`;
  };

  const visualSystem = () => `${siteHeader()}<main><section class="nr-page-hero nr-grid-bg"><p class="eyebrow">NEON RESONANCE / 03</p><h1>VISUAL IDENTITY<br><i>SYSTEM</i></h1><p class="nr-page-intro">A visual language for one unstable band frequency: metallic, sharp, signal-led and legible.</p></section>
    <section class="nr-section nr-visual-index"><div class="nr-visual-system-art reveal">${image(imgs.system, "Neon Resonance visual identity system")}</div>${sectionHead("01", "CORE CONCEPT", "Post-rock atmosphere. Blurred rap attitude. Industrial motion. Three roles use separate colour frequencies while sharing the same metal, chain and signal grammar.")}</section>
    <section class="nr-section">${sectionHead("02", "COLOR FREQUENCIES")}<div class="nr-color-grid reveal"><div class="blue"><b>#00D9FF</b><span>ELECTRIC BLUE / ZANE</span></div><div class="red"><b>#FF3157</b><span>SIGNAL RED / LILITH</span></div><div class="orange"><b>#FF7A24</b><span>INDUSTRIAL ORANGE / BLAZE</span></div><div class="silver"><b>#AEB6CC</b><span>METAL SILVER</span></div><div class="green"><b>#8DFF46</b><span>SIGNAL GREEN</span></div></div></section>
    <section class="nr-section nr-type-section">${sectionHead("03", "TYPOGRAPHY")}<div class="nr-type-grid reveal"><div><span class="nr-liquid-type">LIQUID SIGNAL</span><p>Liquid metallic typography for main titles</p></div><div><span class="nr-narrow-type">ZANE / LILITH / BLAZE</span><p>Narrow sans serif for character names</p></div><div><code>NR-03 / SIGNAL_ACTIVE / 2026</code><p>Monospace for data and technical markers</p></div><div><span class="nr-punk-type">LOUD / RUPTURE</span><p>Punk display type for poster titles</p></div></div></section>
    <section class="nr-section">${sectionHead("04", "VISUAL SYMBOLS")}<div class="nr-symbol-grid reveal">${["Liquid Butterfly", "Metal Spike", "Chain", "Heart Lock", "Fire Trace", "Broken Signal", "Audio Wave", "Warning Mark"].map((item, i) => `<span><b>${String(i + 1).padStart(2, "0")}</b>${item}</span>`).join("")}</div></section>
    <section class="nr-section nr-layout">${sectionHead("05", "LAYOUT PRINCIPLES", "Large typographic anchors, exact image containment, sharp structural lines and deliberate negative space keep the visual system intense without turning it into noise.")}</section>
  </main>${footer()}`;

  const posterSeries = () => `${siteHeader()}<main><section class="nr-page-hero nr-grid-bg"><p class="eyebrow">NEON RESONANCE / POSTER ARCHIVE</p><h1>CHARACTER<br><i>POSTER SERIES</i></h1><p class="nr-page-intro">Six image-led poster studies for the band’s separate voices and shared signal.</p></section><section class="nr-poster-series">${posters.map(([name, title, keywords, description, src], i) => `<article class="nr-poster-row reveal"><div class="nr-poster-row-image">${image(asset(src), `${name} ${title} poster`)}</div><div class="nr-poster-row-copy"><span class="nr-index">${String(i + 1).padStart(2, "0")}</span><p class="eyebrow">${name}</p><h2>${title}</h2><p class="nr-poster-keywords">${keywords}</p><p>${description}</p><a class="nr-action" href="${asset(src)}" target="_blank" rel="noopener">VIEW FULL POSTER <b>↗</b></a></div></article>`).join("")}</section></main>${footer()}`;

  const worldBuilding = () => `${siteHeader()}<main><section class="nr-page-hero nr-grid-bg"><p class="eyebrow">NEON RESONANCE / SCENE ARCHIVE</p><h1>WORLD-BUILDING<br><i>/ MOVING SIGNAL</i></h1><p class="nr-page-intro">The band’s identity holds through shifting streets, shop interiors, transit space and distorted visual worlds.</p></section><section class="nr-section">${sectionHead("01", "WORLD-BUILDING", "The characters move beyond the studio and enter different visual worlds. Their identity remains consistent through color, silhouette, attitude and visual language.")}<div class="nr-world-grid">${scenes.map(([src, label]) => `<figure class="reveal">${image(asset(src), label)}<figcaption>${label}</figcaption></figure>`).join("")}</div></section><section class="nr-section nr-motion" id="motion">${sectionHead("02", "MOVING SIGNAL")}<div class="nr-video-wrap reveal"><video controls muted playsinline preload="none" aria-label="Moving Signal experimental music visual"><source type="video/mp4"  data-src="${imgs.video}" /></video></div><div class="nr-process-list reveal">${["Concept", "Scene Development", "Character Consistency", "AI Generation", "Editing", "Final Output"].map((item, i) => `<span><b>${String(i + 1).padStart(2, "0")}</b>${item}</span>`).join("")}</div></section></main>${footer()}`;

  const renderers = { overview, characters, "visual-system": visualSystem, "poster-series": posterSeries, "world-building": worldBuilding };
  document.getElementById("neon-app").innerHTML = renderers[page]();
  requestAnimationFrame(() => document.body.classList.add("is-ready"));
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
})();
