import { useState } from 'react';
import Link from 'next/link';
import styles from './FAQ.module.css';

const faqs = [
  { q: 'Is Markr suitable for all year levels?',       a: 'Yes. Markr supports K–12 across all major Australian curriculum learning areas. Assessment complexity and rubric depth scale automatically to the year level you select.' },
  { q: 'How accurate is the AI marking?',              a: 'Our AI achieves 94% agreement with experienced Australian teachers on extended response tasks. For objective question types (multiple choice, short answer), accuracy is 99%+. All AI marks are reviewed and approved by a teacher before being visible to students.' },
  { q: 'Does it work with handwritten student work?',  a: 'Yes. Students can submit handwritten assessments by scanning or photographing their paper. Our OCR engine converts handwriting for AI marking with high accuracy, even for messy Year 7 cursive.' },
  { q: 'How does pricing work?',                       a: "Markr is priced per school, not per teacher or student — so you don't pay more as you scale. Contact us for a tailored quote. Most schools see positive ROI within the first term based on teacher time saved." },
  { q: 'Is our student data secure?',                  a: 'Absolutely. All data is stored in Australia (AWS Sydney region), encrypted at rest and in transit. We are SOC 2 Type II certified and never use student data to train our AI models.' },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className={`section ${styles.section}`} id="faq">
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.sidebar}>
            <span className="eyebrow eyebrow--blue">Frequently Ask Questions</span>
            <h2>Everything you need to know</h2>
            <p>Can&apos;t find what you&apos;re looking for? Reach out and we&apos;ll get back to you within one business day.</p>
            <Link href="mailto:hello@markr.edu.au" className={`btn btn--outline ${styles.contactBtn}`}>Contact us</Link>
          </div>
          <div className={styles.list}>
            {faqs.map((faq, i) => (
              <div key={i} className={styles.item}>
                <button className={styles.q} onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}>
                  <span>{faq.q}</span>
                  <svg className={`${styles.chevron} ${open === i ? styles.up : ''}`} width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <div className={`${styles.a} ${open === i ? styles.aOpen : ''}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
