import type { CSSProperties } from 'react';
import { tools } from '@/data/portfolio';
import { Heading } from './Heading';
import styles from './About.module.css';

export function About() {
  return (
    <section id="about" className="section" data-section="About" data-tone="white">
      <div className={styles.grid}>
        <div className={styles.story}>
          <Heading accent="motion">Four years of</Heading>
          <p className={styles.lead}>
            I’m Omkar, a motion graphic designer and video editor with 4+ years in motion graphics, video
            editing and social media content. I build in After Effects and Premiere Pro, and use AI tools to
            generate video and images.
          </p>
          <p className={styles.education}>
            BA, Lords Universal College, 2022. UI/UX Designer Diploma.
            <br />
            English, Hindi and Marathi.
          </p>
        </div>

        <div>
          <h3 className={styles.label}>Software</h3>
          <ul className={styles.tools} data-observe>
            {tools.map((tool, i) => (
              <li key={tool} style={{ '--index': i, fontWeight: 900 - i * 100 } as CSSProperties}>
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
