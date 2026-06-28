import Image from 'next/image';
import Link from 'next/link';
import styles from './HowItWorks.module.css';

const steps = [
  { icon: '/assets/icons/hiw-create.png', title: 'Step 1 — Create', desc: 'Build assessments from 1,000+ curriculum-aligned templates or let AI generate questions based on the learning outcomes you select. Share templates across your whole department.' },
  { icon: '/assets/icons/hiw-assign.png', title: 'Step 2 — Assign',  desc: 'Send to any class, year group, or individual student in one click. Students complete work online or on paper. No printing, no collect-and-count, no spreadsheet tracking.' },
  { icon: '/assets/icons/hiw-mark.png',   title: 'Step 3 — Mark',   desc: 'AI marks multiple choice, short answers, and extended responses in seconds. Teachers review suggestions, adjust where needed, and approve with one click. Human judgment stays at the centre.' },
  { icon: '/assets/icons/hiw-track.png',  title: 'Step 4 — Track',  desc: 'Individual and cohort dashboards show growth across subjects, strands, and terms. Spot students at risk early. Export ready-made reports for parent nights, NAPLAN prep, or board presentations.' },
];

export default function HowItWorks() {
  return (
    <section className={`section ${styles.section}`} id="how-it-works">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <span className="eyebrow eyebrow--blue">How it works</span>
            <h2>From question to marked paper in minutes</h2>
            <div className={styles.btns}>
              <Link href="#subscribe" className="btn btn--gradient">Get started</Link>
              <Link href="#features" className={styles.textLink}>View features <span aria-hidden="true">›</span></Link>
            </div>
          </div>
          <div className={styles.steps}>
            {steps.map((s, i) => (
              <div key={i} className={styles.step}>
                <div className={styles.iconCol}>
                  <Image src={s.icon} alt={s.title} width={50} height={50} className={styles.icon} />
                  {i < steps.length - 1 && <div className={styles.line} />}
                </div>
                <div className={styles.body}>
                  <h4 className={styles.title}>{s.title}</h4>
                  <p className={styles.desc}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
