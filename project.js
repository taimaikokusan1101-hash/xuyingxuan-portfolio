const slug = document.body.dataset.slug;
const data = window.projectDetails[slug];
const keys = Object.keys(window.projectDetails).filter((key) => key !== "open-water");

if (!data) {
  document.body.innerHTML = '<main class="project-page"><p style="padding:24px"><a href="../index.html">Return home</a></p></main>';
} else {
  const nextSlug = keys[(keys.indexOf(slug) + 1) % keys.length];
  const next = window.projectDetails[nextSlug];
 const metaLabel = slug === "signal-noise" ? "Short Video Brand Collaboration" : slug === "mild-weather" ? "TVC Advertisement" : "Client & Industry";
 const heroMeta = data.heroMeta ? `<div class="case-meta case-meta--single"><span>${data.heroMeta}</span></div>` : `<div class="case-meta"><span>${data.client}</span><span>${metaLabel}</span><span>${data.industry}</span></div>`;
 const eyebrowLabel = slug === "signal-noise" ? "联名品牌AI短片" : data.title;
  const isVideo = /\.(mp4|mov)$/i.test(data.hero);
  const isMasonryPage = data.pageLayout === "masonry";
  const masonryImages = data.masonryGallery || [data.hero, ...data.gallery];
  const masonryColumns = data.masonryColumns || masonryImages.reduce((columns, src, index) => {
    columns[index % 3].push(src);
    return columns;
  }, [[], [], []]);
  const masonryGallery = data.masonryLoop
    ? '<section class="case-gallery case-gallery--masonry case-gallery--loop reveal">' + masonryColumns.map((column) =>
      '<div class="case-gallery__column"><div class="case-gallery__track"><div class="case-gallery__set">' + column.map((src) => '<figure><img data-src="' + src + '" alt="" loading="lazy" decoding="async" /></figure>').join("") + '</div><div class="case-gallery__set" aria-hidden="true">' + column.map((src) => '<figure><img data-src="' + src + '" alt="" loading="lazy" decoding="async" /></figure>').join("") + '</div></div></div>'
    ).join("") + '</section>'
    : '<section class="case-gallery case-gallery--masonry">' + masonryImages.map((src) => `<figure class="reveal"><img data-src="${src}" alt="" loading="lazy" decoding="async" /></figure>`).join("") + '</section>';
  const heroMedia = isVideo ? `<video data-src="${data.hero}" muted loop controls playsinline preload="none" aria-label="${data.title}"></video><button class="video-sound" type="button" data-sound-toggle aria-label="开启声音"><span aria-hidden="true">🔇</span><em>sound off</em></button>` : `<img data-src="${data.hero}" data-critical="true" fetchpriority="high" decoding="async" alt="" />`;
  const videoStyle = isVideo ? ` style="--video-aspect: ${data.videoAspect || "9 / 16"}; --video-width: ${data.videoWidth || "min(100%, 650px)"}; --video-mobile-width: ${data.videoMobileWidth || "min(100%, 460px)"}"` : "";
  const projectContent = isMasonryPage ? `
      <section class="case-hero case-hero--masonry"><div class="case-heading reveal"><h1 class="case-title">${data.title}</h1>${data.subtitle ? `<p class="case-subtitle">${data.subtitle}</p>` : ""}</div></section>
      ${masonryGallery}` : `
      <section class="case-hero"><div class="case-heading reveal">${heroMeta}<h1 class="case-title">${data.title}</h1></div><div class="case-rule"></div><div class="case-hero__image ${isVideo ? "case-hero__image--video" : ""} reveal"${videoStyle}>${heroMedia}</div></section>
      <section class="case-content"><div class="case-intro reveal"><h2>${data.intro}</h2><p class="eyebrow">${eyebrowLabel}</p></div><div class="case-about reveal"><p class="case-about__label">about</p><div class="case-about__text${data.about.length === 1 ? " case-about__text--single" : ""}">${data.about.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div></div><div class="deliverables reveal"${data.deliverablesLabel ? ` data-label="${data.deliverablesLabel}"` : ""}>${data.deliverables.map((item) => { const label = typeof item === "string" ? "" : item.label; const value = typeof item === "string" ? item : item.value; return `<div class="deliverable${label ? " has-label" : ""}">${label ? `<span class="deliverable__label">${label}</span>` : ""}<b>${value}</b></div>`; }).join("")}</div></section>
      <section class="case-gallery${data.galleryPosition ? ` case-gallery--${data.galleryPosition}` : ""}">${data.gallery.map((src) => `<figure class="reveal"><img data-src="${src}" alt="" loading="lazy" decoding="async" /></figure>`).join("")}</section>`;
  document.documentElement.style.setProperty("--page", data.colour);
  document.documentElement.style.setProperty("--paper", data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--accent", data.accent || data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--detail", data.detail || data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--page-alt", data.pageAlt || data.colour);
  document.documentElement.classList.toggle("theme-illustration", slug === "quiet-atlas");
  document.title = `${data.title} — 徐英轩`;
  document.getElementById("project").innerHTML = `
    <header class="project-nav"><a class="project-nav__brand" href="../index.html">徐英轩</a><a class="project-nav__back" href="../index.html">home</a></header>
    <main class="project-page">
      ${projectContent}
      <section class="case-archive reveal"><div class="case-next__rule"></div><a href="./case-study.html?project=${slug}"><small>project archive</small><strong>${data.archiveTitle || "Creative Process &amp; Performance Data"}</strong></a></section>
      <footer class="case-next reveal"><div class="case-next__rule"></div><a href="./${nextSlug}.html"><small>next</small><strong>${next.title}</strong></a></footer>
    </main>`;
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: .08 });
  document.querySelectorAll(".reveal").forEach((item, index) => { item.style.transitionDelay = `${Math.min(index * 40, 180)}ms`; observer.observe(item); });
  document.querySelectorAll("[data-sound-toggle]").forEach((button) => {
    const video = button.parentElement.querySelector("video");
    button.addEventListener("click", () => {
      if (window.PortfolioMedia) window.PortfolioMedia.hydrateVideo(video);
      video.muted = !video.muted;
      video.volume = 1;
      video.play().catch(() => {});
      const soundOn = !video.muted;
      button.setAttribute("aria-label", soundOn ? "关闭声音" : "开启声音");
      button.querySelector("span").textContent = soundOn ? "🔊" : "🔇";
      button.querySelector("em").textContent = soundOn ? "sound on" : "sound off";
    });
  });
}
