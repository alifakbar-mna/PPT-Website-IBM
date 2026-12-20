const canvas = document.querySelector('#scenery');
const context = canvas.getContext('2d');
const warmLayer = document.createElement('canvas');
const warm = warmLayer.getContext('2d');
const nebula = new Image();
const members = [...document.querySelectorAll('.member')];
const replay = document.querySelector('#replay');
const motion = document.querySelector('#motion');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = reducedMotion.matches;
let frame;
let previousTime;
let time = 0;
let width = 1;
let height = 1;
let scale = 1;
let ambientGradient;
let edgeGradient;
let effects = [];
let introRun = 0;

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

const random = seededRandom(4829);
const stars = Array.from({ length: 540 }, () => ({
  x: random(), y: random(), size: .35 + random() ** 3 * 2.1,
  speed: .6 + random() * 1.5, phase: random() * 6.28, blue: random() > .48
}));
const flour = Array.from({ length: 170 }, () => ({
  x: random(), y: random(), size: .55 + random() ** 2 * 2.6, phase: random() * 6.28
}));
const sparks = Array.from({ length: 44 }, () => ({
  x: random() * 2 - 1, y: random(), phase: random() * 6.28, size: .6 + random() * 1.8
}));

function dot(ctx, x, y, radius) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function boundary(y, t) {
  const normalized = y / height;
  return width * normalized + Math.min(width, height) * (
    .052 * Math.sin(normalized * 7.8 + t * .52) +
    .021 * Math.sin(normalized * 17 - t * .66)
  );
}

