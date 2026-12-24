import { ColoringPageDef } from '../../types';
import { c, cheeks, cuteEyes, e, p, poly, rc, starD } from './helpers';

export const VEGETABLE_PAGES: ColoringPageDef[] = [
  {
    id: 'veg-carrot',
    categoryId: 'vegetables',
    title: 'Crunchy Carrot',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('soil', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Leafy tops
      p('top-l', 'M272,194 C202,162 178,94 226,76 C262,84 282,138 286,194 Z'),
      p('top-c', 'M284,194 C264,116 280,54 300,52 C320,54 336,116 316,194 Z'),
      p('top-r', 'M328,194 C398,162 422,94 374,76 C338,84 318,138 314,194 Z'),
      // Carrot cone body
      p('carrot', 'M208,208 C228,176 372,176 392,208 C410,300 356,472 300,524 C244,472 190,300 208,208 Z'),
      // Ridge lines
      p('ridges', 'M222,256 H274 M336,304 H378 M236,368 H282 M318,424 H352', true),
      ...cuteEyes('cr', 262, 338, 286, 12),
      ...cheeks('cr', 236, 364, 316, 14),
      p('smile', 'M276,328 Q300,354 324,328', true),
    ],
  },
  {
    id: 'veg-tomato',
    categoryId: 'vegetables',
    title: 'Red Tomato',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Plump tomato
      e('tomato', 300, 324, 178, 152),
      // Green calyx star
      p('calyx', 'M300,178 L272,140 L254,186 L194,174 L232,218 L184,244 L250,236 L300,262 L350,236 L416,244 L368,218 L406,174 L346,186 L328,140 Z'),
      rc('stem', 286, 102, 28, 66, 10),
      p('shine', 'M174,296 C168,332 176,366 196,390 C208,370 204,334 210,302 Z'),
      ...cuteEyes('tm', 244, 356, 332, 13),
      ...cheeks('tm', 210, 390, 366, 18),
      p('smile', 'M272,374 Q300,404 328,374', true),
    ],
  },
  {
    id: 'veg-broccoli',
    categoryId: 'vegetables',
    title: 'Little Tree Broccoli',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,495 Q300,470 590,495 V590 H10 Z'),
      // Thick stalk
      p('stalk', 'M232,334 H368 L392,500 Q300,526 208,500 Z'),
      // Little side branches
      p('branch-l', 'M242,366 L196,326 L220,306 L260,342 Z'),
      p('branch-r', 'M358,366 L404,326 L380,306 L340,342 Z'),
      // Fluffy broccoli florets (closed bumpy cloud)
      p('floret-1', 'M192,340 C112,338 92,248 152,216 C144,142 222,110 268,146 C300,82 384,96 404,154 C468,158 504,232 456,282 C486,322 442,356 392,342 Z'),
      // Inner fluffy bumps
      c('bump-1', 218, 224, 34),
      c('bump-2', 300, 198, 40),
      c('bump-3', 382, 232, 34),
      ...cuteEyes('br', 268, 332, 412, 11),
      ...cheeks('br', 240, 360, 440, 14),
      p('smile', 'M278,446 Q300,468 322,446', true),
    ],
  },
  {
    id: 'veg-corn',
    categoryId: 'vegetables',
    title: 'Sweet Corn',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,502 Q300,478 590,502 V590 H10 Z'),
      // Corn cob body
      e('cob', 300, 256, 86, 174),
      // Kernel grid lines
      p('kernels', 'M234,152 H366 M220,206 H380 M216,260 H384 M222,314 H378 M274,88 V418 M300,82 V428 M326,88 V418', true),
      // Outer peeling husks
      p('husk-l', 'M296,496 C192,478 134,376 146,246 C188,286 226,356 296,422 Z'),
      p('husk-r', 'M304,496 C408,478 466,376 454,246 C412,286 374,356 304,422 Z'),
      p('husk-c', 'M242,462 Q300,368 358,462 Q334,518 300,524 Q266,518 242,462 Z'),
      rc('stem', 284, 496, 32, 34, 8),
      ...cuteEyes('co', 274, 326, 224, 10),
      p('smile', 'M280,256 Q300,278 320,256', true),
    ],
  },
  {
    id: 'veg-eggplant',
    categoryId: 'vegetables',
    title: 'Purple Eggplant',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,498 Q300,472 590,498 V590 H10 Z'),
      // Stem
      p('stem', 'M284,122 Q292,70 320,62 L334,78 Q314,90 312,126 Z'),
      // Pear-like plump eggplant
      p('body', 'M300,136 C228,136 222,226 196,294 C172,360 150,432 206,488 C262,538 354,532 406,478 C456,426 430,342 394,274 C364,216 364,136 300,136 Z'),
      // Green cap
      p('cap', 'M216,184 Q236,120 300,120 Q364,120 384,184 L352,222 L322,190 L300,232 L278,190 L248,222 Z'),
      p('shine', 'M214,352 C202,388 212,424 234,448 C246,430 236,396 244,364 Z'),
      ...cuteEyes('eg', 262, 338, 344, 12),
      ...cheeks('eg', 230, 370, 374, 15),
      p('smile', 'M274,386 Q300,414 326,386', true),
    ],
  },
  {
    id: 'veg-pumpkin',
    categoryId: 'vegetables',
    title: 'Happy Pumpkin',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Stem & vine leaf
      p('stem', 'M276,178 Q276,102 318,86 L340,104 Q314,128 320,178 Z'),
      p('leaf', 'M324,148 C392,102 452,138 430,192 C384,202 346,188 324,148 Z'),
      // Side pumpkin ribs
      e('rib-l', 176, 336, 98, 146),
      e('rib-r', 424, 336, 98, 146),
      // Mid ribs
      e('rib-ml', 236, 336, 86, 156),
      e('rib-mr', 364, 336, 86, 156),
      // Center rib
      e('rib-c', 300, 336, 76, 162),
      ...cuteEyes('pk', 252, 348, 314, 13),
      ...cheeks('pk', 214, 386, 348, 17),
      p('smile', 'M268,360 Q300,396 332,360', true),
    ],
  },
  {
    id: 'veg-pepper',
    categoryId: 'vegetables',
    title: 'Bell Pepper',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('table', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Curved stem
      p('stem', 'M286,182 Q272,104 316,78 L340,98 Q314,124 318,184 Z'),
      // Three bell lobes
      e('lobe-l', 200, 336, 84, 144),
      e('lobe-r', 400, 336, 84, 144),
      e('lobe-c', 300, 338, 86, 154),
      // Shiny side curve
      p('shine', 'M162,272 C148,312 150,352 166,380 C178,362 178,318 188,284 Z'),
      ...cuteEyes('bp', 260, 340, 322, 12),
      ...cheeks('bp', 228, 372, 352, 15),
      p('smile', 'M274,364 Q300,392 326,364', true),
    ],
  },
  {
    id: 'veg-potato',
    categoryId: 'vegetables',
    title: 'Cute Potato',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('soil', 'M10,490 Q300,465 590,490 V590 H10 Z'),
      p('star', starD(492, 112, 22, 9)),
      // Organic plump potato
      p('potato', 'M298,142 C188,142 136,246 154,358 C170,458 242,506 322,498 C416,488 468,402 454,296 C442,202 392,142 298,142 Z'),
      // Little potato dimples
      e('dim-1', 216, 222, 16, 10, 'rotate(-18 216 222)'),
      e('dim-2', 392, 240, 14, 9, 'rotate(15 392 240)'),
      e('dim-3', 382, 428, 16, 10, 'rotate(-12 382 428)'),
      e('dim-4', 212, 412, 14, 9, 'rotate(18 212 412)'),
      ...cuteEyes('po', 258, 342, 314, 13),
      ...cheeks('po', 224, 376, 346, 18),
      p('smile', 'M274,356 Q300,384 326,356', true),
    ],
  },
  {
    id: 'veg-peas',
    categoryId: 'vegetables',
    title: 'Three Happy Peas',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Back green pod
      p('pod-back', 'M76,322 C132,162 468,162 524,322 C448,376 152,376 76,322 Z'),
      // Stem
      p('stem', 'M76,322 Q46,282 70,256 L88,268 Q72,286 96,312 Z'),
      // Three plump smiling peas peeking out!
      c('pea-1', 186, 304, 62),
      c('pea-2', 300, 290, 66),
      c('pea-3', 414, 304, 62),
      // Front pod lip hugging the peas
      p('pod-front', 'M76,322 C154,370 446,370 524,322 C464,452 136,452 76,322 Z'),
      ...cuteEyes('p1', 170, 202, 296, 8),
      p('sm1', 'M176,316 Q186,328 196,316', true),
      ...cuteEyes('p2', 284, 316, 282, 9),
      p('sm2', 'M288,304 Q300,318 312,304', true),
      ...cuteEyes('p3', 398, 430, 296, 8),
      p('sm3', 'M404,316 Q414,328 424,316', true),
    ],
  },
  {
    id: 'veg-mushroom',
    categoryId: 'vegetables',
    title: 'Garden Mushroom',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('grass', 'M10,478 Q300,446 590,478 V590 H10 Z'),
      // Tuft of grass
      poly('g-l', 'M76,490 L98,424 L120,484 L142,428 L164,490 Z'),
      poly('g-r', 'M436,490 L458,428 L480,484 L502,424 L524,490 Z'),
      // Plump stem
      p('stem', 'M218,306 H382 L404,484 Q300,520 196,484 Z'),
      // Big dome cap
      p('cap', 'M96,312 C96,136 504,136 504,312 Q300,348 96,312 Z'),
      // Cute spots
      c('sp-1', 194, 232, 34),
      c('sp-2', 300, 174, 38),
      c('sp-3', 406, 232, 34),
      c('sp-4', 274, 272, 22),
      c('sp-5', 356, 278, 18),
      ...cuteEyes('ms', 262, 338, 396, 12),
      ...cheeks('ms', 234, 366, 424, 14),
      p('smile', 'M278,434 Q300,458 322,434', true),
    ],
  },
];
