const menu = document.getElementById('formula-menu');
const menuItems = menu ? [...menu.querySelectorAll('button')] : [];
const preview = document.getElementById('formula-preview');
const previewScroll = preview?.querySelector('.formula-preview-scroll');
const zoomLabel = preview?.querySelector('output');
const zoomOut = preview?.querySelector('[data-zoom="out"]');
const zoomIn = preview?.querySelector('[data-zoom="in"]');
const status = document.getElementById('formula-status');

const minimumZoom = 0.75;
const maximumZoom = 3;
const zoomStep = 0.25;
const embeddedFonts = new Map();
let zoom = 1.5;
let activeFormula;
let previewFormula;
let baseFontSize;
let exporting = false;
let statusTimer;

function notify(message) {
  status.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { status.textContent = ''; }, 2200);
}

function closeMenu(restoreFocus = false) {
  if (!activeFormula) return;
  const { trigger } = activeFormula;
  activeFormula = null;
  menu.hidden = true;
  trigger.setAttribute('aria-expanded', 'false');
  if (restoreFocus) trigger.focus({ preventScroll: true });
}

function positionMenu() {
  if (!activeFormula) return;
  const bounds = activeFormula.display.getBoundingClientRect();
  const viewport = window.visualViewport;
  const left = viewport?.offsetLeft ?? 0;
  const top = viewport?.offsetTop ?? 0;
  const right = left + (viewport?.width ?? document.documentElement.clientWidth);
  const bottom = top + (viewport?.height ?? window.innerHeight);
  if (bounds.bottom <= top || bounds.top >= bottom) {
    closeMenu(menu.contains(document.activeElement));
    return;
  }
  const gap = 8;
  const preferredLeft = (bounds.left + bounds.right - menu.offsetWidth) / 2;
  const below = bounds.bottom + gap;
  const fitsBelow = below + menu.offsetHeight <= bottom - gap;
  const preferredTop = fitsBelow ? below : bounds.top - gap - menu.offsetHeight;
  menu.style.left = `${Math.max(left + gap, Math.min(preferredLeft, right - menu.offsetWidth - gap))}px`;
  menu.style.top = `${Math.max(top + gap, Math.min(preferredTop, bottom - menu.offsetHeight - gap))}px`;
}

function openMenu(formula) {
  if (activeFormula === formula) {
    closeMenu(true);
    return;
  }
  closeMenu();
  activeFormula = formula;
  menu.hidden = false;
  formula.trigger.setAttribute('aria-expanded', 'true');
  positionMenu();
  if (activeFormula) menuItems[0].focus({ preventScroll: true });
}

async function writeClipboardText(text, trigger) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  document.body.append(field);
  try {
    field.select();
    if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
  } finally {
    field.remove();
    trigger.focus({ preventScroll: true });
  }
}

function copyLatex(text, trigger) {
  writeClipboardText(text, trigger).then(() => notify('已复制 LaTeX'), () => notify('复制 LaTeX 失败'));
}

function getLatex(katex) {
  return katex?.querySelector('annotation[encoding="application/x-tex"]')?.textContent.trim();
}

function createTrigger(label) {
  const trigger = document.createElement('button');
  trigger.className = 'formula-trigger';
  trigger.type = 'button';
  trigger.textContent = label;
  return trigger;
}

function bindFormulaClick(container, katex, trigger, activate) {
  let press;
  container.addEventListener('pointerdown', event => {
    press = { x: event.clientX, y: event.clientY, selected: window.getSelection()?.isCollapsed === false };
  });
  container.addEventListener('click', event => {
    const currentPress = press;
    press = null;
    if (event.target === trigger) {
      activate();
      return;
    }
    if (!katex.contains(event.target) || event.target.closest('a')) return;
    if (window.getSelection()?.isCollapsed === false) return;
    if (currentPress?.selected || (currentPress && Math.hypot(event.clientX - currentPress.x, event.clientY - currentPress.y) > 6)) return;
    activate();
  });
}

