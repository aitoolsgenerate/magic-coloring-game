export type CategoryId =
  | 'animals'
  | 'fruits'
  | 'vegetables'
  | 'birds'
  | 'flowers'
  | 'abc'
  | 'counting'
  | 'shapes'
  | 'princess'
  | 'vehicles'
  | 'nature'
  | 'underwater'
  | 'dinosaurs'
  | 'cartoon'
  | 'fantasy';

export type ColoringTool =
  | 'bucket'
  | 'brush'
  | 'glitter'
  | 'rainbow'
  | 'sparkle'
  | 'eraser';

export type ScreenView = 'home' | 'categories' | 'studio' | 'gallery';

export interface PaletteColor {
  id: string;
  label: string;
  value: string; // Hex color OR 'url(#grad-...)' for fills
  kind: 'solid' | 'gradient' | 'rainbow';
  previewCss: string;
  stops?: string[]; // For SVG gradient defs and brush gradients
  solidFallback: string; // Solid hex used when freehand brush needs a base hue
}

export interface ColoringShape {
  id: string;
  tag: 'path' | 'circle' | 'ellipse' | 'rect' | 'polygon' | 'text';
  attrs: Record<string, string | number>;
  /** Text content when tag === 'text' */
  text?: string;
  /** True for decorative lines/eyes/pupils that are rendered on top without being fillable */
  decorative?: boolean;
  /** Optional default dark fill for pupils/noses */
  fixedFill?: string;
  /** Optional stroke width override */
  strokeWidth?: number;
}

export interface ColoringPageDef {
  id: string;
  categoryId: CategoryId;
  title: string;
  difficulty: 'Easy' | 'Fun' | 'Creative';
  shapes: ColoringShape[];
}

export interface CategoryDef {
  id: CategoryId;
  title: string;
  shortTitle: string;
  accent: string;
  softBg: string;
  border: string;
  description: string;
  iconName: string;
}

export interface StrokePoint {
  x: number;
  y: number;
}

export interface Stroke {
  id: string;
  tool: 'brush' | 'glitter' | 'rainbow' | 'sparkle' | 'eraser';
  color: string;
  stops?: string[];
  size: number;
  points: StrokePoint[];
  seed: number;
}

export interface CanvasSnapshot {
  regionFills: Record<string, string>;
  strokes: Stroke[];
}

export interface SavedArtwork {
  id: string;
  pageId: string;
  title: string;
  categoryId: CategoryId;
  updatedAt: number;
  thumbnailDataUrl: string;
  regionFills: Record<string, string>;
  strokes: Stroke[];
  progressPct: number;
}

export interface AudioSettings {
  musicOn: boolean;
  sfxOn: boolean;
  voiceOn: boolean;
  volume: number; // 0 to 1
}

export interface ActiveRipple {
  id: string;
  x: number;
  y: number;
  color: string;
}
