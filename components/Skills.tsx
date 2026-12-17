import type { CSSProperties, ReactNode } from 'react';
import { Heading } from './Heading';
import styles from './Skills.module.css';

const skills: { name: string; text: string; tilt: number; title: ReactNode }[] = [
  {
    name: 'Motion graphics',
    text: 'Product and brand films in After Effects',
    tilt: -1.4,
    title: (
      <>
        {[...'Motion'].map((letter, i) => (
          <span key={i} className={styles.wave} style={{ '--index': i } as CSSProperties}>
            {letter}
          </span>
        ))}
        <br />
        graphics
      </>
    ),
  },
  {
    name: 'Video editing',
    text: 'Explainers, Reels and Shorts in Premiere Pro',
    tilt: 1,
    title: (
      <>
        Video
        <br />
        edit
        <i className={`${styles.cut} ${styles.blade}`} />
        <span className={styles.snap}>ing</span>
      </>
    ),
  },
  {
    name: '2D animation',
    text: 'Diagrams, type and characters',
    tilt: -0.7,
    title: (
      <span className={styles.onion}>
        2D
        <br />
        animation
      </span>
    ),
  },
  {
    name: 'Event flyers',
    text: 'Club nights, live music, food and drinks',
    tilt: 1.2,
    title: (
      <span className={styles.flap}>
        Event
        <br />
        flyers
      </span>
    ),
  },
  {
    name: 'AI video and images',
    text: 'Characters, presenters and product shots',
    tilt: -1,
    title: (
      <>
        AI video
        <br />
        <span className={styles.type}>and images</span>
        <i className={`${styles.cut} ${styles.caret}`} />
      </>
    ),
  },
  {
    name: 'Photo editing',
    text: 'Portraits and event guests',
    tilt: 0.8,
    title: (
      <span className={styles.grade}>
        Photo
        <br />
        editing
      </span>
    ),
  },
];

export function Skills() {
  return (
    <section className="section" data-section="Skills" data-tone="yellow">
      <Heading accent="make">What I</Heading>

      <div className={styles.grid}>
        {skills.map(({ name, text, tilt, title }, i) => (
          <div key={name} data-reveal="pop" style={{ '--index': i } as CSSProperties}>
            <article className={styles.sticker} style={{ rotate: `${tilt}deg` }}>
              <h3 aria-label={name}>{title}</h3>
              <p>{text}</p>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
