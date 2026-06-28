import Image from 'next/image';
import styles from './Features.module.css';

const features = [
  { icon: '/assets/icons/features_icon-auto-marking.svg',       title: 'AI marking that teachers trust',       desc: 'Mark multiple choice, short answers, and extended responses in seconds. Our AI achieves 94% agreement with experienced Australian teachers. Teachers review and override at any time.' },
  { icon: '/assets/icons/features_icon-assessment-builder.svg', title: 'Build in minutes, not hours',          desc: 'Start from a blank canvas or choose from 1,000+ curriculum-aligned templates across every learning area and year level. Share templates across your whole department.' },
  { icon: '/assets/icons/features_icon-progress-tracking.svg',  title: "See every student's trajectory",      desc: 'Individual and cohort dashboards show growth across subjects, strands, and terms at a glance. Spot students at risk early — before small gaps become big problems.' },
  { icon: '/assets/icons/features_icon-curriculum-aligned.svg', title: 'Always audit-ready',                  desc: 'Every assessment is automatically tagged to Australian Curriculum v9 content descriptions and achievement standards. Stay compliant with zero extra admin effort.' },
  { icon: '/assets/icons/features_icon-school-reporting.svg',   title: 'Data your board will actually want',  desc: 'Real-time dashboards for principals and curriculum leaders — across year groups, subjects, and classes. Export board-ready reports in one click, no formatting required.' },
  { icon: '/assets/icons/features_icon-data-security.svg',      title: 'Student data stays in Australia',     desc: "All data is hosted in AWS Sydney, encrypted at rest and in transit. We're SOC 2 Type II certified and never use student data to train our models. Privacy-first, always." },
];

export default function Features() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow--blue">Features</span>
          <h2>Everything your assessment<br />process needs</h2>
          <p>Built specifically for K–12 with Australian teachers, for Australian classrooms.</p>
        </div>
        <div className={styles.grid}>
          {features.map(f => (
            <div key={f.title} className={styles.card}>
              <Image src={f.icon} alt={f.title} width={52} height={52} className={styles.icon} />
              <h3 className={styles.cardTitle}>{f.title}</h3>
              <p className={styles.cardDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
