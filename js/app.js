/**
 * Main application file - Avatar Frame Generator
 * Initializes the application and coordinates all modules
 */

import { CONFIG } from './utils.js';
import { draw } from './canvas.js';
import {
  initPhotoUpload,
  initZoomHandler,
  initDragHandler,
  initFrameModeToggle,
  initBannerTextHandler,
  initColorSwatches,
  initDownloadHandler
} from './handlers.js';

/**
 * Initialize the application
 */
function initApp() {
  // Get canvas and context
  const canvas = document.getElementById('stage-canvas');
  const ctx = canvas.getContext('2d');

  // Initialize state
  const state = {
    photo: null,
    scale: 100,
    offX: 0,
    offY: 0,
    officialFrame: null,
    customFrame: null,
    frameMode: 'official',
    scheme: 'navy',
    bannerText: 'EU APOIO VANILDO NEVES'
  };

  // Get all necessary DOM elements
  const elements = {
    canvas,
    canvasHolder: document.getElementById('canvasHolder'),
    emptyHint: document.getElementById('emptyHint'),
    photoBtn: document.getElementById('photoBtn'),
    photoInput: document.getElementById('photoInput'),
    zoom: document.getElementById('zoom'),
    downloadBtn: document.getElementById('downloadBtn'),
    optOfficial: document.getElementById('optOfficial'),
    optGenerated: document.getElementById('optGenerated'),
    optCustom: document.getElementById('optCustom'),
    frameInput: document.getElementById('frameInput'),
    textField: document.getElementById('textField'),
    colorField: document.getElementById('colorField'),
    bannerText: document.getElementById('bannerText')
  };

  // Load official frame image
  loadOfficialFrame(state, () => {
    draw(ctx, state, elements.emptyHint, elements.downloadBtn);
  });

  // Initialize event handlers
  initPhotoUpload(elements, state, ctx);
  initZoomHandler(elements.zoom, state, ctx, elements);
  initDragHandler(elements.canvasHolder, state, ctx, elements);
  initFrameModeToggle(elements, state, ctx, elements.emptyHint, elements.downloadBtn);
  initBannerTextHandler(elements.bannerText, state, ctx, elements);
  initColorSwatches(state, ctx, elements);
  initDownloadHandler(elements.downloadBtn, state, ctx, elements);

  // Initial render
  draw(ctx, state, elements.emptyHint, elements.downloadBtn);
}

/**
 * Load the official campaign frame image
 * @param {Object} state - application state
 * @param {Function} callback - called when image is loaded
 */
