import { ColoringPageDef } from '../../types';
import { c, cloudD, heartD, p, rc, starD, t } from './helpers';

const ABC_ITEMS: Array<[string, string]> = [
  ['A', 'Apple'],
  ['B', 'Ball'],
  ['C', 'Cat'],
  ['D', 'Dog'],
  ['E', 'Elephant'],
  ['F', 'Fish'],
  ['G', 'Grapes'],
  ['H', 'House'],
  ['I', 'Ice Cream'],
  ['J', 'Jelly'],
  ['K', 'Kite'],
  ['L', 'Lion'],
  ['M', 'Mango'],
  ['N', 'Nest'],
  ['O', 'Orange'],
  ['P', 'Parrot'],
  ['Q', 'Queen'],
  ['R', 'Rainbow'],
  ['S', 'Star'],
  ['T', 'Tiger'],
  ['U', 'Umbrella'],
  ['V', 'Van'],
  ['W', 'Whale'],
  ['X', 'Xylophone'],
  ['Y', 'Yo-Yo'],
  ['Z', 'Zebra'],
];

export const ABC_PAGES: ColoringPageDef[] = ABC_ITEMS.map(([letter, word], idx) => {
  const showCloud = idx % 3 === 0;
  return {
    id: `abc-${letter.toLowerCase()}`,
    categoryId: 'abc',
    title: `Letter ${letter} · ${word}`,
    difficulty: 'Easy',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      // Cute framed poster border
      rc('frame', 34, 34, 532, 532, 42),
      // Top corner decorations (fillable!)
      showCloud ? p('deco-l', cloudD(106, 108, 0.65)) : p('deco-l', starD(102, 108, 30, 13)),
      idx % 2 === 0 ? p('deco-r', heartD(494, 108, 28)) : p('deco-r', starD(496, 108, 32, 14)),
      c('dot-l', 98, 412, 22),
      c('dot-r', 502, 412, 22),
      // Main Giant Colorable Bubble Letter!
      t(`letter-${letter}`, letter, 300, 272, 340, false, undefined, 10),
      // Banner ribbon at bottom
      rc('banner', 112, 456, 376, 76, 26),
      t(`word-${letter}`, `${letter} for ${word}`, 300, 494, 42, true, '#1E243B', 0),
    ],
  };
});
