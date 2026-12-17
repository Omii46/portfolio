import type { CSSProperties } from 'react';
import { timeline } from '@/data/portfolio';
import { Heading } from './Heading';
import styles from './Jobs.module.css';

const { months, years, jobs } = timeline;

export function Jobs() {
  return (
    <section className="section" data-section="Jobs" data-tone="ink">
      <Heading accent="worked">Where I’ve</Heading>

      <div className={styles.timeline} data-observe>
        <div className={styles.years} aria-hidden>
          {years.map(({ label, month }) => (
            <span key={label} style={{ left: `${(month / months) * 100}%` }}>
              {label}
            </span>
          ))}
          <span className={styles.now}>Now</span>
        </div>

        {jobs.map(({ company, role, dates, work, color, start, length }) => {
          const bar = { '--start': start / months, '--length': length / months, '--color': color };
          const current = start + length === months;
          return (
            <div key={company} className={styles.job} style={bar as CSSProperties}>
              <div>
                <h3>{company}</h3>
                <p>{role}</p>
                <p className={styles.dates}>{dates}</p>
              </div>
              <div>
                <div className={styles.track}>
                  <span />
                </div>
                <p className={current ? styles.current : styles.work}>{work}</p>
              </div>
            </div>
          );
        })}

        <div className={styles.playhead} aria-hidden />
      </div>
    </section>
  );
}
