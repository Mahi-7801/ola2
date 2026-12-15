/**
 * Extracts a studio-lit vehicle cutout from a dark studio backdrop + dark turntable disc,
 * preserving both black rubber tires via rim-anchored circular protection masks and tightly
 * cropping the resulting alpha canvas so the vehicle scales cleanly on white cards.
 */
export async function extractCutoutFromDarkBackdrop(src, maxWidth = 960) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.decoding = 'async';

  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = reject;
    img.src = src;
  });

  const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));

  const srcCanvas = document.createElement('canvas');
  srcCanvas.width = w;
  srcCanvas.height = h;
  const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
  if (!srcCtx) return src;

  srcCtx.drawImage(img, 0, 0, w, h);
  const imageData = srcCtx.getImageData(0, 0, w, h);
  const { data } = imageData;
  const total = w * h;

  const getMetrics = (pixelIdx) => {
    const o = pixelIdx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const maxC = r > g ? (r > b ? r : b) : g > b ? g : b;
    const minC = r < g ? (r < b ? r : b) : g < b ? g : b;
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = maxC - minC;
    const redExcess = r - (g > b ? g : b);
    return { lum, maxC, chroma, redExcess };
  };

  // Pass 1: Strict dark outer backdrop removal
  const visited = new Uint8Array(total);
  const cleared = new Uint8Array(total);
  const queue = new Int32Array(total);
  let head = 0;
  let tail = 0;

  const enqueueStrict = (idx) => {
    if (visited[idx]) return;
    visited[idx] = 1;
    const { lum, maxC, chroma } = getMetrics(idx);
    if (lum <= 21 && maxC <= 25 && chroma <= 9) {
      cleared[idx] = 1;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    enqueueStrict(x);
    enqueueStrict((h - 1) * w + x);
  }
  for (let y = 1; y < h - 1; y++) {
    enqueueStrict(y * w);
    enqueueStrict(y * w + (w - 1));
  }

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    if (x > 0) enqueueStrict(idx - 1);
    if (x < w - 1) enqueueStrict(idx + 1);
    if (y > 0) enqueueStrict(idx - w);
    if (y < h - 1) enqueueStrict(idx + w);
  }

  // Locate opaque bounds from Pass 1
  let bx0 = w;
  let bx1 = 0;
  let by0 = h;
  let by1 = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (!cleared[y * w + x]) {
        if (x < bx0) bx0 = x;
        if (x > bx1) bx1 = x;
        if (y < by0) by0 = y;
        if (y > by1) by1 = y;
      }
    }
  }

  // Pass 2: Strip the dark studio turntable slab in the bottom 38% while preserving round black tires
  if (bx1 > bx0 && by1 > by0) {
    const bw = bx1 - bx0;
    const bh = by1 - by0;
    const midX = bx0 + bw * 0.5;
    const lowerCutY = Math.round(by0 + bh * 0.62);

    // Find bright metallic wheel rims cleanly in left and right halves below lowerCutY
    const findWheelCircle = (xStart, xEnd) => {
      let rx0 = w;
      let rx1 = 0;
      let ry0 = h;
      let ry1 = 0;
      let count = 0;
      for (let y = lowerCutY; y <= by1; y++) {
        for (let x = xStart; x <= xEnd; x++) {
          const idx = y * w + x;
          if (cleared[idx]) continue;
          const { lum, chroma } = getMetrics(idx);
          if (lum >= 98 && chroma <= 32) {
            count++;
            if (x < rx0) rx0 = x;
            if (x > rx1) rx1 = x;
            if (y < ry0) ry0 = y;
            if (y > ry1) ry1 = y;
          }
        }
      }
      if (count < 20 || ry1 <= ry0) return null;
      const rimH = ry1 - ry0;
      const cy = (ry0 + ry1) * 0.5;
      // Compute centerX strictly from bottom 55% of rim to avoid swingarm bias
      const lowerRimY = Math.round(ry0 + rimH * 0.45);
      let sx0 = w;
      let sx1 = 0;
      for (let y = lowerRimY; y <= ry1; y++) {
        for (let x = xStart; x <= xEnd; x++) {
          const idx = y * w + x;
          if (cleared[idx]) continue;
          const { lum, chroma } = getMetrics(idx);
          if (lum >= 95 && chroma <= 32) {
            if (x < sx0) sx0 = x;
            if (x > sx1) sx1 = x;
          }
        }
      }
      const cx = sx1 >= sx0 ? (sx0 + sx1) * 0.5 : (rx0 + rx1) * 0.5;
      return { cx, cy, tireR: Math.max(rimH * 0.88, 18) };
    };

    const frontWheel = findWheelCircle(bx0, Math.floor(midX));
    const rearWheel = findWheelCircle(Math.ceil(midX), bx1);

    const isInsideProtectedTire = (x, y) => {
      if (frontWheel) {
        const dx = x - frontWheel.cx;
        const dy = y - frontWheel.cy;
        if (dx * dx + dy * dy <= frontWheel.tireR * frontWheel.tireR) return true;
      }
      if (rearWheel) {
        const dx = x - rearWheel.cx;
        const dy = y - rearWheel.cy;
        if (dx * dx + dy * dy <= rearWheel.tireR * rearWheel.tireR) return true;
      }
      return false;
    };

    const p2Visited = new Uint8Array(total);
    let p2Head = 0;
    let p2Tail = 0;

    const enqueuePedestal = (idx) => {
      if (p2Visited[idx] || cleared[idx]) return;
      p2Visited[idx] = 1;
      const x = idx % w;
      const y = (idx - x) / w;
      if (y < lowerCutY) return;
      if (isInsideProtectedTire(x, y)) return;
      const { lum, chroma, redExcess } = getMetrics(idx);
      if (redExcess >= 16 || lum > 72) return;
      if (chroma <= 18) {
        cleared[idx] = 1;
        queue[p2Tail++] = idx;
      }
    };

    // Seed Pass 2 from every border touching currently cleared exterior pixels in lower zone
    for (let y = lowerCutY; y < h; y++) {
      const row = y * w;
      for (let x = 1; x < w - 1; x++) {
        const idx = row + x;
        if (cleared[idx]) continue;
        if (cleared[idx - 1] || cleared[idx + 1] || cleared[idx - w] || cleared[idx + w]) {
          enqueuePedestal(idx);
        }
      }
    }

    while (p2Head < p2Tail) {
      const idx = queue[p2Head++];
      const x = idx % w;
      const y = (idx - x) / w;
      if (x > 0) enqueuePedestal(idx - 1);
      if (x < w - 1) enqueuePedestal(idx + 1);
      if (y > lowerCutY) enqueuePedestal(idx - w);
      if (y < h - 1) enqueuePedestal(idx + w);
    }
  }

  // Zero alpha on cleared pixels
  for (let i = 0; i < total; i++) {
    if (cleared[i]) {
      data[i * 4 + 3] = 0;
    }
  }

  // Soft 1px fringe feather on opaque boundary pixels
  for (let y = 1; y < h - 1; y++) {
    const row = y * w;
    for (let x = 1; x < w - 1; x++) {
      const idx = row + x;
      if (cleared[idx]) continue;
      if (!cleared[idx - 1] && !cleared[idx + 1] && !cleared[idx - w] && !cleared[idx + w]) {
        continue;
      }
      const { lum, chroma } = getMetrics(idx);
      if (chroma <= 16 && lum < 54) {
        data[idx * 4 + 3] = Math.round(Math.max(0, Math.min(255, (lum - 18) * 6.5)));
      }
    }
  }

  srcCtx.putImageData(imageData, 0, 0);

  // Tightly crop to non-transparent pixels so scooter scales cleanly onto white card
  let cx0 = w;
  let cx1 = 0;
  let cy0 = h;
  let cy1 = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 18) {
        if (x < cx0) cx0 = x;
        if (x > cx1) cx1 = x;
        if (y < cy0) cy0 = y;
        if (y > cy1) cy1 = y;
      }
    }
  }

  if (cx1 <= cx0 || cy1 <= cy0) return srcCanvas.toDataURL('image/png');

  const pad = 6;
  const sx = Math.max(0, cx0 - pad);
  const sy = Math.max(0, cy0 - pad);
  const sw = Math.min(w - sx, cx1 - cx0 + 1 + pad * 2);
  const sh = Math.min(h - sy, cy1 - cy0 + 1 + pad * 2);

  const outCanvas = document.createElement('canvas');
  outCanvas.width = sw;
  outCanvas.height = sh;
  const outCtx = outCanvas.getContext('2d');
  if (!outCtx) return srcCanvas.toDataURL('image/png');

  outCtx.drawImage(srcCanvas, sx, sy, sw, sh, 0, 0, sw, sh);
  return outCanvas.toDataURL('image/png');
}
