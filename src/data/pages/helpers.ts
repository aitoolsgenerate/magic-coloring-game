import { ColoringShape } from '../../types';

export const p = (id: string, d: string, decorative = false, fixedFill?: string, strokeWidth?: number): ColoringShape => ({
  id,
  tag: 'path',
  attrs: { d },
  decorative,
  fixedFill,
  strokeWidth,
});

export const c = (id: string, cx: number, cy: number, r: number, decorative = false, fixedFill?: string, strokeWidth?: number): ColoringShape => ({
  id,
  tag: 'circle',
  attrs: { cx, cy, r },
  decorative,
  fixedFill,
  strokeWidth,
});

export const e = (id: string, cx: number, cy: number, rx: number, ry: number, transform?: string, decorative = false, fixedFill?: string): ColoringShape => ({
  id,
  tag: 'ellipse',
  attrs: transform ? { cx, cy, rx, ry, transform } : { cx, cy, rx, ry },
  decorative,
  fixedFill,
});

export const rc = (id: string, x: number, y: number, width: number, height: number, rx = 0, transform?: string, decorative = false, fixedFill?: string): ColoringShape => ({
  id,
  tag: 'rect',
  attrs: transform ? { x, y, width, height, rx, transform } : { x, y, width, height, rx },
  decorative,
  fixedFill,
});

export const poly = (id: string, points: string, decorative = false, fixedFill?: string): ColoringShape => ({
  id,
  tag: 'polygon',
  attrs: { points },
  decorative,
  fixedFill,
});

export const BUBBLE_FONT = "Fredoka, 'Arial Rounded MT Bold', ui-rounded, system-ui, sans-serif";

export const t = (
  id: string,
  text: string,
  x: number,
  y: number,
  fontSize: number,
  decorative = false,
  fixedFill?: string,
  strokeWidth?: number
): ColoringShape => ({
  id,
  tag: 'text',
  text,
  attrs: {
    x,
    y,
    fontSize,
    fontFamily: BUBBLE_FONT,
    fontWeight: 700,
    textAnchor: 'middle',
    dominantBaseline: 'central',
  },
  decorative,
  fixedFill,
  strokeWidth,
});

/** Generates a 5-point (or n-point) star SVG path string */
export function starD(cx: number, cy: number, outerR: number, innerR: number, points = 5, startAngleDeg = -90): string {
  const coords: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const angle = ((startAngleDeg + (i * 180) / points) * Math.PI) / 180;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = +(cx + r * Math.cos(angle)).toFixed(1);
    const y = +(cy + r * Math.sin(angle)).toFixed(1);
    coords.push(`${i === 0 ? 'M' : 'L'}${x},${y}`);
  }
  return coords.join(' ') + ' Z';
}

/** Generates a cute plump heart SVG path string */
export function heartD(cx: number, cy: number, size: number): string {
  const s = size;
  return `M${cx},${cy + s * 0.6} C${cx - s * 1.1},${cy - s * 0.1} ${cx - s * 0.65},${cy - s * 0.95} ${cx},${cy - s * 0.35} C${cx + s * 0.65},${cy - s * 0.95} ${cx + s * 1.1},${cy - s * 0.1} ${cx},${cy + s * 0.6} Z`;
}

/** Cute closed-loop cloud SVG path */
export function cloudD(cx: number, cy: number, scale = 1): string {
  const s = scale;
  return `M${cx - 55 * s},${cy + 20 * s}
    Q${cx - 72 * s},${cy - 8 * s} ${cx - 42 * s},${cy - 18 * s}
    Q${cx - 32 * s},${cy - 44 * s} ${cx},${cy - 34 * s}
    Q${cx + 30 * s},${cy - 48 * s} ${cx + 42 * s},${cy - 18 * s}
    Q${cx + 74 * s},${cy - 10 * s} ${cx + 55 * s},${cy + 20 * s} Z`;
}

/** Standard cute dark eye with white sparkle dot */
export function cuteEyes(prefix: string, lx: number, rx: number, y: number, r = 10): ColoringShape[] {
  return [
    c(`${prefix}-eye-l`, lx, y, r, true, '#1E293B'),
    c(`${prefix}-eye-l-dot`, lx - r * 0.3, y - r * 0.3, Math.max(2.5, r * 0.34), true, '#FFFFFF'),
    c(`${prefix}-eye-r`, rx, y, r, true, '#1E293B'),
    c(`${prefix}-eye-r-dot`, rx - r * 0.3, y - r * 0.3, Math.max(2.5, r * 0.34), true, '#FFFFFF'),
  ];
}

/** Subtle rosy cheeks (fillable!) */
export function cheeks(prefix: string, lx: number, rx: number, y: number, r = 14): ColoringShape[] {
  return [
    c(`${prefix}-cheek-l`, lx, y, r),
    c(`${prefix}-cheek-r`, rx, y, r),
  ];
}
