import React from 'react';
import { ArrowUp } from 'lucide-react';
import Container from './Container';
import styles from './Footer.module.css';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <Container size="default">
        <div className={styles.inner}>
          <div className={styles.topRow}>
            <div className={styles.brandGroup}>
              <span className={styles.brandName}>RUDRA PRAKASH</span>
              <span className={styles.brandMotto}>// PERSONAL PORTFOLIO & APP STORE</span>
            </div>

            <button
              type="button"
              className={styles.backToTop}
              onClick={scrollToTop}
              aria-label="Scroll back to top"
            >
              <span>TOP</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.bottomRow}>
            <span>PHASE 1 FOUNDATION PREVIEW</span>
            <span>DESIGN SYSTEM & REUSABLE HUD PRIMITIVES</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
