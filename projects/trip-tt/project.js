(() => {
  document.querySelectorAll('.trip-player[data-src]').forEach((player) => {
    const trigger = player.querySelector('button');
    trigger?.addEventListener('click', () => {
      if (player.querySelector('video')) return;
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.muted = true;
      video.preload = 'none';
      video.poster = player.dataset.poster;
      video.src = player.dataset.src;
      video.setAttribute('aria-label', player.dataset.title || '视频播放器');
      video.addEventListener('play', () => {
        document.querySelectorAll('.trip-player video').forEach(other => { if (other !== video) other.pause(); });
      });
      video.addEventListener('error', () => {
        if (player.querySelector('.trip-video-error')) return;
        const message = document.createElement('p');
        message.className = 'trip-video-error';
        message.textContent = '播放暂时失败，请刷新页面重试。';
        player.append(message);
      });
      player.replaceChildren(video);
      video.play().catch(() => {});
      video.focus();
    });
  });
  document.querySelectorAll('img[data-lightbox]').forEach(image => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'trip-image-trigger';
    button.setAttribute('aria-label', '放大查看：' + image.alt);
    image.replaceWith(button);
    button.append(image);
    const hint = document.createElement('span');
    hint.className = 'trip-image-zoom';
    hint.textContent = '↗ 放大';
    hint.setAttribute('aria-hidden', 'true');
    button.append(hint);
    button.addEventListener('click', () => {
      const dialog = document.createElement('dialog');
      dialog.className = 'trip-lightbox';
      dialog.setAttribute('aria-label', image.alt);
      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'trip-lightbox__close';
      close.setAttribute('aria-label', '关闭图片预览');
      close.textContent = '×';
      const preview = document.createElement('img');
      preview.src = image.currentSrc || image.src;
      preview.alt = image.alt;
      preview.className = 'trip-lightbox__image';
      const caption = document.createElement('p');
      caption.className = 'trip-lightbox__caption';
      caption.textContent = image.alt;
      dialog.append(close, preview, caption);
      document.body.append(dialog);
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const restore = () => { dialog.close(); dialog.remove(); document.body.style.overflow = originalOverflow; button.focus({ preventScroll: true }); };
      close.addEventListener('click', restore);
      dialog.addEventListener('click', event => { if (event.target === dialog) restore(); });
      dialog.addEventListener('cancel', event => { event.preventDefault(); restore(); }, { once: true });
      dialog.showModal();
      close.focus();
    });
  });
})();
