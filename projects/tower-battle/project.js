(() => {
  const frame = document.querySelector('#tower-game');
  const loader = document.querySelector('#game-loader');
  const loadButton = document.querySelector('#load-game');
  let loading = false;
  let loaded = false;
  const loadGame = () => {
    if (loading || loaded) return;
    loading = true;
    loadButton.textContent = '正在加载…';
    loadButton.disabled = true;
    const timeout = setTimeout(() => {
      if (loaded) return;
      loading = false;
      loadButton.disabled = false;
      loadButton.textContent = '重新加载试玩';
      loader.querySelector('p').textContent = '加载时间较长，也可使用下方的新页面入口。';
    }, 20000);
    frame.addEventListener('load', () => {
      clearTimeout(timeout);
      loaded = true;
      loading = false;
      loader.hidden = true;
    }, { once: true });
    frame.src = frame.dataset.src;
  };
  loadButton.addEventListener('click', loadGame);
  const sendVisibility = visible => {
    if (!loaded) return;
    frame.contentWindow.postMessage({type:'tower-battle:visibility', visible}, location.origin);
  };
  if ('IntersectionObserver' in window) {
    const loadObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        loadGame();
        loadObserver.disconnect();
      }
    }, { rootMargin: '100px' });
    loadObserver.observe(frame);
    const visibilityObserver = new IntersectionObserver(entries => {
      sendVisibility(entries[0].isIntersecting && !document.hidden);
    }, { threshold: 0.05 });
    visibilityObserver.observe(frame);
  }
  document.addEventListener('visibilitychange', () => {
    const rect = frame.getBoundingClientRect();
    sendVisibility(!document.hidden && rect.bottom > 0 && rect.top < innerHeight);
  });

  const videos = [...document.querySelectorAll('video[data-src]')];
  const prepareVideo = video => {
    if (!video.dataset.src) return;
    video.src = video.dataset.src;
    delete video.dataset.src;
  };
  const addPlayButton = video => {
    const mediaFrame = document.createElement('div');
    mediaFrame.className = 'video-play-frame';
    video.parentNode.insertBefore(mediaFrame, video);
    mediaFrame.append(video);

    const playButton = document.createElement('button');
    playButton.type = 'button';
    playButton.className = 'video-play-button';
    playButton.setAttribute('aria-label', `播放：${video.getAttribute('aria-label') || '项目视频'}`);
    const playLabel = video.dataset.playLabel || '播放';
    const buttonLabel = document.createElement('span');
    buttonLabel.textContent = playLabel;
    playButton.append(buttonLabel);
    mediaFrame.append(playButton);

    const showButton = () => {
      playButton.hidden = false;
      if (!video.error) playButton.lastElementChild.textContent = playLabel;
    };
    const hideButton = () => {
      playButton.hidden = true;
      playButton.lastElementChild.textContent = playLabel;
    };
    playButton.addEventListener('click', async () => {
      prepareVideo(video);
      playButton.disabled = true;
      playButton.lastElementChild.textContent = '加载中';
      try {
        await video.play();
      } catch {
        showButton();
        playButton.lastElementChild.textContent = '重新播放';
      } finally {
        playButton.disabled = false;
      }
    });
    video.addEventListener('playing', hideButton);
    video.addEventListener('pause', showButton);
    video.addEventListener('ended', showButton);
    video.addEventListener('error', () => {
      showButton();
      playButton.lastElementChild.textContent = '加载失败';
      playButton.disabled = true;
    });
  };
  videos.forEach(video => {
    addPlayButton(video);
    video.addEventListener('pointerdown', () => prepareVideo(video), {once:true});
    video.addEventListener('focus', () => prepareVideo(video), {once:true});
    video.addEventListener('play', () => {
      sendVisibility(false);
      videos.filter(other => other !== video).forEach(other => other.pause());
    });
  });
  if ('IntersectionObserver' in window) {
    const mediaObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) prepareVideo(entry.target);
      else entry.target.pause();
    }), {rootMargin:'160px'});
    videos.forEach(video => mediaObserver.observe(video));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) videos.forEach(video => video.pause());
  });

  const hero = document.querySelector('.hero');
  const motionToggle = document.querySelector('.motion-toggle');
  if (hero && motionToggle) {
    motionToggle.addEventListener('click', () => {
      const paused = hero.classList.toggle('is-motion-paused');
      motionToggle.setAttribute('aria-pressed', String(paused));
      motionToggle.textContent = paused ? '继续动效' : '暂停动效';
    });
  }

  const dialog = document.querySelector('.zoom-dialog');
  const enlarged = dialog.querySelector('img');
  document.querySelectorAll('.image-zoom').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      enlarged.src = img.currentSrc || img.src;
      enlarged.alt = img.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
})();
