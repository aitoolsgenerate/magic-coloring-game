import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, heartD, p, rc, starD } from './helpers';

export const FRUIT_PAGES: ColoringPageDef[] = [
  {
    id: 'fruit-apple',
    categoryId: 'fruits',
    title: 'Sweet Apple',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,485 Q300,460 590,485 V590 H10 Z'),
      p('star', starD(492, 108, 22, 9)),
      // Stem & leaf
      p('stem', 'M292,162 Q290,104 316,84 L334,98 Q316,120 314,166 Z'),
      p('leaf', 'M318,128 C372,72 442,96 426,154 C382,172 342,158 318,128 Z'),
      // Plump apple body
      p('apple', 'M300,178 C242,126 116,162 122,306 C128,430 226,512 288,484 C296,480 304,480 312,484 C374,512 472,430 478,306 C484,162 358,126 300,178 Z'),
      // Cute shine highlight
      p('shine', 'M186,244 C172,276 174,316 190,342 C202,326 204,284 214,256 Z'),
      // Little friendly worm peeking from side
      c('worm-head', 474, 294, 34),
      p('worm-body', 'M454,322 Q488,332 496,356 Q468,366 452,348 Z'),
      ...cuteEyes('ap', 252, 348, 304, 12),
      ...cheeks('ap', 218, 382, 336, 16),
      p('smile', 'M272,348 Q300,376 328,348', true),
    ],
  },
  {
    id: 'fruit-banana',
    categoryId: 'fruits',
    title: 'Sunny Banana',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      p('cloud', cloudD(130, 108, 0.82)),
      c('sun', 492, 98, 40),
      // Back banana
      p('ban-back', 'M244,126 C292,248 258,386 138,448 C156,476 202,484 246,458 C346,400 374,244 290,118 Z'),
      // Front banana peel
      p('ban-front', 'M304,138 C362,262 320,404 188,464 C216,498 282,504 338,464 C446,386 458,236 350,126 Z'),
      // Banana stem crown
      rc('stem', 268, 92, 54, 42, 10),
      // Banana bottom tips
      c('tip-1', 142, 456, 16),
      c('tip-2', 194, 474, 16),
      ...cuteEyes('bn', 324, 378, 294, 10),
      ...cheeks('bn', 306, 396, 320, 13),
      p('smile', 'M334,332 Q358,354 380,326', true),
    ],
  },
  {
    id: 'fruit-orange',
    categoryId: 'fruits',
    title: 'Juicy Orange',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,496 Q300,468 590,496 V590 H10 Z'),
      // Stem & 2 leaves
      rc('stem', 286, 106, 28, 50, 10),
      p('leaf-l', 'M286,138 C222,94 166,120 186,170 C226,184 264,172 286,138 Z'),
      p('leaf-r', 'M314,134 C378,86 442,114 422,166 C380,180 340,166 314,134 Z'),
      // Big round orange
      c('orange', 300, 322, 166),
      // Dimple highlight arc
      p('dimple-1', 'M208,218 Q242,190 278,204', true),
      // Small sliced half orange beside it
      p('slice-rind', 'M412,484 A78,78 0 0 1 548,408 Z'),
      p('slice-pulp', 'M424,474 A64,64 0 0 1 534,414 Z'),
      ...cuteEyes('or', 246, 354, 304, 13),
      ...cheeks('or', 210, 390, 340, 18),
      p('smile', 'M268,354 Q300,388 332,354', true),
    ],
  },
  {
    id: 'fruit-strawberry',
    categoryId: 'fruits',
    title: 'Sweet Strawberry',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,495 Q300,468 590,495 V590 H10 Z'),
      p('heart-1', heartD(112, 146, 24)),
      p('heart-2', heartD(492, 152, 20)),
      // Berry body
      p('berry', 'M162,218 C132,312 192,472 300,516 C408,472 468,312 438,218 C398,176 202,176 162,218 Z'),
      // Seeds
      e('s1', 214, 286, 10, 15, 'rotate(-16 214 286)'),
      e('s2', 386, 286, 10, 15, 'rotate(16 386 286)'),
      e('s3', 202, 376, 10, 15, 'rotate(-22 202 376)'),
      e('s4', 398, 376, 10, 15, 'rotate(22 398 376)'),
      e('s5', 252, 434, 10, 15, 'rotate(-14 252 434)'),
      e('s6', 348, 434, 10, 15, 'rotate(14 348 434)'),
      e('s7', 300, 468, 9, 14),
      // Green leafy crown
      p('crown', 'M158,218 Q196,178 242,208 L268,158 L300,202 L332,158 L358,208 Q404,178 442,218 Q396,246 356,222 Q328,256 300,224 Q272,256 244,222 Q204,246 158,218 Z'),
      rc('stem', 288, 104, 24, 58, 10),
      ...cuteEyes('sb', 258, 342, 306, 12),
      ...cheeks('sb', 228, 372, 336, 15),
      p('smile', 'M274,344 Q300,372 326,344', true),
    ],
  },
  {
    id: 'fruit-watermelon',
    categoryId: 'fruits',
    title: 'Fresh Watermelon',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 96, 42),
      p('star', starD(108, 114, 24, 10)),
      // Outer green rind
      p('rind', 'M68,268 A232,232 0 0 0 532,268 Z'),
      // Pale inner rind
      p('white-band', 'M100,268 A200,200 0 0 0 500,268 Z'),
      // Juicy red flesh
      p('flesh', 'M126,268 A174,174 0 0 0 474,268 Z'),
      // Seeds
      e('seed-1', 194, 314, 10, 16, 'rotate(20 194 314)'),
      e('seed-2', 406, 314, 10, 16, 'rotate(-20 406 314)'),
      e('seed-3', 238, 386, 10, 16, 'rotate(12 238 386)'),
      e('seed-4', 362, 386, 10, 16, 'rotate(-12 362 386)'),
      e('seed-5', 300, 404, 10, 16),
      ...cuteEyes('wm', 252, 348, 308, 11),
      ...cheeks('wm', 222, 378, 332, 13),
      p('smile', 'M274,334 Q300,360 326,334', true),
    ],
  },
  {
    id: 'fruit-mango',
    categoryId: 'fruits',
    title: 'Golden Mango',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Stem & long leaf
      p('stem', 'M326,158 Q338,104 366,86 L382,102 Q358,122 346,164 Z'),
      p('leaf-l', 'M326,144 C252,90 176,126 168,186 C230,204 292,188 326,144 Z'),
      p('leaf-r', 'M356,142 C422,110 478,142 486,192 C432,202 384,184 356,142 Z'),
      // Classic curved mango shape
      p('mango', 'M326,158 C206,154 140,262 178,376 C210,472 308,524 388,484 C456,448 432,374 446,308 C460,242 420,162 326,158 Z'),
      p('shine', 'M222,238 C204,274 206,320 222,350 C236,334 236,282 250,250 Z'),
      ...cuteEyes('mg', 274, 366, 306, 12),
      ...cheeks('mg', 242, 398, 336, 16),
      p('smile', 'M292,348 Q320,376 348,348', true),
    ],
  },
  {
    id: 'fruit-grapes',
    categoryId: 'fruits',
    title: 'Purple Grapes',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Vine stem & curl
      p('stem', 'M286,162 Q284,104 316,74 L334,90 Q312,114 312,162 Z'),
      p('leaf-l', 'M286,148 C210,88 156,128 176,184 C216,204 260,188 286,148 Z'),
      p('leaf-r', 'M316,148 C392,88 446,128 426,184 C386,204 342,188 316,148 Z'),
      // Grape cluster (10 plump berries!)
      c('g-1', 210, 232, 46),
      c('g-2', 300, 224, 46),
      c('g-3', 390, 232, 46),
      c('g-4', 252, 306, 46),
      c('g-5', 348, 306, 46),
      c('g-6', 194, 314, 40),
      c('g-7', 406, 314, 40),
      c('g-8', 256, 386, 44),
      c('g-9', 344, 386, 44),
      c('g-10', 300, 458, 46),
      ...cuteEyes('gr', 284, 316, 452, 7),
      p('smile', 'M286,470 Q300,484 314,470', true),
    ],
  },
  {
    id: 'fruit-pineapple',
    categoryId: 'fruits',
    title: 'Party Pineapple',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,502 Q300,478 590,502 V590 H10 Z'),
      // Spiky crown leaves
      p('leaf-c', 'M266,226 Q282,110 300,66 Q318,110 334,226 Z'),
      p('leaf-l1', 'M242,232 Q212,134 186,98 Q232,126 276,224 Z'),
      p('leaf-r1', 'M358,232 Q388,134 414,98 Q368,126 324,224 Z'),
      p('leaf-l2', 'M222,248 Q166,184 134,162 Q194,174 252,236 Z'),
      p('leaf-r2', 'M378,248 Q434,184 466,162 Q406,174 348,236 Z'),
      // Pineapple body
      e('body', 300, 368, 128, 146),
      // Crisp diamond pattern lines (decorative)
      p('grid', 'M202,286 L402,438 M180,352 L348,494 M258,234 L426,374 M398,286 L198,438 M420,352 L252,494 M342,234 L174,374', true),
      // Cool sunglasses for fun!
      rc('glass-l', 226, 326, 62, 40, 14),
      rc('glass-r', 312, 326, 62, 40, 14),
      rc('bridge', 288, 338, 24, 12, 4),
      p('smile', 'M266,406 Q300,438 334,406', true),
    ],
  },
  {
    id: 'fruit-cherry',
    categoryId: 'fruits',
    title: 'Twin Cherries',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('heart-1', heartD(300, 114, 24)),
      // Stems
      p('stem-l', 'M286,158 Q208,218 192,340 L214,342 Q228,232 302,172 Z'),
      p('stem-r', 'M314,158 Q392,218 408,340 L386,342 Q372,232 298,172 Z'),
      // Leaf
      p('leaf', 'M304,162 C366,102 442,124 432,182 C384,198 334,190 304,162 Z'),
      // Twin cherries
      c('ch-l', 202, 408, 92),
      c('ch-r', 398, 408, 92),
      // Cute smiles
      ...cuteEyes('chl', 176, 228, 396, 10),
      ...cheeks('chl', 152, 252, 422, 12),
      p('smile-l', 'M186,426 Q202,444 218,426', true),
      ...cuteEyes('chr', 372, 424, 396, 10),
      ...cheeks('chr', 348, 448, 422, 12),
      p('smile-r', 'M382,426 Q398,444 414,426', true),
    ],
  },
  {
    id: 'fruit-pear',
    categoryId: 'fruits',
    title: 'Sweet Green Pear',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,495 Q300,468 590,495 V590 H10 Z'),
      p('stem', 'M292,154 Q292,98 320,82 L338,98 Q316,118 314,158 Z'),
      p('leaf', 'M318,128 C378,76 446,102 428,158 C382,172 342,158 318,128 Z'),
      // Classic pear silhouette
      p('pear', 'M300,152 C244,152 224,228 212,286 C198,342 150,368 156,426 C164,496 226,516 300,516 C374,516 436,496 444,426 C450,368 402,342 388,286 C376,228 356,152 300,152 Z'),
      p('shine', 'M216,356 C202,386 206,424 224,448 C236,432 234,394 244,366 Z'),
      ...cuteEyes('pr', 256, 344, 348, 12),
      ...cheeks('pr', 226, 374, 378, 16),
      p('smile', 'M274,388 Q300,414 326,388', true),
    ],
  },
];
