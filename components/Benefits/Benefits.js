import Image from 'next/image';
import Link from 'next/link';
import styles from './Benefits.module.css';

const checks = [
  'Mark a 30-question paper in under 2 minutes',
  'Review AI suggestions, not start from scratch',
  'Submit or override any mark with one click',
];

export default function Benefits() {
  return (
    <section className={`section ${styles.section}`} id="benefits">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className="eyebrow eyebrow--green">Designed for teachers</span>
            <h2>Your teachers will<br />actually want to use it</h2>
            <p>Markr fits the way teachers already work. No steep learning curve — just a faster, smarter way to mark assessments so they can focus on what matters.</p>
            <ul className={styles.checklist}>
              {checks.map(c => (
                <li key={c}>
                  <Image src="/assets/icons/check_circle.svg" alt="" width={20} height={20} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <Link href="#subscribe" className="btn btn--gradient">Get early access</Link>
          </div>
          <div className={styles.right}>
            <Image src="/assets/photos/benefits_image.jpg" alt="Teacher using Markr" width={560} height={480} className={styles.img} />
          </div>
        </div>
      </div>
    </section>
  );
}
