import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import { applyLetters, fitLetters } from '@/lib/letters';
import { clamp, easeBack, easeInOut, easeOut, mix, progress } from '@/lib/math';
import styles from './Reel.module.css';

interface Scene {
  name: string;
  seconds: number;
  background: string;
  content: ReactNode;
  setup: (layer: HTMLElement) => (time: number) => void;
}

interface CoverProps {
  image: string;
  sizes: string;
  position?: string;
  style?: CSSProperties;
}

function Cover({ image, sizes, position, style }: CoverProps) {
  return (
    <div className={styles.cover} style={style}>
      <Image
        src={`/img/${image}.jpg`}
        alt=""
        fill
        sizes={sizes}
        loading="eager"
        fetchPriority="low"
        style={{ objectPosition: position }}
      />
    </div>
  );
}

const Letters = ({ word }: { word: string }) => [...word].map((letter, i) => <b key={i}>{letter}</b>);

const all = (layer: HTMLElement, selector: string) => [
  ...layer.querySelectorAll<HTMLElement>(selector),
];

const covers = (layer: HTMLElement) => all(layer, `.${styles.cover}`);

const CUT_POSES = [
  [0.7, 0.8, 1.6],
  [1.6, 0.7, 0.8],
  [0.8, 1.6, 0.7],
  [1, 0.95, 1],
];

const GRAPHICS = [
  { image: 'g_hummus', left: 3, top: 30, width: 27, angle: -9 },
  { image: 'g_espresso', left: 70, top: 33, width: 27, angle: 8 },
  { image: 'g_magic', left: 17, top: -9, width: 24, angle: 7 },
  { image: 'g_whisky', left: 60, top: -8, width: 24, angle: -8 },
  { image: 'f_carnival', left: 24, top: 3, width: 27, angle: -5, tall: true },
  { image: 'f_ladies', left: 47, top: 6, width: 27, angle: 5, tall: true },
];

const PHOTOS = ['k1_coral', 'k2_duo', 'k3_dance', 'k4_gold', 'k5_laser', 'k6_hug', 'k7_chain', 'k8_friends'];
const PHOTO_ORDER = [0, 5, 2, 7, 4, 1, 6, 3];

