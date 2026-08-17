/**
 * Canvas drawing functions for the Avatar Frame application
 */

import { CONFIG, roundRectPath, drawStar } from './utils.js';

/**
 * Main draw function - renders photo and frame to canvas
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} state - application state
 * @param {HTMLElement} emptyHint - empty state hint element
 * @param {HTMLButtonElement} downloadBtn - download button
 */
export function draw(ctx, state, emptyHint, downloadBtn) {
  const SIZE = CONFIG.CANVAS_SIZE;

  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.save();
  ctx.beginPath();
  ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
  ctx.clip();

  if (state.photo) {
    const img = state.photo;
    const baseScale = Math.max(SIZE / img.width, SIZE / img.height) * (state.scale / 100);
    const w = img.width * baseScale;
    const h = img.height * baseScale;
    const x = SIZE / 2 - w / 2 + state.offX;
    const y = SIZE / 2 - h / 2 + state.offY;
    ctx.drawImage(img, x, y, w, h);
  } else {
    ctx.fillStyle = '#e9e5d8';
    ctx.fillRect(0, 0, SIZE, SIZE);
  }
  ctx.restore();

  // Draw frame based on mode
  switch (state.frameMode) {
    case 'generated':
      drawGeneratedFrame(ctx, state);
      break;
    case 'custom':
      if (state.customFrame) {
        ctx.drawImage(state.customFrame, 0, 0, SIZE, SIZE);
      }
      break;
    case 'official':
    default:
      if (state.officialFrame) {
        ctx.drawImage(state.officialFrame, 0, 0, SIZE, SIZE);
      }
  }

  emptyHint.style.display = state.photo ? 'none' : 'flex';
  downloadBtn.disabled = !state.photo;
}

/**
 * Draw generated frame with customizable colors and text
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {Object} state - application state
 */
export function drawGeneratedFrame(ctx, state) {
  const SIZE = CONFIG.CANVAS_SIZE;
  const c = CONFIG.SCHEMES[state.scheme];
  const cx = SIZE / 2;
  const cy = SIZE / 2;
  const r = SIZE / 2;

  // Outer ring
  ctx.lineWidth = SIZE * 0.055;
  ctx.strokeStyle = c.ring;
  ctx.beginPath();
  ctx.arc(cx, cy, r - ctx.lineWidth / 2, 0, Math.PI * 2);
  ctx.stroke();

  // Thin accent inner line
  ctx.lineWidth = SIZE * 0.008;
  ctx.strokeStyle = c.accent;
  ctx.beginPath();
  ctx.arc(cx, cy, r - SIZE * 0.055 - SIZE * 0.012, 0, Math.PI * 2);
  ctx.stroke();

  // Thin accent outer line
  ctx.beginPath();
  ctx.arc(cx, cy, r - SIZE * 0.012, 0, Math.PI * 2);
  ctx.stroke();

  // Top star accent
  drawStar(ctx, cx, r * 0.16, r * 0.045, c.accent);

  // Bottom banner (ribbon)
  const bannerH = SIZE * 0.155;
  const bannerY = SIZE - bannerH - SIZE * 0.02;
  ctx.fillStyle = c.ring2;
  roundRectPath(ctx, cx - SIZE * 0.44, bannerY, SIZE * 0.88, bannerH, 6);
  ctx.fill();
  ctx.strokeStyle = c.accent;
  ctx.lineWidth = SIZE * 0.006;
  roundRectPath(ctx, cx - SIZE * 0.44, bannerY, SIZE * 0.88, bannerH, 6);
  ctx.stroke();

  // Banner text
  ctx.fillStyle = c.text;
  let fontSize = SIZE * 0.052;
  ctx.font = `700 ${fontSize}px 'Barlow Condensed', sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let text = (state.bannerText || 'EU APOIO VANILDO NEVES').toUpperCase();

  // Shrink font if text too wide
  while (ctx.measureText(text).width > SIZE * 0.82 && fontSize > 14) {
    fontSize -= 1;
    ctx.font = `700 ${fontSize}px 'Barlow Condensed', sans-serif`;
  }
  ctx.fillText(text, cx, bannerY + bannerH / 2 + 1);
}

/**
 * Render complete drawing to target context (for export)
 * @param {CanvasRenderingContext2D} sourceCtx - source context
 * @param {CanvasRenderingContext2D} targetCtx - target context
 * @param {Object} state - application state
 * @param {HTMLElement} emptyHint - empty state hint element
 * @param {HTMLButtonElement} downloadBtn - download button
 */
export function renderToContext(sourceCtx, targetCtx, state, emptyHint, downloadBtn) {
  const scale = CONFIG.EXPORT_SIZE / CONFIG.CANVAS_SIZE;
  targetCtx.save();
  targetCtx.scale(scale, scale);
  draw(targetCtx, state, emptyHint, downloadBtn);
  targetCtx.restore();
}
