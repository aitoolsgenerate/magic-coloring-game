import { ColoringPageDef } from '../../types';
import { c, cheeks, cloudD, cuteEyes, e, heartD, p, poly, rc, starD } from './helpers';

export const PRINCESS_AND_VEHICLE_PAGES: ColoringPageDef[] = [
  // ============ PRINCESS (4) ============
  {
    id: 'princess-girl',
    categoryId: 'princess',
    title: 'Sweet Princess',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('floor', 'M10,515 H590 V590 H10 Z'),
      p('star-l', starD(110, 120, 22, 9)),
      p('star-r', starD(490, 130, 26, 10)),
      p('heart-l', heartD(120, 250, 20)),
      // Hair back
      p('hair-back', 'M222,190 C190,260 202,350 232,375 H368 C398,350 410,260 378,190 Z'),
      // Dress skirt (main & ruffles)
      p('skirt-main', 'M252,330 H348 L452,520 Q300,565 148,520 Z'),
      p('skirt-panel', 'M280,330 H320 L358,532 Q300,552 242,532 Z'),
      p('skirt-trim-l', 'M162,492 Q212,516 254,492 L248,528 Q204,548 148,520 Z'),
      p('skirt-trim-r', 'M346,492 Q388,516 438,492 L452,520 Q396,548 352,528 Z'),
      // Arms
      p('arm-l', 'M256,286 L186,356 L204,376 L266,318 Z'),
      p('arm-r', 'M344,286 L414,356 L396,376 L334,318 Z'),
      // Magic wand
      p('wand-stick', 'M405,362 L462,254', true),
      p('wand-star', starD(466, 246, 28, 12)),
      // Bodice & puffed sleeves
      p('bodice', 'M256,280 H344 L348,334 H252 Z'),
      c('sleeve-l', 246, 294, 24),
      c('sleeve-r', 354, 294, 24),
      p('sash', 'M252,324 Q300,342 348,324 L348,342 Q300,358 252,342 Z'),
      // Neck & Head
      rc('neck', 284, 250, 32, 34, 8),
      c('head', 300, 198, 66),
      // Bangs
      p('bangs', 'M234,194 C236,128 364,128 366,194 Q332,162 300,178 Q268,162 234,194 Z'),
      // Crown
      p('crown', 'M250,144 L256,96 L282,124 L300,82 L318,124 L344,96 L350,144 Z'),
      c('crown-gem', 300, 124, 9),
      ...cheeks('pr', 262, 338, 218, 11),
      ...cuteEyes('pr', 274, 326, 200, 8),
      p('smile', 'M286,226 Q300,242 314,226', true),
    ],
  },
  {
    id: 'princess-castle',
    categoryId: 'princess',
    title: 'Royal Castle',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('hills', 'M10,475 Q180,435 300,468 Q430,435 590,475 V590 H10 Z'),
      p('path', 'M258,510 L214,590 H386 L342,510 Z'),
      p('cloud-l', cloudD(115, 100, 0.78)),
      p('cloud-r', cloudD(492, 95, 0.72)),
      // Side towers
      rc('tower-l', 98, 260, 84, 240, 4),
      rc('tower-r', 418, 260, 84, 240, 4),
      // Main wall
      rc('wall-main', 182, 310, 236, 198, 4),
      // Center tall tower
      rc('tower-c', 238, 180, 124, 150, 4),
      // Roofs
      poly('roof-l', 'M82,262 L140,140 L198,262 Z'),
      poly('roof-r', 'M402,262 L460,140 L518,262 Z'),
      poly('roof-c', 'M218,182 L300,48 L382,182 Z'),
      // Flags
      p('pole-l', 'M140,140 V96', true),
      poly('flag-l', 'M140,98 L184,112 L140,126 Z'),
      p('pole-c', 'M300,48 V14', true),
      poly('flag-c', 'M300,14 L348,28 L300,42 Z'),
      p('pole-r', 'M460,140 V96', true),
      poly('flag-r', 'M460,98 L504,112 L460,126 Z'),
      // Battlements
      rc('merlon-1', 188, 286, 28, 26, 2),
      rc('merlon-2', 384, 286, 28, 26, 2),
      // Gate
      p('door', 'M252,508 V438 A48,48 0 0 1 348,438 V508 Z'),
      p('door-line', 'M300,390 V508', true),
      // Windows
      p('win-c', 'M280,275 V235 A20,20 0 0 1 320,235 V275 Z'),
      p('win-l', 'M122,360 V330 A18,18 0 0 1 158,330 V360 Z'),
      p('win-r', 'M442,360 V330 A18,18 0 0 1 478,330 V360 Z'),
      p('win-ml', 'M202,425 V398 A14,14 0 0 1 230,398 V425 Z'),
      p('win-mr', 'M370,425 V398 A14,14 0 0 1 398,398 V425 Z'),
      // Heart emblem above gate
      p('emblem', heartD(300, 344, 22)),
    ],
  },
  {
    id: 'princess-fairy',
    categoryId: 'princess',
    title: 'Garden Fairy',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('star-1', starD(108, 128, 24, 10)),
      p('star-2', starD(492, 102, 20, 8)),
      p('star-3', starD(126, 468, 18, 8)),
      // Wings
      p('wing-tl', 'M284,280 C172,135 56,170 86,262 C110,322 214,320 284,308 Z'),
      p('wing-tr', 'M316,280 C428,135 544,170 514,262 C490,322 386,320 316,308 Z'),
      p('wing-bl', 'M282,315 C195,328 122,388 158,448 C186,488 262,438 286,356 Z'),
      p('wing-br', 'M318,315 C405,328 478,388 442,448 C414,488 338,438 314,356 Z'),
      // Dress petals
      p('dress', 'M262,286 H338 L380,455 L342,430 L300,478 L258,430 L220,455 Z'),
      p('belt', 'M256,336 Q300,350 344,336 L348,354 Q300,368 252,354 Z'),
      // Legs & shoes
      rc('leg-l', 274, 452, 18, 66, 9),
      rc('leg-r', 308, 452, 18, 66, 9),
      e('shoe-l', 276, 520, 20, 11),
      e('shoe-r', 324, 520, 20, 11),
      // Arms
      p('arm-l', 'M262,294 L196,352 L210,368 L266,322 Z'),
      p('arm-r', 'M338,294 L408,332 L398,352 L334,322 Z'),
      p('wand', 'M405,342 L484,266', true),
      p('wand-star', starD(492, 256, 26, 11)),
      // Hair bun & head
      c('bun', 300, 118, 30),
      c('head', 300, 210, 62),
      p('hair', 'M238,204 C236,136 364,136 362,204 Q326,174 300,192 Q274,174 238,204 Z'),
      p('flower-band', heartD(334, 152, 15)),
      ...cheeks('fa', 262, 338, 228, 10),
      ...cuteEyes('fa', 276, 324, 212, 8),
      p('smile', 'M286,236 Q300,250 314,236', true),
    ],
  },
  {
    id: 'princess-queen',
    categoryId: 'princess',
    title: 'Kind Queen',
    difficulty: 'Creative',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('carpet', 'M165,525 H435 L520,590 H80 Z'),
      // Royal Cape
      p('cape', 'M236,274 C140,340 120,470 112,535 H488 C480,470 460,340 364,274 Z'),
      // Gown
      p('gown', 'M252,324 H348 L412,535 H188 Z'),
      p('gown-center', 'M278,324 H322 L344,535 H256 Z'),
      // Collar ruff
      p('collar', 'M230,278 Q250,248 274,272 Q300,242 326,272 Q350,248 370,278 L348,302 H252 Z'),
      // Bodice
      p('bodice', 'M256,282 H344 L348,334 H252 Z'),
      // Scepter
      p('scepter-rod', 'M382,368 L452,208', true),
      c('scepter-orb', 456, 198, 24),
      p('scepter-top', starD(456, 162, 16, 7)),
      // Head & wavy hair
      p('hair-back', 'M218,195 C195,245 210,300 245,305 H355 C390,300 405,245 382,195 Z'),
      c('head', 300, 202, 64),
      p('hair-top', 'M236,196 C240,136 360,136 364,196 Q326,166 300,182 Q274,166 236,196 Z'),
      // Tall royal crown
      p('crown', 'M242,144 L240,86 L272,118 L300,66 L328,118 L360,86 L358,144 Z'),
      c('gem-c', 300, 120, 11),
      c('gem-l', 262, 126, 7),
      c('gem-r', 338, 126, 7),
      ...cheeks('qu', 262, 338, 220, 10),
      ...cuteEyes('qu', 274, 326, 204, 8),
      p('smile', 'M286,230 Q300,244 314,230', true),
    ],
  },

  // ============ CARS & VEHICLES (4) ============
  {
    id: 'vehicle-racecar',
    categoryId: 'vehicles',
    title: 'Turbo Race Car',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('road', 'M10,432 H590 V590 H10 Z'),
      rc('stripe-1', 42, 502, 92, 18, 9),
      rc('stripe-2', 208, 502, 92, 18, 9),
      rc('stripe-3', 376, 502, 92, 18, 9),
      c('sun', 495, 92, 42),
      p('cloud', cloudD(135, 105, 0.85)),
      // Spoiler
      poly('spoiler', 'M98,308 L82,250 L132,250 L144,308 Z'),
      // Car body
      p('body', 'M68,382 C68,332 108,306 168,306 H212 L256,236 H368 L422,306 H488 C528,306 544,338 542,382 V408 H68 Z'),
      // Racing stripe
      p('racing-stripe', 'M76,348 H536 V374 H76 Z'),
      // Windows
      p('win-back', 'M228,302 L262,250 H306 V302 Z'),
      p('win-front', 'M320,250 H362 L404,302 H320 Z'),
      // Number badge
      c('badge', 300, 362, 30),
      // Headlight & taillight
      e('headlight', 524, 344, 16, 12),
      rc('taillight', 66, 336, 18, 22, 6),
      // Wheels
      c('tire-l', 180, 412, 58),
      c('rim-l', 180, 412, 30),
      c('hub-l', 180, 412, 11),
      c('tire-r', 426, 412, 58),
      c('rim-r', 426, 412, 30),
      c('hub-r', 426, 412, 11),
    ],
  },
  {
    id: 'vehicle-bus',
    categoryId: 'vehicles',
    title: 'Sunny School Bus',
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('road', 'M10,455 H590 V590 H10 Z'),
      p('cloud-l', cloudD(120, 96, 0.8)),
      p('cloud-r', cloudD(480, 96, 0.72)),
      // Bus main frame
      rc('bus-body', 68, 200, 464, 240, 34),
      rc('bus-stripe', 68, 344, 464, 28, 0),
      // Windows
      rc('win-1', 96, 232, 74, 82, 12),
      rc('win-2', 184, 232, 74, 82, 12),
      rc('win-3', 272, 232, 74, 82, 12),
      rc('win-4', 360, 232, 74, 82, 12),
      rc('win-front', 448, 232, 64, 92, 12),
      // Door
      rc('door', 448, 336, 56, 102, 8),
      // Roof light
      rc('roof-light', 268, 174, 64, 26, 10),
      // Bumpers & lights
      rc('bumper-l', 50, 408, 34, 24, 8),
      rc('bumper-r', 516, 408, 34, 24, 8),
      c('headlight', 524, 386, 12),
      // Wheels
      c('tire-l', 166, 442, 52),
      c('rim-l', 166, 442, 26),
      c('tire-r', 402, 442, 52),
      c('rim-r', 402, 442, 26),
    ],
  },
  {
    id: 'vehicle-airplane',
    categoryId: 'vehicles',
    title: 'Cloud Jumper Plane',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('cloud-1', cloudD(120, 120, 0.9)),
      p('cloud-2', cloudD(465, 110, 0.78)),
      p('cloud-3', cloudD(150, 475, 0.85)),
      p('cloud-4', cloudD(470, 480, 0.9)),
      c('sun', 495, 86, 36),
      // Back wing
      p('wing-back', 'M280,275 L230,170 L306,170 L360,275 Z'),
      // Tail fin
      p('tail-fin', 'M116,288 L74,178 L142,178 L196,280 Z'),
      // Fuselage
      p('body', 'M86,310 C98,256 178,246 312,246 C446,246 530,272 536,312 C536,352 446,368 312,368 C178,368 98,354 86,310 Z'),
      // Stripe
      p('stripe', 'M92,316 H532 V336 H92 Z'),
      // Cockpit window
      p('cockpit', 'M412,256 C462,258 506,274 516,302 H412 Z'),
      // Passenger windows
      c('win-1', 216, 290, 16),
      c('win-2', 268, 290, 16),
      c('win-3', 320, 290, 16),
      c('win-4', 372, 290, 16),
      // Front wing
      p('wing-front', 'M252,332 L366,332 L288,452 L212,452 Z'),
      // Propeller
      e('prop-top', 544, 260, 10, 42),
      e('prop-bot', 544, 362, 10, 42),
      c('prop-hub', 540, 312, 16),
    ],
  },
  {
    id: 'vehicle-train',
    categoryId: 'vehicles',
    title: 'Choo-Choo Train',
    difficulty: 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      p('hill', 'M10,432 Q190,380 350,420 Q490,390 590,425 V495 H10 Z'),
      p('track-base', 'M10,492 H590 V590 H10 Z'),
      rc('rail', 10, 492, 580, 16, 0),
      // Puff clouds
      c('puff-1', 418, 178, 22),
      c('puff-2', 378, 136, 30),
      c('puff-3', 322, 106, 38),
      // Back carriage
      rc('cart-body', 52, 290, 168, 152, 14),
      rc('cart-roof', 42, 268, 188, 24, 10),
      rc('cart-win-1', 74, 312, 54, 54, 10),
      rc('cart-win-2', 142, 312, 54, 54, 10),
      // Connector
      rc('link', 220, 404, 34, 18, 6),
      // Locomotive cab
      rc('cab', 248, 212, 128, 232, 12),
      rc('cab-roof', 234, 190, 156, 26, 10),
      rc('cab-win', 274, 236, 76, 78, 12),
      // Boiler
      rc('boiler', 376, 280, 136, 164, 14),
      // Smokestack
      poly('chimney', 'M424,280 L414,210 H474 L464,280 Z'),
      rc('chimney-top', 406, 194, 76, 20, 8),
      // Cowcatcher
      poly('bumper', 'M512,382 L566,444 H512 Z'),
      // Wheels
      c('w1', 100, 456, 38),
      c('w2', 176, 456, 38),
      c('w3', 310, 450, 50),
      c('w3-in', 310, 450, 22),
      c('w4', 420, 458, 36),
      c('w5', 490, 458, 36),
    ],
  },
];
