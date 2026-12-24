import { ColoringPageDef, ColoringShape } from '../../types';
import { c, p, rc, starD, t } from './helpers';

const NUMBER_WORDS = [
  'One', 'Two', 'Three', 'Four', 'Five',
  'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen',
  'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty',
];

function buildCountableShapes(n: number): ColoringShape[] {
  const shapes: ColoringShape[] = [];
  if (n <= 5) {
    const gap = n === 1 ? 0 : Math.min(82, 380 / (n - 1));
    const startX = 300 - ((n - 1) * gap) / 2;
    for (let i = 0; i < n; i++) {
      shapes.push(p(`cnt-${i + 1}`, starD(startX + i * gap, 434, 28, 12)));
    }
  } else if (n <= 10) {
    const top = Math.ceil(n / 2);
    const bot = n - top;
    const gapTop = 76;
    const startTop = 300 - ((top - 1) * gapTop) / 2;
    for (let i = 0; i < top; i++) {
      shapes.push(c(`cnt-${i + 1}`, startTop + i * gapTop, 404, 24));
    }
    const gapBot = 76;
    const startBot = 300 - ((bot - 1) * gapBot) / 2;
    for (let i = 0; i < bot; i++) {
      shapes.push(c(`cnt-${top + i + 1}`, startBot + i * gapBot, 464, 24));
    }
  } else {
    // 11–20: neat 2-row or 3-row colorful counting circles
    const cols = n <= 14 ? 7 : 10;
    const rows = Math.ceil(n / cols);
    const gapX = cols === 10 ? 44 : 60;
    const r = cols === 10 ? 17 : 21;
    const startY = rows === 2 ? 410 : 398;
    const gapY = 48;
    let idx = 0;
    for (let row = 0; row < rows; row++) {
      const countInRow = Math.min(cols, n - idx);
      const startX = 300 - ((countInRow - 1) * gapX) / 2;
      for (let col = 0; col < countInRow; col++) {
        shapes.push(c(`cnt-${idx + 1}`, startX + col * gapX, startY + row * gapY, r));
        idx++;
      }
    }
  }
  return shapes;
}

export const COUNTING_PAGES: ColoringPageDef[] = NUMBER_WORDS.map((word, idx) => {
  const num = idx + 1;
  return {
    id: `count-${num}`,
    categoryId: 'counting',
    title: `Number ${num} · ${word}`,
    difficulty: num <= 10 ? 'Easy' : 'Fun',
    shapes: [
      p('bg', 'M10,10 H590 V590 H10 Z'),
      rc('frame', 34, 34, 532, 532, 42),
      p('star-tl', starD(96, 98, 22, 9)),
      p('star-tr', starD(504, 98, 22, 9)),
      // Big bold fillable number
      t(`num-${num}`, String(num), 300, 224, num >= 10 ? 250 : 280, false, undefined, 10),
      // Countable stars/circles matching the exact number!
      ...buildCountableShapes(num),
      // Bottom label banner
      rc('banner', 160, 498, 280, 52, 20),
      t(`word-${num}`, `${num} · ${word}`, 300, 524, 32, true, '#1E243B', 0),
    ],
  };
});
