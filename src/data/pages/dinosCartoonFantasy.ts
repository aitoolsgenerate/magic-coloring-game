import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, heartD, p, poly, rc, starD } from './helpers';

export const DINOS_CARTOON_FANTASY_PAGES: ColoringPageDef[] = [
  // ============ DINOSAURS (3) ============
  {
    id: 'dino-trex',
    categoryId: 'dinosaurs',
    title: 'Friendly T-Rex',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,486 Q300,455 590,486 V590 H10 Z'),
      c('sun', 100, 95, 42),
      // Volcano far back
      poly('volcano', 'M420,478 L475,332 H515 L570,478 Z'),
      p('lava', 'M475,332 L495,368 L515,332 Z'),
      // Back spikes
      poly('spike-1', 'M218,244 L190,224 L216,204 Z'),
      poly('spike-2', 'M202,300 L170,290 L194,264 Z'),
      poly('spike-3', 'M190,362 L156,362 L182,332 Z'),
      // Tail + Body + Head
      p(
        'body',
        'M92,436 C112,380 158,360 198,358 L210,238 C210,152 288,118 386,128 C446,134 468,176 456,222 C446,260 398,274 342,270 L328,336 C352,368 358,430 330,476 H198 C154,476 112,462 92,436 Z'
      ),
      // Belly patch
      p('belly', 'M278,308 C326,336 334,404 316,466 H244 C264,412 268,348 278,308 Z'),
      // Little arms
      p('arm', 'M324,332 L366,348 L360,366 L318,352 Z'),
      // Chunky legs
      rc('leg-l', 206, 444, 58, 72, 16),
      rc('leg-r', 278, 444, 58, 72, 16),
      // Spots
      c('spot-1', 248, 224, 16),
      c('spot-2', 236, 276, 12),
      c('eye', 356, 178, 12, true, '#1E293B'),
      c('eye-dot', 352, 174, 4, true, '#FFFFFF'),
      p('smile', 'M378,236 Q418,242 448,218', true),
    ],
  },
  {
    id: 'dino-baby',
    categoryId: 'dinosaurs',
    title: 'Baby Dino Egg',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('grass', 'M10,472 Q300,432 590,472 V590 H10 Z'),
      p('cloud-l', cloudD(120, 96, 0.8)),
      p('cloud-r', cloudD(480, 108, 0.72)),
      // Head spikes
      poly('sp-1', 'M262,126 L278,86 L296,122 Z'),
      poly('sp-2', 'M304,122 L322,86 L338,126 Z'),
      // Baby dino peeking out
      p('neck', 'M234,352 C226,260 226,184 246,154 C264,124 336,124 354,154 C374,184 374,260 366,352 Z'),
      // Cute arms
      p('arm-l', 'M236,296 C206,296 196,320 218,334 L238,322 Z'),
      p('arm-r', 'M364,296 C394,296 404,320 382,334 L362,322 Z'),
      ...cheeks('bd', 252, 348, 224, 13),
      ...cuteEyes('bd', 268, 332, 198, 11),
      p('smile', 'M280,234 Q300,254 320,234', true),
      // Eggshell bottom
      p('egg-bot', 'M172,340 L212,306 L252,344 L300,300 L348,344 L388,306 L428,340 C432,456 382,526 300,526 C218,526 168,456 172,340 Z'),
      // Egg spots
      c('es-1', 238, 412, 24),
      c('es-2', 356, 398, 20),
      c('es-3', 310, 474, 22),
      // Egg top cap tilted
      p('egg-top', 'M198,142 Q212,62 290,74 L274,116 L248,96 L232,126 Z'),
    ],
  },
  {
    id: 'dino-flying',
    categoryId: 'dinosaurs',
    title: 'Flying Dino',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      c('sun', 494, 96, 44),
      p('cloud-1', cloudD(126, 128, 0.85)),
      p('cloud-2', cloudD(460, 470, 0.9)),
      p('cloud-3', cloudD(150, 460, 0.78)),
      // Wings
      p('wing-l', 'M272,272 L66,184 Q88,266 132,332 Q196,298 258,318 Z'),
      p('wing-r', 'M328,272 L534,184 Q512,266 468,332 Q404,298 342,318 Z'),
      // Body
      e('body', 300, 322, 52, 74),
      e('belly', 300, 330, 30, 48),
      // Head crest
      poly('crest', 'M276,204 L218,128 L314,196 Z'),
      // Head
      e('head', 300, 226, 54, 44),
      // Beak
      poly('beak', 'M338,214 L452,250 L332,256 Z'),
      // Feet
      p('foot-l', 'M274,390 L256,434 L288,426 Z'),
      p('foot-r', 'M326,390 L344,434 L312,426 Z'),
      ...cuteEyes('pt', 284, 320, 218, 8),
      p('smile', 'M348,236 Q380,248 416,244', true),
    ],
  },

  // ============ CARTOON (3) ============
  {
    id: 'cartoon-monster',
    categoryId: 'cartoon',
    title: 'Cute Monster',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('floor', 'M10,492 Q300,465 590,492 V590 H10 Z'),
      p('star-1', starD(104, 118, 22, 9)),
      p('star-2', starD(496, 128, 24, 10)),
      // Horns
      p('horn-l', 'M222,164 Q198,92 252,118 L256,158 Z'),
      p('horn-r', 'M378,164 Q402,92 348,118 L344,158 Z'),
      // Arms
      p('arm-l', 'M182,310 C112,294 96,368 148,382 C172,388 188,364 190,342 Z'),
      p('arm-r', 'M418,310 C488,294 504,368 452,382 C428,388 412,364 410,342 Z'),
      // Legs
      rc('leg-l', 222, 434, 56, 78, 22),
      rc('leg-r', 322, 434, 56, 78, 22),
      // Fluffy body
      p('body', 'M174,316 C174,192 222,138 300,138 C378,138 426,192 426,316 C426,412 378,464 300,464 C222,464 174,412 174,316 Z'),
      // Belly patch
      e('belly', 300, 384, 72, 54),
      // Silly spots
      c('spot-1', 216, 290, 18),
      c('spot-2', 392, 260, 15),
      // Big goofy eye
      c('eye-outer', 300, 232, 48),
      c('eye-iris', 300, 232, 28),
      c('eye-pupil', 300, 232, 16, true, '#1E293B'),
      c('eye-shine', 290, 222, 6, true, '#FFFFFF'),
      // Big happy mouth & tooth
      p('mouth', 'M242,300 Q300,348 358,300 Q300,312 242,300 Z'),
      poly('tooth-l', 'M264,304 L276,326 L288,306 Z'),
      poly('tooth-r', 'M312,306 L324,326 L336,304 Z'),
    ],
  },
  {
    id: 'cartoon-teddy',
    categoryId: 'cartoon',
    title: 'Cuddle Teddy',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('floor', 'M10,480 Q300,450 590,480 V590 H10 Z'),
      p('heart-l', heartD(118, 178, 28)),
      p('heart-r', heartD(482, 168, 24)),
      // Ears
      c('ear-l', 208, 146, 40),
      c('ear-in-l', 208, 146, 22),
      c('ear-r', 392, 146, 40),
      c('ear-in-r', 392, 146, 22),
      // Arms
      e('arm-l', 184, 366, 38, 66, 'rotate(28 184 366)'),
      e('arm-r', 416, 366, 38, 66, 'rotate(-28 416 366)'),
      // Body & tummy
      e('body', 300, 396, 102, 106),
      e('tummy', 300, 404, 60, 68),
      p('tummy-heart', heartD(300, 400, 26)),
      // Feet
      c('foot-l', 228, 496, 44),
      c('pad-l', 228, 500, 22),
      c('foot-r', 372, 496, 44),
      c('pad-r', 372, 500, 22),
      // Bow tie
      poly('bow-l', 'M300,310 L256,292 L256,328 Z'),
      poly('bow-r', 'M300,310 L344,292 L344,328 Z'),
      c('bow-c', 300, 310, 12),
      // Head
      e('head', 300, 218, 102, 88),
      e('muzzle', 300, 248, 44, 32),
      ...cheeks('ted', 234, 366, 240, 14),
      ...cuteEyes('ted', 258, 342, 206, 11),
      e('nose', 300, 236, 15, 11, undefined, true, '#1E293B'),
      p('smile', 'M300,247 V258 M300,258 Q284,270 274,258 M300,258 Q316,270 326,258', true),
    ],
  },
  {
    id: 'cartoon-funny',
    categoryId: 'cartoon',
    title: 'Party Robot Pal',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('floor', 'M10,498 H590 V590 H10 Z'),
      p('star-1', starD(108, 134, 24, 10)),
      p('star-2', starD(492, 144, 22, 9)),
      // Antenna
      p('ant-stem', 'M300,136 V88', true),
      c('ant-ball', 300, 74, 20),
      // Ears
      rc('ear-l', 176, 186, 28, 56, 10),
      rc('ear-r', 396, 186, 28, 56, 10),
      // Arms
      rc('arm-l', 130, 304, 70, 36, 16),
      rc('arm-r', 400, 304, 70, 36, 16),
      c('hand-l', 120, 322, 26),
      c('hand-r', 480, 322, 26),
      // Legs & boots
      rc('leg-l', 238, 434, 42, 68, 10),
      rc('leg-r', 320, 434, 42, 68, 10),
      rc('boot-l', 218, 488, 72, 30, 14),
      rc('boot-r', 310, 488, 72, 30, 14),
      // Body
      rc('body', 200, 282, 200, 160, 24),
      rc('panel', 232, 312, 136, 86, 14),
      c('btn-1', 262, 354, 16),
      c('btn-2', 300, 354, 16),
      c('btn-3', 338, 354, 16),
      // Neck
      rc('neck', 274, 256, 52, 28, 6),
      // Head
      rc('head', 204, 136, 192, 128, 28),
      ...cuteEyes('rb', 256, 344, 188, 14),
      rc('mouth', 260, 224, 80, 22, 10),
    ],
  },

  // ============ FANTASY (4) ============
  {
    id: 'fantasy-unicorn',
    categoryId: 'fantasy',
    title: 'Rainbow Unicorn',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('cloud-floor', cloudD(300, 520, 2.2)),
      p('star-1', starD(112, 124, 24, 10)),
      p('star-2', starD(492, 108, 26, 11)),
      p('heart-1', heartD(128, 260, 20)),
      // Flowing tail (3 stripes)
      p('tail-1', 'M198,376 C126,356 84,412 108,456 C140,468 178,430 206,404 Z'),
      p('tail-2', 'M196,404 C132,418 118,468 156,488 C184,484 204,448 216,420 Z'),
      // Wings
      p('wing', 'M248,342 C186,262 128,266 154,322 C178,360 228,368 264,368 Z'),
      // Body & legs
      e('body', 292, 398, 92, 64),
      rc('leg-1', 214, 428, 34, 82, 14),
      rc('leg-2', 260, 434, 34, 78, 14),
      rc('leg-3', 310, 434, 34, 78, 14),
      rc('leg-4', 352, 428, 34, 82, 14),
      // Hooves
      rc('hoof-1', 214, 488, 34, 22, 6),
      rc('hoof-2', 260, 490, 34, 22, 6),
      rc('hoof-3', 310, 490, 34, 22, 6),
      rc('hoof-4', 352, 488, 34, 22, 6),
      // Mane waves
      p('mane-1', 'M324,186 C268,186 244,236 276,264 C298,256 322,242 332,216 Z'),
      p('mane-2', 'M316,240 C266,248 242,294 278,324 C306,314 328,296 334,264 Z'),
      p('mane-3', 'M314,296 C268,308 258,348 294,372 C320,358 338,334 338,304 Z'),
      // Neck & head
      p('neck', 'M312,356 L326,238 H382 L374,368 Z'),
      p('head', 'M322,190 C328,144 402,138 438,184 L486,214 C492,238 466,262 436,256 L354,242 C326,236 318,214 322,190 Z'),
      // Ear & golden horn
      p('ear', 'M338,162 L328,110 L368,144 Z'),
      poly('horn', 'M390,148 L430,68 L416,162 Z'),
      c('eye', 396, 198, 10, true, '#1E293B'),
      c('eye-dot', 393, 194, 3.5, true, '#FFFFFF'),
      p('smile', 'M442,236 Q460,248 474,232', true),
    ],
  },
  {
    id: 'fantasy-dragon',
    categoryId: 'fantasy',
    title: 'Cute Baby Dragon',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,486 Q300,455 590,486 V590 H10 Z'),
      p('star-1', starD(108, 118, 22, 9)),
      p('star-2', starD(492, 112, 24, 10)),
      // Wings
      p('wing-l', 'M242,326 L112,216 Q106,304 166,356 L246,368 Z'),
      p('wing-r', 'M358,326 L488,216 Q494,304 434,356 L354,368 Z'),
      // Tail
      p('tail', 'M366,438 Q466,456 492,386 Q470,378 456,396 Q440,428 368,412 Z'),
      poly('tail-tip', 'M492,386 L508,348 L466,372 Z'),
      // Body & tummy
      e('body', 300, 396, 94, 96),
      e('belly', 300, 408, 54, 68),
      // Feet
      e('foot-l', 238, 488, 38, 24),
      e('foot-r', 362, 488, 38, 24),
      // Horns
      p('horn-l', 'M234,158 L208,92 L266,138 Z'),
      p('horn-r', 'M366,158 L392,92 L334,138 Z'),
      // Crest spikes
      poly('crest', 'M284,136 L300,88 L316,136 Z'),
      // Head
      e('head', 300, 226, 96, 86),
      e('snout', 300, 266, 52, 34),
      ...cheeks('dr', 232, 368, 250, 14),
      ...cuteEyes('dr', 258, 342, 210, 12),
      c('nostril-l', 284, 258, 4, true, '#1E293B'),
      c('nostril-r', 316, 258, 4, true, '#1E293B'),
      p('smile', 'M274,274 Q300,294 326,274', true),
    ],
  },
  {
    id: 'fantasy-castle',
    categoryId: 'fantasy',
    title: 'Magic Sky Castle',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('moon', 'M126,76 A48,48 0 1 0 162,158 A36,36 0 1 1 126,76 Z'),
      p('star-1', starD(468, 92, 24, 10)),
      p('star-2', starD(422, 142, 16, 7)),
      p('star-3', starD(142, 210, 18, 8)),
      p('star-4', starD(506, 210, 15, 6)),
      // Floating cloud base
      p('cloud-base', cloudD(300, 488, 2.35)),
      // Towers
      rc('tl', 142, 294, 70, 164, 6),
      rc('tr', 388, 294, 70, 164, 6),
      rc('tc', 212, 224, 176, 234, 8),
      // Floating side spire roofs
      poly('rl', 'M126,298 L177,178 L228,298 Z'),
      poly('rr', 'M372,298 L423,178 L474,298 Z'),
      poly('rc', 'M192,226 L300,82 L408,226 Z'),
      // Flags
      poly('fl-l', 'M177,178 L177,140 L216,154 L177,168 Z'),
      poly('fl-c', 'M300,82 L300,40 L346,56 L300,72 Z'),
      poly('fl-r', 'M423,178 L423,140 L462,154 L423,168 Z'),
      // Big arched magic door
      p('door', 'M256,458 V372 A44,44 0 0 1 344,372 V458 Z'),
      p('star-door', starD(300, 388, 22, 9)),
      // Windows
      c('win-top', 300, 276, 24),
      p('win-l', 'M162,366 V336 A15,15 0 0 1 192,336 V366 Z'),
      p('win-r', 'M408,366 V336 A15,15 0 0 1 438,336 V366 Z'),
    ],
  },
  {
    id: 'fantasy-stars',
    categoryId: 'fantasy',
    title: 'Dreamy Stars & Moon',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Shooting star trail
      p('trail-1', 'M120,420 Q280,350 420,160 L370,130 Q250,310 86,386 Z'),
      // Crescent moon
      p('moon', 'M258,120 A148,148 0 1 0 388,378 A112,112 0 1 1 258,120 Z'),
      // Cute moon face details
      p('moon-eye', 'M198,292 Q212,280 226,292', true),
      p('moon-smile', 'M222,326 Q244,344 266,326', true),
      // Big happy stars
      p('star-main', starD(416, 178, 86, 40)),
      ...cuteEyes('st', 394, 438, 174, 8),
      p('smile-st', 'M402,196 Q416,210 430,196', true),
      p('star-2', starD(468, 378, 46, 21)),
      p('star-3', starD(124, 148, 40, 18)),
      p('star-4', starD(364, 488, 38, 17)),
      p('star-5', starD(144, 476, 30, 14)),
      p('cloud', cloudD(300, 488, 1.05)),
    ],
  },
];