function trace(ctx, t, offset, reverse = false) {
  for (let i = 0; i <= 48; i++) {
    const y = (reverse ? 48 - i : i) * height / 48;
    const x = boundary(y, t) + (typeof offset === 'function' ? offset(y) : offset);
    if (i === 0 && !reverse) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
}

function drawSky(t) {
  context.fillStyle = '#101329';
  context.fillRect(0, 0, width, height);
  if (nebula.complete && nebula.naturalWidth) {
    const factor = Math.max(width / nebula.width, height / nebula.height) * 1.13;
    const w = nebula.width * factor;
    const h = nebula.height * factor;
    context.drawImage(nebula, (width - w) / 2 + Math.sin(t * .19) * width * .035,
      (height - h) / 2 + Math.cos(t * .16) * height * .035, w, h);
  }
  for (const star of stars) {
    const x = ((star.x * width - t * star.speed) % width + width) % width;
    const y = star.y * height + Math.sin(star.phase + t * .36) * 3;
    const flicker = .3 + .63 * (1 + Math.sin(t * 1.28 + star.phase)) / 2;
    context.globalAlpha = flicker;
    context.fillStyle = star.blue ? '#b1caff' : '#fff2eb';
    dot(context, x, y, star.size);
    if (star.size > 1.95) {
      context.globalAlpha = flicker * .55;
      context.fillRect(x - star.size * 2.6, y - .35, star.size * 5.2, .7);
      context.fillRect(x - .35, y - star.size * 2.6, .7, star.size * 5.2);
    }
  }
  context.globalAlpha = 1;
}

function motif(ctx, x, y, size, angle, kind) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(size, size);
  ctx.strokeStyle = '#ffd9ae85';
  ctx.fillStyle = '#f7af764a';
  ctx.lineWidth = 1.05;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (kind === 'pastry') {
    ctx.moveTo(-42, 18);
    ctx.bezierCurveTo(-57, -37, 46, -48, 49, 14);
    ctx.bezierCurveTo(45, 26, 35, 28, 17, 17);
    ctx.bezierCurveTo(5, 13, -5, 13, -18, 19);
    ctx.bezierCurveTo(-29, 28, -40, 26, -42, 18);
    ctx.fill();
    ctx.stroke();
    for (const x of [-25, -12, 8, 24]) {
      ctx.beginPath();
      ctx.moveTo(x * 1.32, -22 + Math.abs(x) * .22);
      ctx.quadraticCurveTo(x * .82, -8, x * .72, 16);
      ctx.stroke();
    }
  } else if (kind === 'whisk') {
    for (const bend of [14, 28, 42]) {
      ctx.moveTo(0, 9);
      ctx.bezierCurveTo(-bend, -15, -bend, -44, 0, -48);
      ctx.bezierCurveTo(bend, -44, bend, -15, 0, 9);
    }
    ctx.moveTo(-3, 9);
    ctx.lineTo(-3, 43);
    ctx.quadraticCurveTo(0, 50, 3, 43);
    ctx.lineTo(3, 9);
    ctx.stroke();
  } else {
    for (let i = 0; i < 56; i++) {
      const angle = i * Math.PI / 28;
      const radius = 34 + 1.5 * Math.sin(angle * 9) + Math.sin(angle * 13);
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    for (const [u, v, r] of [[-15, -12, 3], [12, -13, 4], [0, 5, 4], [-15, 16, 2], [14, 13, 2.5], [0, -20, 2]]) {
      ctx.beginPath();
      ctx.arc(u, v, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function warmFill(t) {
  warm.globalCompositeOperation = 'source-over';
  warm.fillStyle = ambientGradient;
  warm.fillRect(0, 0, width, height);
  const hazeX = width * (.24 + .13 * Math.sin(t * .23));
  const tint = warm.createRadialGradient(hazeX, height * .8, 0, hazeX, height * .8, Math.max(width, height) * .55);
  tint.addColorStop(0, '#efa77873');
  tint.addColorStop(1, '#efa77800');
  warm.fillStyle = tint;
  warm.fillRect(0, 0, width, height);

  const size = Math.min(width, height) / 360;
  motif(warm, width * .11, height * .71 + Math.sin(t * .72) * 8, size * 1.02, -.29 + Math.sin(t * .38) * .13, 'pastry');
  motif(warm, width * .31 + Math.cos(t * .46) * 7, height * .90, size * .72, .45 + Math.sin(t * .44) * .18, 'cookie');
  motif(warm, width * .13, height * .94 + Math.cos(t * .6) * 8, size * .80, .88 + Math.cos(t * .46) * .12, 'whisk');
  warm.fillStyle = '#ffe0b3';
  for (const dust of flour) {
    const y = ((dust.y * height - t * (4 + dust.size)) % height + height) % height;
    warm.globalAlpha = .16 + .48 * (1 + Math.sin(t + dust.phase)) / 2;
    dot(warm, dust.x * width + 9 * Math.sin(t * .47 + dust.phase), y, dust.size);
  }
  warm.globalAlpha = 1;

  // Staggered translucent shapes feather the moving edge without a hard divider.
  warm.globalCompositeOperation = 'destination-out';
  const feather = Math.min(width, height) * .16;
  for (const [offset, opacity] of [[-.57, .16], [-.32, .24], [-.08, .31], [.16, .46], [.39, .63], [.62, 1]]) {
    warm.fillStyle = `rgba(0,0,0,${opacity})`;
    warm.beginPath();
    trace(warm, t, feather * offset);
    warm.lineTo(width + feather, height);
    warm.lineTo(width + feather, 0);
    warm.closePath();
    warm.fill();
  }
  warm.globalCompositeOperation = 'source-over';
  context.drawImage(warmLayer, 0, 0, width, height);
}

function drawMerge(t) {
  const spread = Math.min(width, height);
  context.save();
  context.globalCompositeOperation = 'screen';
  for (let band = 0; band < 3; band++) {
    const drift = y => Math.sin(y / height * 10 + t * .65 + band * 1.25);
    context.beginPath();
    trace(context, t, y => spread * (.033 * drift(y) + (band - 1) * .031));
    trace(context, t, y => spread * (.037 * drift(y) + (band - 1) * .031 + .042), true);
    context.closePath();
    context.globalAlpha = .19 - band * .033;
    context.fillStyle = edgeGradient;
    context.fill();
  }
  for (const spark of sparks) {
    const y = ((spark.y * height + t * 9) % height);
    const x = boundary(y, t) + (spark.x + .29 * Math.sin(t + spark.phase)) * spread * .113;
    context.globalAlpha = .15 + .55 * (1 + Math.sin(t * 1.15 + spark.phase)) / 2;
    context.fillStyle = spark.x < 0 ? '#ffc9a9' : '#bbc4ff';
    dot(context, x, y, spark.size);
  }
  context.restore();
  const shade = context.createLinearGradient(0, 0, width, height);
  shade.addColorStop(0, '#130e1c52');
  shade.addColorStop(.48, '#150f2114');
  shade.addColorStop(1, '#100f2472');
  context.fillStyle = shade;
  context.fillRect(0, 0, width, height);
}

function paint() {
  drawSky(time);
  warmFill(time);
  drawMerge(time);
}

function resize() {
  if (!context || !warm) return;
  width = canvas.clientWidth || innerWidth;
  height = canvas.clientHeight || innerHeight;
  scale = Math.min(devicePixelRatio || 1, 1.5, 1680 / Math.max(width, height));
  for (const [layer, ctx] of [[canvas, context], [warmLayer, warm]]) {
    layer.width = Math.max(1, Math.round(width * scale));
    layer.height = Math.max(1, Math.round(height * scale));
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  ambientGradient = warm.createLinearGradient(0, height, width * .8, 0);
  ambientGradient.addColorStop(0, '#9e553c');
  ambientGradient.addColorStop(.48, '#6f3e46');
  ambientGradient.addColorStop(1, '#492942');
  edgeGradient = context.createLinearGradient(0, 0, width, height);
  edgeGradient.addColorStop(0, '#9a84fc');
  edgeGradient.addColorStop(.48, '#f3a2b6');
  edgeGradient.addColorStop(1, '#f4b080');
  paint();
}

function animate(timestamp) {
  if (previousTime !== undefined) time = (time + Math.min(timestamp - previousTime, 70) / 1000) % 12000;
  previousTime = timestamp;
  paint();
  frame = requestAnimationFrame(animate);
}

function stopIntro() {
  introRun++;
  effects.forEach(effect => effect.cancel());
  effects = [];
}

async function playIntro(withExit = false) {
  if (paused || !members[0].animate) return;
  stopIntro();
  const run = introRun;
  if (withExit) {
    effects = members.map((card, index) => card.animate([
      { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' },
      { opacity: 0, transform: 'translate3d(21px,-7px,0) scale(.96)' }
    ], { duration: 220, delay: (members.length - index - 1) * 55, easing: 'ease-in', fill: 'both' }));
    try { await Promise.all(effects.map(effect => effect.finished)); }
    catch { return; }
    if (run !== introRun) return;
    effects.forEach(effect => effect.cancel());
  }
  effects = members.map((card, index) => card.animate([
    { opacity: 0, transform: 'translate3d(-24px,9px,0) scale(.94)' },
    { opacity: 1, transform: 'translate3d(0,0,0) scale(1)' }
  ], { duration: 510, delay: 90 + index * 130, easing: 'cubic-bezier(.18,.8,.23,1)', fill: 'backwards' }));
}

function syncMotion() {
  cancelAnimationFrame(frame);
  previousTime = undefined;
  motion.setAttribute('aria-pressed', String(paused));
  motion.textContent = paused ? 'Putar animasi' : 'Jeda animasi';
  replay.disabled = paused;
  document.documentElement.classList.toggle('motion-off', paused);
  if (paused) stopIntro();
  if (!paused && !document.hidden && context && warm) frame = requestAnimationFrame(animate);
}

nebula.addEventListener('load', resize);
nebula.src = 'assets/nebula.webp';
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', syncMotion);
motion.addEventListener('click', () => { paused = !paused; syncMotion(); syncPresentationMotion(); });
replay.addEventListener('click', () => playIntro(true));
reducedMotion.addEventListener('change', event => { paused = event.matches; syncMotion(); syncPresentationMotion(); });
resize();
syncMotion();
playIntro();

const intro = document.querySelector('#intro');
const brandScreen = document.querySelector('#brands');
const previous = document.querySelector('#previous');
const next = document.querySelector('#next');
const brandMenu = document.querySelector('#brand-menu');
const documentationMenu = document.querySelector('#documentation-menu');
const slideNumber = document.querySelector('#slide-number');
const slideFooter = document.querySelector('.controls');
const screens = new Map([['intro', intro], ['brands', brandScreen]]);
let current = 'intro';
let movingSlide = false;
let screenEffects = [];
const flipCards = new Map();
const galleries = new Map();
const completedBrands = new Set();
const chapterEntryBack = new Map();
const galleryEntryBack = new Map();
let closingBack = 'brands';

const interactionEffects = new Set();

function playInteraction(element, keyframes, options) {
  const effect = element.animate(keyframes, options);
  interactionEffects.add(effect);
  const finished = effect.finished.catch(() => {}).finally(() => interactionEffects.delete(effect));
  return { effect, finished };
}

function createContentTransition(container, { resize = false } = {}) {
  let pending;
  let running;

  async function drain() {
    while (pending) {
      if (paused || !container.animate || !container.offsetHeight) {
        const { update } = pending;
        pending = undefined;
        update();
        continue;
      }

      const firstDirection = pending.direction;
      const moveOut = playInteraction(container, [
        { opacity: 1, transform: 'translate(0, 0)' },
        { opacity: .05, transform: `translate(${-firstDirection * 12}px, 4px)` }
      ], { duration: 145, easing: 'ease-in', fill: 'both' });
      await moveOut.finished;

      const { update, direction } = pending;
      pending = undefined;
      const fromHeight = resize ? container.offsetHeight : 0;
      update();
      if (paused || !container.offsetHeight) {
        moveOut.effect.cancel();
        continue;
      }

      const toHeight = resize ? container.offsetHeight : 0;
      const moveIn = playInteraction(container, [
        { opacity: .05, transform: `translate(${direction * 16}px, 7px)` },
        { opacity: 1, transform: 'translate(0, 0)' }
      ], { duration: 290, easing: 'cubic-bezier(.18,.72,.25,1)', fill: 'both' });
      moveOut.effect.cancel();

      const effects = [moveIn];
      if (fromHeight !== toHeight) {
        container.classList.add('motion-resizing');
        effects.push(playInteraction(container, [
          { height: fromHeight + 'px' }, { height: toHeight + 'px' }
        ], { duration: 310, easing: 'cubic-bezier(.22,.66,.27,1)', fill: 'both' }));
      }
      await Promise.all(effects.map(({ finished }) => finished));
      effects.forEach(({ effect }) => effect.cancel());
      container.classList.remove('motion-resizing');
    }
  }

  function run() {
    running ||= Promise.resolve().then(drain).finally(() => {
      running = undefined;
      if (pending) return run();
    });
    return running;
  }

  return (update, direction = 0) => {
    pending = { update, direction };
    return run();
  };
}

function connectPanelTabs(buttons, container, grid) {
  const panels = buttons.map(button => grid.querySelector('#' + button.getAttribute('aria-controls')));
  const swap = createContentTransition(container, { resize: true });
  let currentTab = panels.findIndex(panel => !panel.hidden);
  let requestedTab = currentTab;

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      if (index === requestedTab) return;
      requestedTab = index;
      buttons.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
      return swap(() => {
        panels.forEach((panel, i) => { panel.hidden = i !== index; });
        currentTab = index;
      }, Math.sign(index - currentTab));
    });
    button.addEventListener('keydown', event => {
      const distance = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
      if (!distance || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      const nextTab = buttons[(index + distance + buttons.length) % buttons.length];
      nextTab.focus();
      nextTab.click();
    });
  });
}

function chapterCharacterStage(brandId) {
  const isBake = brandId === 'bake';
  const characters = isBake ? bakeChefs : spaceCharacters;
  const image = isBake
    ? { file: 'bake-chefs.jpg', alt: 'Empat karakter chef dengan pengocok, sendok, kue, dan kantong dekorasi.', width: 1280, height: 853 }
    : { file: 'space-and-time.jpeg', alt: 'Empat karakter duduk di bawah langit berbintang dan menunjuk ke arah planet.', width: 1402, height: 1122 };
  const prefix = isBake ? 'chef-thought' : 'space-thought';
  return `<div class="chef-stage${isBake ? '' : ' space-character-stage'}" role="group" aria-label="Karakter ${brands[brandId].name}">
    <img class="chef-portrait" src="assets/${image.file}" width="${image.width}" height="${image.height}" alt="${image.alt}">
    ${characters.map(({ title, area, line }, index) => {
      const [x, y, width, height] = area.split(' ');
      return `<span class="chef-zone" data-chef="${index}" tabindex="0" role="img" aria-label="${title}" aria-describedby="${prefix}-${index}" style="--x:${x};--y:${y};--width:${width};--height:${height}"></span>
      <span class="chef-thought" id="${prefix}-${index}" role="tooltip">${line}</span>`;
    }).join('')}
  </div>`;
}

function buildChapterOne(grid, brandId) {
  const isBake = brandId === 'bake';
  const { narrative, blocks } = isBake ? bakeChapterOne : spaceChapterOne;
  const detailId = brandId + '-bmc-detail';
  const views = [...narrative.map(({ label }) => label), 'Matriks BMC'];
  const layoutOrder = ['partners', 'activities', 'value', 'relationships', 'segments', 'resources', 'channels', 'cost', 'revenue'];
  const orderedBlocks = layoutOrder.map(key => blocks.find(block => block.key === key));
  grid.className = 'chapter-content bake-bmc';
  grid.innerHTML = `
    <nav class="bmc-nav" aria-label="Bagian Bab 1">
      ${views.map((label, index) => `<button type="button" aria-pressed="${index === 0}" aria-controls="${brandId}-view-${index}">${label}</button>`).join('')}
    </nav>
    <div class="chapter-panels">
    ${narrative.map(({ title, subtitle, paragraphs }, index) => `<article class="chapter-topic bmc-story${index === 0 ? ' bmc-opening' : ''}" id="${brandId}-view-${index}" ${index ? 'hidden' : ''}>
      ${index === 0 ? '<div class="bmc-opening-copy">' : ''}
      <h3>${title}</h3>${subtitle ? `<p class="bmc-subtitle">${subtitle}</p>` : ''}
      ${paragraphs.map(text => `<p>${text}</p>`).join('')}
      ${index === 0 ? `</div>${chapterCharacterStage(brandId)}` : ''}
    </article>`).join('')}
    <div class="bmc-layout" id="${brandId}-view-${narrative.length}" hidden>
      <div class="bmc-matrix" role="group" aria-label="Sembilan blok Business Model Canvas">
        ${orderedBlocks.map(({ key, label }) => `<button type="button" data-block="${key}" aria-pressed="${key === 'value'}" aria-controls="${detailId}">${label}</button>`).join('')}
      </div>
      <article id="${detailId}" class="chapter-topic bmc-detail" aria-live="polite" aria-atomic="true">
        <h3></h3><p class="bmc-subtitle"></p><p></p>
      </article>
    </div></div>`;
  const tabs = [...grid.querySelectorAll('.bmc-nav button')];
  connectPanelTabs(tabs, grid.querySelector('.chapter-panels'), grid);
  const buttons = [...grid.querySelectorAll('.bmc-matrix button')];
  const detail = grid.querySelector('#' + detailId);
  const [subtitle, copy] = detail.querySelectorAll('p');
  const swapDetail = createContentTransition(detail, { resize: true });
  let selected = 'value';

  function renderBlock(block) {
    detail.querySelector('h3').textContent = block.title;
    subtitle.textContent = block.label;
    copy.textContent = block.detail;
  }

  renderBlock(blocks.find(block => block.key === selected));
  buttons.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.block;
    if (key === selected) return;
    const direction = Math.sign(layoutOrder.indexOf(key) - layoutOrder.indexOf(selected));
    selected = key;
    buttons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
    return swapDetail(() => renderBlock(blocks.find(block => block.key === key)), direction);
  }));
}

function buildChapterTopics(grid, brandId, chapter) {
  const development = chapter === 3;
  const prefix = brandId + (development ? '-development-' : '-analysis-');
  const topics = development ? chapterThree[brandId] : brandId === 'bake' ? bakeChapterTwo : spaceChapterTwo;
  grid.className = 'chapter-content chapter-comparison';
  grid.innerHTML = `
    <nav class="bmc-nav comparison-nav" aria-label="Topik Bab ${chapter}">
      ${topics.map(({ tab }, index) => `<button type="button" aria-pressed="${index === 0}" aria-controls="${prefix}${index}">${tab}</button>`).join('')}
    </nav>
    <div class="chapter-panels">
    ${topics.map((topic, index) => `<section class="comparison-panel" id="${prefix}${index}" ${index ? 'hidden' : ''}>
      <h3>${topic.title}</h3>
      ${topic.summary
        ? `<article class="chapter-topic comparison-card" data-comparison-brand="${brandId}"><p>${topic.summary}</p></article>`
        : `<div class="${development ? 'chapter-grid' : 'comparison-cards'}">
          ${topic.points.map(([title, copy], order) => `<article class="chapter-topic comparison-card" data-comparison-brand="${brandId}">
            <h4>${development ? `${order + 1}. ` : ''}${title}</h4><p>${copy}</p>
          </article>`).join('')}
        </div>`}
      ${topic.analysis ? `<p class="comparison-takeaway"><strong>Analisis</strong> ${topic.analysis}
        ${topic.source ? `<a class="comparison-source" href="${topic.source.url}" target="_blank" rel="noopener noreferrer">${topic.source.title} ↗</a>` : ''}
      </p>` : ''}
    </section>`).join('')}</div>`;
  connectPanelTabs([...grid.querySelectorAll('.comparison-nav button')], grid.querySelector('.chapter-panels'), grid);
}

for (const [brandId, brand] of Object.entries(brands)) {
  chapterLabels.forEach((chapterLabel, index) => {
    const id = `${brandId}-${index + 1}`;
    const screen = document.createElement('section');
    screen.id = id;
    screen.hidden = true;
    screen.inert = true;
    screen.className = 'screen chapter-screen';
    screen.dataset.brand = brandId;
    screen.dataset.chapter = String(index + 1);
    screen.setAttribute('aria-labelledby', id + '-title');
    screen.innerHTML = `<header class="chapter-head">
      <p class="subject"></p>
      <h2 class="chapter-title" tabindex="-1" id="${id}-title"></h2>
      <p class="chapter-subtitle"></p>
    </header><div class="chapter-grid"></div>`;
    screen.querySelector('.subject').textContent = `BAB ${index + 1} · ${brand.location}`;
    screen.querySelector('.chapter-title').textContent = brand.name;
    screen.querySelector('.chapter-subtitle').textContent =
      index === 1 ? `Analisis Bisnis ${brand.name}` : chapterLabel;
    const grid = screen.querySelector('.chapter-grid');
    if (index === 0) {
      screen.classList.add('bmc-chapter');
      buildChapterOne(grid, brandId);
    } else {
      buildChapterTopics(grid, brandId, index + 1);
    }
    brandScreen.after(screen);
    screens.set(id, screen);
  });
  const gallery = createDocumentation(brandId, brand.name);
  brandScreen.after(gallery.screen);
  screens.set(gallery.screen.id, gallery.screen);
  galleries.set(gallery.screen.id, gallery);
}

const closing = document.createElement('section');
closing.id = 'closing';
closing.hidden = true;
closing.inert = true;
closing.className = 'screen chapter-screen closing-screen';
closing.setAttribute('aria-labelledby', 'closing-title');
closing.innerHTML = `
  <header class="chapter-head">
    <p class="subject">Penutup</p>
    <h2 class="chapter-title" id="closing-title" tabindex="-1">Perbandingan Akhir</h2>
  </header>
  <div class="chapter-content closing-content">
    <table class="closing-table" aria-label="Perbandingan kedua brand">
      <thead><tr><th scope="col">Aspek</th><th scope="col">Bake In Time</th><th scope="col">Space &amp; Time Cube</th></tr></thead>
      <tbody>${finalComparison.map(([aspect, bake, space]) => `<tr><th scope="row">${aspect}</th><td>${bake}</td><td>${space}</td></tr>`).join('')}</tbody>
    </table>
    <p class="comparison-takeaway"><strong>Kesimpulan</strong> Keduanya menjual pengalaman. Bake In Time menonjolkan keterampilan dan hasil karya pelanggan, sedangkan Space &amp; Time Cube menonjolkan eksplorasi visual dan hiburan imersif.</p>
  </div>`;
brandScreen.after(closing);
screens.set('closing', closing);


function createFlip(card) {
  const tile = card.closest('.brand-tile');
  const control = tile.querySelector('.profile-control');
  const rotor = card.querySelector('.card-rotor');
  const profile = card.querySelector('.card-back');
  const frontTitle = card.querySelector('.brand-name');
  const backTitle = card.querySelector('.profile-title');
  let angle = 0;
  let velocity = 0;
  let target = 0;
  let timestamp;
  let queued;
  let mouseInside = false;
  let activated = false;

  function paintAngle() {
    rotor.style.transform = `rotateY(${angle.toFixed(3)}deg)`;
  }

  function settle() {
    cancelAnimationFrame(queued);
    queued = undefined;
    timestamp = undefined;
    angle = target;
    velocity = 0;
    paintAngle();
  }

  function turn(now) {
    const step = timestamp === undefined ? 1 / 60 : Math.min((now - timestamp) / 1000, .058);
    timestamp = now;
    // Limit angular speed and ease velocity changes so the three flips remain
    // readable, including when the pointer leaves midway through a turn.
    const remaining = target - angle;
    const desired = Math.max(-235, Math.min(235, remaining * 4.7));
    const nextVelocity = velocity + (desired - velocity) * (1 - Math.exp(-11 * step));
    angle += (velocity + nextVelocity) * step / 2;
    velocity = nextVelocity;
    paintAngle();
    if (Math.abs(angle - target) < .12 && Math.abs(velocity) < 1) settle();
    else queued = requestAnimationFrame(turn);
  }

  function update() {
    const open = mouseInside || activated;
    control.setAttribute('aria-pressed', String(open));
    if (open) {
      control.setAttribute('aria-describedby', profile.querySelector('.profile-text').id);
      profile.removeAttribute('aria-hidden');
    } else {
      control.removeAttribute('aria-describedby');
      profile.setAttribute('aria-hidden', 'true');
    }
    const destination = open ? 180 : 0;
    if (destination === target) return;
    target = destination;
    if (paused) settle();
    else if (queued === undefined) queued = requestAnimationFrame(turn);
  }

  tile.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || movingSlide) return;
    mouseInside = true;
    update();
  });
  tile.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || movingSlide) return;
    mouseInside = false;
    update();
  });
  control.addEventListener('click', () => {
    if (movingSlide) return;
    activated = !activated;
    if (!activated) mouseInside = false;
    update();
  });
  card.addEventListener('click', () => showSlide(card.dataset.brand + '-1', card.dataset.brand));
  return {
    frontTitle,
    freeze() {
      cancelAnimationFrame(queued);
      queued = undefined;
      timestamp = undefined;
      velocity = 0;
    },
    currentTitle: () => Math.cos(angle * Math.PI / 180) < 0 ? backTitle : frontTitle,
    settle,
    reset() {
      mouseInside = false;
      activated = false;
      update();
      settle();
    }
  };
}

