import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, heartD, p, poly, rc, starD } from './helpers';

export const ANIMAL_PAGES: ColoringPageDef[] = [
  {
    id: 'animal-cat',
    categoryId: 'animals',
    title: 'Sweet Kitty',
    difficulty: 'Easy',
    shapes: [
      // Background hills & yarn
      p('sky-bg', 'M10,10 H590 V590 H10 Z'),
      p('floor', 'M10,445 Q300,415 590,445 V590 H10 Z'),
      p('cloud', cloudD(120, 100, 0.8)),
      p('star-1', starD(490, 95, 24, 10)),
      // Tail
      p('tail', 'M365,455 C445,455 470,380 435,345 C418,328 400,342 410,362 C432,395 405,425 360,425 Z'),
      // Yarn ball
      c('yarn', 485, 495, 42),
      p('yarn-lines', 'M454,475 Q485,495 516,475 M450,500 Q488,488 522,512 M465,459 Q495,495 472,534', true),
      // Body & Belly
      e('body', 285, 415, 95, 100),
      e('belly', 285, 428, 52, 65),
      // Paws
      e('paw-l', 238, 495, 30, 22),
      e('paw-r', 332, 495, 30, 22),
      // Collar & bell
      rc('collar', 222, 315, 126, 22, 11),
      c('bell', 285, 344, 16),
      // Outer ears
      p('ear-l', 'M185,205 L198,95 L268,155 Z'),
      p('ear-r', 'M385,205 L372,95 L302,155 Z'),
      // Inner ears
      p('ear-in-l', 'M203,185 L210,122 L252,158 Z'),
      p('ear-in-r', 'M367,185 L360,122 L318,158 Z'),
      // Head
      e('head', 285, 225, 118, 100),
      // Forehead stripes
      p('stripe-c', 'M285,127 L273,162 L297,162 Z'),
      p('stripe-l', 'M245,134 L240,164 L260,158 Z'),
      p('stripe-r', 'M325,134 L330,164 L310,158 Z'),
      ...cheeks('cat', 214, 356, 250, 15),
      ...cuteEyes('cat', 240, 330, 218, 12),
      p('nose', 'M275,244 Q285,238 295,244 L285,257 Z', true, '#1E293B'),
      p('mouth', 'M285,257 Q272,276 258,266 M285,257 Q298,276 312,266', true),
      p('whiskers', 'M198,236 L142,226 M196,248 L138,252 M198,260 L146,274 M372,236 L428,226 M374,248 L432,252 M372,260 L424,274', true),
    ],
  },
  {
    id: 'animal-dog',
    categoryId: 'animals',
    title: 'Happy Puppy',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('lawn', 'M10,455 Q300,425 590,455 V590 H10 Z'),
      c('sun', 95, 95, 44),
      // Tail
      p('tail', 'M382,420 Q458,365 446,320 Q426,315 415,348 Q398,382 364,398 Z'),
      // Dog bone toy
      p('bone', 'M455,500 C435,485 435,515 455,508 H525 C545,515 545,485 525,500 C542,482 518,468 515,488 H465 C462,468 438,482 455,500 Z'),
      // Body & spot
      e('body', 290, 422, 102, 92),
      e('belly', 290, 434, 58, 66),
      e('spot-body', 352, 408, 28, 34, 'rotate(18 352 408)'),
      // Paws
      e('paw-l', 238, 498, 34, 22),
      e('paw-r', 342, 498, 34, 22),
      // Collar & tag
      rc('collar', 222, 326, 136, 22, 11),
      c('tag', 290, 358, 17),
      // Floppy Ears
      e('ear-l', 165, 240, 42, 82, 'rotate(20 165 240)'),
      e('ear-r', 415, 240, 42, 82, 'rotate(-20 415 240)'),
      // Head
      c('head', 290, 225, 108),
      e('spot-eye', 240, 200, 36, 32, 'rotate(-15 240 200)'),
      // Snout
      e('muzzle', 290, 266, 48, 34),
      p('tongue', 'M278,286 Q290,322 302,286 Z'),
      ...cuteEyes('dog', 244, 336, 208, 12),
      e('nose', 290, 252, 18, 13, undefined, true, '#1E293B'),
      p('smile', 'M290,265 V278 M290,278 Q272,288 262,276 M290,278 Q308,288 318,276', true),
    ],
  },
  {
    id: 'animal-lion',
    categoryId: 'animals',
    title: 'Sunny Lion',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,468 Q300,435 590,468 V590 H10 Z'),
      c('sun', 505, 88, 42),
      p('grass-l', 'M55,480 L70,425 L88,472 L106,418 L120,480 Z'),
      p('grass-r', 'M475,480 L492,428 L510,472 L528,424 L544,480 Z'),
      // Tail & tuft
      p('tail', 'M375,445 Q450,452 465,375 Q452,368 442,380 Q432,428 370,420 Z'),
      p('tail-tuft', 'M454,378 Q442,340 468,325 Q490,350 472,378 Z'),
      // Body & legs
      e('body', 290, 425, 92, 90),
      e('belly', 290, 435, 52, 60),
      e('paw-l', 240, 498, 32, 22),
      e('paw-r', 340, 498, 32, 22),
      // Big fluffy mane petals (single closed scalloped path)
      p(
        'mane',
        'M290,78 C328,74 352,102 385,108 C416,114 422,148 444,174 C466,200 448,236 454,268 C460,302 428,322 414,352 C400,382 362,378 336,396 C308,414 272,414 244,396 C218,378 180,382 166,352 C152,322 120,302 126,268 C132,236 114,200 136,174 C158,148 164,114 195,108 C228,102 252,74 290,78 Z'
      ),
      // Ears peeking out
      c('ear-l', 214, 152, 28),
      c('ear-r', 366, 152, 28),
      // Face
      c('head', 290, 238, 96),
      e('muzzle', 290, 272, 46, 30),
      ...cheeks('lion', 222, 222 + 136, 260, 14),
      ...cuteEyes('lion', 250, 330, 222, 11),
      p('nose', 'M274,255 Q290,248 306,255 L290,272 Z', true, '#1E293B'),
      p('mouth', 'M290,272 Q274,292 260,280 M290,272 Q306,292 320,280', true),
    ],
  },
  {
    id: 'animal-elephant',
    categoryId: 'animals',
    title: 'Baby Elephant',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,475 Q300,450 590,475 V590 H10 Z'),
      p('cloud-1', cloudD(120, 90, 0.78)),
      p('cloud-2', cloudD(480, 110, 0.7)),
      // Heart floating from trunk
      p('heart', heartD(122, 268, 28)),
      // Big ears
      p('ear-l', 'M210,165 C105,120 75,245 118,322 C148,370 212,340 220,282 Z'),
      p('ear-in-l', 'M192,190 C130,165 112,248 138,296 C156,326 196,306 202,268 Z'),
      p('ear-r', 'M390,165 C495,120 525,245 482,322 C452,370 388,340 380,282 Z'),
      p('ear-in-r', 'M408,190 C470,165 488,248 462,296 C444,326 404,306 398,268 Z'),
      // Body & legs
      e('body', 300, 412, 112, 96),
      rc('leg-l', 214, 438, 60, 82, 18),
      rc('leg-r', 326, 438, 60, 82, 18),
      e('belly', 300, 430, 56, 54),
      // Toenails
      p('nail-l1', 'M222,512 A10,10 0 0 1 242,512 Z'),
      p('nail-l2', 'M246,512 A10,10 0 0 1 266,512 Z'),
      p('nail-r1', 'M334,512 A10,10 0 0 1 354,512 Z'),
      p('nail-r2', 'M358,512 A10,10 0 0 1 378,512 Z'),
      // Head
      c('head', 300, 232, 102),
      // Cute hair tuft
      p('tuft', 'M286,132 Q294,98 310,122 Q324,102 318,134 Z'),
      // Trunk
      p('trunk', 'M272,268 C264,342 208,358 176,336 C158,324 148,344 166,364 C210,410 318,390 326,272 Z'),
      p('trunk-lines', 'M264,310 Q284,318 302,310 M242,338 Q262,350 284,340', true),
      ...cheeks('ele', 238, 362, 260, 14),
      ...cuteEyes('ele', 256, 344, 224, 11),
    ],
  },
  {
    id: 'animal-rabbit',
    categoryId: 'animals',
    title: 'Garden Bunny',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('meadow', 'M10,440 Q300,405 590,440 V590 H10 Z'),
      // Carrot
      p('carrot-leaf', 'M468,452 Q450,402 478,412 Q495,382 505,418 Q532,400 515,452 Z'),
      p('carrot', 'M454,448 L522,448 Q514,522 488,546 Q460,522 454,448 Z'),
      // Fluffy tail
      c('tail', 385, 445, 34),
      // Ears
      e('ear-l', 232, 132, 34, 92, 'rotate(-14 232 132)'),
      e('ear-in-l', 232, 138, 17, 64, 'rotate(-14 232 138)'),
      e('ear-r', 348, 132, 34, 92, 'rotate(14 348 132)'),
      e('ear-in-r', 348, 138, 17, 64, 'rotate(14 348 138)'),
      // Body
      e('body', 290, 422, 92, 96),
      e('belly', 290, 434, 54, 68),
      e('foot-l', 230, 502, 38, 22),
      e('foot-r', 350, 502, 38, 22),
      // Bow tie
      poly('bow-l', 'M290,335 L248,318 L248,352 Z'),
      poly('bow-r', 'M290,335 L332,318 L332,352 Z'),
      c('bow-c', 290, 335, 11),
      // Head
      e('head', 290, 248, 102, 88),
      ...cheeks('bun', 222, 358, 268, 15),
      ...cuteEyes('bun', 248, 332, 236, 11),
      c('nose', 290, 258, 9, true, '#FF85B3'),
      p('teeth', 'M280,280 H290 V296 H280 Z M290,280 H300 V296 H290 Z', true, '#FFFFFF'),
      p('mouth', 'M290,267 V278 M290,278 Q274,290 264,278 M290,278 Q306,290 316,278', true),
    ],
  },
  {
    id: 'animal-butterfly',
    categoryId: 'animals',
    title: 'Magic Butterfly',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('flower-corner', 'M10,490 Q95,465 130,520 Q175,540 165,590 H10 Z'),
      p('star-1', starD(102, 108, 24, 10)),
      p('star-2', starD(498, 118, 22, 9)),
      p('star-3', starD(488, 492, 20, 8)),
      // Top wings
      p('wing-tl', 'M278,278 C185,120 48,132 68,248 C82,326 196,336 278,308 Z'),
      p('wing-tr', 'M322,278 C415,120 552,132 532,248 C518,326 404,336 322,308 Z'),
      // Bottom wings
      p('wing-bl', 'M278,312 C180,320 96,385 130,468 C162,538 262,482 282,370 Z'),
      p('wing-br', 'M322,312 C420,320 504,385 470,468 C438,538 338,482 318,370 Z'),
      // Wing decorations (left & right)
      c('spot-tl-1', 152, 210, 42),
      c('spot-tl-2', 118, 275, 22),
      c('spot-tl-3', 218, 252, 20),
      c('spot-tr-1', 448, 210, 42),
      c('spot-tr-2', 482, 275, 22),
      c('spot-tr-3', 382, 252, 20),
      c('spot-bl-1', 194, 418, 30),
      p('heart-bl', heartD(228, 362, 16)),
      c('spot-br-1', 406, 418, 30),
      p('heart-br', heartD(372, 362, 16)),
      // Antennae
      p('ant-l', 'M286,184 Q256,112 222,102', true),
      p('ant-r', 'M314,184 Q344,112 378,102', true),
      c('ant-tip-l', 222, 102, 12),
      c('ant-tip-r', 378, 102, 12),
      // Segmented body
      e('body-3', 300, 405, 22, 40),
      e('body-2', 300, 336, 26, 42),
      e('body-1', 300, 272, 28, 36),
      // Head
      c('head', 300, 210, 38),
      ...cuteEyes('bf', 286, 314, 204, 7),
      p('smile', 'M288,220 Q300,232 312,220', true),
    ],
  },
  {
    id: 'animal-panda',
    categoryId: 'animals',
    title: 'Cute Bamboo Panda',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,486 Q300,456 590,486 V590 H10 Z'),
      // Bamboo stalk on right
      rc('bam-1', 494, 340, 22, 160, 6),
      rc('bam-2', 494, 200, 22, 134, 6),
      p('bam-leaf-1', 'M494,262 C442,232 426,262 456,282 C476,286 488,274 494,262 Z'),
      p('bam-leaf-2', 'M516,312 C568,284 576,316 548,334 C530,336 520,324 516,312 Z'),
      // Round ears
      c('ear-l', 202, 150, 42),
      c('ear-r', 398, 150, 42),
      // Arms
      e('arm-l', 184, 376, 40, 72, 'rotate(24 184 376)'),
      e('arm-r', 416, 376, 40, 72, 'rotate(-24 416 376)'),
      // Plump body & belly
      e('body', 300, 404, 108, 104),
      e('belly', 300, 412, 66, 68),
      // Legs & paw pads
      c('foot-l', 226, 496, 46),
      c('pad-l', 226, 498, 22),
      c('foot-r', 374, 496, 46),
      c('pad-r', 374, 498, 22),
      // Head
      e('head', 300, 232, 114, 96),
      // Classic panda eye patches
      e('patch-l', 246, 224, 32, 26, 'rotate(-16 246 224)'),
      e('patch-r', 354, 224, 32, 26, 'rotate(16 354 224)'),
      ...cheeks('pa', 218, 382, 262, 14),
      ...cuteEyes('pa', 248, 352, 224, 11),
      e('nose', 300, 258, 16, 11, undefined, true, '#1E293B'),
      p('smile', 'M300,269 V280 M300,280 Q282,292 272,280 M300,280 Q318,292 328,280', true),
    ],
  },
  {
    id: 'animal-giraffe',
    categoryId: 'animals',
    title: 'Tall Sunny Giraffe',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,492 Q300,468 590,492 V590 H10 Z'),
      c('sun', 102, 96, 42),
      p('cloud', cloudD(468, 108, 0.8)),
      // Ossicones (horns)
      rc('horn-l', 274, 78, 14, 48, 6),
      rc('horn-r', 320, 78, 14, 48, 6),
      c('horn-tl', 281, 74, 14),
      c('horn-tr', 327, 74, 14),
      // Ears
      e('ear-l', 234, 146, 28, 16, 'rotate(-20 234 146)'),
      e('ear-r', 374, 146, 28, 16, 'rotate(20 374 146)'),
      // Tall neck
      p('neck', 'M268,214 H338 L354,398 H254 Z'),
      // Legs
      rc('leg-1', 216, 434, 30, 76, 10),
      rc('leg-2', 260, 440, 30, 74, 10),
      rc('leg-3', 310, 440, 30, 74, 10),
      rc('leg-4', 354, 434, 30, 76, 10),
      // Tail
      p('tail', 'M216,412 Q166,436 168,468', true),
      c('tail-tip', 168, 470, 13),
      // Body
      e('body', 300, 412, 96, 58),
      // Spots on neck & body
      c('sp-1', 292, 268, 14),
      c('sp-2', 322, 312, 16),
      c('sp-3', 282, 348, 15),
      c('sp-4', 246, 404, 18),
      c('sp-5', 306, 412, 20),
      c('sp-6', 354, 396, 15),
      // Head & muzzle
      e('head', 304, 168, 58, 62),
      e('muzzle', 304, 200, 46, 32),
      ...cuteEyes('gf', 280, 328, 156, 9),
      c('nos-l', 290, 194, 4, true, '#1E293B'),
      c('nos-r', 318, 194, 4, true, '#1E293B'),
      p('smile', 'M286,210 Q304,226 322,210', true),
    ],
  },
  {
    id: 'animal-tiger',
    categoryId: 'animals',
    title: 'Playful Tiger',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,478 Q300,450 590,478 V590 H10 Z'),
      // Tail
      p('tail', 'M378,448 C462,452 486,376 446,342 C428,328 410,348 424,366 C444,392 418,422 372,422 Z'),
      // Body & belly
      e('body', 296, 418, 96, 96),
      e('belly', 296, 428, 54, 66),
      // Paws
      e('paw-l', 244, 496, 34, 22),
      e('paw-r', 348, 496, 34, 22),
      // Ears
      c('ear-l', 202, 146, 34),
      c('ear-in-l', 202, 146, 18),
      c('ear-r', 390, 146, 34),
      c('ear-in-r', 390, 146, 18),
      // Head
      e('head', 296, 228, 118, 98),
      // Stripes (fillable!)
      poly('st-c1', 'M282,130 L296,174 L310,130 Z'),
      poly('st-l1', 'M180,210 L218,220 L184,240 Z'),
      poly('st-l2', 'M188,256 L224,254 L196,282 Z'),
      poly('st-r1', 'M412,210 L374,220 L408,240 Z'),
      poly('st-r2', 'M404,256 L368,254 L396,282 Z'),
      e('muzzle', 296, 268, 48, 32),
      ...cheeks('tg', 228, 364, 252, 14),
      ...cuteEyes('tg', 252, 340, 214, 12),
      p('nose', 'M282,250 Q296,244 310,250 L296,264 Z', true, '#1E293B'),
      p('mouth', 'M296,264 Q280,284 266,272 M296,264 Q312,284 326,272', true),
    ],
  },
  {
    id: 'animal-monkey',
    categoryId: 'animals',
    title: 'Cheeky Monkey',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,486 Q300,456 590,486 V590 H10 Z'),
      // Banana snack
      p('banana', 'M456,374 C494,404 494,458 456,488 C474,458 474,412 444,386 Z'),
      // Curly tail
      p('tail', 'M378,432 C464,434 484,334 426,308 C394,296 382,324 406,336 C434,348 424,404 374,406 Z'),
      // Arms
      e('arm-l', 186, 362, 32, 68, 'rotate(24 186 362)'),
      e('arm-r', 414, 362, 32, 68, 'rotate(-24 414 362)'),
      // Body & belly
      e('body', 300, 404, 88, 92),
      e('belly', 300, 412, 52, 62),
      e('foot-l', 240, 496, 36, 22),
      e('foot-r', 360, 496, 36, 22),
      // Big round ears
      c('ear-l', 178, 226, 38),
      c('ear-in-l', 178, 226, 22),
      c('ear-r', 422, 226, 38),
      c('ear-in-r', 422, 226, 22),
      // Head
      c('head', 300, 224, 102),
      // Inner heart-shaped monkey face mask
      p('face-mask', 'M300,174 C248,142 214,200 232,250 C222,298 264,318 300,318 C336,318 378,298 368,250 C386,200 352,142 300,174 Z'),
      ...cheeks('mk', 240, 360, 262, 13),
      ...cuteEyes('mk', 262, 338, 220, 12),
      p('smile', 'M268,272 Q300,304 332,272', true),
    ],
  },
  {
    id: 'animal-frog',
    categoryId: 'animals',
    title: 'Pond Lily Frog',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('pond', 'M10,432 Q160,398 310,432 Q460,466 590,432 V590 H10 Z'),
      // Giant lily pad
      e('pad', 300, 464, 212, 62),
      // Flower on lily pad
      c('lf-1', 466, 444, 18),
      c('lf-2', 494, 456, 18),
      c('lf-c', 480, 450, 12),
      // Back folded legs
      e('bleg-l', 182, 412, 54, 42, 'rotate(-16 182 412)'),
      e('bleg-r', 418, 412, 54, 42, 'rotate(16 418 412)'),
      // Plump frog body
      e('body', 300, 376, 108, 92),
      e('belly', 300, 396, 66, 56),
      // Front feet
      rc('fleg-l', 228, 410, 28, 56, 14),
      rc('fleg-r', 344, 410, 28, 56, 14),
      // Big head & eye bumps
      c('eb-l', 228, 178, 48),
      c('eb-r', 372, 178, 48),
      e('head', 300, 250, 124, 86),
      // Eyes
      c('eye-l-bg', 228, 178, 30),
      c('eye-r-bg', 372, 178, 30),
      c('eye-l', 228, 178, 14, true, '#1E293B'),
      c('eye-r', 372, 178, 14, true, '#1E293B'),
      c('dot-l', 222, 172, 5, true, '#FFFFFF'),
      c('dot-r', 366, 172, 5, true, '#FFFFFF'),
      ...cheeks('fr', 216, 384, 266, 16),
      p('smile', 'M228,272 Q300,322 372,272', true),
    ],
  },
  {
    id: 'animal-bear',
    categoryId: 'animals',
    title: 'Honey Brown Bear',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('ground', 'M10,486 Q300,456 590,486 V590 H10 Z'),
      // Honey jar
      rc('jar', 442, 418, 96, 86, 22),
      rc('jar-lid', 450, 396, 80, 24, 8),
      rc('jar-label', 458, 444, 64, 34, 8),
      // Ears
      c('ear-l', 194, 148, 38),
      c('ear-in-l', 194, 148, 20),
      c('ear-r', 374, 148, 38),
      c('ear-in-r', 374, 148, 20),
      // Arms
      e('arm-l', 176, 368, 38, 68, 'rotate(24 176 368)'),
      e('arm-r', 392, 368, 38, 68, 'rotate(-24 392 368)'),
      // Body & tummy
      e('body', 284, 404, 108, 104),
      e('tummy', 284, 412, 62, 68),
      // Feet
      c('foot-l', 214, 496, 44),
      c('foot-r', 354, 496, 44),
      // Head
      e('head', 284, 224, 110, 92),
      e('muzzle', 284, 256, 46, 32),
      ...cheeks('br', 216, 352, 248, 14),
      ...cuteEyes('br', 240, 328, 210, 12),
      e('nose', 284, 244, 16, 12, undefined, true, '#1E293B'),
      p('smile', 'M284,256 V268 M284,268 Q266,280 256,268 M284,268 Q302,280 312,268', true),
    ],
  },
];
