'use client';

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from 'react';

interface MotionState {
  motion: boolean;
  setMotion: (motion: boolean) => void;
}

const MotionContext = createContext<MotionState>({ motion: true, setMotion: () => {} });

export const useMotion = () => useContext(MotionContext);

const REDUCED = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void) => {
  const query = matchMedia(REDUCED);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

const STAGGER = 80;

function observeReveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        const element = target as HTMLElement;
        element.toggleAttribute('data-visible', isIntersecting);
        if (!isIntersecting || element.hasAttribute('data-entered')) continue;
        element.style.setProperty('--delay', `${order++ * STAGGER}ms`);
        element.setAttribute('data-entered', '');
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
  );

  document
    .querySelectorAll('[data-reveal], [data-observe]')
    .forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribe,
    () => matchMedia(REDUCED).matches,
    () => false,
  );
  const [choice, setMotion] = useState<boolean | null>(null);
  const motion = choice ?? !reduced;

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
  }, [motion]);

  useEffect(observeReveals, []);

  const value = useMemo(() => ({ motion, setMotion }), [motion]);

  return <MotionContext value={value}>{children}</MotionContext>;
}
