(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -5%" });

    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 3, 2) * 45}ms`;
      revealObserver.observe(item);
    });
  }

  const loadVideo = (video, source) => {
    if (!source || video.dataset.loaded === "true") return;
    video.src = source;
    video.dataset.loaded = "true";
    video.load();
  };

  const videoObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const video = entry.target.querySelector("video");
        loadVideo(video, entry.target.dataset.videoSrc);
        videoObserver.unobserve(entry.target);
      });
    }, { rootMargin: "180px 0px", threshold: 0.01 })
    : null;

  document.querySelectorAll(".video-slot").forEach((slot) => {
    const source = (slot.dataset.videoSrc || "").trim();
    if (!source) {
      slot.classList.add("is-placeholder");
      return;
    }

    const poster = (slot.dataset.posterSrc || "").trim();
    const label = slot.getAttribute("aria-label") || "项目视频";
    const video = document.createElement("video");
    video.controls = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.setAttribute("aria-label", label);
    if (poster) video.poster = poster;

    const play = document.createElement("button");
    play.className = "video-play";
    play.type = "button";
    play.textContent = "▶ 播放";
    play.setAttribute("aria-label", `播放${label}，默认静音`);
    play.addEventListener("click", () => {
      loadVideo(video, source);
      video.play().catch(() => {});
    });
    video.addEventListener("play", () => { play.hidden = true; });
    video.addEventListener("pause", () => { play.hidden = false; });
    video.addEventListener("ended", () => { play.hidden = false; });

    slot.replaceChildren(video, play);
    if (videoObserver) videoObserver.observe(slot);
    else loadVideo(video, source);
  });

  const dialog = document.querySelector(".lightbox");
  const dialogTitle = dialog && dialog.querySelector("#lightbox-title");
  const dialogDetail = dialog && dialog.querySelector(".lightbox__detail");
  const closeButton = dialog && dialog.querySelector(".lightbox__close");
  const dialogImage = dialog && dialog.querySelector(".lightbox__image");
  const dialogPlaceholder = dialog && dialog.querySelector(".lightbox__placeholder");

  if (dialog && typeof dialog.showModal === "function") {
    document.querySelectorAll(".process-media, .evidence-media, .real-media").forEach((button) => {
      button.addEventListener("click", () => {
        dialogTitle.textContent = button.dataset.placeholderTitle || "过程截图";
        dialogDetail.textContent = button.dataset.placeholderDetail || "待替换真实过程截图。";
        const imageSource = (button.dataset.imageSrc || "").trim();
        if (imageSource) {
          dialogImage.src = imageSource;
          dialogImage.alt = button.dataset.placeholderTitle || "项目媒体预览";
          dialogImage.hidden = false;
          dialogPlaceholder.hidden = true;
        } else {
          dialogImage.removeAttribute("src");
          dialogImage.alt = "";
          dialogImage.hidden = true;
          dialogPlaceholder.hidden = false;
        }
        dialog.showModal();
      });
    });
    closeButton.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  const indexLinks = [...document.querySelectorAll(".section-index a")];
  const sections = indexLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        indexLinks.forEach((link) => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -48%", threshold: 0 });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
