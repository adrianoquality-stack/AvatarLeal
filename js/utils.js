/**
 * Utility functions for the Avatar Frame application
 */

export const CONFIG = {
  CANVAS_SIZE: 600,
  EXPORT_SIZE: 1080,
  SCHEMES: {
    navy: { ring: '#0B2545', ring2: '#14213D', text: '#F5F1E6', accent: '#D4A017' },
    brick: { ring: '#A6363C', ring2: '#7A2529', text: '#F5F1E6', accent: '#EFC94C' },
    gold: { ring: '#B8860B', ring2: '#7A5A08', text: '#14213D', accent: '#0B2545' },
    green: { ring: '#1F6F4A', ring2: '#14502F', text: '#F5F1E6', accent: '#EFC94C' }
  }
};

/**
 * Get pointer position from mouse or touch event
 * @param {Event} e - pointer or touch event
 * @returns {Object} {x, y} coordinates
 */
export function getPointerPosition(e) {
  const t = e.touches ? e.touches[0] : e;
  return { x: t.clientX, y: t.clientY };
}

/**
 * Round rectangle path helper for canvas
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {number} x - x coordinate
 * @param {number} y - y coordinate
 * @param {number} w - width
 * @param {number} h - height
 * @param {number} r - radius
 */
export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/**
 * Draw a star on canvas
 * @param {CanvasRenderingContext2D} ctx - canvas context
 * @param {number} cx - center x
 * @param {number} cy - center y
 * @param {number} r - radius
 * @param {string} color - fill color
 */
export function drawStar(ctx, cx, cy, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = Math.PI / 5 * i - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.42;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

/**
 * Load image from file
 * @param {File} file - image file
 * @returns {Promise<Image>} loaded image
 */
export function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = URL.createObjectURL(file);
  });
}

/**
 * Download canvas as PNG
 * @param {HTMLCanvasElement} canvas - source canvas
 * @param {string} filename - output filename
 */
export function downloadCanvasAsImage(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/**
 * Create high-resolution offscreen canvas
 * @param {number} size - output size
 * @returns {Object} {canvas, ctx}
 */
export function createOffscreenCanvas(size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  return { canvas, ctx };
}
