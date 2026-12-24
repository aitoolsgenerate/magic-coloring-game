import { ColoringPageDef } from '../types';
import { c, cheeks, cuteEyes, e, heartD, p, poly, rc, starD, t } from '../data/pages/helpers';

/** Extra bonus drawable shapes generated instantly when typed in the search bar */
const EXTRA_SHAPES: Record<string, () => ColoringPageDef> = {
  house: () => ({
    id: 'custom-house',
    categoryId: 'shapes',
    title: 'House',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('grass', 'M10,478 Q300,446 590,478 V590 H10 Z'),
      rc('chimney', 376, 128, 48, 92, 6),
      rc('wall', 142, 264, 316, 224, 12),
      poly('roof', '104,274 300,98 496,274'),
      rc('door', 256, 366, 88, 122, 14),
      c('knob', 326, 430, 8),
      rc('win-l', 176, 308, 62, 62, 10),
      rc('win-r', 362, 308, 62, 62, 10),
      c('sun', 102, 100, 38),
    ],
  }),
  rocket: () => ({
    id: 'custom-rocket',
    categoryId: 'vehicles',
    title: 'Rocket',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('star-1', starD(112, 128, 26, 11)),
      p('star-2', starD(492, 142, 22, 9)),
      p('star-3', starD(472, 398, 20, 8)),
      p('flame', 'M242,418 Q300,564 358,418 Z'),
      poly('fin-l', '224,332 132,428 224,418'),
      poly('fin-r', '376,332 468,428 376,418'),
      p('body', 'M220,418 V228 C220,148 300,72 300,72 C300,72 380,148 380,228 V418 Z'),
      c('win-1', 300, 232, 46),
      c('win-in', 300, 232, 28),
      rc('band', 220, 344, 160, 28, 6),
    ],
  }),
  balloon: () => ({
    id: 'custom-balloon',
    categoryId: 'cartoon',
    title: 'Balloon',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('string', 'M300,408 Q266,466 322,504 Q356,528 308,566', true),
      poly('knot', '280,410 320,410 300,384'),
      e('balloon', 300, 238, 134, 162),
      p('shine', 'M218,162 C194,196 196,246 218,274 C232,256 232,208 248,174 Z'),
      p('star-1', starD(112, 132, 24, 10)),
      p('heart-1', heartD(490, 148, 22)),
      ...cheeks('bl', 238, 362, 266, 16),
      ...cuteEyes('bl', 260, 340, 226, 12),
      p('smile', 'M272,276 Q300,304 328,276', true),
    ],
  }),
  icecream: () => ({
    id: 'custom-icecream',
    categoryId: 'fruits',
    title: 'Ice Cream',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      poly('cone', '202,312 398,312 300,548'),
      p('waffle', 'M228,372 H372 M254,434 H346 M260,312 L338,454 M340,312 L262,454', true),
      c('scoop-bot', 300, 276, 106),
      c('scoop-top', 300, 180, 86),
      c('cherry', 300, 96, 26),
      p('sp-1', starD(120, 152, 22, 9)),
      p('sp-2', starD(480, 160, 20, 8)),
      ...cuteEyes('ic', 270, 330, 180, 10),
      p('smile', 'M278,206 Q300,226 322,206', true),
    ],
  }),
  cupcake: () => ({
    id: 'custom-cupcake',
    categoryId: 'cartoon',
    title: 'Cupcake',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('wrapper', 'M162,332 H438 L398,522 H202 Z'),
      p('lines', 'M234,332 L248,522 M300,332 V522 M366,332 L352,522', true),
      p('frost-1', 'M134,332 C112,262 190,224 234,254 C252,188 348,188 366,254 C410,224 488,262 466,332 Q300,368 134,332 Z'),
      p('frost-2', 'M216,232 C216,158 384,158 384,232 Z'),
      c('cherry', 300, 140, 34),
      p('heart-1', heartD(120, 146, 20)),
      p('star-1', starD(486, 142, 22, 9)),
    ],
  }),
  umbrella: () => ({
    id: 'custom-umbrella',
    categoryId: 'nature',
    title: 'Umbrella',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('handle', 'M288,312 V466 C288,522 362,522 362,466 H338 C338,494 312,494 312,466 V312 Z'),
      p('top-l', 'M92,312 C92,162 200,118 228,118 Q186,216 202,312 Q146,288 92,312 Z'),
      p('top-c', 'M228,118 H372 Q414,216 398,312 Q300,278 202,312 Q186,216 228,118 Z'),
      p('top-r', 'M372,118 C400,118 508,162 508,312 Q454,288 398,312 Q414,216 372,118 Z'),
      c('tip', 300, 96, 18),
      c('drop-1', 124, 146, 14),
      c('drop-2', 476, 134, 16),
    ],
  }),
  boat: () => ({
    id: 'custom-boat',
    categoryId: 'vehicles',
    title: 'Sailboat',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 96, 40),
      p('waves', 'M10,432 Q120,398 230,432 Q340,466 450,432 Q525,408 590,432 V590 H10 Z'),
      rc('mast', 288, 128, 22, 232, 6),
      poly('sail-l', '286,136 132,334 286,334'),
      poly('sail-r', '312,158 456,334 312,334'),
      poly('flag', '310,112 372,130 310,148'),
      p('hull', 'M92,358 H508 L442,446 H158 Z'),
      c('win-1', 236, 398, 16),
      c('win-2', 300, 398, 16),
      c('win-3', 364, 398, 16),
    ],
  }),
  crown: () => ({
    id: 'custom-crown',
    categoryId: 'princess',
    title: 'Crown',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('crown', 'M104,424 L82,196 L208,292 L300,136 L392,292 L518,196 L496,424 Z'),
      rc('band', 102, 372, 396, 56, 12),
      c('orb-l', 82, 184, 24),
      c('orb-c', 300, 120, 28),
      c('orb-r', 518, 184, 24),
      p('gem-c', heartD(300, 304, 32)),
      c('gem-l', 202, 400, 16),
      c('gem-r', 398, 400, 16),
    ],
  }),
};

