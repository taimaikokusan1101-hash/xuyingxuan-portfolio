(function () {
  "use strict";

  const manifest = window.__PORTFOLIO_MEDIA__ || { images: {}, videos: {} };
  const imageMap = manifest.images || {};
  const videoMap = manifest.videos || {};
  const previewCache = new Map();
  const imageObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(onImageIntersection, { rootMargin: "240px 0px", threshold: 0.01 })
    : null;
  const videoObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(onVideoIntersection, { rootMargin: "120px 0px", threshold: 0.01 })
    : null;

  function pathnameFor(value) {
    if (!value || /^(data:|blob:)/i.test(value)) return value;
    try {
      const url = new URL(value, document.baseURI);
      return url.origin === location.origin || location.protocol === "file:" ? url.pathname : value;
    } catch (_) {
      return value;
    }
  }

  function entryFor(map, value) {
    return map[pathnameFor(value)] || map[value] || null;
  }

  function smallestImage(entry) {
    if (!entry) return "";
    if (entry.preview) return entry.preview;
    if (Array.isArray(entry.variants) && entry.variants.length) {
      return entry.variants.slice().sort((a, b) => (a.width || 0) - (b.width || 0))[0].src || "";
    }
    const first = String(entry.srcset || "").split(",")[0].trim();
    return first ? first.split(/\s+/)[0] : "";
  }

  function largestImage(entry) {
    if (!entry) return "";
    if (Array.isArray(entry.variants) && entry.variants.length) {
      return entry.variants.slice().sort((a, b) => (b.width || 0) - (a.width || 0))[0].src || "";
    }
    const candidates = String(entry.srcset || "").split(",").map(function (item) { return item.trim(); }).filter(Boolean);
    return candidates.length ? candidates[candidates.length - 1].split(/\s+/)[0] : (entry.src || "");
  }

  function applyImageMetadata(img, entry) {
    if (entry && entry.width && !img.hasAttribute("width")) img.width = entry.width;
    if (entry && entry.height && !img.hasAttribute("height")) img.height = entry.height;
    const sizes = (entry && entry.sizes) || img.dataset.sizes;
    const srcset = (entry && entry.srcset) || img.dataset.srcset;
    if (!img.hasAttribute("sizes") && srcset) {
      const renderedWidth = Math.ceil(img.getBoundingClientRect().width || (img.parentElement && img.parentElement.getBoundingClientRect().width) || 0);
      img.sizes = sizes || (renderedWidth ? renderedWidth + "px" : "100vw");
    }
    if (srcset && !img.hasAttribute("srcset")) img.srcset = srcset;
  }

  function preloadPreview(img) {
    const original = img && img.dataset.src;
    const entry = entryFor(imageMap, original);
    const preview = smallestImage(entry);
    if (!preview || previewCache.has(preview)) return;
    const preload = new Image();
    previewCache.set(preview, preload);
    preload.decoding = "async";
    preload.src = preview;
  }

  function hydrateImage(img, previewFirst) {
    if (!img || img.dataset.mediaLoaded === "true") return;
    const original = img.dataset.src;
    if (!original) return;
    const entry = entryFor(imageMap, original);
    const finalSrc = entry && entry.src ? entry.src : original;
    if (!img.dataset.original) img.dataset.original = largestImage(entry) || original;
    img.decoding = "async";
    img.dataset.mediaLoaded = "true";

    const preview = previewFirst ? smallestImage(entry) : "";
    if (preview && preview !== finalSrc) {
      if (entry && entry.width && !img.hasAttribute("width")) img.width = entry.width;
      if (entry && entry.height && !img.hasAttribute("height")) img.height = entry.height;
      img.src = preview;
      requestAnimationFrame(function () {
        applyImageMetadata(img, entry);
        img.src = finalSrc;
      });
    } else {
      applyImageMetadata(img, entry);
      img.src = finalSrc;
    }
  }

  function onImageIntersection(entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const image = entry.target.matches("img[data-src]") ? entry.target : entry.target.querySelector("img[data-src]");
      hydrateImage(image, false);
      imageObserver.unobserve(entry.target);
    });
  }

  function videoOriginal(video) {
    const source = video.querySelector("source[data-src]");
    return video.dataset.mediaOriginal || video.dataset.src || (source && source.dataset.src) || "";
  }

  function videoEntry(video) {
    return entryFor(videoMap, videoOriginal(video));
  }

  function prefersLowQuality() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    return matchMedia("(max-width: 809px)").matches || Boolean(connection && (connection.saveData || /(^|-)2g$/.test(connection.effectiveType || "")));
  }

  function selectedVideoSrc(video, entry) {
    const quality = video.dataset.mediaQuality || (entry && entry.lowSrc ? "low" : "high");
    video.dataset.mediaQuality = quality;
    if (entry) return quality === "low" && entry.lowSrc ? entry.lowSrc : entry.src;
    return videoOriginal(video);
  }

  function applyVideoMetadata(video, entry) {
    if (!entry) return;
    if (entry.poster && !video.poster) video.poster = entry.poster;
    if (entry.width && !video.hasAttribute("width")) video.width = entry.width;
    if (entry.height && !video.hasAttribute("height")) video.height = entry.height;
  }

  function hydrateVideo(video) {
    if (!video || video.dataset.mediaLoaded === "true") return;
    const original = videoOriginal(video);
    const entry = videoEntry(video);
    video.dataset.mediaOriginal = original;
    applyVideoMetadata(video, entry);
    const selected = selectedVideoSrc(video, entry);
    if (selected) video.src = selected;
    video.preload = "none";
    video.dataset.mediaLoaded = "true";
    video.load();
  }

  function onVideoIntersection(entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      hydrateVideo(entry.target);
      videoObserver.unobserve(entry.target);
    });
  }

  function addVideoPlayButton(video) {
    if (video.dataset.playControl === "true") return;
    video.dataset.playControl = "true";
    video.controls = true;
    video.removeAttribute("autoplay");
    const wrapper = video.parentElement;
    if (!wrapper) return;
    if (getComputedStyle(wrapper).position === "static") wrapper.style.position = "relative";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "media-play-button";
    button.setAttribute("aria-label", "播放视频");
    button.innerHTML = '<span aria-hidden="true">▶</span><em>Play</em>';
    button.addEventListener("click", function () {
      hydrateVideo(video);
      if (!wrapper.querySelector("[data-sound-toggle]")) video.muted = false;
      video.play().catch(function () {});
    });
    video.addEventListener("play", function () { button.hidden = true; });
    video.addEventListener("pause", function () { button.hidden = false; });
    wrapper.appendChild(button);
  }

  function addVideoQualityButton(video, entry) {
    if (!entry || !entry.lowSrc || video.dataset.qualityControl === "true") return;
    video.dataset.qualityControl = "true";
    if (!video.dataset.mediaQuality) video.dataset.mediaQuality = "low";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "media-quality-button";
    const update = function () {
      const low = video.dataset.mediaQuality === "low";
      button.textContent = low ? "流畅 ▾" : "高清 ▾";
      button.setAttribute("aria-label", low ? "当前为流畅画质，点击切换到高清" : "当前为高清画质，点击切换到流畅");
    };
    update();
    button.addEventListener("click", function () {
      const time = video.currentTime || 0;
      const paused = video.paused;
      const muted = video.muted;
      video.dataset.mediaQuality = video.dataset.mediaQuality === "low" ? "high" : "low";
      video.dataset.mediaLoaded = "false";
      video.addEventListener("loadedmetadata", function restore() {
        video.removeEventListener("loadedmetadata", restore);
        if (Number.isFinite(time)) video.currentTime = Math.min(time, video.duration || time);
        if (!paused) video.play().catch(function () {});
      });
      hydrateVideo(video);
      video.muted = muted;
      update();
    });
    video.parentElement.appendChild(button);
  }

  function prepareImage(img) {
    if (!img.dataset.src || img.dataset.mediaPrepared === "true") return;
    img.dataset.mediaPrepared = "true";
    if (img.closest(".desktop-list .project-row")) {
      const row = img.closest(".project-row");
      const load = function () { hydrateImage(img, true); };
      row.addEventListener("pointerenter", load, { once: true, passive: true });
      row.addEventListener("focusin", load, { once: true });
      if (matchMedia("(min-width: 810px)").matches) {
        const idle = window.requestIdleCallback || function (callback) { return setTimeout(callback, 500); };
        idle(function () { preloadPreview(img); }, { timeout: 1800 });
      }
      return;
    }
    if (img.dataset.critical === "true") {
      hydrateImage(img, false);
    } else if (imageObserver) {
      imageObserver.observe(img.closest(".mobile-card") || img);
    } else {
      hydrateImage(img, false);
    }
  }

  function prepareVideo(video) {
    if (video.dataset.mediaPrepared === "true") return;
    video.dataset.mediaPrepared = "true";
    const entry = videoEntry(video);
    applyVideoMetadata(video, entry);
    addVideoPlayButton(video);
    addVideoQualityButton(video, entry);
    if (videoObserver) videoObserver.observe(video);
  }

  function prepare(root) {
    if (root.nodeType !== 1 && root.nodeType !== 9) return;
    const images = root.matches && root.matches("img[data-src]") ? [root] : root.querySelectorAll("img[data-src]");
    const videos = root.matches && root.matches("video") ? [root] : root.querySelectorAll("video");
    images.forEach(prepareImage);
    videos.forEach(prepareVideo);
  }

  function prepareDeferredBackgrounds() {
    const backgrounds = document.querySelectorAll(".bmy-end:not(.is-background-ready)");
    if (!("IntersectionObserver" in window)) {
      backgrounds.forEach(function (element) { element.classList.add("is-background-ready"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-background-ready");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "300px 0px" });
    backgrounds.forEach(function (element) { observer.observe(element); });
  }

  const style = document.createElement("style");
  style.textContent = ".media-play-button{position:absolute;z-index:5;left:50%;top:50%;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:.65em;border:1px solid currentColor;background:rgba(10,10,10,.78);color:#fff;padding:.75em 1em;font:600 12px/1 sans-serif;cursor:pointer}.media-play-button span{font-size:1.2em}.media-play-button em{font-style:normal}.media-play-button[hidden]{display:none}.media-quality-button{position:absolute;z-index:6;right:12px;top:12px;border:1px solid rgba(255,255,255,.75);background:rgba(10,10,10,.72);color:#fff;padding:.55em .75em;font:600 11px/1 sans-serif;cursor:pointer}";
  document.head.appendChild(style);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { prepare(document); prepareDeferredBackgrounds(); });
  else { prepare(document); prepareDeferredBackgrounds(); }

  new MutationObserver(function (records) {
    records.forEach(function (record) { record.addedNodes.forEach(prepare); });
  }).observe(document.documentElement, { childList: true, subtree: true });

  window.PortfolioMedia = { hydrateImage: hydrateImage, hydrateVideo: hydrateVideo, prepare: prepare, pathnameFor: pathnameFor };
}());
