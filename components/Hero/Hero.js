import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <h1>Mark smarter.<br />Teach better.</h1>
            <p>Markr gives your teachers AI-powered tools to create, assign and automatically mark assessments — so they spend less time on paperwork and more time on the students who need them.</p>
            <div className={styles.btns}>
              <Link href="#subscribe" className="btn btn--gradient">Request Access</Link>
              <Link href="#how-it-works" className="btn btn--outline-white">Watch Demo</Link>
            </div>
          </div>
          <div className={styles.right}>
            <Image
              src="/assets/photos/Hero_image.png"
              alt="Markr dashboard"
              width={720}
              height={540}
              priority
              className={styles.img}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
