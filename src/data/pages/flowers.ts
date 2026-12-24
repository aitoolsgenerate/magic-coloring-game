import { ColoringPageDef } from '../../types';
import { c, cuteEyes, e, p, rc, starD } from './helpers';

export const FLOWER_PAGES: ColoringPageDef[] = [
  {
    id: 'flower-sunflower',
    categoryId: 'flowers',
    title: 'Sunny Sunflower',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      // Stem & leaves
      rc('stem', 286, 336, 28, 168, 12),
      p('leaf-l', 'M286,442 C214,442 178,392 218,366 C258,370 278,408 286,442 Z'),
      p('leaf-r', 'M314,424 C386,424 422,374 382,348 C342,352 322,390 314,424 Z'),
      // 12 outer petals
      ...Array.from({ length: 12 }, (_, i) => {
        const ang = i * 30;
        const rad = ((ang - 90) * Math.PI) / 180;
        const px = +(300 + Math.cos(rad) * 114).toFixed(1);
        const py = +(224 + Math.sin(rad) * 114).toFixed(1);
        return e(`petal-${i}`, px, py, 24, 52, `rotate(${ang} ${px} ${py})`);
      }),
      // Big smiling center
      c('center', 300, 224, 80),
      ...cuteEyes('sf', 274, 326, 212, 10),
      p('smile', 'M272,242 Q300,268 328,242', true),
    ],
  },
  {
    id: 'flower-rose',
    categoryId: 'flowers',
    title: 'Sweet Garden Rose',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,502 Q300,480 590,502 V590 H10 Z'),
      // Stem & rose leaves
      rc('stem', 288, 330, 24, 184, 10),
      p('leaf-l', 'M288,434 C216,432 178,384 218,358 C258,366 278,402 288,434 Z'),
      p('leaf-r', 'M312,414 C384,412 422,364 382,338 C342,346 322,382 312,414 Z'),
      // Outer petals
      p('outer-l', 'M296,348 C182,344 138,246 184,166 C228,154 276,204 300,248 Z'),
      p('outer-r', 'M304,348 C418,344 462,246 416,166 C372,154 324,204 300,248 Z'),
      p('outer-t', 'M218,164 C244,96 356,96 382,164 C354,218 246,218 218,164 Z'),
      // Inner swirl petals
      c('mid', 300, 232, 82),
      c('inner-1', 300, 224, 54),
      c('bud', 300, 218, 28),
      p('swirl', 'M284,218 A16,16 0 1 1 316,218 A28,28 0 0 1 268,228', true),
    ],
  },
  {
    id: 'flower-tulip',
    categoryId: 'flowers',
    title: 'Spring Tulip',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      c('sun', 494, 96, 40),
      // Stem
      rc('stem', 286, 316, 28, 186, 12),
      // Tall curved tulip leaves
      p('leaf-l', 'M286,496 C192,456 146,356 164,274 C216,326 254,394 286,456 Z'),
      p('leaf-r', 'M314,496 C408,456 454,356 436,274 C384,326 346,394 314,456 Z'),
      // Three lush tulip petals
      p('petal-c', 'M228,154 Q300,66 372,154 L366,304 H234 Z'),
      p('petal-l', 'M174,162 C158,256 206,336 298,332 C312,262 252,188 174,162 Z'),
      p('petal-r', 'M426,162 C442,256 394,336 302,332 C288,262 348,188 426,162 Z'),
    ],
  },
  {
    id: 'flower-daisy',
    categoryId: 'flowers',
    title: 'Bright Daisy',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      rc('stem', 286, 316, 28, 186, 12),
      p('leaf-l', 'M286,436 C214,434 184,390 220,366 C256,372 276,408 286,436 Z'),
      p('leaf-r', 'M314,418 C386,416 416,372 380,348 C344,354 324,390 314,418 Z'),
      // 8 plump white daisy petals
      ...Array.from({ length: 8 }, (_, i) => {
        const ang = i * 45;
        const rad = ((ang - 90) * Math.PI) / 180;
        const px = +(300 + Math.cos(rad) * 102).toFixed(1);
        const py = +(224 + Math.sin(rad) * 102).toFixed(1);
        return e(`dp-${i}`, px, py, 34, 62, `rotate(${ang} ${px} ${py})`);
      }),
      c('center', 300, 224, 66),
      ...cuteEyes('ds', 278, 322, 214, 9),
      p('smile', 'M278,238 Q300,260 322,238', true),
    ],
  },
  {
    id: 'flower-lotus',
    categoryId: 'flowers',
    title: 'Water Lotus',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('pond', 'M10,418 Q300,382 590,418 V590 H10 Z'),
      // Giant lily pad
      e('pad', 300, 424, 212, 66),
      p('pad-notch', 'M412,424 L512,402 L506,442 Z', true, '#FFFFFF'),
      // Lotus petals (back to front)
      p('p-bl', 'M296,386 C158,392 98,308 134,252 C202,258 258,312 296,386 Z'),
      p('p-br', 'M304,386 C442,392 502,308 466,252 C398,258 342,312 304,386 Z'),
      p('p-ml', 'M294,384 C194,360 156,264 196,192 C252,216 284,296 294,384 Z'),
      p('p-mr', 'M306,384 C406,360 444,264 404,192 C348,216 316,296 306,384 Z'),
      p('p-c', 'M300,386 C236,332 232,214 300,138 C368,214 364,332 300,386 Z'),
    ],
  },
  {
    id: 'flower-hibiscus',
    categoryId: 'flowers',
    title: 'Tropical Hibiscus',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('star-1', starD(104, 114, 22, 9)),
      p('star-2', starD(496, 120, 22, 9)),
      // Background leaves
      p('leaf-l', 'M218,394 C118,452 72,392 106,330 C162,324 202,356 218,394 Z'),
      p('leaf-r', 'M382,394 C482,452 528,392 494,330 C438,324 398,356 382,394 Z'),
      // 5 wide scalloped hibiscus petals
      ...Array.from({ length: 5 }, (_, i) => {
        const ang = i * 72;
        const rad = ((ang - 90) * Math.PI) / 180;
        const px = +(300 + Math.cos(rad) * 102).toFixed(1);
        const py = +(292 + Math.sin(rad) * 102).toFixed(1);
        return e(`hp-${i}`, px, py, 68, 92, `rotate(${ang} ${px} ${py})`);
      }),
      // Center ring & tall stamen
      c('core', 300, 292, 42),
      p('stamen-line', 'M300,292 Q336,220 356,162', true),
      c('st-1', 356, 162, 16),
      c('st-2', 324, 202, 10),
      c('st-3', 358, 204, 10),
    ],
  },
  {
    id: 'flower-lavender',
    categoryId: 'flowers',
    title: 'Purple Lavender',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,498 Q300,476 590,498 V590 H10 Z'),
      // Cute flower pot
      p('pot', 'M208,420 H392 L364,536 H236 Z'),
      rc('pot-rim', 194, 396, 212, 30, 10),
      // 3 lavender stems
      p('stems', 'M246,396 L204,174 M300,396 V126 M354,396 L396,174', true),
      // Left lavender buds
      e('lv-l1', 208, 174, 26, 18),
      e('lv-l2', 216, 214, 28, 18),
      e('lv-l3', 224, 254, 30, 18),
      e('lv-l4', 232, 294, 32, 18),
      // Center lavender buds
      e('lv-c1', 300, 128, 26, 18),
      e('lv-c2', 300, 168, 30, 18),
      e('lv-c3', 300, 208, 32, 18),
      e('lv-c4', 300, 248, 34, 18),
      e('lv-c5', 300, 288, 34, 18),
      // Right lavender buds
      e('lv-r1', 392, 174, 26, 18),
      e('lv-r2', 384, 214, 28, 18),
      e('lv-r3', 376, 254, 30, 18),
      e('lv-r4', 368, 294, 32, 18),
    ],
  },
  {
    id: 'flower-blossom',
    categoryId: 'flowers',
    title: 'Cherry Blossom',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Branch curving across
      p('branch', 'M10,432 Q210,368 590,468 V502 Q210,402 10,468 Z'),
      // Big main blossom (5 plump petals)
      ...Array.from({ length: 5 }, (_, i) => {
        const ang = i * 72;
        const rad = ((ang - 90) * Math.PI) / 180;
        const px = +(270 + Math.cos(rad) * 86).toFixed(1);
        const py = +(260 + Math.sin(rad) * 86).toFixed(1);
        return e(`bp-${i}`, px, py, 50, 72, `rotate(${ang} ${px} ${py})`);
      }),
      c('core-main', 270, 260, 40),
      // Smaller companion blossom
      ...Array.from({ length: 5 }, (_, i) => {
        const ang = i * 72 + 18;
        const rad = ((ang - 90) * Math.PI) / 180;
        const px = +(454 + Math.cos(rad) * 44).toFixed(1);
        const py = +(348 + Math.sin(rad) * 44).toFixed(1);
        return e(`sb-${i}`, px, py, 26, 38, `rotate(${ang} ${px} ${py})`);
      }),
      c('core-sub', 454, 348, 22),
      p('star-1', starD(112, 128, 22, 9)),
      p('star-2', starD(492, 120, 20, 8)),
    ],
  },
];
