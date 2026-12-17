import styles from './Heading.module.css';

export function Heading({ children, accent }: { children: string; accent: string }) {
  return (
    <h2 className={styles.heading} data-observe>
      {children} <span className={styles.accent}>{accent}</span>
    </h2>
  );
}
