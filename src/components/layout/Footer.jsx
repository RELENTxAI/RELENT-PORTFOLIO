import React from 'react';
import { ArrowUp, Lock } from 'lucide-react';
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
              <span className={styles.brandMotto}>// CREATIVE TECHNOLOGY & APPLICATION PLATFORM</span>
            </div>

            <div className={styles.linkGroup}>
              <a href="#/services" className={styles.footerLink} data-cursor="interactive">
                Services
              </a>
              <span className={styles.separator}>•</span>
              <a
                href="https://wa.me/918908425487"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.footerLink}
                data-cursor="interactive"
                title="Chat with Rudra on WhatsApp"
              >
                WhatsApp
              </a>
              <span className={styles.separator}>•</span>
              <a href="#/privacy" className={styles.footerLink} data-cursor="interactive">
                Privacy Policy
              </a>
              <span className={styles.separator}>•</span>
              <a href="#/terms" className={styles.footerLink} data-cursor="interactive">
                Terms of Service
              </a>
              <span className={styles.separator}>•</span>
              <a href="#/preview" className={styles.footerLink} data-cursor="interactive">
                Specs
              </a>
              <span className={styles.separator}>•</span>
              <a href="#/admin" className={styles.adminLink} data-cursor="interactive" title="Private Administrative Gateway">
                <Lock size={11} />
                <span>Admin</span>
              </a>
            </div>

            <button
              type="button"
              className={styles.backToTop}
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              data-cursor="interactive"
            >
              <span>TOP</span>
              <ArrowUp size={14} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.bottomRow}>
            <span>© 2026 RUDRA PRAKASH. ALL RIGHTS RESERVED.</span>
            <span className={styles.systemTag}>SYS.VER // ASTRA // MOTION 2.5 // PRODUCTION READY</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
