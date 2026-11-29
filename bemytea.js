(() => {
  const dialog = document.createElement('dialog');
  dialog.className = 'bmy-dialog';
  dialog.innerHTML = '<button class="bmy-close" aria-label="关闭图片">关闭 ×</button><img alt="" decoding="async" loading="lazy">';
  document.body.append(dialog);
  const dialogImage = dialog.querySelector('img');
  document.querySelectorAll('.bmy-zoomable').forEach(element => {
    element.tabIndex = 0;
    element.setAttribute('role', 'button');
    const image = element.matches('img') ? element : element.querySelector('img');
    element.setAttribute('aria-label', '放大查看：' + (image?.alt || '图片'));
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        element.click();
      }
    });
  });
  document.querySelectorAll('[data-play-film]').forEach(link => {
    link.addEventListener('click', () => {
      const video = document.getElementById(link.dataset.playFilm);
      if (!video) return;
      window.PortfolioMedia?.hydrateVideo(video);
      video.muted = false;
      video.play().catch(() => video.focus({ preventScroll: true }));
    });
  });
  const film = document.getElementById('bemytea-film');
  film?.addEventListener('loadedmetadata', () => {
    if (!Number.isFinite(film.duration)) return;
    document.querySelectorAll('[data-film-duration]').forEach(label => {
      label.textContent = Math.round(film.duration);
    });
  });
  document.addEventListener('click', event => {
    const target = event.target.closest('.bmy-zoomable');
    if (target) {
      const image = target.matches('img') ? target : target.querySelector('img');
      if (image) { dialogImage.src = image.dataset.original || image.currentSrc || image.src; dialogImage.alt = image.alt || ''; dialog.showModal(); }
    }
    if (event.target.matches('.bmy-close')) dialog.close();
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); reveal.unobserve(entry.target); }
  }), { threshold: 0, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.bmy-reveal').forEach(element => reveal.observe(element));
  document.querySelectorAll('img').forEach((image, index) => {
    if (index > 0) image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('error', () => {
      const frame = image.closest('figure');
      if (frame) frame.dataset.imageError = 'true';
    }, { once: true });
  });
})();