export const scenes: Scene[] = [
  {
    name: 'motion',
    seconds: 2.5,
    background: 'var(--yellow)',
    content: (
      <div className={styles.rows}>
        {[0, 1, 2, 3, 4].map((row) => (
          <p key={row}>
            <Letters word="MOTION" />
          </p>
        ))}
      </div>
    ),
    setup: (layer) => {
      const rows = all(layer, 'p').map((row) => row.children as HTMLCollectionOf<HTMLElement>);
      return (time) => {
        rows.forEach((letters, row) => {
          const center = mix(-2.5, 7.5, easeInOut(clamp((time - row * 0.12) / 2)));
          const shares = [...letters].map((_, i) => 0.6 + Math.exp(-((i - center) ** 2) / 1.3));
          applyLetters(letters, fitLetters('MOTION', shares, 4));
        });
        layer.style.transform = `translateY(${-100 * easeInOut(progress(time, 2.2, 0.3))}%)`;
      };
    },
  },
  {
    name: 'characters',
    seconds: 2.75,
    background: 'var(--ink)',
    content: ['c_senna', 'c_jaiphal', 'c_shilajit', 'c_aloe', 'c_giloy'].map((image) => (
      <Cover key={image} image={image} sizes="50vw" position="50% 30%" />
    )),
    setup: (layer) => {
      const items = covers(layer);
      return (time) => {
        const open = easeInOut(progress(time, 1.45, 0.6));
        let left = 0;
        items.forEach((item, i) => {
          const width = mix(20, i === 2 ? 100 : 0, open);
          const y = (i % 2 ? -100 : 100) * (1 - easeOut(progress(time, i * 0.09, 0.6)));
          item.style.left = `${left}%`;
          item.style.width = `${width + 0.1}%`;
          item.style.transform = `translateY(${y}%) scale(${1.02 + time * 0.03})`;
          left += width;
        });
      };
    },
  },
  {
    name: 'cut',
    seconds: 2.4,
    background: '#fff',
    content: (
      <>
        <div className={styles.window}>
          {['l_water', 'l_diwali', 'l_bottle', 'l_meals'].map((image) => (
            <Cover key={image} image={image} sizes="44vw" position="50% 25%" />
          ))}
        </div>
        <p className={styles.cutWord}>
          <Letters word="CUT" />
        </p>
        <div className={styles.playhead} />
      </>
    ),
    setup: (layer) => {
      const items = covers(layer);
      const [word] = all(layer, 'p');
      const [playhead] = all(layer, `.${styles.playhead}`);
      const letters = word.children as HTMLCollectionOf<HTMLElement>;
      return (time) => {
        const shot = Math.min(3, Math.floor(time / 0.6));
        const local = time - shot * 0.6;
        items.forEach((item, i) => {
          item.style.visibility = i === shot ? 'inherit' : 'hidden';
          item.style.transform = `scale(${(shot % 2 ? 1.22 : 1.04) + local * 0.06})`;
        });
        const from = CUT_POSES[(shot + 3) % 4];
        const amount = easeBack(clamp(local / 0.3));
        const shares = CUT_POSES[shot].map((value, i) => mix(from[i], value, amount));
        applyLetters(letters, fitLetters('CUT', shares, 1.75));
        playhead.style.transform = `translateX(${mix(0, 99, time / 2.4)}cqw)`;
      };
    },
  },
  {
    name: 'films',
    seconds: 3.3,
    background: 'var(--ink)',
    content: ['creatigen', 'labscale', 'personalcare'].map((image) => (
      <Cover key={image} image={image} sizes="100vw" />
    )),
    setup: (layer) => {
      const items = covers(layer);
      return (time) =>
        items.forEach((item, i) => {
          const enter = i ? easeInOut(progress(time, i * 1.1 - 0.2, 0.4)) : 1;
          const exit = i < 2 ? easeInOut(progress(time, (i + 1) * 1.1 - 0.2, 0.4)) : 0;
          const speed = Math.sin(Math.PI * (i && enter < 1 ? enter : exit));
          const zoom = 1.03 + clamp(time - i * 1.1, 0, 1.4) * 0.04;
          item.style.visibility = enter > 0 && exit < 1 ? 'inherit' : 'hidden';
          item.style.transform = `translateX(${100 * (1 - enter) - 100 * exit}%) scale(${zoom})`;
          item.style.filter = speed > 0.02 ? `blur(${speed * 9}px)` : 'none';
        });
    },
  },
  {
    name: 'graphics',
    seconds: 2.8,
    background: 'var(--taupe)',
    content: GRAPHICS.map(({ image, left, top, width, tall }) => (
      <Cover
        key={image}
        image={image}
        sizes="27vw"
        style={{
          inset: `${top}cqh auto auto ${left}%`,
          width: `${width}cqw`,
          height: 'auto',
          aspectRatio: tall ? '9 / 16' : '1',
          boxShadow: '0 1cqw 3cqw #17161d55',
        }}
      />
    )),
    setup: (layer) => {
      const items = covers(layer);
      return (time) => {
        const leave = easeInOut(progress(time, 2.35, 0.45));
        items.forEach((item, i) => {
          const amount = progress(time, i * 0.16, 0.55);
          const enter = easeBack(amount);
          const spin = 26 * (1 - enter) * (i % 2 ? 1 : -1) + Math.sin(time * 3 + i) * 0.9;
          item.style.opacity = amount > 0 ? '1' : '0';
          item.style.transform = `translateY(${-90 * (1 - enter) - leave * 260}%) rotate(${GRAPHICS[i].angle + spin}deg)`;
        });
      };
    },
  },
  {
    name: 'photos',
    seconds: 2.8,
    background: '#fff',
    content: PHOTOS.map((image, i) => (
      <Cover
        key={image}
        image={image}
        sizes="25vw"
        position="50% 22%"
        style={{
          inset: `${Math.floor(i / 4) * 50}% auto auto ${(i % 4) * 25}%`,
          width: '25.1%',
          height: '50.1%',
        }}
      />
    )),
    setup: (layer) => {
      const items = covers(layer);
      return (time) =>
        items.forEach((item, i) => {
          const enter = easeOut(progress(time, PHOTO_ORDER[i] * 0.13, 0.4));
          const hidden = 100 * (1 - enter);
          const leave = 100 * easeInOut(progress(time, 2.35, 0.45));
          const [top, bottom] = i % 2 ? [hidden, leave] : [leave, hidden];
          item.style.clipPath = `inset(${top}% 0 ${bottom}% 0)`;
          item.style.transform = `scale(${1.15 - 0.1 * enter})`;
        });
    },
  },
];
