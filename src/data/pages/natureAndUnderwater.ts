import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, heartD, p, poly, rc, starD } from './helpers';

export const NATURE_AND_UNDERWATER_PAGES: ColoringPageDef[] = [
  // ============ NATURE (5) ============
  {
    id: 'nature-flowers',
    categoryId: 'nature',
    title: 'Happy Flowers',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,470 Q300,432 590,470 V590 H10 Z'),
      c('sun', 492, 92, 44),
      // Stems
      rc('stem-c', 291, 270, 18, 220, 9),
      rc('stem-l', 142, 340, 16, 155, 8),
      rc('stem-r', 442, 340, 16, 155, 8),
      // Leaves
      p('leaf-cl', 'M291,420 C226,418 198,376 232,350 C268,354 286,386 291,420 Z'),
      p('leaf-cr', 'M309,400 C374,398 402,356 368,330 C332,334 314,366 309,400 Z'),
      p('leaf-l', 'M142,438 C98,438 80,404 106,388 C132,392 140,414 142,438 Z'),
      p('leaf-r', 'M458,438 C502,438 520,404 494,388 C468,392 460,414 458,438 Z'),
      // Big center flower petals (6)
      e('p-c-1', 300, 148, 36, 56),
      e('p-c-2', 300, 292, 36, 56),
      e('p-c-3', 238, 184, 36, 56, 'rotate(-60 238 184)'),
      e('p-c-4', 362, 184, 36, 56, 'rotate(60 362 184)'),
      e('p-c-5', 238, 256, 36, 56, 'rotate(60 238 256)'),
      e('p-c-6', 362, 256, 36, 56, 'rotate(-60 362 256)'),
      c('center-c', 300, 220, 48),
      ...cuteEyes('flc', 284, 316, 212, 7),
      p('smile-c', 'M284,230 Q300,246 316,230', true),
      // Left tulip
      p('tulip-l', 'M100,290 C92,356 122,374 150,374 C178,374 208,356 200,290 L175,314 L150,268 L125,314 Z'),
      // Right daisy
      c('dr-1', 450, 272, 24),
      c('dr-2', 494, 312, 24),
      c('dr-3', 450, 352, 24),
      c('dr-4', 406, 312, 24),
      c('dr-c', 450, 312, 26),
    ],
  },
  {
    id: 'nature-trees',
    categoryId: 'nature',
    title: 'Sunny Apple Tree',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('grass', 'M10,475 Q300,430 590,475 V590 H10 Z'),
      p('cloud-l', cloudD(120, 102, 0.8)),
      c('sun', 490, 96, 42),
      // Trunk
      p('trunk', 'M248,515 Q264,415 258,320 H342 Q336,415 352,515 Z'),
      // Cute hollow
      e('hollow', 300, 426, 24, 32),
      // Fluffy canopy
      p(
        'canopy',
        'M184,334 C112,334 94,242 156,210 C150,142 222,108 268,136 C300,82 378,94 398,144 C462,140 500,210 462,258 C504,296 472,356 410,348 C374,368 236,368 184,334 Z'
      ),
      // Apples
      c('apple-1', 216, 200, 22),
      c('apple-2', 318, 166, 22),
      c('apple-3', 392, 222, 22),
      c('apple-4', 274, 272, 22),
      c('apple-5', 362, 294, 22),
      c('apple-6', 180, 280, 22),
      // Fallen apple & mushroom
      c('apple-fall', 150, 502, 20),
      rc('mush-stem', 452, 488, 28, 36, 8),
      p('mush-cap', 'M424,492 A42,36 0 0 1 508,492 Z'),
      c('mush-dot-1', 452, 470, 7),
      c('mush-dot-2', 482, 476, 6),
    ],
  },
  {
    id: 'nature-rainbow',
    categoryId: 'nature',
    title: 'Sky Rainbow',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('meadow', 'M10,445 Q300,400 590,445 V590 H10 Z'),
      c('sun', 300, 118, 42),
      p('star-l', starD(105, 110, 22, 9)),
      p('star-r', starD(495, 110, 22, 9)),
      // 6 rainbow bands (closed arched bands)
      p('rb-1', 'M72,415 A228,228 0 0 1 528,415 H492 A192,192 0 0 0 108,415 Z'),
      p('rb-2', 'M108,415 A192,192 0 0 1 492,415 H456 A156,156 0 0 0 144,415 Z'),
      p('rb-3', 'M144,415 A156,156 0 0 1 456,415 H420 A120,120 0 0 0 180,415 Z'),
      p('rb-4', 'M180,415 A120,120 0 0 1 420,415 H384 A84,84 0 0 0 216,415 Z'),
      p('rb-5', 'M216,415 A84,84 0 0 1 384,415 H348 A48,48 0 0 0 252,415 Z'),
      // Clouds at base
      p('cloud-l', cloudD(112, 422, 1.1)),
      p('cloud-r', cloudD(488, 422, 1.1)),
      // Hearts on clouds
      p('heart-l', heartD(112, 412, 18)),
      p('heart-r', heartD(488, 412, 18)),
      // Little flowers on meadow
      c('fl-1', 210, 520, 20),
      c('fl-2', 300, 505, 22),
      c('fl-3', 390, 520, 20),
    ],
  },
  {
    id: 'nature-sun',
    categoryId: 'nature',
    title: 'Smiling Sun',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('cloud-l', cloudD(116, 468, 1.05)),
      p('cloud-r', cloudD(484, 468, 1.05)),
      // 8 chunky rays
      poly('ray-1', 'M268,142 L300,52 L332,142 Z'),
      poly('ray-2', 'M268,458 L300,548 L332,458 Z'),
      poly('ray-3', 'M142,268 L52,300 L142,332 Z'),
      poly('ray-4', 'M458,268 L548,300 L458,332 Z'),
      poly('ray-5', 'M162,216 L118,118 L216,162 Z'),
      poly('ray-6', 'M384,162 L482,118 L438,216 Z'),
      poly('ray-7', 'M162,384 L118,482 L216,438 Z'),
      poly('ray-8', 'M384,438 L482,482 L438,384 Z'),
      // Sun circle
      c('sun-face', 300, 300, 146),
      ...cheeks('sun', 218, 382, 330, 22),
      ...cuteEyes('sun', 246, 354, 276, 16),
      p('smile', 'M248,342 Q300,398 352,342', true),
    ],
  },
  {
    id: 'nature-garden',
    categoryId: 'nature',
    title: 'Dreamy Garden',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 100, 96, 44),
      p('cloud', cloudD(445, 96, 0.9)),
      p('lawn', 'M10,360 Q300,320 590,360 V590 H10 Z'),
      // Cute garden house
      rc('house-body', 214, 272, 172, 146, 8),
      poly('house-roof', 'M186,280 L300,180 L414,280 Z'),
      p('door', 'M274,418 V352 A26,26 0 0 1 326,352 V418 Z'),
      c('win-l', 244, 332, 18),
      c('win-r', 356, 332, 18),
      // Fence posts
      rc('fence-l1', 42, 352, 28, 76, 6),
      rc('fence-l2', 84, 352, 28, 76, 6),
      rc('fence-l3', 126, 352, 28, 76, 6),
      rc('fence-r1', 446, 352, 28, 76, 6),
      rc('fence-r2', 488, 352, 28, 76, 6),
      rc('fence-r3', 530, 352, 28, 76, 6),
      // Garden path
      p('path', 'M272,418 L216,590 H384 L328,418 Z'),
      // Foreground bushes & flowers
      e('bush-l', 110, 496, 74, 46),
      e('bush-r', 490, 496, 74, 46),
      c('flower-1', 82, 488, 18),
      c('flower-2', 132, 478, 20),
      c('flower-3', 468, 478, 20),
      c('flower-4', 518, 488, 18),
    ],
  },

  // ============ UNDERWATER (4) ============
  {
    id: 'underwater-fish',
    categoryId: 'underwater',
    title: 'Bubbly Fish',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('sand', 'M10,492 Q300,455 590,492 V590 H10 Z'),
      // Seaweed
      p('weed-l', 'M78,522 C52,470 108,425 76,368 C94,358 128,418 106,468 C96,496 112,516 98,526 Z'),
      p('weed-r', 'M512,522 C538,470 482,425 514,368 C496,358 462,418 484,468 C494,496 478,516 492,526 Z'),
      // Bubbles
      c('b-1', 476, 198, 20),
      c('b-2', 510, 146, 14),
      c('b-3', 464, 118, 24),
      // Tail fin
      p('tail', 'M186,300 L82,202 Q108,300 82,398 Z'),
      // Top & bottom fins
      p('fin-top', 'M242,216 Q296,120 364,218 Z'),
      p('fin-bot', 'M262,386 Q296,456 346,386 Z'),
      // Fish body
      e('body', 310, 300, 142, 98),
      // Stripes
      p('stripe-1', 'M248,214 Q224,300 248,386 H284 Q260,300 284,214 Z'),
      p('stripe-2', 'M324,204 Q300,300 324,396 H358 Q334,300 358,204 Z'),
      // Side fin
      p('fin-side', 'M302,312 C254,328 250,368 298,358 Z'),
      // Eye & smile
      c('eye-ring', 392, 282, 22),
      c('pupil', 398, 282, 11, true, '#1E293B'),
      c('eye-dot', 394, 277, 4, true, '#FFFFFF'),
      p('smile', 'M416,322 Q434,332 446,314', true),
    ],
  },
  {
    id: 'underwater-dolphin',
    categoryId: 'underwater',
    title: 'Jumping Dolphin',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 498, 92, 42),
      p('wave-back', 'M10,432 Q110,390 210,432 Q310,474 410,432 Q500,394 590,432 V590 H10 Z'),
      p('wave-front', 'M10,492 Q120,456 230,492 Q340,528 450,492 Q525,468 590,492 V590 H10 Z'),
      c('drop-1', 160, 180, 12),
      c('drop-2', 428, 162, 15),
      // Dorsal fin
      p('dorsal', 'M284,186 Q326,120 352,198 Z'),
      // Flipper
      p('flipper', 'M316,296 C322,358 286,386 258,366 C268,332 282,308 298,292 Z'),
      // Tail flukes
      p('tail-fluke', 'M116,374 C64,344 52,388 86,402 C62,438 110,446 132,396 Z'),
      // Dolphin curved body
      p(
        'body',
        'M114,376 C142,272 224,186 336,192 C418,196 468,244 484,288 L528,312 C518,336 474,332 456,318 C394,300 282,294 188,354 C162,370 138,386 114,376 Z'
      ),
      // Soft belly patch
      p(
        'belly',
        'M184,352 C276,292 384,296 446,316 C428,266 364,242 292,262 C232,278 192,318 184,352 Z'
      ),
      c('eye', 416, 250, 10, true, '#1E293B'),
      c('eye-dot', 413, 246, 3.5, true, '#FFFFFF'),
      p('smile', 'M456,306 Q482,312 508,302', true),
    ],
  },
  {
    id: 'underwater-octopus',
    categoryId: 'underwater',
    title: 'Friendly Octopus',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('sand', 'M10,492 Q300,455 590,492 V590 H10 Z'),
      c('b-1', 120, 130, 18),
      c('b-2', 475, 118, 22),
      c('b-3', 506, 178, 12),
      // Tentacles (6 clearly separated curling arms)
      p('arm-1', 'M208,334 C124,338 78,412 118,468 C142,494 176,466 156,438 C142,418 168,382 224,374 Z'),
      p('arm-2', 'M242,356 C188,398 168,486 218,518 C246,530 264,492 238,476 C220,464 238,412 272,380 Z'),
      p('arm-3', 'M392,334 C476,338 522,412 482,468 C458,494 424,466 444,438 C458,418 432,382 376,374 Z'),
      p('arm-4', 'M358,356 C412,398 432,486 382,518 C354,530 336,492 362,476 C380,464 362,412 328,380 Z'),
      p('arm-5', 'M278,368 C258,426 266,512 300,524 C334,512 342,426 322,368 Z'),
      // Head
      p('head', 'M186,258 C186,158 242,102 300,102 C358,102 414,158 414,258 C414,332 364,376 300,376 C236,376 186,332 186,258 Z'),
      // Head spots
      c('spot-1', 240, 174, 20),
      c('spot-2', 358, 166, 16),
      c('spot-3', 310, 134, 14),
      // Big cute eyes
      c('eye-l-bg', 252, 266, 26),
      c('eye-r-bg', 348, 266, 26),
      c('eye-l-p', 252, 266, 14, true, '#1E293B'),
      c('eye-r-p', 348, 266, 14, true, '#1E293B'),
      c('eye-l-d', 246, 260, 5, true, '#FFFFFF'),
      c('eye-r-d', 342, 260, 5, true, '#FFFFFF'),
      ...cheeks('oct', 216, 384, 302, 14),
      p('smile', 'M276,308 Q300,334 324,308', true),
    ],
  },
  {
    id: 'underwater-mermaid',
    categoryId: 'underwater',
    title: 'Sweet Mermaid',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('rock', 'M10,502 Q180,452 360,486 Q490,460 590,502 V590 H10 Z'),
      c('b-1', 110, 150, 18),
      c('b-2', 485, 135, 22),
      // Starfish
      p('starfish', starD(492, 488, 32, 14)),
      // Flowing hair back
      p('hair-back', 'M216,188 C164,230 162,332 222,356 H378 C438,332 436,230 384,188 Z'),
      // Mermaid tail
      p('tail-body', 'M252,356 H348 C356,422 322,478 232,506 C206,492 226,436 252,356 Z'),
      // Tail fin
      p('tail-fin', 'M228,496 C158,474 114,506 142,546 C176,554 218,530 232,506 C248,538 294,562 324,540 C338,504 286,478 228,496 Z'),
      // Torso
      p('torso', 'M264,268 H336 L348,358 H252 Z'),
      // Seashell top
      e('shell-l', 278, 294, 24, 18),
      e('shell-r', 322, 294, 24, 18),
      // Arms
      p('arm-l', 'M264,274 L196,322 L210,342 L268,302 Z'),
      p('arm-r', 'M336,274 L404,322 L390,342 L332,302 Z'),
      // Head
      c('head', 300, 198, 62),
      p('hair-top', 'M238,194 C236,128 364,128 362,194 Q328,166 300,180 Q272,166 238,194 Z'),
      p('hair-flower', starD(348, 150, 20, 9)),
      ...cheeks('mer', 264, 336, 218, 10),
      ...cuteEyes('mer', 276, 324, 202, 8),
      p('smile', 'M286,228 Q300,242 314,228', true),
    ],
  },
];
