'use client';

import { useRef } from 'react';
import { applyLetters, fitLetters, poseAt } from '@/lib/letters';
import { useFrame } from '@/lib/use-frame';
import styles from './KineticWord.module.css';

interface KineticWordProps {
  word: string;
  poses: number[][];
  width: number;
  hold: number;
  move: number;
  delay?: number;
  className?: string;
}

/* Letters trade width with each other while the word keeps its total width (in em) */
export function KineticWord({ word, poses, width, hold, move, delay = 0, className = '' }: KineticWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const initial = fitLetters(word, poses[0], width);

  useFrame(ref, (time) => {
    if (!ref.current) return;
    const letters = ref.current.children as HTMLCollectionOf<HTMLElement>;
    applyLetters(letters, fitLetters(word, poseAt(poses, time - delay, hold, move), width));
  });

  return (
    <span ref={ref} className={`${styles.word} ${className}`} style={{ width: `${width}em` }} aria-hidden>
      {[...word].map((letter, i) => (
        <span key={i} className={styles.letter} style={initial[i]}>
          {letter}
        </span>
      ))}
    </span>
  );
}
