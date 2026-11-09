import React from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import Container from '../../components/layout/Container';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import TechnicalLabel from '../../components/ui/TechnicalLabel';
import styles from './LegalPage.module.css';

export const TermsOfService = ({ onNavigate }) => {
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
                TERMS OF USE // 2026
              </TechnicalLabel>
            </div>

            <h1 className={styles.title}>Terms of Service</h1>
            <span className={styles.lastUpdated}>// LAST REVISED: NOVEMBER 2026</span>

            <div className={styles.articleBody}>
              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>01 //</span>
                  <span>Platform Scope & Purpose</span>
                </h2>
                <p>
                  This digital platform represents the verified personal portfolio, creative engineering showcases, and sovereign software distribution portal of Rudra Prakash. Access to this platform is provided for informational, testing, and professional inquiry purposes.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>02 //</span>
                  <span>Intellectual Property & Code Rights</span>
                </h2>
                <p>
                  All custom code, original architectural patterns, brand identifiers, and UI systems on this site are protected by applicable intellectual property rights. Public source repositories linked herein are subject to their respective open-source licenses (e.g., MIT, Apache 2.0) specified in each repository.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>03 //</span>
                  <span>Software Releases & In-Development Artifacts</span>
                </h2>
                <p>
                  Applications flagged with "In Development" (such as Klyro) are displayed for architectural preview and capability disclosure only. Unreleased binaries are not distributed, and no warranties are implied until official production distribution occurs.
                </p>
              </div>

              <div className={styles.sectionBlock}>
                <h2 className={styles.sectionHeading}>
                  <span className={styles.headingBullet}>04 //</span>
                  <span>Limitation of Liability</span>
                </h2>
                <p>
                  The platform, its demonstrations, and code showcases are provided "as-is" without warranty of any kind. Under no circumstances shall the platform owner be liable for any direct, indirect, or consequential damages resulting from the use or inability to use this platform.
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

export default TermsOfService;
