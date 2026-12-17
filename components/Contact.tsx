import { contactLinks } from '@/data/portfolio';
import { KineticWord } from './KineticWord';
import styles from './Contact.module.css';

const WIDTHS = [0.7, 0.78, 0.9, 1.08, 1.36];
const POSES = WIDTHS.map((_, shift) => WIDTHS.map((_, i) => WIDTHS[(i + shift) % WIDTHS.length]));

export function Contact() {
  return (
    <section id="contact" className="section" data-section="Contact" data-tone="yellow">
      <div className={styles.hello}>
        <h2 aria-label="Hello">
          <KineticWord word="HELLO" poses={POSES} width={3.3} hold={0.8} move={0.6} />
        </h2>
      </div>

      <div className={styles.details}>
        <p>Have a product, a brand or an event that needs to move? Write to me.</p>
        <ul>
          {contactLinks.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>
                {label}
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 18 18 6M8 6h10v10" />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
