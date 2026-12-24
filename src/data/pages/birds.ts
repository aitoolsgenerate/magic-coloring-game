import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, p, poly, rc, starD } from './helpers';

export const BIRD_PAGES: ColoringPageDef[] = [
  {
    id: 'bird-parrot',
    categoryId: 'birds',
    title: 'Colorful Parrot',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Branch
      rc('branch', 40, 444, 520, 28, 14),
      p('leaf-1', 'M96,444 C78,392 126,372 146,424 Z'),
      p('leaf-2', 'M486,444 C512,386 456,372 440,424 Z'),
      // Long tail feathers
      p('tail-1', 'M246,448 L224,562 Q248,572 264,548 L280,448 Z'),
      p('tail-2', 'M278,448 L284,570 Q306,576 318,548 L314,448 Z'),
      // Head crest feathers
      p('crest-1', 'M292,134 Q264,74 300,66 Q312,96 314,132 Z'),
      p('crest-2', 'M316,136 Q332,78 360,92 Q346,118 334,142 Z'),
      // Body
      e('body', 298, 326, 90, 126),
      e('belly', 320, 342, 52, 90),
      // Layered wing
      p('wing-1', 'M234,264 C186,320 198,412 276,418 C298,370 290,296 234,264 Z'),
      p('wing-2', 'M222,334 C214,376 238,408 272,412 C276,380 264,348 222,334 Z'),
      // Head
      c('head', 308, 198, 72),
      // Curved parrot beak
      p('beak-top', 'M366,184 C434,180 456,228 424,262 C414,234 396,222 364,226 Z'),
      p('beak-bot', 'M366,226 Q400,248 410,224 Z'),
      // Feet on branch
      rc('foot-l', 268, 434, 24, 30, 8),
      rc('foot-r', 312, 434, 24, 30, 8),
      c('eye-ring', 332, 186, 22),
      c('eye-p', 336, 186, 11, true, '#1E293B'),
      c('eye-d', 332, 181, 4, true, '#FFFFFF'),
    ],
  },
  {
    id: 'bird-owl',
    categoryId: 'birds',
    title: 'Wise Little Owl',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('moon', 'M468,78 A44,44 0 1 0 502,150 A34,34 0 1 1 468,78 Z'),
      p('star-1', starD(112, 108, 22, 9)),
      p('star-2', starD(168, 166, 15, 6)),
      rc('branch', 40, 466, 520, 30, 15),
      // Ear tufts
      poly('tuft-l', 'M200,178 L184,96 L252,144 Z'),
      poly('tuft-r', 'M400,178 L416,96 L348,144 Z'),
      // Plump body
      e('body', 300, 326, 126, 146),
      // Wings
      p('wing-l', 'M186,282 C132,326 146,430 212,438 C222,386 218,324 186,282 Z'),
      p('wing-r', 'M414,282 C468,326 454,430 388,438 C378,386 382,324 414,282 Z'),
      // Belly & scalloped feathers
      e('belly', 300, 368, 78, 86),
      p('feathers', 'M252,356 Q272,374 292,356 Q312,374 332,356 M268,396 Q288,414 308,396 Q324,412 340,396', true),
      // Feet
      rc('foot-l', 250, 456, 32, 26, 10),
      rc('foot-r', 318, 456, 32, 26, 10),
      // Big owl eye discs
      c('disc-l', 246, 228, 52),
      c('disc-r', 354, 228, 52),
      c('eye-l', 246, 228, 22, true, '#1E293B'),
      c('eye-r', 354, 228, 22, true, '#1E293B'),
      c('dot-l', 238, 220, 7, true, '#FFFFFF'),
      c('dot-r', 346, 220, 7, true, '#FFFFFF'),
      poly('beak', 'M284,256 L316,256 L300,294 Z'),
    ],
  },
  {
    id: 'bird-peacock',
    categoryId: 'birds',
    title: 'Royal Peacock',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,502 Q300,478 590,502 V590 H10 Z'),
      // Giant fan tail feathers
      e('f-1', 300, 210, 46, 150),
      e('f-2', 206, 232, 44, 144, 'rotate(-28 206 232)'),
      e('f-3', 394, 232, 44, 144, 'rotate(28 394 232)'),
      e('f-4', 138, 294, 42, 134, 'rotate(-56 138 294)'),
      e('f-5', 462, 294, 42, 134, 'rotate(56 462 294)'),
      // Eye spots on fan feathers
      c('fs-1', 300, 126, 22),
      c('fs-2', 176, 166, 22),
      c('fs-3', 424, 166, 22),
      c('fs-4', 102, 260, 22),
      c('fs-5', 498, 260, 22),
      // Crown
      p('cr-1', 'M286,214 L274,174 M300,210 L300,166 M314,214 L326,174', true),
      c('cr-d1', 274, 174, 8),
      c('cr-d2', 300, 166, 8),
      c('cr-d3', 326, 174, 8),
      // Peacock body & neck
      e('body', 300, 414, 72, 84),
      rc('neck', 278, 274, 44, 108, 22),
      c('head', 300, 250, 42),
      poly('beak', 'M286,264 L314,264 L300,292 Z'),
      e('wing-l', 250, 404, 26, 56, 'rotate(16 250 404)'),
      e('wing-r', 350, 404, 26, 56, 'rotate(-16 350 404)'),
      ...cuteEyes('pc', 284, 316, 242, 7),
    ],
  },
  {
    id: 'bird-duck',
    categoryId: 'birds',
    title: 'Happy Pond Duck',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 92, 42),
      p('cloud', cloudD(120, 100, 0.82)),
      // Water ripples
      p('water', 'M10,432 Q120,398 230,432 Q340,466 450,432 Q525,408 590,432 V590 H10 Z'),
      // Duck body floating
      p('body', 'M126,336 C126,422 198,468 308,468 C418,468 462,402 452,326 C418,342 368,332 326,306 C276,274 196,292 162,272 C142,292 126,310 126,336 Z'),
      // Wing
      p('wing', 'M208,350 C208,408 268,428 342,406 C330,362 276,342 208,350 Z'),
      // Head
      c('head', 356, 224, 72),
      // Little tuft
      p('tuft', 'M338,154 Q346,118 368,142 Q382,126 376,158 Z'),
      // Bill
      e('bill', 442, 238, 42, 20),
      ...cheeks('dk', 348, 396, 246, 12),
      c('eye', 376, 210, 11, true, '#1E293B'),
      c('eye-d', 372, 206, 4, true, '#FFFFFF'),
      p('smile', 'M418,242 Q442,250 470,238', true),
    ],
  },
  {
    id: 'bird-penguin',
    categoryId: 'birds',
    title: 'Waddle Penguin',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ice', 'M10,484 Q300,456 590,484 V590 H10 Z'),
      p('star-1', starD(112, 106, 20, 8)),
      p('star-2', starD(492, 124, 22, 9)),
      // Flippers
      e('flip-l', 162, 344, 34, 88, 'rotate(24 162 344)'),
      e('flip-r', 438, 344, 34, 88, 'rotate(-24 438 344)'),
      // Feet
      e('foot-l', 240, 496, 46, 24),
      e('foot-r', 360, 496, 46, 24),
      // Round penguin body
      e('body', 300, 316, 134, 180),
      // White belly & face heart mask
      p('belly', 'M300,204 C252,180 202,216 218,268 C210,336 226,448 300,458 C374,448 390,336 382,268 C398,216 348,180 300,204 Z'),
      // Cozy scarf
      rc('scarf', 194, 276, 212, 30, 14),
      rc('scarf-tail', 348, 294, 38, 86, 10),
      ...cheeks('pg', 236, 364, 244, 14),
      ...cuteEyes('pg', 258, 342, 218, 12),
      poly('beak', 'M278,238 L322,238 L300,274 Z'),
    ],
  },
  {
    id: 'bird-flamingo',
    categoryId: 'birds',
    title: 'Pretty Flamingo',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 96, 42),
      p('water', 'M10,486 Q150,458 300,486 Q450,514 590,486 V590 H10 Z'),
      // Long legs
      rc('leg-l', 284, 384, 16, 128, 8),
      p('leg-r', 'M324,384 L366,434 L318,476 L306,464 L344,434 L310,394 Z'),
      // S-shaped graceful neck
      p('neck', 'M252,326 C188,262 204,132 308,128 C320,148 304,166 286,166 C236,168 238,248 286,298 Z'),
      // Head
      c('head', 316, 146, 38),
      // Curved beak
      p('beak', 'M348,136 C392,136 408,162 400,190 C384,182 368,166 346,168 Z'),
      // Body & wing
      e('body', 300, 342, 114, 72),
      p('wing', 'M248,324 C290,296 368,308 398,356 C348,386 270,380 248,324 Z'),
      // Tail feathers
      p('tail', 'M190,342 L134,378 L186,386 Z'),
      c('eye', 324, 138, 7, true, '#1E293B'),
      c('eye-d', 322, 135, 2.5, true, '#FFFFFF'),
    ],
  },
  {
    id: 'bird-robin',
    categoryId: 'birds',
    title: 'Sweet Songbird',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('cloud-l', cloudD(120, 108, 0.82)),
      p('cloud-r', cloudD(482, 118, 0.72)),
      // Musical notes
      p('note-1', 'M424,196 V134 L468,120 V182', true),
      c('note-h1', 412, 198, 12),
      c('note-h2', 456, 184, 12),
      // Branch
      rc('branch', 40, 444, 520, 26, 13),
      // Tail
      poly('tail', 'M194,352 L92,312 L116,368 L186,384 Z'),
      // Plump body
      e('body', 292, 336, 122, 102),
      // Chest patch
      p('chest', 'M292,248 C362,242 414,284 410,350 C376,396 294,406 254,354 C248,308 262,262 292,248 Z'),
      // Cute wing
      p('wing', 'M194,316 C226,282 298,298 308,354 C264,380 202,368 194,316 Z'),
      // Legs
      rc('leg-l', 268, 424, 14, 34, 6),
      rc('leg-r', 318, 424, 14, 34, 6),
      // Beak
      poly('beak', 'M404,264 L458,284 L404,306 Z'),
      c('eye', 362, 268, 12, true, '#1E293B'),
      c('eye-d', 358, 264, 4, true, '#FFFFFF'),
    ],
  },
  {
    id: 'bird-swan',
    categoryId: 'birds',
    title: 'Graceful Swan',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 96, 40),
      p('star', starD(112, 114, 22, 9)),
      p('pond', 'M10,432 Q160,402 310,432 Q460,462 590,432 V590 H10 Z'),
      // Swan curved neck
      p('neck', 'M324,332 C356,280 398,214 374,158 C362,130 326,126 308,148 C294,166 306,184 326,174 C350,180 330,242 284,306 Z'),
      // Crown on swan head
      poly('crown', 'M316,136 L326,104 L344,126 L360,100 L372,138 Z'),
      // Beak
      poly('beak', 'M374,152 L420,168 L374,180 Z'),
      // Body & ruffled fluffy wings
      p('body', 'M132,374 C132,438 206,466 312,466 C418,466 472,414 456,348 C416,356 376,338 344,316 C284,274 176,282 132,374 Z'),
      p('wing-1', 'M174,344 C194,284 268,284 320,336 C282,386 196,396 174,344 Z'),
      p('wing-2', 'M198,354 C216,318 266,318 298,352 C266,378 216,384 198,354 Z'),
      c('eye', 350, 154, 7, true, '#1E293B'),
      c('eye-d', 348, 151, 2.5, true, '#FFFFFF'),
    ],
  },
];
