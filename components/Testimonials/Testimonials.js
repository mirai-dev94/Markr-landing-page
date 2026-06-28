import Image from 'next/image';
import styles from './Testimonials.module.css';

const testimonials = [
  { quote: '"We cut marking time by 60% in the first term. Teachers are less burnt out and our assessment data is actually useful now. It\'s the first EdTech tool our staff have genuinely asked to keep."', avatar: '/assets/photos/testimonial_Avatar_Image_01.png', name: 'Sarah Mitchell', role: 'Deputy Principal, Riverside Grammar' },
  { quote: '"The curriculum alignment feature alone saved our heads of department hours of planning each week. Markr pays for itself by the end of week two."', avatar: '/assets/photos/testimonial_Avatar_Image_02.png', name: 'James Tran', role: 'Head of Curriculum, Northside College' },
  { quote: '"I was sceptical that AI could mark Year 10 essays. After seeing it in action — with teacher review built in — I\'m a convert. The accuracy is genuinely impressive."', avatar: '/assets/photos/testimonial_Avatar_Image_03.png', name: 'Dr. Priya Nair', role: "Principal, St Clare's Academy" },
];

export default function Testimonials() {
  return (
    <section className={`section ${styles.section}`} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <h2>Loved by teachers. Trusted by<br />principals.</h2>
          <p>Hear from the school leaders who&apos;ve already made the switch.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div className={styles.avatar}><Image src={t.avatar} alt={t.name} width={44} height={44} /></div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