function cloneFormula({ display, katex }) {
  const clone = display.cloneNode(false);
  clone.classList.remove('formula-interactive');
  clone.append(katex.cloneNode(true));
  return clone;
}

function setZoom(value) {
  zoom = Math.max(minimumZoom, Math.min(maximumZoom, value));
  const center = (previewScroll.scrollLeft + previewScroll.clientWidth / 2) / previewScroll.scrollWidth;
  previewScroll.firstElementChild.style.fontSize = `${baseFontSize * zoom}px`;
  previewScroll.scrollLeft = center * previewScroll.scrollWidth - previewScroll.clientWidth / 2;
  zoomLabel.value = `${Math.round(zoom * 100)}%`;
  zoomOut.setAttribute('aria-disabled', String(zoom === minimumZoom));
  zoomIn.setAttribute('aria-disabled', String(zoom === maximumZoom));
}

function openPreview(formula) {
  previewFormula = formula;
  baseFontSize = parseFloat(getComputedStyle(formula.display).fontSize);
  previewScroll.replaceChildren(cloneFormula(formula));
  preview.showModal();
  setZoom(1.5);
  previewScroll.scrollTo(0, 0);
}

async function fontDataUrl(url) {
  if (embeddedFonts.has(url)) return embeddedFonts.get(url);
  const response = await fetch(url, { referrerPolicy: 'no-referrer' });
  if (!response.ok) throw new Error(`Could not load formula font: ${url}`);
  const blob = await response.blob();
  const dataUrl = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
  embeddedFonts.set(url, dataUrl);
  return dataUrl;
}

