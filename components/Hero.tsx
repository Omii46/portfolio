'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/data/portfolio';
import { clamp } from '@/lib/math';
import { drawPortrait } from '@/lib/portrait';
import { useFrame } from '@/lib/use-frame';
import { KineticWord } from './KineticWord';
import styles from './Hero.module.css';

const LEFT_POSES = [[1, 0.85], [0.72, 1.1], [0.9, 0.95], [0.68, 1.15]];
const RIGHT_POSES = [[0.9, 0.92, 1.05], [1.35, 0.8, 0.8], [0.82, 1.3, 0.82], [0.8, 0.8, 1.4]];

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const portrait = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pointer = useRef(0);
  const lean = useRef(0);
  const start = useRef<number | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const image = portrait.current;
    if (!image) return;
    let active = true;

    const entrance = image.getAnimations().map((animation) => animation.finished);
    Promise.allSettled([image.decode(), ...entrance]).then(() => {
      if (active && image.naturalWidth) setLive(true);
    });

    const onPointerMove = (event: PointerEvent) => {
      pointer.current = clamp((event.clientX / innerWidth) * 2 - 1, -1, 1);
    };
    addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      active = false;
      removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  useFrame(stage, (time) => {
    if (!live || !canvas.current || !portrait.current) return;
    start.current ??= time;
    lean.current += (pointer.current - lean.current) * 0.07;
    drawPortrait(canvas.current, portrait.current, time - start.current, lean.current);
  });

  return (
    <header className={styles.hero} data-section="Omkar" data-tone="yellow">
      <nav className={styles.nav} aria-label="Main">
        {navigation.map(({ label, href }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div ref={stage} className={styles.stage} data-live={live || undefined}>
        <h1 className={styles.name} aria-label="Omkar Bandarkar">
          <KineticWord word="OM" poses={LEFT_POSES} width={1} hold={1.5} move={0.75} delay={1} className={styles.left} />
          <KineticWord word="KAR" poses={RIGHT_POSES} width={1.19} hold={1.5} move={0.75} delay={1} className={styles.right} />
        </h1>
        <Image
          ref={portrait}
          className={styles.portrait}
          src="/img/omkar.webp"
          alt="Illustrated portrait of Omkar in sunglasses, arms crossed"
          width={855}
          height={1207}
          preload
          unoptimized
        />
        <canvas ref={canvas} className={styles.canvas} aria-hidden />
      </div>

      <div className={styles.details}>
        <p>
          <strong>Omkar Bandarkar</strong>
          Motion graphic designer and video editor in Mumbai
        </p>
        <p className={styles.edition}>
          <strong>Portfolio</strong>
          <strong className={styles.year}>2026</strong>
        </p>
      </div>
    </header>
  );
}