for (const card of document.querySelectorAll('.brand-card')) {
  flipCards.set(card.dataset.brand, createFlip(card));
}

function syncPresentationMotion() {
  galleries.get(current)?.setMotion(!paused);
  if (!paused) return;
  flipCards.forEach(flip => flip.settle());
  screenEffects.forEach(effect => effect.finish());
  interactionEffects.forEach(effect => effect.finish());
}

function navigateFrom(id) {
  if (id === 'intro') return { back: null, nextId: 'brands', count: 'Pembuka' };
  if (id === 'brands') return {
    back: 'intro',
    nextId: completedBrands.size === 2 ? 'closing' : null,
    nextLabel: 'Perbandingan akhir',
    count: 'Pilihan brand'
  };
  if (id === 'closing') return { back: closingBack, nextId: null, count: 'Penutup' };
  const { brand, chapter } = screens.get(id).dataset;
  if (galleries.has(id)) {
    const origin = galleryEntryBack.get(id) || `${brand}-3`;
    if (origin !== `${brand}-3`) return { back: origin, nextId: null, count: 'Dokumentasi' };
    if (completedBrands.size === 2) return { back: origin, nextId: 'closing', nextLabel: 'Perbandingan akhir', count: 'Dokumentasi' };
    const other = brand === 'bake' ? 'space' : 'bake';
    return { back: origin, nextId: `${other}-1`, nextLabel: brands[other].name, count: 'Dokumentasi' };
  }
  const index = Number(chapter);
  return {
    back: index === 1 ? (chapterEntryBack.get(id) || 'brands') : `${brand}-${index - 1}`,
    nextId: index === 3 ? `${brand}-docs` : `${brand}-${index + 1}`,
    nextLabel: index === 3 ? 'Dokumentasi' : `Bab ${index + 1}`,
    count: `Bab ${index} / 3`
  };
}

