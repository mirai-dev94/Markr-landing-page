import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Impact.module.css';

const stats = [
  { value: 60,  suffix: '%', label: 'average reduction in marking time' },
  { value: 94,  suffix: '%', label: 'AI-to-teacher agreement rate' },
  { value: 200, suffix: '+', label: 'schools already onboard' },
  { value: 8,   suffix: '×', label: 'faster than manual marking' },
];

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const t0 = performance.now();
        const tick = (now) => {
          const p = Math.min((now - t0) / 1400, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(ease * value) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [value, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export default function Impact() {
  return (
    <section className={`section ${styles.section}`} id="impact">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imgWrap}>
            <Image src="/assets/photos/impact_image.jpg" alt="Students in classroom" width={560} height={480} className={styles.img} />
          </div>
          <div className={styles.content}>
            <span className="eyebrow eyebrow--blue">Real impact in real classrooms</span>
            <h2>Teachers get 5 hours<br />back every week</h2>
            <p>Markr is already in over 200 Australian schools. Teachers tell us they spend that reclaimed time on small-group intervention, lesson planning, and the students who need them most.</p>
            <div className={styles.stats}>
              {stats.map(s => (
                <div key={s.label} className={styles.stat}>
                  <div className={styles.num}><Counter value={s.value} suffix={s.suffix} /></div>
                  <div className={styles.label}>{s.label}</div>
                </div>
              ))}
            </div>
            <Link href="#subscribe" className="btn btn--gradient">Subscribe for updates</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
