import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <div className="container">
          <div className={styles.inner}>
            <Link href="/" className={styles.logo}>
              <Image src="/assets/logos/markr-logo-white.png" alt="Markr" width={130} height={38} priority />
            </Link>
            <div className={styles.right}>
              <ul className={styles.links}>
                <li><Link href="#overview">Product</Link></li>
                <li><Link href="#how-it-works">How it works</Link></li>
                <li><Link href="#features">Features</Link></li>
                <li><Link href="#faq">FAQs</Link></li>
              </ul>
              <div className={styles.actions}>
                <Link href="#subscribe" className={`btn btn--outline-white ${styles.signupBtn}`}>Sign up</Link>
                <Link href="#subscribe" className="btn btn--gradient">Request Access</Link>
              </div>
            </div>
            <button className={styles.hamburger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
              {open
                ? <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M4 4L16 16M16 4L4 16" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
                : <svg width="22" height="16" viewBox="0 0 22 16" fill="none"><path d="M1 1H21M1 8H21M1 15H21" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
              }
            </button>
          </div>
        </div>
      </nav>
      {open && (
        <div className={styles.mobileMenu}>
          <Link href="#overview"     onClick={() => setOpen(false)}>Product</Link>
          <Link href="#how-it-works" onClick={() => setOpen(false)}>How it works</Link>
          <Link href="#features"     onClick={() => setOpen(false)}>Features</Link>
          <Link href="#faq"          onClick={() => setOpen(false)}>FAQs</Link>
          <div className={styles.mobileActions}>
            <Link href="#subscribe" className="btn btn--outline-white" onClick={() => setOpen(false)}>Sign up</Link>
            <Link href="#subscribe" className="btn btn--gradient"      onClick={() => setOpen(false)}>Request Access</Link>
          </div>
        </div>
      )}
    </header>
  );
}
