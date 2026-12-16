import React, { useEffect, useState } from 'react';

/**
 * Renders an image with its outer white background cleanly removed via
 * border-seeded flood-fill on an offscreen canvas (with mix-blend-multiply
 * fallback if the canvas export is blocked, e.g. file:// preview).
 */
export default function TransparentLogo({ src, alt, className = '' }) {
  const [processedSrc, setProcessedSrc] = useState(null);

  useEffect(() => {
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      try {
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        if (!w || !h || w * h > 16000000) return;

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;

        const total = w * h;
        const visited = new Uint8Array(total);
        const queue = new Int32Array(total);
        let head = 0;
        let tail = 0;

        const isNeutralWhite = (idx) => {
          const p = idx * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const minC = Math.min(r, g, b);
          const maxC = Math.max(r, g, b);
          return minC >= 235 && maxC - minC <= 18;
        };

        const enqueue = (idx) => {
          if (!visited[idx] && isNeutralWhite(idx)) {
            visited[idx] = 1;
            queue[tail++] = idx;
          }
        };

        // Seed from all 4 borders
        for (let x = 0; x < w; x++) {
          enqueue(x);
          enqueue((h - 1) * w + x);
        }
        for (let y = 0; y < h; y++) {
          enqueue(y * w);
          enqueue(y * w + (w - 1));
        }

        // 4-way flood fill
        while (head < tail) {
          const idx = queue[head++];
          data[idx * 4 + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;

          if (x > 0) enqueue(idx - 1);
          if (x < w - 1) enqueue(idx + 1);
          if (y > 0) enqueue(idx - w);
          if (y < h - 1) enqueue(idx + w);
        }

        // Soft anti-aliased edge feathering on 1px boundary
        for (let y = 1; y < h - 1; y++) {
          for (let x = 1; x < w - 1; x++) {
            const idx = y * w + x;
            if (visited[idx]) continue;

            const hasTransparentNeighbor =
              visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w];
            if (!hasTransparentNeighbor) continue;

            const p = idx * 4;
            const r = data[p];
            const g = data[p + 1];
            const b = data[p + 2];
            const maxC = Math.max(r, g, b);
            const minC = Math.min(r, g, b);
            const avg = (r + g + b) / 3;

            if (avg > 205 && maxC - minC <= 22) {
              const factor = Math.max(0, Math.min(1, (242 - avg) / 37));
              data[p + 3] = Math.round(data[p + 3] * factor);
            }
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const url = canvas.toDataURL('image/png');
        if (!cancelled) {
          setProcessedSrc(url);
        }
      } catch {
        // Ignore CORS/tainted canvas errors; fallback renders original image
      }
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return (
    <img
      src={processedSrc || src}
      alt={alt}
      className={`${className} ${processedSrc ? '' : 'mix-blend-multiply'}`.trim()}
    />
  );
}
