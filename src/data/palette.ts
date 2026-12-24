import { PaletteColor } from '../types';

export const SOLID_COLORS: PaletteColor[] = [
  // Reds & Pinks
  { id: 'c-coral', label: 'Coral Red', value: '#FF595E', kind: 'solid', previewCss: '#FF595E', solidFallback: '#FF595E' },
  { id: 'c-cherry', label: 'Cherry', value: '#E63946', kind: 'solid', previewCss: '#E63946', solidFallback: '#E63946' },
  { id: 'c-berry', label: 'Berry Pink', value: '#FF4D8D', kind: 'solid', previewCss: '#FF4D8D', solidFallback: '#FF4D8D' },
  { id: 'c-bubblegum', label: 'Bubblegum', value: '#FF85B3', kind: 'solid', previewCss: '#FF85B3', solidFallback: '#FF85B3' },
  { id: 'c-blush', label: 'Petal Blush', value: '#FFC2D4', kind: 'solid', previewCss: '#FFC2D4', solidFallback: '#FFC2D4' },
  { id: 'c-salmon', label: 'Peach Coral', value: '#FF9B85', kind: 'solid', previewCss: '#FF9B85', solidFallback: '#FF9B85' },

  // Oranges & Yellows
  { id: 'c-tangerine', label: 'Tangerine', value: '#FF7B00', kind: 'solid', previewCss: '#FF7B00', solidFallback: '#FF7B00' },
  { id: 'c-orange', label: 'Orange', value: '#FF9F1C', kind: 'solid', previewCss: '#FF9F1C', solidFallback: '#FF9F1C' },
  { id: 'c-apricot', label: 'Apricot', value: '#FFBF69', kind: 'solid', previewCss: '#FFBF69', solidFallback: '#FFBF69' },
  { id: 'c-sunshine', label: 'Sunshine', value: '#FFD166', kind: 'solid', previewCss: '#FFD166', solidFallback: '#FFD166' },
  { id: 'c-lemon', label: 'Lemon', value: '#FFE66D', kind: 'solid', previewCss: '#FFE66D', solidFallback: '#FFE66D' },
  { id: 'c-cream', label: 'Butter Cream', value: '#FFF3B0', kind: 'solid', previewCss: '#FFF3B0', solidFallback: '#FFF3B0' },

  // Greens
  { id: 'c-lime', label: 'Lime Pop', value: '#AACC00', kind: 'solid', previewCss: '#AACC00', solidFallback: '#AACC00' },
  { id: 'c-meadow', label: 'Meadow', value: '#8AC926', kind: 'solid', previewCss: '#8AC926', solidFallback: '#8AC926' },
  { id: 'c-clover', label: 'Clover', value: '#38B000', kind: 'solid', previewCss: '#38B000', solidFallback: '#38B000' },
  { id: 'c-emerald', label: 'Emerald', value: '#10B981', kind: 'solid', previewCss: '#10B981', solidFallback: '#10B981' },
  { id: 'c-mint', label: 'Mint Leaf', value: '#6EE7B7', kind: 'solid', previewCss: '#6EE7B7', solidFallback: '#6EE7B7' },
  { id: 'c-seafoam', label: 'Seafoam', value: '#2EC4B6', kind: 'solid', previewCss: '#2EC4B6', solidFallback: '#2EC4B6' },

  // Blues
  { id: 'c-aqua', label: 'Aqua Spark', value: '#4CC9F0', kind: 'solid', previewCss: '#4CC9F0', solidFallback: '#4CC9F0' },
  { id: 'c-sky', label: 'Sky Blue', value: '#60A5FA', kind: 'solid', previewCss: '#60A5FA', solidFallback: '#60A5FA' },
  { id: 'c-ocean', label: 'Ocean', value: '#1982C4', kind: 'solid', previewCss: '#1982C4', solidFallback: '#1982C4' },
  { id: 'c-royal', label: 'Royal Blue', value: '#2563EB', kind: 'solid', previewCss: '#2563EB', solidFallback: '#2563EB' },
  { id: 'c-navy', label: 'Star Navy', value: '#1D3557', kind: 'solid', previewCss: '#1D3557', solidFallback: '#1D3557' },
  { id: 'c-ice', label: 'Ice Blue', value: '#BAE6FD', kind: 'solid', previewCss: '#BAE6FD', solidFallback: '#BAE6FD' },

  // Purples
  { id: 'c-indigo', label: 'Indigo', value: '#5B4FE9', kind: 'solid', previewCss: '#5B4FE9', solidFallback: '#5B4FE9' },
  { id: 'c-grape', label: 'Magic Grape', value: '#8B5CF6', kind: 'solid', previewCss: '#8B5CF6', solidFallback: '#8B5CF6' },
  { id: 'c-orchid', label: 'Orchid', value: '#C084FC', kind: 'solid', previewCss: '#C084FC', solidFallback: '#C084FC' },
  { id: 'c-lavender', label: 'Lavender', value: '#DDD6FE', kind: 'solid', previewCss: '#DDD6FE', solidFallback: '#DDD6FE' },
  { id: 'c-magenta', label: 'Magenta', value: '#D946EF', kind: 'solid', previewCss: '#D946EF', solidFallback: '#D946EF' },
  { id: 'c-plum', label: 'Plum Berry', value: '#7E22CE', kind: 'solid', previewCss: '#7E22CE', solidFallback: '#7E22CE' },

  // Browns, Warm Skin Tones & Neutrals
  { id: 'c-skin-light', label: 'Warm Peach', value: '#FDE2CC', kind: 'solid', previewCss: '#FDE2CC', solidFallback: '#FDE2CC' },
  { id: 'c-skin-tan', label: 'Honey Tan', value: '#E0AC69', kind: 'solid', previewCss: '#E0AC69', solidFallback: '#E0AC69' },
  { id: 'c-cocoa', label: 'Milk Cocoa', value: '#B07D62', kind: 'solid', previewCss: '#B07D62', solidFallback: '#B07D62' },
  { id: 'c-chocolate', label: 'Chocolate', value: '#6F4E37', kind: 'solid', previewCss: '#6F4E37', solidFallback: '#6F4E37' },
  { id: 'c-cloud', label: 'Cloud White', value: '#FFFFFF', kind: 'solid', previewCss: '#FFFFFF', solidFallback: '#FFFFFF' },
  { id: 'c-silver', label: 'Silver Gray', value: '#CBD5E1', kind: 'solid', previewCss: '#CBD5E1', solidFallback: '#CBD5E1' },
  { id: 'c-slate', label: 'Slate Gray', value: '#64748B', kind: 'solid', previewCss: '#64748B', solidFallback: '#64748B' },
  { id: 'c-charcoal', label: 'Night Black', value: '#1F2937', kind: 'solid', previewCss: '#1F2937', solidFallback: '#1F2937' },
];

