import { clamp, easeBack, mix } from './math';

/* Inter advance widths in em, at weight 500 and weight 900 */
const GLYPHS: Record<string, [medium: number, black: number]> = {
  A: [0.6733, 0.7642],
  C: [0.7236, 0.7295],
  E: [0.5889, 0.6318],
  H: [0.7114, 0.7266],
  I: [0.2412, 0.2812],
  K: [0.6514, 0.729],
  L: [0.5425, 0.5752],
  M: [0.8696, 0.9248],
  N: [0.7148, 0.7383],
  O: [0.7485, 0.7461],
  R: [0.6382, 0.6655],
  T: [0.6187, 0.6562],
  U: [0.7036, 0.7051],
};

export interface LetterStyle {
  transform: string;
  fontWeight: number;
}

/* Shares a fixed total width between letters. Wide letters get lighter so their stems stay even. */
export function fitLetters(word: string, shares: number[], total: number): LetterStyle[] {
  const glyphs = [...word].map((letter) => GLYPHS[letter]);
  const widths = glyphs.map(([, black], i) => black * shares[i]);
  const unit = total / widths.reduce((sum, width) => sum + width, 0);
  let x = 0;

  return glyphs.map(([medium, black], i) => {
    const width = widths[i] * unit;
    const fontWeight = Math.round(clamp(900 - (width / black - 1) * 400, 500, 900));
    const advance = mix(medium, black, (fontWeight - 500) / 400);
    const transform = `translateX(${x.toFixed(4)}em) scaleX(${(width / advance).toFixed(4)})`;
    x += width;
    return { transform, fontWeight };
  });
}

export function applyLetters(letters: ArrayLike<HTMLElement>, styles: LetterStyle[]) {
  styles.forEach(({ transform, fontWeight }, i) => {
    letters[i].style.transform = transform;
    letters[i].style.fontWeight = String(fontWeight);
  });
}

export function poseAt(poses: number[][], time: number, hold: number, move: number) {
  const step = Math.max(0, time) / hold;
  const index = Math.floor(step);
  const amount = easeBack(clamp(((step - index) * hold) / move));
  const from = poses[index % poses.length];
  const to = poses[(index + 1) % poses.length];
  return from.map((value, i) => mix(value, to[i], amount));
}
