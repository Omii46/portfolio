import Image from 'next/image';
import type { CSSProperties } from 'react';
import type { Layout, WorkGroup, WorkItem, WorkSection } from '@/data/portfolio';
import { Heading } from './Heading';
import styles from './Work.module.css';

const sizes: Record<Layout, string> = {
  five: '(max-width: 640px) 92vw, (max-width: 960px) 46vw, 240px',
  four: '(max-width: 760px) 46vw, 300px',
  three: '(max-width: 640px) 92vw, 410px',
  tall: '(max-width: 640px) 92vw, 410px',
  feature: '(max-width: 760px) 92vw, 860px',
  featureRight: '(max-width: 760px) 92vw, 860px',
  pair: '(max-width: 960px) 46vw, 320px',
  quad: '(max-width: 960px) 46vw, 280px',
  photos: '(max-width: 760px) 46vw, 300px',
};

function PlayBadge() {
  return (
    <svg className={styles.badge} viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="20" />
      <path d="M16 12.8v14.4L27.5 20z" />
    </svg>
  );
}

interface CardProps extends Pick<WorkGroup, 'layout' | 'enter' | 'loop'> {
  item: WorkItem;
  index: number;
}

function Card({ item, index, layout, enter, loop }: CardProps) {
  const { image, title, href, views } = item;
  const motion = {
    'data-reveal': enter,
    'data-loop': loop,
    style: { '--index': index } as CSSProperties,
  };
  const picture = (
    <div className={styles.frame} data-frame>
      <Image src={`/img/${image}.jpg`} alt={href ? '' : title} fill sizes={sizes[layout]} />
      {href && <PlayBadge />}
    </div>
  );

  if (!href) {
    return (
      <div className={styles.card} {...motion}>
        {picture}
      </div>
    );
  }

  return (
    <a className={styles.card} href={href} {...motion}>
      {picture}
      <span className={styles.caption}>
        <span className={styles.title}>{title}</span>
        {views && <b>{views}</b>}
      </span>
    </a>
  );
}

export function Work({ id, name, tone, title, accent, intro, sideBySide, groups }: WorkSection) {
  return (
    <section id={id} className="section" data-section={name} data-tone={tone}>
      <div className={styles.head}>
        <Heading accent={accent}>{title}</Heading>
        <p>{intro}</p>
      </div>

      <div className={sideBySide ? styles.sideBySide : styles.groups}>
        {groups.map(({ layout, enter, loop, items }) => (
          <div key={layout} className={`${styles.grid} ${styles[layout]}`}>
            {items.map((item, i) => (
              <Card key={item.image} item={item} index={i} layout={layout} enter={enter} loop={loop} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