const ALIASES: Record<string, string> = {
  kitty: 'cat',
  kitten: 'cat',
  puppy: 'dog',
  pup: 'dog',
  bunny: 'rabbit',
  plane: 'airplane',
  aeroplane: 'airplane',
  car: 'race car',
  dino: 'dinosaur',
  trex: 't-rex',
  icecream: 'icecream',
  'ice cream': 'icecream',
  home: 'house',
  ship: 'boat',
  sailboat: 'boat',
  chanda: 'moon',
  chand: 'moon',
  sitara: 'star',
  dil: 'heart',
  gola: 'circle',
  phool: 'flower',
  aam: 'mango',
  seb: 'apple',
  kela: 'banana',
  gajar: 'carrot',
  tota: 'parrot',
  machli: 'fish',
  billi: 'cat',
  kutta: 'dog',
  sher: 'lion',
  hathi: 'elephant',
  titli: 'butterfly',
  patang: 'kite',
  chhatri: 'umbrella',
};

function normalize(str: string): string {
  return str.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
}

export function searchColoringPages(allPages: ColoringPageDef[], rawQuery: string): ColoringPageDef[] {
  const q = normalize(rawQuery);
  if (!q) return allPages;
  const mapped = ALIASES[q] || q;

  // Direct letter shortcut: typing "a" puts ABC letter A first!
  if (mapped.length === 1 && /[a-z]/.test(mapped)) {
    const exactLetter = allPages.find((p) => p.id === `abc-${mapped}`);
    const rest = allPages.filter((p) => p.id !== `abc-${mapped}` && p.title.toLowerCase().includes(mapped));
    return exactLetter ? [exactLetter, ...rest] : rest;
  }

  // Direct number shortcut: typing "5" puts Number 5 first!
  if (/^\d{1,2}$/.test(mapped)) {
    const exactNum = allPages.find((p) => p.id === `count-${parseInt(mapped, 10)}`);
    if (exactNum) return [exactNum];
  }

  const hits = allPages.filter((page) => {
    const title = normalize(page.title);
    const cat = normalize(page.categoryId);
    return title.includes(mapped) || cat.includes(mapped) || page.id.toLowerCase().includes(mapped);
  });

  // Sort exact matches first
  return hits.sort((a, b) => {
    const aStarts = normalize(a.title).startsWith(mapped) ? 0 : 1;
    const bStarts = normalize(b.title).startsWith(mapped) ? 0 : 1;
    return aStarts - bStarts;
  });
}

/** Generates a brand-new interactive colorable outline page for ANY typed name or extra shape */
export function generateCustomPage(rawQuery: string): ColoringPageDef {
  const cleanLabel = rawQuery.trim().slice(0, 18) || 'Star';
  const key = normalize(cleanLabel).replace(/\s+/g, '');

  if (EXTRA_SHAPES[key]) {
    return EXTRA_SHAPES[key]();
  }

  // Also check partial matches for bonus extra shapes
  const bonusKey = Object.keys(EXTRA_SHAPES).find((k) => key.includes(k));
  if (bonusKey) {
    return EXTRA_SHAPES[bonusKey]();
  }

  // Generate bold bubble word/name/number coloring canvas!
  const len = cleanLabel.length;
  const fontSize =
    len <= 1 ? 340 : len === 2 ? 250 : len <= 4 ? 176 : len <= 7 ? 120 : len <= 11 ? 82 : 60;

  return {
    id: `custom-word-${key || 'art'}`,
    categoryId: 'shapes',
    title: cleanLabel,
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      rc('frame', 30, 30, 540, 540, 44),
      p('deco-tl', starD(96, 102, 28, 12)),
      p('deco-tr', heartD(504, 102, 26)),
      p('deco-bl', heartD(96, 498, 24)),
      p('deco-br', starD(504, 498, 26, 11)),
      t('custom-text', cleanLabel.toUpperCase(), 300, 300, fontSize, false, undefined, len <= 3 ? 10 : 7),
    ],
  };
}
