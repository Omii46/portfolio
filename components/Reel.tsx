'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@/lib/use-frame';
import { scenes } from './reel-scenes';
import styles from './Reel.module.css';

const LEAD_IN = 0.14;
const REST_TIME = 3.7;
const duration = scenes.reduce((sum, { seconds }) => sum + seconds, 0);

export function Reel() {
  const screen = useRef<HTMLDivElement>(null);
  const players = useRef<((time: number) => void)[]>([]);

  useEffect(() => {
    const layers = screen.current?.children as HTMLCollectionOf<HTMLElement>;
    players.current = scenes.map(({ setup }, i) => setup(layers[i]));
  }, []);

  useFrame(
    screen,
    (time) => {
      const layers = screen.current?.children as HTMLCollectionOf<HTMLElement>;
      let local = time % duration;
      scenes.forEach(({ seconds }, i) => {
        const playing = local >= 0 && local < seconds;
        layers[i].style.visibility = playing ? 'visible' : 'hidden';
        if (playing) players.current[i](local + LEAD_IN);
        local -= seconds;
      });
    },
    REST_TIME,
  );

  return (
    <section data-section="Reel" data-tone="coral" aria-label="Moving montage of covers from the projects below">
      <div ref={screen} className={styles.screen} aria-hidden>
        {scenes.map(({ name, background, content }) => (
          <div key={name} className={styles.scene} style={{ background }}>
            {content}
          </div>
        ))}
      </div>
    </section>
  );
}