function loadOfficialFrame(state, callback) {
  // Official campaign frame embedded as base64 so the app works offline
  const OFFICIAL_FRAME_SRC = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABOYAAATmCAYAAACF/K4qAABxm2NhQlgAAHGbanVtYgAAAB5qdW1kYzJwYQARABCAAACqADibcQNjMnBhAAAAcXVqdW1iAAAAR2p1bWRjMm1hABEAEIAAAKoAOJtxA3VybjpjMnBhOjJiZDg5MzJiLTk4MjUtNGMwOC1iYzJiLWI4NGM0NDk4OWQ3MQAAACFRanVtYgAAAClqdW1kYzJhcwARABCAAACqADibcQNjMnBhLmFzc2VydGlvbnMAAAAJ0Wp1bWIAAAA7anVtZEDLDDK7ikidpwsq1vR/Q2kTYzJwYS5pY29uAAAAABhjMnNoNNXGXTSqQTkoCn8MV8uROwAAABdiZmRiAGltYWdlL3N2Zyt4bWwAAAAJd2JpZGI8c3ZnIHdpZHRoPSI3MTYiIGhlaWdodD0iNzE2IiB2aWV3Qm94PSIwIDAgNzE2IDcxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTUwOC43NDkgMzE3LjM5OUM1MTYuNzc3IDI4Ny4zMTQgNTA4Ljk5MSAyNTMuODg0IDQ4NS4zODkgMjMwLjI4MkM0NjEuNzg4IDIwNi42ODEgNDI4LjM2IDE5OC44OTUgMzk4LjI3MyAyMDYuOTIzQzM3Ni4yMzEgMTg0LjkyOCAzNDMuMzkgMTc0Ljk1NiAzMTEuMTQ4IDE4My41OTZDMjc4LjkwNiAxOTIuMjM0IDI1NS40NSAyMTcuMjkyIDI0Ny4zNiAyNDcuMzYxQzIxNy4yOTEgMjU1LjQ1MSAxOTIuMjMzIDI3OC45MSAxODMuNTk1IDMxMS4xNDlDMTc0Ljk1NyAzNDMuMzkxIDE4NC45MjcgMzc2LjIzMiAyMDYuOTI0IDM5OC4yNzRDMTk4Ljg5NiA0MjguMzU5IDIwNi42ODMgNDYxLjc4OSAyMzAuMjg0IDQ4NS4zOTFDMjUzLjg4NSA1MDguOTkyIDI4Ny4zMTMgNTE2Ljc3OSAzMTcuNDAxIDUwOC43NUMzMzkuNDQyIDUzMC43NDUgMzcyLjI4NiA1NDAuNzE3IDQwNC41MjUgNTMyLjA3OUM0MzYuNzY3IDUyMy40NDEgNDYwLjIyMyA0OTguMzg0IDQ2OC4zMTMgNDY4LjMxNUM0OTguMzgzIDQ2MC4yMjQgNTIzLjQ0IDQzNi43NjYgNTMyLjA3OCA0MDQuNTI2QzU0MC43MTYgMzcyLjI4NSA1MzAuNzQ3IDMzOS40NDMgNTA4Ljc0OSAzMTcuNDAyVjMxNy4zOTlaTTQ3MC44OTkgMjQ0Ljc3NkM0ODYuODkyIDI2MC43NyA0OTMuNDg4IDI4Mi42MDEgNDkwLjY4NyAzMDMuNDEyTDQxNS41NzcgMjYwLjA0NkM0MTIuNDExIDI1OC4yMTggNDA4LjUwOSAyNTguMjE4IDQwNS4zNDUgMjYwLjA0NkwzMTcuNDAxIDMxMC44MlYyNzcuNTI2QzMxNy40MDEgMjc1LjE5MSAzMTguNjUyIDI3My4wMDUgMzIwLjY3NiAyNzEuODM3TDM4Ny42NDQgMjMzLjE3NEM0MTQuMTc4IDIxOC4zNTMgNDQ4LjM0NiAyMjIuMjIzIDQ3MC45MDEgMjQ0Ljc3Nkg0NzAuODk5Wk0zNTcuODM3IDMxMS4xNDRMMzk4LjI3NSAzMzQuNDkxVjM4MS4xODVMMzU3LjgzNyA0MDQuNTMyTDMxNy4zOTggMzgxLjE4NVYzMzQuNDkxTDM1Ny44MzcgMzExLjE0NFpNMjY0Ljc3NiAyNjkuNjkzQzI2NS4yMDcgMjM5LjMwNSAyODUuNjQ0IDIxMS42NDkgMzE2LjQ1MyAyMDMuMzkzQzMzOC4zIDE5Ny41NCAzNjAuNTA1IDE4Ni4zODUgMzc4Ljc3NyAxNzMuMDk5TDMyMC42NzYgMjEwLjc1OUMzMDYuODEgMjE3LjEwMSAyOTQuNzEyIDIyOC40NDMgMjg3LjE3IDI0MS41MzlMMTcyLjY2NCAyOTAuNzcyQzEzNi4wNDEgMjQ2LjU3MiAxNTAuNjI2IDE3My4zODEgMjY0Ljc3NiAyNjkuNjkzWk00NTEuMjI0IDQ1MS4yMjRDNDY3LjIxNyA0MzUuMjMgNDczLjgxMyA0MTMuMzk4IDQ3MC45OSAzOTIuNTg3TDM5NS44OCA0MzYuMDU1QzM5Mi43MTUgNDM3LjE3NiAzODguODEyIDQzNy4xNzYgMzg1LjY0NyA0MzYuMDU1TDI5Ny43MDMgMzg1LjI4VjQxOC41NzVDMjk3LjcwMyA0MjAuOTA5IDI5Ni40NTIgNDIzLjA5NSAyOTQuNDI4IDQyNC4yNjNMMjI3LjQ2IDQ2Mi45MjZDMjAwLjkyNiA0NzcuNzQ3IDE2Ni43NTkgNDczLjg3NiAxNDQuMjA0IDQ1MS4zMjFDMTI4LjIxMSA0MzUuMzI4IDEyMS42MTUgNDEzLjQ5NyAxMjQuNDEzIDM5Mi42ODZMMTk5LjUyMyA0MzYuMDU1QzIwMi42ODkgNDM3LjE3NiAyMDYuNTkyIDQzNy4xNzYgMjA5Ljc1NyA0MzYuMDU1TDI5Ny43MDEgMzg1LjI4VjQxOC41NzVDMjk3LjcwMSA0MjAuOTA5IDI5OC45NTIgNDIzLjA5NSAzMDAuOTc2IDQyNC4yNjNMMzY3Ljk0NCA0NjIuOTI2QzM5NC40NzcgNDc3Ljc0NyA0MjguNjQ1IDQ3My44NzYgNDUxLjIgNDUxLjMyMVYNDUxLjIyNFpNNDAxLjE0MyAzNDMuMzlDNDAxLjU3MyAzNzMuNzc3IDM4MS4xMzcgNDAxLjQzMyAzNTAuMzI3IDQwOS42OTFDMzI4LjQ4IDQxNS41NTEgMzA2LjI3NiAzOTAuNDkzIDI5OC4xODYgMzYwLjQyMkMyNjguMTE2IDM1Mi4zMzIgMjQzLjA1OSAzMjguODc0IDI1Mi4xNjQgMjk2LjYzMkMyNTEuNzMzIDI2Ni4yNDUgMjcyLjE2OCAyMzguNTg4IDMwMi45NzggMjMwLjMzQzMyNC44MjUgMjI0LjQ3NCAzNDcuMDI5IDI0OS41MzMgMzU1LjExOSAyNzkuNjA0QzM4NS4xODkgMjg3LjY5NCA0MTAuMjQ2IDMxMS4xNTIgNDAxLjE0MyAzNDMuMzlaIiBmaWxsPSIjMEIyNTQ1Ii8+Cjwvc3ZnPgo=';

  const officialFrameImg = new Image();
  officialFrameImg.onload = () => {
    state.officialFrame = officialFrameImg;
    if (callback) callback();
  };
  officialFrameImg.onerror = () => {
    console.error('Failed to load official frame');
  };
  officialFrameImg.src = OFFICIAL_FRAME_SRC;
}

// Start application when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
