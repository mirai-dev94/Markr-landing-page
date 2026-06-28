import Image from 'next/image';
import styles from './ProductOverview.module.css';

const callouts = [
  { icon: '/assets/icons/assignment_add.svg', title: 'Assessment builder',  desc: 'Create from templates or generate with AI in minutes' },
  { icon: '/assets/icons/bolt.svg',           title: 'AI marking engine',   desc: 'Instant suggested marks with one-click teacher approval' },
  { icon: '/assets/icons/dashboard.svg',      title: 'Live dashboards',     desc: 'Individual and cohort progress across every subject' },
  { icon: '/assets/icons/desktop_mac.svg',    title: '1-click reporting',   desc: 'Board-ready PDF exports for any class, cohort or date range' },
];

export default function ProductOverview() {
  return (
    <section className={`section ${styles.section}`} id="overview">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--blue">Product overview</span>
          <h2>One platform for your whole<br />assessment workflow</h2>
          <p>From creating a question set to tracking class growth over a term — Markr brings it all into one clean, teacher-friendly interface.</p>
        </div>
        <div className={styles.layout}>
          <div className={styles.col}>
            {callouts.slice(0,2).map(c => (
              <div key={c.title} className={styles.callout}>
                <Image src={c.icon} alt={c.title} width={32} height={32} />
                <h4 className={styles.calloutTitle}>{c.title}</h4>
                <p className={styles.calloutDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
          <div className={styles.imgWrap}>
            <Image src="/assets/photos/productoverview_image.png" alt="Markr product" width={480} height={360} className={styles.img} />
          </div>
          <div className={styles.col}>
            {callouts.slice(2).map(c => (
              <div key={c.title} className={styles.callout}>
                <Image src={c.icon} alt={c.title} width={32} height={32} />
                <h4 className={styles.calloutTitle}>{c.title}</h4>
                <p className={styles.calloutDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
