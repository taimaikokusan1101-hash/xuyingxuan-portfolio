const params = new URLSearchParams(window.location.search);
const slug = params.get("project");
const data = window.projectDetails[slug];
const root = document.getElementById("case-study");

if (slug === "signal-noise" && typeof window.renderSignalNoiseCaseStudy === "function") {
  window.renderSignalNoiseCaseStudy(root);
} else if (slug === "the-listening-room" && typeof window.renderMoGuangArchive === "function") {
  window.renderMoGuangArchive(root);
} else if (!data) {
  root.innerHTML = '<main class="project-page"><p style="padding:24px"><a href="../index.html">返回首页</a></p></main>';
} else {
  document.documentElement.style.setProperty("--page", data.colour);
  document.documentElement.style.setProperty("--paper", data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--accent", data.accent || data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--detail", data.detail || data.paper || "#fcfaf5");
  document.documentElement.style.setProperty("--page-alt", data.pageAlt || data.colour);
  document.documentElement.classList.toggle("theme-illustration", slug === "quiet-atlas");
  document.title = data.title + " 项目档案 — 徐英轩";
  const archiveGallery = data.hideArchiveImages || data.archiveMasonryColumns
    ? []
    : slug === "signal-noise"
      ? [...(data.archiveGallery || data.gallery), "../assets/aodesai-shot-list.png"]
      : (data.archiveGallery || data.gallery);
  const gallery = archiveGallery.map((src, index) => '<figure class="archive-frame' + (data.archiveContain ? ' archive-frame--contain' : '') + ' reveal"><img alt="" loading="lazy" data-src="' + src + '" decoding="async"><figcaption><span>FRAME 0' + (index + 1) + '</span><span>' + data.title + '</span></figcaption></figure>').join("");
  const archiveMasonry = data.archiveMasonryColumns
    ? '<section class="archive-masonry archive-masonry--loop reveal">' + data.archiveMasonryColumns.map((column) =>
      '<div class="archive-masonry__column"><div class="archive-masonry__track"><div class="archive-masonry__set">' + column.map((src) =>
        '<figure><img alt="" loading="lazy" data-src="' + src + '" decoding="async"></figure>'
      ).join("") + '</div><div class="archive-masonry__set" aria-hidden="true">' + column.map((src) =>
        '<figure><img alt="" loading="lazy" data-src="' + src + '" decoding="async"></figure>'
      ).join("") + '</div></div></div>'
    ).join("") + '</section>'
    : '';
  const processMedia = data.processImages ? '<div class="archive-process__media">' + data.processImages.map((src) => '<img alt="创作流程数据截图" loading="lazy" data-src="' + src + '" decoding="async">').join("") + '</div>' : '';
  const performance = data.performance ? '<p class="archive-performance"><strong>数据详情：</strong>' + data.performance + '</p>' : '';
  const archiveChapters = data.archiveChapters
    ? '<section class="archive-chapters">' + data.archiveChapters.map((chapter, index) =>
      '<section class="archive-chapter reveal">' +
        '<header class="archive-chapter__heading"><p>CHAPTER / ' + String(index + 1).padStart(2, "0") + '</p><h2>' + chapter.title + '</h2></header>' +
        '<div class="archive-chapter__media' + (chapter.layout ? ' archive-chapter__media--' + chapter.layout : '') + '">' + chapter.images.map((src, imageIndex) =>
          '<figure><img alt="' + chapter.title + '素材 ' + (imageIndex + 1) + '" loading="lazy" data-src="' + src + '" decoding="async"></figure>'
        ).join("") + '</div>' +
      '</section>'
    ).join("") + '</section>'
    : '';
  const summary = data.summary || "用影像、节奏与细节，记录这个项目的完整叙事。";
  const archiveIndex = data.archiveIndex || [data.client, "项目档案", data.industry];
  root.innerHTML =
    '<header class="project-nav"><a class="project-nav__brand" href="../index.html">徐英轩</a><a class="project-nav__back" href="./' + slug + '.html">back</a></header>' +
    '<main class="archive-page' + (data.archiveHeroTop ? ' archive-page--hero-top' : '') + '">' +
      '<section class="archive-hero">' +
        '<p class="archive-kicker reveal">PROJECT ARCHIVE / 01</p>' +
        '<h1 class="archive-title reveal">' + data.title + '</h1>' +
        '<div class="archive-index reveal">' + archiveIndex.map((item) => '<p>' + item + '</p>').join("") + '</div>' +
      '</section>' +
      (data.process ? '<section class="archive-process reveal"><h2>创作流程</h2><div class="archive-process__content"><p>' + data.process + '</p>' + processMedia + performance + '</div></section>' : '') +
      (gallery ? '<section class="archive-frames">' + gallery + '</section>' : '') +
      archiveMasonry +
      archiveChapters +
      '<section class="archive-outro' + (data.summary ? ' archive-outro--compact' : '') + ' reveal"><p>' + summary + '</p><a class="archive-return" href="./' + slug + '.html">返回项目概览</a></section>' +
    '</main>';
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: .08 });
  document.querySelectorAll(".reveal").forEach((item, index) => { item.style.transitionDelay = Math.min(index * 40, 180) + "ms"; observer.observe(item); });
}
