/**
 * Pixel reveal: draws `source` onto `canvas` as a coarse pixel grid that fills
 * in from top to bottom (with a little per-cell noise) as progress goes 0→1.
 * Each cell first appears as a flat colour sampled from the source, then turns
 * into the sharp image. At 1 the full sharp image is shown.
 */
const COLUMNS = 38;
const NOISE = 0.12; // random head start per cell
const SHARPEN_AFTER = 0.18; // progress past a cell's threshold before it turns sharp

export function createPixelReveal(canvas: HTMLCanvasElement, source: CanvasImageSource & { width: number; height: number }) {
  const ctx = canvas.getContext("2d")!;
  const rows = Math.max(1, Math.round(COLUMNS * (source.height / source.width)));

  // Average colour of each cell (downscaled source).
  const sample = document.createElement("canvas");
  sample.width = COLUMNS;
  sample.height = rows;
  const sctx = sample.getContext("2d", { willReadFrequently: true })!;
  sctx.imageSmoothingQuality = "high";
  sctx.drawImage(source, 0, 0, COLUMNS, rows);
  const colours = sctx.getImageData(0, 0, COLUMNS, rows).data;

  // Threshold per cell: lower rows reveal later, plus a stable pseudo-random offset.
  const spread = 1 - SHARPEN_AFTER - NOISE;
  const thresholds = new Float32Array(COLUMNS * rows);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < COLUMNS; c++) {
      const h = Math.sin(c * 127.1 + r * 311.7) * 43758.5453;
      thresholds[r * COLUMNS + c] = (r / Math.max(1, rows - 1)) * spread + NOISE * (h - Math.floor(h));
    }
  }

  // Sharp image at canvas resolution.
  const sharp = document.createElement("canvas");
  const sharpCtx = sharp.getContext("2d")!;
  let progress = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr);
    const h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    canvas.width = sharp.width = w;
    canvas.height = sharp.height = h;
    sharpCtx.clearRect(0, 0, w, h);
    sharpCtx.drawImage(source, 0, 0, w, h);
    render(progress, true);
  }

  function render(p: number, force = false) {
    if (p === progress && !force) return;
    progress = p;
    const { width: w, height: h } = canvas;
    ctx.clearRect(0, 0, w, h);
    if (p <= 0 || !w) return;
    if (p >= 1) {
      ctx.drawImage(sharp, 0, 0);
      return;
    }
    const cw = w / COLUMNS;
    const ch = h / rows;
    const sharpCells = new Path2D();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < COLUMNS; c++) {
        const i = r * COLUMNS + c;
        const t = p - thresholds[i];
        if (t <= 0) continue;
        const x = Math.floor(c * cw);
        const y = Math.floor(r * ch);
        const cellW = Math.ceil((c + 1) * cw) - x;
        const cellH = Math.ceil((r + 1) * ch) - y;
        if (t >= SHARPEN_AFTER) {
          sharpCells.rect(x, y, cellW, cellH);
          continue;
        }
        const alpha = colours[i * 4 + 3] / 255;
        if (alpha < 0.05) continue;
        ctx.fillStyle = `rgba(${colours[i * 4]},${colours[i * 4 + 1]},${colours[i * 4 + 2]},${alpha})`;
        ctx.fillRect(x, y, cellW, cellH);
      }
    }
    ctx.save();
    ctx.clip(sharpCells);
    ctx.drawImage(sharp, 0, 0);
    ctx.restore();
  }

  resize();
  return { render, resize };
}
