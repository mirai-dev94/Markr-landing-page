import { useState } from 'react';
import styles from './Subscribe.module.css';

export default function Subscribe() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const handle = (e) => { e.preventDefault(); if (email) setSubmitted(true); };
  return (
    <section className={styles.section} id="subscribe">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.left}>
            <h2>Get product news and<br />early access</h2>
          </div>
          <div className={styles.right}>
            {submitted ? (
              <p className={styles.success}>✓ You&apos;re on the list! We&apos;ll be in touch soon.</p>
            ) : (
              <>
                <p>Join 3,000+ school leaders and curriculum experts who get Markr updates, research and early access invitations first.</p>
                <form className={styles.form} onSubmit={handle}>
                  <input className={styles.input} type="email" placeholder="Enter your email" value={email} onChange={e => setEmail(e.target.value)} required aria-label="Email address" />
                  <button type="submit" className={`btn btn--white ${styles.submitBtn}`}>Sign up</button>
                </form>
                <p className={styles.legal}>We respect your privacy. Your email will never be shared or sold. Unsubscribe at any time.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
