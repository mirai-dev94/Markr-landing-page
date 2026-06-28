import Image from 'next/image';
import Link from 'next/link';
import styles from './Footer.module.css';

const socials = [
  { icon: '/assets/social/Facebook.svg',  label: 'Facebook',  href: '#' },
  { icon: '/assets/social/Instagram.svg', label: 'Instagram', href: '#' },
  { icon: '/assets/social/X.svg',         label: 'X',         href: '#' },
  { icon: '/assets/social/LinkedIn.svg',  label: 'LinkedIn',  href: '#' },
  { icon: '/assets/social/Youtube.svg',   label: 'YouTube',   href: '#' },
];

const col1 = ['About us','Contact','Home','Features','Privacy'];
const col2 = ['Terms','Support','Careers','Policy','Accessibility'];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/"><Image src="/assets/logos/markr-logo-white.png" alt="Markr" width={120} height={36} /></Link>
            <div className={styles.block}>
              <p className={styles.label}>Address</p>
              <p className={styles.text}>Level 1, 12 Sample St, Sydney NSW 2000</p>
            </div>
            <div className={styles.block}>
              <p className={styles.label}>Contact</p>
              <a href="tel:18001234567" className={styles.link}>1800 123 4567</a>
              <a href="mailto:hello@example.com" className={styles.link}>hello@example.com</a>
            </div>
            <div className={styles.socials}>
              {socials.map(s => (
                <a key={s.label} href={s.href} className={styles.socialBtn} aria-label={s.label}>
                  <Image src={s.icon} alt={s.label} width={18} height={18} />
                </a>
              ))}
            </div>
          </div>
          <div className={styles.links}>
            <div className={styles.col}>{col1.map(l => <Link key={l} href="#" className={styles.navLink}>{l}</Link>)}</div>
            <div className={styles.col}>{col2.map(l => <Link key={l} href="#" className={styles.navLink}>{l}</Link>)}</div>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copy}>© 2025 Markr Pty Ltd. ABN 12 345 678 901. All rights reserved. Made in Australia 🇦🇺</p>
          <div className={styles.bottomLinks}>
            <Link href="#">Privacy policy</Link>
            <Link href="#">Terms of service</Link>
            <Link href="#">Cookie settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