async function embedKatexFonts(frame) {
  const stylesheet = document.getElementById('katex-stylesheet').sheet;
  const families = new Set();
  for (const element of frame.querySelectorAll('.katex-html, .katex-html *')) {
    for (const family of getComputedStyle(element).fontFamily.split(',')) {
      families.add(family.replace(/["']/g, '').trim());
    }
  }
  const rules = [...stylesheet.cssRules].filter(rule =>
    rule.type === CSSRule.FONT_FACE_RULE && families.has(rule.style.fontFamily.replace(/["']/g, '')),
  );
  const styles = await Promise.all(rules.map(async rule => {
    const source = rule.style.getPropertyValue('src');
    const path = source.match(/url\(["']?([^"'()]+\.woff2)["']?\)/)?.[1];
    if (!path) throw new Error(`Missing WOFF2 for ${rule.style.fontFamily}`);
    const dataUrl = await fontDataUrl(new URL(path, stylesheet.href).href);
    return rule.cssText.replace(source, `url("${dataUrl}") format("woff2")`);
  }));
  return styles.join('\n');
}

async function renderPng(formula) {
  const frame = cloneFormula(formula);
  frame.classList.add('formula-export');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.fontSize = getComputedStyle(formula.display).fontSize;
  document.body.append(frame);
  try {
    await import('./vendor/html-to-image-1.11.13.js');
    await document.fonts.ready;
    const fontEmbedCSS = await embedKatexFonts(frame);
    const width = Math.ceil(Math.max(frame.scrollWidth, frame.getBoundingClientRect().width));
    const height = Math.ceil(Math.max(frame.scrollHeight, frame.getBoundingClientRect().height));
    const pixelRatio = Math.min(3, 16384 / Math.max(width, height), Math.sqrt(16000000 / (width * height)));
    const blob = await window.htmlToImage.toBlob(frame, {
      width,
      height,
      pixelRatio,
      backgroundColor: '#fff',
      fontEmbedCSS,
      style: { position: 'static', inset: 'auto', margin: '0', boxSizing: 'border-box' },
      filter: node => !node.classList?.contains('katex-mathml'),
    });
    if (!blob) throw new Error('Empty formula image');
    return blob;
  } finally {
    frame.remove();
  }
}

function downloadPng(blob) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'formula.png';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

async function copyImage(formula) {
  if (exporting) {
    notify('正在生成公式图片，请稍候');
    return;
  }
  exporting = true;
  notify('正在生成公式图片…');
  const png = renderPng(formula);
  try {
    if (navigator.clipboard?.write && typeof ClipboardItem === 'function') {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
        notify('已复制图片');
        return;
      } catch {
        downloadPng(await png);
        notify('无法写入剪贴板，已下载 PNG');
        return;
      }
    }
    downloadPng(await png);
    notify('已下载 PNG');
  } catch (error) {
    notify('公式图片生成失败');
    console.error(error);
  } finally {
    exporting = false;
  }
}

if (menu && preview) {
  menu.addEventListener('click', event => {
    const action = event.target.closest('[data-action]')?.dataset.action;
    if (!activeFormula || !action) return;
    const formula = activeFormula;
    closeMenu(true);
    if (action === 'latex') {
      copyLatex(`$$\n${formula.latex}\n$$`, formula.trigger);
    } else if (action === 'image') {
      copyImage(formula);
    } else if (action === 'zoom') {
      openPreview(formula);
    }
  });

  menu.addEventListener('keydown', event => {
    if (event.key === 'Tab' || event.key === 'Escape') {
      closeMenu(true);
      if (event.key === 'Escape') event.preventDefault();
      return;
    }
    const index = menuItems.indexOf(document.activeElement);
    const size = menuItems.length;
    let next;
    switch (event.key) {
      case 'ArrowDown': next = (index + 1) % size; break;
      case 'ArrowUp': next = (index + size - 1) % size; break;
      case 'Home': next = 0; break;
      case 'End': next = size - 1; break;
      default: return;
    }
    event.preventDefault();
    menuItems[next].focus();
  });

  document.addEventListener('pointerdown', event => {
    if (activeFormula && !menu.contains(event.target) && !activeFormula.display.contains(event.target)) closeMenu();
  }, true);
  window.addEventListener('resize', positionMenu);
  document.addEventListener('scroll', positionMenu, true);
  window.visualViewport?.addEventListener('resize', positionMenu);
  window.visualViewport?.addEventListener('scroll', positionMenu);

  zoomOut.addEventListener('click', () => setZoom(zoom - zoomStep));
  zoomIn.addEventListener('click', () => setZoom(zoom + zoomStep));
  previewScroll.addEventListener('wheel', event => {
    if (!event.deltaY || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setZoom(zoom - Math.sign(event.deltaY) * zoomStep);
  }, { passive: false });

  preview.querySelector('[data-close]').addEventListener('click', () => preview.close());
  preview.addEventListener('click', event => {
    if (event.target === preview) preview.close();
  });
  preview.addEventListener('close', () => {
    if (preview.open) return;
    previewScroll.replaceChildren();
    previewFormula.trigger.focus({ preventScroll: true });
    previewFormula = null;
  });

  for (const display of document.querySelectorAll('.katex-display')) {
    const katex = display.querySelector(':scope > .katex');
    const latex = getLatex(katex);
    if (!latex) continue;

    const trigger = createTrigger('公式操作');
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-controls', menu.id);
    trigger.setAttribute('aria-expanded', 'false');
    display.classList.add('formula-interactive');
    display.append(trigger);

    const formula = { display, katex, latex, trigger };
    bindFormulaClick(display, katex, trigger, () => openMenu(formula));
  }
}

for (const katex of document.querySelectorAll('.katex')) {
  if (katex.closest('.katex-display, a, button')) continue;
  const latex = getLatex(katex);
  if (!latex) continue;

  const trigger = createTrigger('复制 LaTeX');
  trigger.setAttribute('aria-label', `复制 LaTeX：${latex}`);
  katex.classList.add('formula-inline');
  katex.append(trigger);
  bindFormulaClick(katex, katex, trigger, () => copyLatex(`$${latex}$`, trigger));
}
