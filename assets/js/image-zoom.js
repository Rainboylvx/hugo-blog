const content = document.querySelector('[data-image-zoom-content]');
const dialog = document.querySelector('.image-zoom');

if (content && typeof dialog?.showModal === 'function') {
  const images = [...content.querySelectorAll('p > img, figure img')].filter((image) => {
    if (image.closest('a, button, .katex')) return false;
    if (image.closest('figure')) return true;
    return image.parentElement.children.length === 1 && !image.parentElement.textContent.trim();
  });

  if (images.length) setupImageZoom(images);
}

function setupImageZoom(images) {
  const stage = dialog.querySelector('.image-zoom__stage');
  const preview = dialog.querySelector('.image-zoom__image');
  const caption = dialog.querySelector('.image-zoom__caption');
  const closeButton = dialog.querySelector('.image-zoom__close');
  const root = document.documentElement;
  const viewport = window.visualViewport;
  const pointers = new Map();
  let view;
  let gestureMoved = false;

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function draw() {
    const maxX = Math.max(0, (view.width * view.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (view.height * view.scale - stage.clientHeight) / 2);
    view.x = clamp(view.x, -maxX, maxX);
    view.y = clamp(view.y, -maxY, maxY);
    preview.style.transform = `translate(-50%, -50%) translate(${view.x}px, ${view.y}px) scale(${view.scale})`;
    preview.classList.toggle('is-zoomed', view.scale > 1);
  }

  function fit() {
    if (!dialog.open) return;
    const { naturalWidth, naturalHeight } = view.source;
    const borderWidth = preview.offsetWidth - preview.clientWidth;
    const borderHeight = preview.offsetHeight - preview.clientHeight;
    const fitScale = Math.min(
      Math.max(1, stage.clientWidth * 0.94 - borderWidth) / naturalWidth,
      Math.max(1, stage.clientHeight * 0.94 - borderHeight) / naturalHeight,
      view.vector ? Infinity : 1,
    );
    preview.style.width = `${naturalWidth * fitScale}px`;
    preview.style.height = `${naturalHeight * fitScale}px`;
    view.width = preview.offsetWidth;
    view.height = preview.offsetHeight;
    view.maxScale = Math.max(2, (view.vector ? 6 : 3) / fitScale);
    view.scale = 1;
    view.x = 0;
    view.y = 0;
    draw();
  }

  // The visual viewport may be smaller than the layout viewport on a zoomed page.
  function placeDialog() {
    if (!viewport) return;
    dialog.style.left = `${viewport.offsetLeft}px`;
    dialog.style.top = `${viewport.offsetTop}px`;
    dialog.style.width = `${viewport.width}px`;
    dialog.style.height = `${viewport.height}px`;
  }

  function resize() {
    if (!dialog.open) return;
    placeDialog();
    fit();
  }

  // Keep the same image point beneath the cursor or moving pinch midpoint.
  function zoomAt(scale, fromX, fromY, toX = fromX, toY = fromY) {
    const nextScale = clamp(scale, 1, view.maxScale);
    const ratio = nextScale / view.scale;
    const rect = stage.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    view.x = toX - centerX - (fromX - centerX - view.x) * ratio;
    view.y = toY - centerY - (fromY - centerY - view.y) * ratio;
    view.scale = nextScale;
    draw();
  }

  function open(source, description) {
    if (dialog.open || !source.naturalWidth || !source.naturalHeight) return;
    const url = source.currentSrc || source.src;
    const vector = /^data:image\/svg\+xml[;,]/i.test(url) || /\.svg$/i.test(new URL(url).pathname);
    view = { source, vector };
    preview.src = url;
    preview.alt = source.alt || description;
    caption.textContent = description;
    caption.hidden = !description;
    pointers.clear();
    gestureMoved = false;
    const scrollbarWidth = window.innerWidth - root.clientWidth;
    if (scrollbarWidth > 0 && !window.matchMedia('(pointer: coarse)').matches) {
      root.style.setProperty('--image-zoom-scrollbar', `${scrollbarWidth}px`);
    }
    root.classList.add('image-zoom-open');
    placeDialog();
    dialog.showModal();
    resize();
  }

  for (const image of images) {
    function enable() {
      if (!image.naturalWidth) return;
      const description = image.alt.trim() || image.title.trim() ||
        image.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '';
      image.setAttribute('data-image-zoom-trigger', '');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-haspopup', 'dialog');
      image.setAttribute('aria-label', description ? `放大图片：${description}` : '放大图片');
      image.tabIndex = 0;
      image.addEventListener('click', () => {
        if (window.getSelection()?.isCollapsed !== false) open(image, description);
      });
      image.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        open(image, description);
      });
    }

    if (image.complete) enable();
    else image.addEventListener('load', enable, { once: true });
  }

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (!gestureMoved && (event.target === dialog || event.target === stage)) dialog.close();
  });
  dialog.addEventListener('touchend', (event) => {
    const target = event.target;
    const backdrop = target === dialog || target === stage;
    if (target !== closeButton && (!backdrop || gestureMoved)) return;
    if (event.touches.length || event.changedTouches.length !== 1) return;
    const { clientX, clientY } = event.changedTouches[0];
    if (document.elementFromPoint(clientX, clientY) !== target) return;
    // A touch following a pinch can end without a synthesized click.
    event.preventDefault();
    dialog.close();
  }, { passive: false });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    root.classList.remove('image-zoom-open');
    root.style.removeProperty('--image-zoom-scrollbar');
    pointers.clear();
    preview.removeAttribute('src');
    view.source.focus({ preventScroll: true });
    view = null;
  });

  preview.addEventListener('wheel', (event) => {
    event.preventDefault();
    if (event.deltaY === 0) return;
    const factor = event.deltaY < 0 ? 1.15 : 1 / 1.15;
    zoomAt(view.scale * factor, event.clientX, event.clientY);
  }, { passive: false });

  preview.addEventListener('dblclick', (event) => {
    zoomAt(view.scale > 1 ? 1 : 2, event.clientX, event.clientY);
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === '0') {
      event.preventDefault();
      fit();
      return;
    }
    const factor = { '+': 1.25, '=': 1.25, '-': 1 / 1.25 }[event.key];
    if (!factor) return;
    event.preventDefault();
    const rect = stage.getBoundingClientRect();
    zoomAt(view.scale * factor, rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  dialog.addEventListener('pointerdown', () => {
    if (!pointers.size) gestureMoved = false;
  }, { capture: true });

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || pointers.size >= 2) return;
    if (event.pointerType !== 'touch' && event.target !== preview) return;
    const { clientX: x, clientY: y } = event;
    pointers.set(event.pointerId, { x, y, startX: x, startY: y });
    event.target.setPointerCapture(event.pointerId);
    if (pointers.size === 2) gestureMoved = true;
  });

  stage.addEventListener('pointermove', (event) => {
    const pointer = pointers.get(event.pointerId);
    if (!pointer) return;
    const { clientX: x, clientY: y } = event;
    const dx = x - pointer.x;
    const dy = y - pointer.y;
    if (Math.hypot(x - pointer.startX, y - pointer.startY) > 4) gestureMoved = true;

    if (pointers.size === 2) {
      const other = [...pointers.values()].find((point) => point !== pointer);
      const distance = Math.hypot(pointer.x - other.x, pointer.y - other.y);
      const nextDistance = Math.hypot(x - other.x, y - other.y);
      if (distance > 0) {
        zoomAt(view.scale * nextDistance / distance,
          (pointer.x + other.x) / 2, (pointer.y + other.y) / 2,
          (x + other.x) / 2, (y + other.y) / 2);
      }
    } else if (view.scale > 1) {
      view.x += dx;
      view.y += dy;
      draw();
    }

    pointer.x = x;
    pointer.y = y;
  });

  stage.addEventListener('lostpointercapture', (event) => pointers.delete(event.pointerId));
  (viewport || window).addEventListener('resize', resize);
  viewport?.addEventListener('scroll', () => {
    if (dialog.open) placeDialog();
  });
}
