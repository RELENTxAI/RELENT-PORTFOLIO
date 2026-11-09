import React from 'react';
import { ArrowLeft, Shield } from 'lucide-react';
import Container from '../../components/layout/Container';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import TechnicalLabel from '../../components/ui/TechnicalLabel';
import styles from './LegalPage.module.css';

export const PrivacyPolicy = ({ onNavigate }) => {
  return (
    <div className={styles.page}>
      <Navbar />

      <main className={styles.main}>
        <Container size="default">
          <div className={styles.contentCard}>
            <div className={styles.headerRow}>
              <button
                type="button"
                className={styles.backBtn}
                onClick={() => onNavigate ? onNavigate('home') : (window.location.hash = '#/home')}
                data-cursor="interactive"
              >
                <ArrowLeft size={14} />
                <span>RETURN HOME</span>
              </button>

              <TechnicalLabel indicator="dot" color="primary">
                LEGAL COMPLIANCE // 2026
              </TechnicalLabel>
            </div>

            <h1 className={styles.title}>Privacy Policy</h1>
            <span className={styles.lastUpdated}>// LAST REVISED: NOVEMBER 2026</span>

            <div className={styles.articleBody}>
              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>01 //</span>
                  <span>Information We Collect</span>
                </h2>
                <p>
                  This personal portfolio and application distribution platform is designed with a strict privacy-first architecture. 
                  We do not run tracking cookies, third-party advertising pixels, or behavioral monitoring scripts. 
                  Standard web server telemetry (IP address, user agent, requested URL) may be processed in transient memory for basic security and DDoS defense.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>02 //</span>
                  <span>Local Storage & Audio Preferences</span>
                </h2>
                <p>
                  We store your explicit interface preferences (such as audio synthesizer mute/unmute state) purely inside your browser's local storage (`localStorage`). 
                  This preference never leaves your machine and is never transmitted to any external analytics service.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>03 //</span>
                  <span>Contact Form Inquiries</span>
                </h2>
                <p>
                  When you initiate an inquiry via our contact gateway, information provided (name, email, message) is formatted directly into a standard mailto dispatch or sent securely to the owner's verified inbox for direct communication. Your details are never sold, rented, or shared with third parties.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>04 //</span>
                  <span>Application Distribution & Security</span>
                </h2>
                <p>
                  Applications listed in the Personal App Store (such as Klyro) adhere to verified binary release standards. In-development apps do not execute mock downloads or solicit telemetry until production releases are signed and verified.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