function updateNavigation() {
  const { back, nextId, nextLabel, count } = navigateFrom(current);
  const inChapters = Boolean(screens.get(current).dataset.brand);
  previous.disabled = movingSlide || !back;
  next.disabled = movingSlide || !nextId;
  next.hidden = !nextId;
  next.textContent = (nextLabel || 'Lanjut') + ' →';
  documentationMenu.hidden = !inChapters || galleries.has(current) || galleries.has(nextId);
  documentationMenu.disabled = movingSlide;
  brandMenu.hidden = !inChapters && current !== 'closing';
  brandMenu.disabled = movingSlide;
  replay.hidden = current !== 'intro';
  slideNumber.textContent = count;
}

function titleGeometry(node) {
  const range = document.createRange();
  range.selectNodeContents(node);
  const bounds = range.getBoundingClientRect();
  const font = getComputedStyle(node);
  return { bounds, fontSize: Number.parseFloat(font.fontSize), color: font.color, letterSpacing: font.letterSpacing, fontFamily: font.fontFamily };
}

function flyTitle(source, target, sourceGeometry) {
  const from = sourceGeometry;
  const to = titleGeometry(target);
  if (!from.bounds.width || !to.bounds.width) return null;
  const clone = document.createElement('span');
  clone.className = 'shared-title';
  clone.setAttribute('aria-hidden', 'true');
  clone.textContent = target.textContent.trim();
  Object.assign(clone.style, {
    left: to.bounds.left + 'px',
    top: to.bounds.top + 'px',
    width: Math.ceil(to.bounds.width) + 3 + 'px',
    fontSize: to.fontSize + 'px',
    letterSpacing: to.letterSpacing,
    fontFamily: to.fontFamily,
    lineHeight: '1'
  });
  document.body.append(clone);
  source.classList.add('in-flight-title');
  target.classList.add('in-flight-title');
  const size = from.fontSize / to.fontSize;
  const x = from.bounds.left + from.bounds.width / 2 - to.bounds.left - to.bounds.width * size / 2;
  const y = from.bounds.top - to.bounds.top;
  const effect = clone.animate([
    { transform: `translate(${x}px, ${y}px) scale(${size})`, color: from.color },
    { transform: 'translate(0, 0) scale(1)', color: to.color }
  ], { duration: 790, easing: 'cubic-bezier(.22,.68,.2,1)', fill: 'both' });
  return {
    effect,
    finish() {
      clone.remove();
      source.classList.remove('in-flight-title');
      target.classList.remove('in-flight-title');
    }
  };
}

