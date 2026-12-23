(() => {
  const showcase = document.querySelector('[data-skin-showcase]');
  if (!showcase) return;

  const skins = [
    ['Butter', '01-butter.webp'],
    ['Silver', '14-silver.webp'],
    ['Siren Blue', '11-siren-blue.webp'],
    ['Chrome', '04-chrome.webp'],
    ['Siren Red', '12-siren-red.webp'],
    ['Jelly', '06-jelly.webp'],
    ['Sky', '10-sky.webp'],
    ['Punch', '05-punch.webp'],
    ['Atlantic', '13-atlantic.webp'],
    ['Dot Matrix', '07-dot-matrix.webp'],
    ['Sand', '15-sand.webp'],
    ['Siren White', '16-siren-white.webp']
  ];
  const picture = showcase.querySelector('.skin-picture');
  const image = picture.querySelector('.hero-image');
  const outgoing = picture.querySelector('.skin-outgoing');
  const controls = showcase.querySelector('.skin-controls');
  const name = showcase.querySelector('[data-skin-name]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const imageLoads = new Map();
  let selected = 0;
  let requested = 0;
  let changeNumber = 0;
  let rotating = !reducedMotion.matches;
  let hovered = false;
  let interval;
  let fade;

  const asset = index => `assets/${skins[index][1]}`;
  const load = index => {
    if (!imageLoads.has(index)) {
      const next = new Image();
      next.src = asset(index);
      imageLoads.set(index, next.decode().catch(error => {
        imageLoads.delete(index);
        throw error;
      }));
    }
    return imageLoads.get(index);
  };
  const preloadNext = index => load((index + 1) % skins.length).catch(() => {});

  async function show(index, manual = false) {
    requested = (index + skins.length) % skins.length;
    index = requested;
    const change = ++changeNumber;
    try { await load(index); } catch { if (change === changeNumber) requested = selected; return; }
    if (change !== changeNumber || index === selected) return;

    fade?.cancel();
    fade = null;
    outgoing.hidden = true;
    if (!reducedMotion.matches && outgoing.animate) {
      outgoing.src = image.currentSrc || image.src;
      outgoing.hidden = false;
    }
    selected = index;
    const [title] = skins[index];
    image.src = asset(index);
    if (!outgoing.hidden) {
      const animation = outgoing.animate([{opacity: 1}, {opacity: 0}], {duration: 650, easing: 'ease-in-out'});
      fade = animation;
      animation.finished.then(() => {
        if (fade === animation) {
          outgoing.hidden = true;
          fade = null;
        }
      }).catch(() => {});
    }
    image.alt = `${title} skin on the Multiple Timer countdown screen`;
    picture.href = asset(index);
    picture.setAttribute('aria-label', `Enlarge screenshot: ${title} timer skin`);
    name.setAttribute('aria-live', manual ? 'polite' : 'off');
    name.textContent = title;
    preloadNext(index);
  }

  function setRotation(enabled) {
    rotating = enabled;
    clearInterval(interval);
    if (rotating) {
      interval = setInterval(() => {
        const readingSlide = showcase.contains(document.activeElement);
        if (hovered || readingSlide || document.hidden || document.querySelector('dialog.screenshot-viewer[open]')) return;
        show(requested + 1);
      }, 3500);
    }
  }

  function step(direction) {
    setRotation(false);
    show(requested + direction, true);
  }

  controls.querySelector('[data-skin-prev]').addEventListener('click', () => step(-1));
  controls.querySelector('[data-skin-next]').addEventListener('click', () => step(1));
  picture.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') hovered = true; });
  picture.addEventListener('pointerleave', () => { hovered = false; });
  reducedMotion.addEventListener('change', event => { if (event.matches) setRotation(false); });
  controls.hidden = false;
  preloadNext(0);
  setRotation(rotating);
})();