export const GRADIENT_COLORS: PaletteColor[] = [
  {
    id: 'grad-sunset',
    label: 'Sunset Glow',
    value: 'url(#grad-sunset)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #FF595E, #FFCA3A)',
    stops: ['#FF595E', '#FF924C', '#FFCA3A'],
    solidFallback: '#FF7B54',
  },
  {
    id: 'grad-ocean',
    label: 'Ocean Wave',
    value: 'url(#grad-ocean)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #4CC9F0, #2563EB)',
    stops: ['#4CC9F0', '#38BDF8', '#2563EB'],
    solidFallback: '#38BDF8',
  },
  {
    id: 'grad-candy',
    label: 'Cotton Candy',
    value: 'url(#grad-candy)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #FF85B3, #C084FC, #60A5FA)',
    stops: ['#FF85B3', '#C084FC', '#60A5FA'],
    solidFallback: '#E879F9',
  },
  {
    id: 'grad-meadow',
    label: 'Forest Mint',
    value: 'url(#grad-meadow)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #A3E635, #10B981)',
    stops: ['#A3E635', '#34D399', '#059669'],
    solidFallback: '#10B981',
  },
  {
    id: 'grad-berry',
    label: 'Berry Blast',
    value: 'url(#grad-berry)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #F43F5E, #A855F7)',
    stops: ['#F43F5E', '#EC4899', '#A855F7'],
    solidFallback: '#EC4899',
  },
  {
    id: 'grad-gold',
    label: 'Golden Sun',
    value: 'url(#grad-gold)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #FEF08A, #F59E0B)',
    stops: ['#FEF08A', '#FBBF24', '#F59E0B'],
    solidFallback: '#FBBF24',
  },
  {
    id: 'grad-galaxy',
    label: 'Starlight Sky',
    value: 'url(#grad-galaxy)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #6366F1, #A855F7, #EC4899)',
    stops: ['#312E81', '#7C3AED', '#EC4899'],
    solidFallback: '#7C3AED',
  },
  {
    id: 'grad-peach',
    label: 'Pastel Dream',
    value: 'url(#grad-peach)',
    kind: 'gradient',
    previewCss: 'linear-gradient(135deg, #FDE68A, #FBCFE8, #BAE6FD)',
    stops: ['#FDE68A', '#FBCFE8', '#BAE6FD'],
    solidFallback: '#FBCFE8',
  },
];

export const MAGIC_RAINBOW_COLOR: PaletteColor = {
  id: 'grad-rainbow',
  label: 'Magic Rainbow',
  value: 'url(#grad-rainbow)',
  kind: 'rainbow',
  previewCss:
    'linear-gradient(135deg, #FF595E 0%, #FF9F1C 20%, #FFE66D 40%, #8AC926 60%, #4CC9F0 80%, #A855F7 100%)',
  stops: ['#FF595E', '#FF9F1C', '#FFE66D', '#8AC926', '#4CC9F0', '#A855F7'],
  solidFallback: '#FF595E',
};

export const ALL_SVG_GRADIENTS: PaletteColor[] = [...GRADIENT_COLORS, MAGIC_RAINBOW_COLOR];

export const BRUSH_SIZES = [
  { id: 'sm', label: 'Small', size: 8 },
  { id: 'md', label: 'Medium', size: 16 },
  { id: 'lg', label: 'Large', size: 28 },
  { id: 'xl', label: 'Jumbo', size: 42 },
];
