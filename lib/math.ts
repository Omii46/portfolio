export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

export const progress = (time: number, start: number, duration: number) =>
  clamp((time - start) / duration);

export const easeOut = (p: number) => 1 - (1 - p) ** 4;

export const easeInOut = (p: number) => (p < 0.5 ? 8 * p ** 4 : 1 - (2 - 2 * p) ** 4 / 2);

export const easeBack = (p: number) => 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2;
