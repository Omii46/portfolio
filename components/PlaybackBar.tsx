'use client';

import { type PointerEvent, useEffect, useRef, useState } from 'react';
import type { Tone } from '@/data/portfolio';
import { clamp } from '@/lib/math';
import { useMotion } from './MotionProvider';
import styles from './PlaybackBar.module.css';

interface Segment {
  name: string;
  tone: Tone;
  height: number;
}

const getSections = () => [...document.querySelectorAll<HTMLElement>('[data-section]')];
const getScrollRange = () => document.documentElement.scrollHeight - innerHeight;
const jumpTo = (top: number) => scrollTo({ top, behavior: 'instant' });

export function PlaybackBar() {
  const { motion, setMotion } = useMotion();
  const bar = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const playhead = useRef<HTMLSpanElement>(null);
  const [segments, setSegments] = useState<Segment[]>([]);
  const [current, setCurrent] = useState('Omkar');
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const update = () => {
      const amount = clamp(scrollY / Math.max(1, getScrollRange()));
      const position = amount * document.documentElement.scrollHeight;
      const section = getSections().findLast(({ offsetTop }) => offsetTop <= position);
      if (playhead.current) playhead.current.style.left = `${amount * 100}%`;
      if (section?.dataset.section) setCurrent(section.dataset.section);
    };

    const resize = new ResizeObserver(() => {
      setSegments(
        getSections().map(({ dataset, offsetHeight }) => ({
          name: dataset.section ?? '',
          tone: dataset.tone as Tone,
          height: offsetHeight,
        })),
      );
      update();
    });

    resize.observe(document.body);
    addEventListener('scroll', update, { passive: true });
    return () => {
      resize.disconnect();
      removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;

    if (scrollY > getScrollRange() - 4) jumpTo(0);
    let top = scrollY;
    let last = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      top += Math.min(0.05, Math.max(0, now - last) / 1000) * Math.max(190, innerHeight * 0.3);
      last = now;
      jumpTo(top);
      if (top >= getScrollRange()) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    });

    const stop = (event: Event) => {
      const insideBar = bar.current?.contains(event.target as Node);
      if (event.type === 'wheel' || !insideBar) setPlaying(false);
    };
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((name) => addEventListener(name, stop, { passive: true }));

    return () => {
      cancelAnimationFrame(frame);
      events.forEach((name) => removeEventListener(name, stop));
    };
  }, [playing]);

  const scrub = (clientX: number) => {
    if (!track.current) return;
    const { left, width } = track.current.getBoundingClientRect();
    jumpTo(clamp((clientX - left) / width) * getScrollRange());
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    setPlaying(false);
    event.currentTarget.setPointerCapture(event.pointerId);
    scrub(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) scrub(event.clientX);
  };

  return (
    <div ref={bar} className={styles.bar} role="group" aria-label="Playback">
      <button type="button" className={styles.play} onClick={() => setPlaying(!playing)}>
        <svg viewBox="0 0 16 16" aria-hidden>
          <path d={playing ? 'M3 3h10v10H3z' : 'M4 2v12l10-6z'} />
        </svg>
        {playing ? 'Stop' : 'Play'}
      </button>

      <div ref={track} className={styles.track} onPointerDown={onPointerDown} onPointerMove={onPointerMove} aria-hidden>
        {segments.map(({ name, tone, height }) => (
          <span
            key={name}
            className={`${styles.segment} ${styles[tone]}`}
            style={{ flexGrow: height }}
            data-current={name === current || undefined}
          />
        ))}
        <span ref={playhead} className={styles.playhead} />
      </div>

      <span className={styles.current}>{current}</span>

      <button type="button" className={styles.motion} onClick={() => setMotion(!motion)}>
        {motion ? 'Motion on' : 'Motion off'}
      </button>
    </div>
  );
}
