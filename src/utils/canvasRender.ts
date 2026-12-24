import { ALL_SVG_GRADIENTS } from '../data/palette';
import { ColoringPageDef, ColoringShape, Stroke } from '../types';

/** Deterministic PRNG so glitter speckles never flicker during Undo/Redo redraws */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  rotation: number,
  fill: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

export function drawStroke(ctx: CanvasRenderingContext2D, stroke: Stroke, scale = 1) {
  const pts = stroke.points;
  if (pts.length === 0) return;

  ctx.save();
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (stroke.tool === 'eraser') {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.lineWidth = stroke.size;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  ctx.globalCompositeOperation = 'source-over';

  if (stroke.tool === 'brush') {
    if (stroke.stops && stroke.stops.length > 1) {
      const grad = ctx.createLinearGradient(0, 0, 600, 600);
      stroke.stops.forEach((s, idx, arr) => {
        grad.addColorStop(idx / Math.max(1, arr.length - 1), s);
      });
      ctx.strokeStyle = grad;
      ctx.fillStyle = grad;
    } else {
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;
    }
    ctx.lineWidth = stroke.size;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const mx = (pts[i].x + pts[i + 1].x) / 2;
        const my = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (stroke.tool === 'rainbow') {
    ctx.lineWidth = stroke.size;
    let dist = (stroke.seed % 360);
    if (pts.length === 1) {
      ctx.fillStyle = `hsl(${dist % 360}, 95%, 58%)`;
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        dist += Math.hypot(b.x - a.x, b.y - a.y) * 1.1;
        ctx.strokeStyle = `hsl(${dist % 360}, 95%, 57%)`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
    ctx.restore();
    return;
  }

  if (stroke.tool === 'glitter') {
    const rand = mulberry32(stroke.seed);
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = stroke.size;
    if (pts.length === 1) {
      ctx.beginPath();
      ctx.arc(pts[0].x, pts[0].y, stroke.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x, pts[i].y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    const sparkleColors = ['#FFFFFF', '#FEF08A', '#FDE047', '#FBCFE8', '#BAE6FD', stroke.color];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const count = 3;
      for (let k = 0; k < count; k++) {
        const angle = rand() * Math.PI * 2;
        const radius = rand() * stroke.size * 0.72;
        const gx = p.x + Math.cos(angle) * radius;
        const gy = p.y + Math.sin(angle) * radius;
        const col = sparkleColors[Math.floor(rand() * sparkleColors.length)];
        if (rand() > 0.55) {
          drawFourPointStar(ctx, gx, gy, 2.2 + rand() * (stroke.size * 0.2), 0.9, rand() * Math.PI, col);
        } else {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(gx, gy, 1.1 + rand() * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
    return;
  }

  if (stroke.tool === 'sparkle') {
    const rand = mulberry32(stroke.seed);
    const hues = stroke.stops && stroke.stops.length > 0
      ? stroke.stops
      : [stroke.color, '#FFD166', '#FF85B3', '#4CC9F0', '#C084FC', '#FFFFFF'];
    let lastStampX = -999;
    let lastStampY = -999;
    const spacing = Math.max(12, stroke.size * 0.72);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (Math.hypot(p.x - lastStampX, p.y - lastStampY) < spacing && i !== 0) continue;
      lastStampX = p.x;
      lastStampY = p.y;
      const count = 2;
      for (let k = 0; k < count; k++) {
        const ox = p.x + (rand() - 0.5) * stroke.size * 1.1;
        const oy = p.y + (rand() - 0.5) * stroke.size * 1.1;
        const r = Math.max(6, stroke.size * (0.4 + rand() * 0.45));
        const col = hues[Math.floor(rand() * hues.length)];
        ctx.shadowColor = col;
        ctx.shadowBlur = 10;
        drawFourPointStar(ctx, ox, oy, r, r * 0.32, rand() * Math.PI, col);
        ctx.shadowBlur = 0;
        drawFourPointStar(ctx, ox, oy, r * 0.45, r * 0.16, rand() * Math.PI, '#FFFFFF');
      }
    }
    ctx.restore();
  }
}

export function redrawAllStrokes(ctx: CanvasRenderingContext2D, strokes: Stroke[], canvasSize: number) {
  ctx.clearRect(0, 0, canvasSize, canvasSize);
  const scale = canvasSize / 600;
  for (const s of strokes) {
    drawStroke(ctx, s, scale);
  }
}

const SVG_ATTR_MAP: Record<string, string> = {
  fontSize: 'font-size',
  fontFamily: 'font-family',
  fontWeight: 'font-weight',
  textAnchor: 'text-anchor',
  dominantBaseline: 'dominant-baseline',
  strokeWidth: 'stroke-width',
  strokeLinecap: 'stroke-linecap',
  strokeLinejoin: 'stroke-linejoin',
};

function shapeToSvgMarkup(shape: ColoringShape, attrs: Record<string, string | number>): string {
  const attrStr = Object.entries({ ...shape.attrs, ...attrs })
    .filter(([, v]) => v !== undefined && v !== null)
    .map(([k, v]) => {
      const key = SVG_ATTR_MAP[k] || k;
      return `${key}="${String(v).replace(/"/g, '&quot;')}"`;
    })
    .join(' ');
  if (shape.tag === 'text') {
    const safeText = (shape.text || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return `<text ${attrStr}>${safeText}</text>`;
  }
  return `<${shape.tag} ${attrStr}/>`;
}

function buildSvgMarkup(
  page: ColoringPageDef,
  regionFills: Record<string, string>,
  mode: 'fills' | 'outlines',
  outlineWidth = 4.5
): string {
  const defs = ALL_SVG_GRADIENTS.map((g) => {
    const stops = (g.stops || [])
      .map(
        (s, i, arr) =>
          `<stop offset="${Math.round((i / Math.max(1, arr.length - 1)) * 100)}%" stop-color="${s}"/>`
      )
      .join('');
    return `<linearGradient id="${g.id}" x1="0%" y1="0%" x2="100%" y2="100%" gradientUnits="userSpaceOnUse">${stops}</linearGradient>`;
  }).join('');

  const fillable = page.shapes.filter((s) => !s.decorative);
  const decorative = page.shapes.filter((s) => s.decorative);

  let body = '';
  if (mode === 'fills') {
    body = fillable
      .map((s) => {
        const fill = regionFills[s.id] || '#FFFFFF';
        return shapeToSvgMarkup(s, {
          fill,
          stroke: fill === '#FFFFFF' ? 'none' : fill,
          'stroke-width': fill === '#FFFFFF' ? 0 : 1.2,
        });
      })
      .join('');
  } else {
    const outlineFillable = fillable
      .map((s) =>
        shapeToSvgMarkup(s, {
          fill: 'none',
          stroke: '#1E243B',
          'stroke-width': s.strokeWidth ?? outlineWidth,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      )
      .join('');
    const outlineDeco = decorative
      .map((s) =>
        shapeToSvgMarkup(s, {
          fill: s.fixedFill ?? 'none',
          stroke: s.strokeWidth === 0 ? 'none' : '#1E243B',
          'stroke-width':
            s.strokeWidth !== undefined
              ? s.strokeWidth
              : s.fixedFill
                ? Math.min(2, outlineWidth * 0.4)
                : outlineWidth,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        })
      )
      .join('');
    body = outlineFillable + outlineDeco;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><defs>${defs}</defs>${body}</svg>`;
}

function loadSvgImage(markup: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([markup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };
    img.src = url;
  });
}

export async function exportArtworkDataUrl(
  page: ColoringPageDef,
  regionFills: Record<string, string>,
  strokes: Stroke[],
  size = 1200,
  mimeType: 'image/png' | 'image/jpeg' = 'image/png',
  quality = 0.92
): Promise<string> {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Pure white paper background
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, size, size);

  // Layer 1: SVG fills + gradients
  const fillsImg = await loadSvgImage(buildSvgMarkup(page, regionFills, 'fills'));
  ctx.drawImage(fillsImg, 0, 0, size, size);

  // Layer 2: Freehand brush, glitter, rainbow, sparkle & eraser strokes
  if (strokes.length > 0) {
    const strokeCanvas = document.createElement('canvas');
    strokeCanvas.width = size;
    strokeCanvas.height = size;
    const sCtx = strokeCanvas.getContext('2d');
    if (sCtx) {
      redrawAllStrokes(sCtx, strokes, size);
      ctx.drawImage(strokeCanvas, 0, 0);
    }
  }

  // Layer 3: Crisp black storybook outlines on top
  const outlinesImg = await loadSvgImage(buildSvgMarkup(page, regionFills, 'outlines'));
  ctx.drawImage(outlinesImg, 0, 0, size, size);

  return canvas.toDataURL(mimeType, quality);
}

/** Prints using a hidden iframe so we never trigger window.open popups */
export function printArtworkDataUrl(dataUrl: string, title: string): void {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const doc = iframe.contentDocument || iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  const safeTitle = title.replace(/[<>]/g, '');
  doc.open();
  doc.write(`<!doctype html><html><head><title>${safeTitle}</title><style>
    @page { margin: 12mm; }
    body { margin: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; font-family: system-ui, sans-serif; color: #1e293b; }
    h1 { font-size: 20px; margin: 0 0 12px; }
    img { max-width: 96vw; max-height: 86vh; object-fit: contain; border-radius: 12px; }
  </style></head><body><h1>${safeTitle}</h1><img id="art" src="${dataUrl}" alt="${safeTitle}" /></body></html>`);
  doc.close();

  const img = doc.getElementById('art') as HTMLImageElement | null;
  const triggerPrint = () => {
    try {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
    } catch {
      // Fallback safely ignored in restricted sandboxes
    }
    window.setTimeout(() => {
      if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }, 1500);
  };

  if (img && !img.complete) {
    img.onload = triggerPrint;
  } else {
    window.setTimeout(triggerPrint, 120);
  }
}
