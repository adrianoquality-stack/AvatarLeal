/**
 * Event handlers for the Avatar Frame application
 */

import { getPointerPosition, loadImageFromFile, downloadCanvasAsImage, createOffscreenCanvas } from './utils.js';
import { draw, renderToContext } from './canvas.js';

let dragging = false;
let lastX = 0;
let lastY = 0;

/**
 * Initialize photo upload handler
 * @param {Object} elements - DOM elements {photoBtn, photoInput, canvasHolder, downloadBtn, emptyHint}
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 */
export function initPhotoUpload(elements, state, ctx) {
  const { photoBtn, photoInput, canvasHolder, downloadBtn, emptyHint } = elements;

  photoBtn.addEventListener('click', () => photoInput.click());

  photoInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const img = await loadImageFromFile(file);
      state.photo = img;
      state.scale = 100;
      state.offX = 0;
      state.offY = 0;
      document.getElementById('zoom').value = 100;
      draw(ctx, state, emptyHint, downloadBtn);
    } catch (error) {
      console.error('Error loading image:', error);
    }
  });
}

/**
 * Initialize zoom slider handler
 * @param {HTMLInputElement} zoomInput - zoom range input
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} elements - DOM elements
 */
export function initZoomHandler(zoomInput, state, ctx, elements) {
  zoomInput.addEventListener('input', (e) => {
    state.scale = Number(e.target.value);
    draw(ctx, state, elements.emptyHint, elements.downloadBtn);
  });
}

/**
 * Initialize drag-to-reposition handler
 * @param {HTMLElement} canvasHolder - canvas container
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} elements - DOM elements
 */
export function initDragHandler(canvasHolder, state, ctx, elements) {
  const { emptyHint, downloadBtn } = elements;

  canvasHolder.addEventListener('pointerdown', (e) => {
    if (!state.photo) return;
    dragging = true;
    const p = getPointerPosition(e);
    lastX = p.x;
    lastY = p.y;
    canvasHolder.setPointerCapture(e.pointerId);
  });

  canvasHolder.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const p = getPointerPosition(e);
    const rect = canvasHolder.getBoundingClientRect();
    const scaleRatio = 600 / rect.width; // CONFIG.CANVAS_SIZE / rect.width
    state.offX += (p.x - lastX) * scaleRatio;
    state.offY += (p.y - lastY) * scaleRatio;
    lastX = p.x;
    lastY = p.y;
    draw(ctx, state, emptyHint, downloadBtn);
  });

  window.addEventListener('pointerup', () => {
    dragging = false;
  });
}

/**
 * Initialize frame mode toggle handlers
 * @param {Object} elements - DOM elements {optOfficial, optGenerated, optCustom, frameInput, textField, colorField}
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {HTMLElement} emptyHint - empty state hint
 * @param {HTMLButtonElement} downloadBtn - download button
 */
export function initFrameModeToggle(elements, state, ctx, emptyHint, downloadBtn) {
  const { optOfficial, optGenerated, optCustom, frameInput, textField, colorField } = elements;
  const allToggleOpts = [optOfficial, optGenerated, optCustom];

  function setActiveToggle(el) {
    allToggleOpts.forEach((o) => o.classList.remove('active'));
    el.classList.add('active');
  }

  optOfficial.addEventListener('click', () => {
    state.frameMode = 'official';
    setActiveToggle(optOfficial);
    frameInput.style.display = 'none';
    textField.style.display = 'none';
    colorField.style.display = 'none';
    draw(ctx, state, emptyHint, downloadBtn);
  });

  optGenerated.addEventListener('click', () => {
    state.frameMode = 'generated';
    setActiveToggle(optGenerated);
    frameInput.style.display = 'none';
    textField.style.display = '';
    colorField.style.display = '';
    draw(ctx, state, emptyHint, downloadBtn);
  });

  optCustom.addEventListener('click', () => {
    state.frameMode = 'custom';
    setActiveToggle(optCustom);
    frameInput.style.display = 'block';
    textField.style.display = 'none';
    colorField.style.display = 'none';
    frameInput.click();
    draw(ctx, state, emptyHint, downloadBtn);
  });

  frameInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const img = await loadImageFromFile(file);
      state.customFrame = img;
      draw(ctx, state, emptyHint, downloadBtn);
    } catch (error) {
      console.error('Error loading custom frame:', error);
    }
  });
}

/**
 * Initialize banner text input handler
 * @param {HTMLInputElement} bannerTextInput - text input element
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} elements - DOM elements
 */
export function initBannerTextHandler(bannerTextInput, state, ctx, elements) {
  bannerTextInput.addEventListener('input', (e) => {
    state.bannerText = e.target.value;
    draw(ctx, state, elements.emptyHint, elements.downloadBtn);
  });
}

/**
 * Initialize color swatch selector
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} elements - DOM elements
 */
export function initColorSwatches(state, ctx, elements) {
  const { emptyHint, downloadBtn } = elements;

  document.querySelectorAll('.swatch').forEach((sw) => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('.swatch').forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      state.scheme = sw.dataset.scheme;
      draw(ctx, state, emptyHint, downloadBtn);
    });
  });
}

/**
 * Initialize download handler
 * @param {HTMLButtonElement} downloadBtn - download button
 * @param {Object} state - application state
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} elements - DOM elements
 */
export function initDownloadHandler(downloadBtn, state, ctx, elements) {
  const { emptyHint } = elements;

  downloadBtn.addEventListener('click', () => {
    const { canvas: offCanvas, ctx: octx } = createOffscreenCanvas(1080); // CONFIG.EXPORT_SIZE
    renderToContext(ctx, octx, state, emptyHint, downloadBtn);
    downloadCanvasAsImage(offCanvas, 'avatar-fechado-com-ele-vanildo-neves.png');
  });
}
