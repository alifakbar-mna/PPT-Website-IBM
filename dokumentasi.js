function createDocumentation(brandId, brandName) {
  const items = documentationItems[brandId];
  const id = brandId + '-docs';
  const screen = document.createElement('section');
  screen.id = id;
  screen.hidden = true;
  screen.inert = true;
  screen.className = 'screen documentation-screen';
  screen.dataset.brand = brandId;
  screen.setAttribute('aria-labelledby', id + '-title');
  screen.innerHTML = `
    <header class="documentation-heading">
      <p class="subject">Dokumentasi</p>
      <h2 class="chapter-title" id="${id}-title" tabindex="-1"></h2>
    </header>
    <div class="media-wall">
      <div class="gallery-tools">
        <div class="gallery-filters" role="group" aria-label="Filter dokumentasi">
          <button type="button" data-filter="all" aria-pressed="true">Semua</button>
          <button type="button" data-filter="photo" aria-pressed="false">Foto</button>
          <button type="button" data-filter="video" aria-pressed="false">Video</button>
        </div>
        <button class="gallery-auto" type="button" aria-pressed="true">Auto: aktif</button>
      </div>
      <div class="gallery-grid" aria-label="Foto dan video dokumentasi"></div>
      <div class="gallery-pages" aria-label="Halaman galeri">
        <button class="gallery-prev" type="button" aria-label="Kelompok media sebelumnya">←</button>
        <label><span class="media-sr">Pilih halaman galeri</span><select class="gallery-picker"></select></label>
        <button class="gallery-next" type="button" aria-label="Kelompok media berikutnya">→</button>
        <span class="gallery-total"></span>
      </div>
    </div>
    <dialog class="gallery-preview" aria-labelledby="${id}-preview-title">
      <div class="gallery-preview-header">
        <h3 id="${id}-preview-title"></h3>
        <button class="gallery-close" type="button" aria-label="Tutup pratinjau">×</button>
      </div>
      <div class="gallery-preview-frame"></div>
    </dialog>`;
  screen.querySelector('h2').textContent = brandName;
  const grid = screen.querySelector('.gallery-grid');
  const filters = [...screen.querySelectorAll('[data-filter]')];
  const picker = screen.querySelector('.gallery-picker');
  const total = screen.querySelector('.gallery-total');
  const previous = screen.querySelector('.gallery-prev');
  const next = screen.querySelector('.gallery-next');
  const autoplay = screen.querySelector('.gallery-auto');
  const preview = screen.querySelector('dialog');
  const previewFrame = screen.querySelector('.gallery-preview-frame');
  const closeButton = screen.querySelector('.gallery-close');
  for (const button of filters) {
    const type = button.dataset.filter;
    if (type === 'all') continue;
    const count = items.filter(item => item.type === type).length;
    button.textContent = `${type === 'video' ? 'Video' : 'Foto'} (${count})`;
  }
  const pageSize = 6;
  let filtered = items;
  let page = 0;
  let active = false;
  let motion = true;
  let auto = true;
  let hovering = false;
  let timer;
  let previewTrigger;
  let previewExit;
  const transitionGrid = createContentTransition(grid);

  const pageCount = () => Math.max(1, Math.ceil(filtered.length / pageSize));
  const itemLabel = item => `${item.type === 'video' ? 'Video' : 'Foto'} ${item.number}`;
  const itemUrl = item => 'assets/dokumentasi/' + encodeURIComponent(item.file);

  function syncAuto() {
    clearTimeout(timer);
    autoplay.disabled = !motion || pageCount() < 2;
    autoplay.setAttribute('aria-pressed', String(auto && motion && pageCount() > 1));
    autoplay.textContent = auto && motion && pageCount() > 1 ? 'Auto: aktif' : 'Auto: jeda';
    if (active && auto && motion && pageCount() > 1 && !hovering && !preview.open &&
        !document.hidden && !grid.contains(document.activeElement)) {
      timer = setTimeout(() => showPage((page + 1) % pageCount(), true, 1), 10000);
    }
  }

  function createMedia(item, thumbnail) {
    const video = item.type === 'video';
    const media = document.createElement(video ? 'video' : 'img');
    if (video) {
      media.playsInline = true;
      media.preload = 'metadata';
      media.muted = thumbnail;
      media.controls = !thumbnail;
      media.setAttribute('aria-label', itemLabel(item));
    } else {
      media.alt = thumbnail ? '' : `${itemLabel(item)} dokumentasi ${brandName}`;
      media.decoding = 'async';
    }
    return media;
  }

  function disposeMedia(container) {
    for (const video of container.querySelectorAll('video')) {
      video.pause();
      video.removeAttribute('src');
      video.load();
    }
    container.replaceChildren();
  }

  function openPreview(item, trigger) {
    previewTrigger = trigger;
    const title = itemLabel(item);
    preview.querySelector('h3').textContent = title;
    disposeMedia(previewFrame);
    const media = createMedia(item, false);
    media.addEventListener('error', () => {
      if (!previewFrame.contains(media)) return;
      const notice = document.createElement('p');
      notice.className = 'gallery-notice';
      const couldNotDecode = item.type === 'video' && media.error?.code === 3;
      notice.textContent = couldNotDecode
        ? `Format file ${item.file} tidak terbaca oleh browser.`
        : `Browser tidak bisa membuka ${item.file}. Periksa file di assets/dokumentasi/.`;
      const direct = document.createElement('a');
      direct.className = 'gallery-direct-link';
      direct.href = itemUrl(item);
      direct.target = '_blank';
      direct.rel = 'noopener noreferrer';
      direct.textContent = 'Buka file langsung ↗';
      previewFrame.replaceChildren(notice, direct);
    }, { once: true });
    media.addEventListener(item.type === 'video' ? 'loadeddata' : 'load', () => {
      if (motion && !paused && media.animate && previewFrame.contains(media)) {
        playInteraction(media, [{ opacity: .25 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' });
      }
    }, { once: true });
    previewFrame.append(media);
    media.src = itemUrl(item);
    preview.showModal();
    closeButton.focus();
    if (item.type === 'video') media.play().catch(() => {});
    syncAuto();
  }

  function renderCards() {
    disposeMedia(grid);
    if (!filtered.length) {
      const notice = document.createElement('p');
      notice.className = 'gallery-notice';
      const type = filters.find(button => button.getAttribute('aria-pressed') === 'true')?.dataset.filter;
      const name = type === 'photo' ? 'foto' : type === 'video' ? 'video' : 'media';
      notice.textContent = `Belum ada ${name} untuk ${brandName}.`;
      grid.append(notice);
      return;
    }
    filtered.slice(page * pageSize, (page + 1) * pageSize).forEach((item, order) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gallery-card';
      card.style.setProperty('--order', order);
      card.setAttribute('aria-label', 'Buka ' + itemLabel(item));
      const video = item.type === 'video';
      const media = createMedia(item, true);
      const label = document.createElement('span');
      label.className = 'gallery-card-label';
      label.textContent = itemLabel(item);
      media.addEventListener('error', () => {
        media.hidden = true;
        if (!video) card.classList.add('gallery-card-missing');
      }, { once: true });
      card.append(media, label);
      if (video) {
        card.classList.add('gallery-video-card');
        const play = document.createElement('span');
        play.className = 'gallery-video-play';
        play.setAttribute('aria-hidden', 'true');
        play.textContent = '▶';
        card.append(play);
      }
      media.src = itemUrl(item) + (video ? '#t=0.1' : '');
      card.addEventListener('click', () => openPreview(item, card));
      grid.append(card);
    });
  }

  function showPage(index, animate = true, direction = Math.sign(index - page)) {
    page = index;
    picker.value = String(page);
    clearTimeout(timer);
    if (!animate || !motion) {
      renderCards();
      syncAuto();
      return;
    }
    return transitionGrid(() => {
      if (active) renderCards();
    }, direction).then(syncAuto);
  }

  function applyFilter(type, animate = true) {
    filtered = type === 'all' ? items : items.filter(item => item.type === type);
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === type)));
    picker.replaceChildren();
    for (let i = 0; i < pageCount(); i++) {
      const option = document.createElement('option');
      option.value = String(i);
      option.textContent = `${i + 1} / ${pageCount()}`;
      picker.append(option);
    }
    for (const control of [picker, previous, next]) control.disabled = pageCount() < 2;
    total.textContent = `${filtered.length} media`;
    return showPage(0, animate, 0);
  }

  filters.forEach(button => button.addEventListener('click', () => applyFilter(button.dataset.filter)));
  picker.addEventListener('change', () => showPage(Number(picker.value)));
  previous.addEventListener('click', () => showPage((page - 1 + pageCount()) % pageCount(), true, -1));
  next.addEventListener('click', () => showPage((page + 1) % pageCount(), true, 1));
  autoplay.addEventListener('click', () => { auto = !auto; syncAuto(); });
  grid.addEventListener('pointerenter', () => { hovering = true; syncAuto(); });
  grid.addEventListener('pointerleave', () => { hovering = false; syncAuto(); });
  grid.addEventListener('focusin', syncAuto);
  grid.addEventListener('focusout', () => queueMicrotask(syncAuto));
  async function closePreview() {
    if (!preview.open || previewExit) return;
    if (!motion || paused || !preview.animate) {
      preview.close();
      return;
    }
    const visible = getComputedStyle(preview);
    preview.classList.add('gallery-preview-closing');
    const exit = playInteraction(preview, [
      { opacity: visible.opacity, transform: visible.transform },
      { opacity: 0, transform: 'translateY(9px) scale(.97)' }
    ], { duration: 205, easing: 'ease-in', fill: 'both' });
    previewExit = exit.effect;
    await exit.finished;
    if (previewExit === exit.effect) preview.close();
    exit.effect.cancel();
  }

  closeButton.addEventListener('click', closePreview);
  preview.addEventListener('click', event => { if (event.target === preview) closePreview(); });
  preview.addEventListener('cancel', event => {
    event.preventDefault();
    closePreview();
  });
  preview.addEventListener('close', () => {
    previewExit?.cancel();
    previewExit = undefined;
    preview.classList.remove('gallery-preview-closing');
    disposeMedia(previewFrame);
    if (active && previewTrigger?.isConnected) previewTrigger.focus();
    previewTrigger = undefined;
    syncAuto();
  });
  document.addEventListener('visibilitychange', syncAuto);

  return {
    screen,
    open(allowMotion) {
      active = true;
      motion = allowMotion;
      applyFilter('all', false);
    },
    close() {
      active = false;
      hovering = false;
      if (preview.open) preview.close();
      syncAuto();
    },
    release() {
      disposeMedia(grid);
      disposeMedia(previewFrame);
    },
    setMotion(allowMotion) {
      motion = allowMotion;
      syncAuto();
    }
  };
}
