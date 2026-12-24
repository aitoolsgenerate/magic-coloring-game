import { CategoryDef, CategoryId, ColoringPageDef } from '../../types';
import { ABC_PAGES } from './abc';
import { ANIMAL_PAGES } from './animals';
import { BIRD_PAGES } from './birds';
import { CATEGORIES } from './categories';
import { COUNTING_PAGES } from './counting';
import { DINOS_CARTOON_FANTASY_PAGES } from './dinosCartoonFantasy';
import { FLOWER_PAGES } from './flowers';
import { FRUIT_PAGES } from './fruits';
import { NATURE_AND_UNDERWATER_PAGES } from './natureAndUnderwater';
import { PRINCESS_AND_VEHICLE_PAGES } from './princessAndVehicles';
import { SHAPE_PAGES } from './shapes';
import { VEGETABLE_PAGES } from './vegetables';

export { CATEGORIES };

export const COLORING_PAGES: ColoringPageDef[] = [
  ...ABC_PAGES,
  ...COUNTING_PAGES,
  ...SHAPE_PAGES,
  ...ANIMAL_PAGES,
  ...FRUIT_PAGES,
  ...VEGETABLE_PAGES,
  ...BIRD_PAGES,
  ...FLOWER_PAGES,
  ...PRINCESS_AND_VEHICLE_PAGES,
  ...NATURE_AND_UNDERWATER_PAGES,
  ...DINOS_CARTOON_FANTASY_PAGES,
];

const CUSTOM_PAGES_KEY = 'magic_coloring_custom_pages_v1';

function loadCustomPagesMap(): Record<string, ColoringPageDef> {
  try {
    const raw = localStorage.getItem(CUSTOM_PAGES_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function registerCustomPage(page: ColoringPageDef): void {
  try {
    const map = loadCustomPagesMap();
    map[page.id] = page;
    localStorage.setItem(CUSTOM_PAGES_KEY, JSON.stringify(map));
  } catch {
    // Ignore quota issues
  }
}

export function getCategoryById(id: CategoryId): CategoryDef | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

export function getPagesByCategory(id: CategoryId): ColoringPageDef[] {
  return COLORING_PAGES.filter((page) => page.categoryId === id);
}

export function getPageById(id: string): ColoringPageDef | undefined {
  const builtIn = COLORING_PAGES.find((page) => page.id === id);
  if (builtIn) return builtIn;
  const customMap = loadCustomPagesMap();
  return customMap[id];
}

export function getFillableRegionIds(page: ColoringPageDef): string[] {
  return page.shapes.filter((s) => !s.decorative).map((s) => s.id);
}
