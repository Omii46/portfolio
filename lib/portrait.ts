import { clamp, mix } from './math';

const WIDTH = 855;
const HEIGHT = 1207;
const MARGIN = 0.1;
const SLICE = 2;

const LENSES = [
  [[186, 268], [200, 256], [238, 252], [256, 258], [252, 286], [214, 322], [206, 340], [190, 330], [182, 300]],
  [[272, 262], [284, 252], [340, 246], [378, 256], [368, 300], [346, 334], [306, 340], [284, 326], [274, 296]],
];

/* Redraws the portrait in thin slices so the head nods, the chest breathes and the lenses glint */
export function drawPortrait(
  canvas: HTMLCanvasElement,
  image: HTMLImageElement,
  time: number,
  lean: number,
) {
  const context = canvas.getContext('2d');
  const cssWidth = image.clientWidth;
  if (!context || !cssWidth || !image.naturalWidth) return;

  const cssHeight = (cssWidth * HEIGHT) / WIDTH;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const imageWidth = cssWidth * ratio;
  const width = Math.round(imageWidth * (1 + 2 * MARGIN));
  const height = Math.round(cssHeight * ratio);

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = `${cssWidth * (1 + 2 * MARGIN)}px`;
    canvas.style.height = `${cssHeight}px`;
  }
  canvas.style.left = `${image.offsetLeft - cssWidth * MARGIN}px`;
  canvas.style.top = `${image.offsetTop}px`;
  context.clearRect(0, 0, width, height);

  const nod = Math.sin(time * 1.9);
  const breath = Math.sin(time * 2.6);
  const sway = (level: number) => {
    const k = clamp((level - 0.3) / 0.7);
    return (nod * 0.026 + lean * 0.05) * k ** 1.5 * (3 - 2 * k) * 0.8 * imageWidth;
  };

  for (let y = 0; y < height; y += SLICE) {
    const level = 1 - y / height;
    const sliceWidth =
      imageWidth * (1 + 0.011 * breath * Math.exp(-(((level - 0.34) / 0.16) ** 2)));
    context.drawImage(
      image,
      0,
      (y / height) * image.naturalHeight,
      image.naturalWidth,
      (SLICE / height) * image.naturalHeight,
      imageWidth * MARGIN + sway(level) - (sliceWidth - imageWidth) / 2,
      y,
      sliceWidth,
      SLICE + 0.6,
    );
  }

  const glint = (time % 4.2) / 1.1;
  if (glint >= 1) return;

  const scale = imageWidth / WIDTH;
  const toCanvas = (x: number, y: number): [number, number] => [
    imageWidth * MARGIN + x * scale + sway(1 - (y * scale) / height),
    y * scale,
  ];

  context.save();
  context.beginPath();
  for (const [start, ...rest] of LENSES) {
    context.moveTo(...toCanvas(start[0], start[1]));
    rest.forEach(([x, y]) => context.lineTo(...toCanvas(x, y)));
    context.closePath();
  }
  context.clip();

  const x = toCanvas(mix(130, 470, glint), 0)[0];
  context.fillStyle = 'rgba(255, 255, 255, 0.75)';
  context.beginPath();
  context.moveTo(x, 240 * scale);
  context.lineTo(x + 34 * scale, 240 * scale);
  context.lineTo(x - 26 * scale, 345 * scale);
  context.lineTo(x - 60 * scale, 345 * scale);
  context.fill();
  context.restore();
}
