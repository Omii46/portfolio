'use client';

import { type RefObject, useEffect, useEffectEvent, useRef } from 'react';
import { useMotion } from '@/components/MotionProvider';

/* Calls draw on every frame while the element is on screen, or once at restTime when motion is off */
export function useFrame(
  ref: RefObject<HTMLElement | null>,
  draw: (time: number) => void,
  restTime = 0,
) {
  const { motion } = useMotion();
  const clock = useRef(0);
  const onDraw = useEffectEvent(draw);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (!motion) {
      const resize = new ResizeObserver(() => onDraw(restTime));
      resize.observe(element);
      return () => resize.disconnect();
    }

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      clock.current += Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      onDraw(clock.current);
      frame = requestAnimationFrame(tick);
    };

    const visibility = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      if (!entries[entries.length - 1].isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visibility.observe(element);

    return () => {
      visibility.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, motion, restTime]);
}