async function showSlide(id, selectedBrand) {
  if (movingSlide || current === id || !screens.has(id)) return;
  const outgoing = screens.get(current);
  const outgoingGallery = galleries.get(current);
  const incomingGallery = galleries.get(id);
  const incoming = screens.get(id);
  const previousRoute = navigateFrom(current);
  const direction = previousRoute.back === id || id === 'brands' && current !== 'intro' ? -1 : 1;
  const returnBrand = id === 'brands' ? outgoing.dataset.brand : undefined;
  const flip = flipCards.get(selectedBrand || returnBrand);
  const sourceTitle = selectedBrand ? flip.currentTitle() : returnBrand ? outgoing.querySelector('.chapter-title') : null;
  const sourceGeometry = sourceTitle && !paused ? titleGeometry(sourceTitle) : null;
  movingSlide = true;
  outgoingGallery?.close();
  if (selectedBrand) flip.freeze();
  stopIntro();
  outgoing.inert = true;
  if (returnBrand) flipCards.forEach(card => card.reset());
  incoming.hidden = false;
  incoming.style.zIndex = '1';
  if (id === 'closing') closingBack = current;
  if (incoming.dataset.chapter === '1' && (selectedBrand || outgoingGallery && previousRoute.nextId === id)) {
    chapterEntryBack.set(id, current);
  }
  if (incomingGallery && previousRoute.back !== id) {
    galleryEntryBack.set(id, current);
    if (outgoing.dataset.chapter === '3') completedBrands.add(outgoing.dataset.brand);
  }
  current = id;
  incomingGallery?.open(!paused);
  const footerSwap = transitionFooter(updateNavigation);
  let flight;
  if (!paused && incoming.animate) {
    const targetTitle = selectedBrand ? incoming.querySelector('.chapter-title') : returnBrand ? flip.frontTitle : null;
    if (sourceGeometry && targetTitle) flight = flyTitle(sourceTitle, targetTitle, sourceGeometry);
    const group = { duration: flight ? 595 : 450, fill: 'both', easing: 'cubic-bezier(.24,.65,.25,1)' };
    // Keep the layout fixed during the title flight so the clone lands on the actual heading.
    const inbound = flight ? 'none' : `translateX(${direction * 38}px) scale(.98)`;
    const outbound = flight ? 'none' : `translateX(${-direction * 32}px) scale(.98)`;
    screenEffects = [
      outgoing.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: outbound }], group),
      incoming.animate([{ opacity: 0, transform: inbound }, { opacity: 1, transform: 'none' }], { ...group, delay: flight ? 185 : 80 })
    ];
    if (flight) screenEffects.push(flight.effect);
    const reveal = incoming.querySelectorAll(id === 'brands' ? '.brand-tile' : ':scope > .chapter-content, :scope > .chapter-grid > .chapter-topic, :scope > .media-wall');
    [...reveal].forEach((item, order) => {
      screenEffects.push(item.animate([
        { opacity: 0, translate: flight && id === 'brands' && item.contains(flip.frontTitle) ? '0 0' : '0 16px' },
        { opacity: 1, translate: '0 0' }
      ], { duration: 425, delay: (flight ? 230 : 130) + order * 80, easing: 'cubic-bezier(.18,.8,.23,1)', fill: 'both' }));
    });
    await Promise.allSettled([...screenEffects.map(animation => animation.finished), footerSwap]);
  }

  outgoing.hidden = true;
  outgoingGallery?.release();
  screenEffects.forEach(effect => effect.cancel());
  screenEffects = [];
  flight?.finish();
  if (selectedBrand) flipCards.forEach(card => card.reset());
  incoming.style.zIndex = '';
  incoming.inert = false;
  movingSlide = false;
  if (id === 'intro') playIntro();
  updateNavigation();
  incoming.querySelector('[tabindex="-1"]').focus({ preventScroll: true });
}

const transitionFooter = createContentTransition(slideFooter, { resize: true });

previous.addEventListener('click', () => showSlide(navigateFrom(current).back));
next.addEventListener('click', () => showSlide(navigateFrom(current).nextId));
brandMenu.addEventListener('click', () => showSlide('brands'));
documentationMenu.addEventListener('click', () => showSlide(screens.get(current).dataset.brand + '-docs'));
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target?.closest?.('dialog[open]')) return;
  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && event.target?.closest?.('select, video')) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    const { back, nextId } = navigateFrom(current);
    showSlide(event.key === 'ArrowLeft' ? back : nextId);
  } else if (event.key === 'Escape' && (screens.get(current).dataset.brand || current === 'closing')) {
    showSlide('brands');
  }
});
updateNavigation();
