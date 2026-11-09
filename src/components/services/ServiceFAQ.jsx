import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SERVICE_FAQS } from '../../data/servicesData';
import { useSound } from '../../context/SoundContext';
import styles from './ServiceFAQ.module.css';

export const ServiceFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const { play } = useSound();

  const toggleItem = (idx) => {
    play('toggle');
    setOpenIndex(prev => (prev === idx ? null : idx));
  };

  return (
    <section className={styles.faqContainer} aria-label="Frequently Asked Questions">
      <div className={styles.faqHeader}>
        <span className={styles.sectionTag}>KNOWLEDGE BASE // FAQ</span>
        <h3 className={styles.sectionTitle}>Frequently Asked Questions</h3>
        <p className={styles.sectionSubtitle}>
          Clear and transparent answers regarding our packages, deliverables, hosting, and terms.
        </p>
      </div>

      <div className={styles.accordionList} role="region" aria-label="FAQ Accordion">
        {SERVICE_FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const headingId = `faq-heading-${idx}`;
          const panelId = `faq-panel-${idx}`;

          return (
            <div
              key={idx}
              className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ''}`}
            >
              <button
                type="button"
                id={headingId}
                className={styles.faqQuestionBtn}
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span className={styles.questionText}>
                  {idx + 1}. {item.q}
                </span>
                <ChevronDown
                  size={18}
                  className={`${styles.toggleIcon} ${isOpen ? styles.iconRotated : ''}`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={headingId}
                  className={styles.faqAnswer}
                >
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ServiceFAQ;
