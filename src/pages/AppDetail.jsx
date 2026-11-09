import React, { useEffect } from 'react';
import { 
  ArrowLeft, 
  Smartphone, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  Terminal, 
  Cpu, 
  AlertTriangle,
  FileCode2,
  Download,
  AlertCircle
} from 'lucide-react';
import Container from '../components/layout/Container';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HUDFrame from '../components/ui/HUDFrame';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import StatusIndicator from '../components/ui/StatusIndicator';
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';
import TravelingBeam from '../components/motion/TravelingBeam';

import { appsData } from '../data/appsData';
import styles from './AppDetail.module.css';

export const AppDetail = ({ slug, onNavigate }) => {
  const app = appsData.find((a) => a.slug === slug || a.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const handleBackToApps = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('apps');
    } else {
      window.location.hash = 'apps';
    }
  };

  if (!app) {
    return (
      <div className={styles.page}>
        <Navbar activeSection="apps" />
        <main className={styles.main}>
          <Container size="default">
            <div className={styles.notFoundContainer}>
              <HUDFrame label="STORE FAULT // APPLICATION NOT FOUND" cornerMarks accent>
                <div className={styles.notFoundContent}>
                  <AlertCircle size={44} className={styles.faultIcon} />
                  <h1 className={styles.faultTitle}>Application Not Located</h1>
                  <p className={styles.faultDesc}>
                    The application identifier <code>{slug}</code> is not registered in the sovereign APK distribution directory.
                  </p>
                  <div style={{ marginTop: 'var(--space-6)' }}>
                    <Button
                      variant="primary"
                      leftIcon={<ArrowLeft size={14} />}
                      onClick={handleBackToApps}
                    >
                      Return to App Store
                    </Button>
                  </div>
                </div>
              </HUDFrame>
            </div>
          </Container>
        </main>
        <Footer />
      </div>
    );
  }

  const isDevelopment = app.status === 'in_development' || !app.downloadUrl;

  return (
    <div className={styles.page}>
      <Navbar activeSection="apps" onSelectSection={(id) => {
        window.location.hash = id === 'home' ? 'home' : id;
      }} />

      <main className={styles.main}>
        <Container size="default">
          {/* Top Navigation & Breadcrumbs */}
          <div className={styles.breadcrumbBar}>
            <a
              href="#apps"
              onClick={handleBackToApps}
              className={styles.backButton}
              data-cursor="interactive"
            >
              <ArrowLeft size={14} /> Back to Personal App Store
            </a>
            <TechnicalLabel indicator="dot" color="primary">
              <TextScramble text={`APP.SPEC // ${app.slug.toUpperCase()}`} />
            </TechnicalLabel>
          </div>

          {/* App Header Banner */}
          <section className={styles.headerSection}>
            <ScrollReveal direction="up">
              <HUDFrame
                label={`SOVEREIGN APPLICATION // ${app.platform.toUpperCase()}`}
                headerMeta={`PACKAGE // ${app.packageId || 'UNASSIGNED'}`}
                cornerMarks
                accent={app.slug === 'klyro'}
                className={styles.headerHUD}
              >
                <TravelingBeam orientation="horizontal" duration={6} />
                <div className={styles.headerInner}>
                  <div className={styles.identityGroup}>
                    <div className={styles.appIconBox} aria-hidden="true">
                      <Smartphone size={38} className={styles.phoneIcon} />
                    </div>
                    <div className={styles.titleArea}>
                      <div className={styles.categoryRow}>
                        <span className={styles.categoryBadge}>{app.category}</span>
                        <span className={styles.platformBadge}>{app.platform}</span>
                      </div>
                      <h1 className={styles.appName}>{app.name}</h1>
                      <p className={styles.appTagline}>{app.tagline}</p>
                    </div>
                  </div>

                  <div className={styles.headerStatusBox}>
                    <StatusIndicator
                      status="development"
                      label={app.badgeText || 'In Development'}
                    />
                    <span className={styles.versionMeta}>
                      Version: {app.currentVersion}
                    </span>
                    <span className={styles.targetMeta}>
                      Target: {app.targetAndroid}
                    </span>
                  </div>
                </div>

                {/* Primary Action & Authenticity Notice */}
                <div className={styles.actionStrip}>
                  <div className={styles.actionLeft}>
                    {isDevelopment ? (
                      <Button
                        variant="secondary"
                        size="md"
                        disabled
                        leftIcon={<Lock size={15} />}
                      >
                        APK In Development — Download Coming Soon
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        size="md"
                        leftIcon={<Download size={16} />}
                        onClick={() => window.open(app.downloadUrl, '_blank')}
                      >
                        Download Official Signed APK
                      </Button>
                    )}
                  </div>

                  <div className={styles.authenticityBadge}>
                    <ShieldCheck size={16} className={styles.shieldIcon} />
                    <span>
                      {isDevelopment
                        ? 'Pre-release software. No fake download numbers or artificial star ratings.'
                        : 'Official signed release with cryptographic SHA-256 verification.'}
                    </span>
                  </div>
                </div>
              </HUDFrame>
            </ScrollReveal>
          </section>

          {/* Two-Column Detail Grid */}
          <div className={styles.contentLayout}>
            {/* Main Column */}
            <div className={styles.mainColumn}>
              {/* Executive Overview */}
              <ScrollReveal direction="up" delay={50}>
                <section className={styles.sectionBlock}>
                  <h2 className={styles.sectionHeading}>
                    <span className={styles.headingNum}>01.</span> Application Overview
                  </h2>
                  <p className={styles.paragraphText}>
                    {app.fullDescription || app.description}
                  </p>
                </section>
              </ScrollReveal>

              {/* Problem Statement & Solution */}
              {(app.problemStatement || app.solutionOverview) && (
                <ScrollReveal direction="up" delay={100}>
                  <div className={styles.problemSolutionGrid}>
                    {app.problemStatement && (
                      <Card className={styles.specCard}>
                        <div className={styles.cardHeaderSmall}>
                          <AlertTriangle size={16} className={styles.accentIcon} />
                          <h3 className={styles.cardSubheading}>Creator Problem</h3>
                        </div>
                        <p className={styles.cardBodyText}>{app.problemStatement}</p>
                      </Card>
                    )}

                    {app.solutionOverview && (
                      <Card className={styles.specCard} accent>
                        <div className={styles.cardHeaderSmall}>
                          <Cpu size={16} className={styles.accentIconPrimary} />
                          <h3 className={styles.cardSubheading}>Klyro Engine Solution</h3>
                        </div>
                        <p className={styles.cardBodyText}>{app.solutionOverview}</p>
                      </Card>
                    )}
                  </div>
                </ScrollReveal>
              )}

              {/* Core Features */}
              {app.features && app.features.length > 0 && (
                <ScrollReveal direction="up" delay={150}>
                  <section className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.headingNum}>02.</span> Targeted Capabilities
                    </h2>
                    <ul className={styles.featuresList}>
                      {app.features.map((feature, idx) => (
                        <li key={idx} className={styles.featureRow}>
                          <CheckCircle2 size={16} className={styles.checkIcon} />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </ScrollReveal>
              )}

              {/* Planned Capabilities */}
              {app.plannedCapabilities && app.plannedCapabilities.length > 0 && (
                <ScrollReveal direction="up" delay={200}>
                  <section className={styles.sectionBlock}>
                    <h2 className={styles.sectionHeading}>
                      <span className={styles.headingNum}>03.</span> Architecture & Technology Highlights
                    </h2>
                    <div className={styles.capabilitiesGrid}>
                      {app.plannedCapabilities.map((item, idx) => (
                        <Card key={idx} className={styles.capCard}>
                          <div className={styles.capHeader}>
                            <FileCode2 size={15} className={styles.accentIconPrimary} />
                            <h4 className={styles.capTitle}>{item.title}</h4>
                          </div>
                          <p className={styles.capDetail}>{item.detail}</p>
                        </Card>
                      ))}
                    </div>
                  </section>
                </ScrollReveal>
              )}
            </div>

            {/* Sidebar Column: Specifications & Integrity */}
            <aside className={styles.sidebarColumn}>
              <ScrollReveal direction="up" delay={100}>
                <HUDFrame label="SPEC SHEET // PACKAGE METADATA" cornerMarks>
                  {/* System Requirements */}
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>SYSTEM SPECIFICATIONS</span>
                    <div className={styles.attrList}>
                      {(app.technicalSpecs || []).map((spec, idx) => (
                        <div key={idx} className={styles.attrRow}>
                          <span className={styles.attrKey}>{spec.key}</span>
                          <span className={styles.attrVal}>{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cryptographic Integrity */}
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>INTEGRITY & TAMPER CHECK</span>
                    <div className={styles.checksumBox}>
                      <span className={styles.checksumKey}>SHA-256 CHECKSUM</span>
                      <code className={styles.checksumVal}>
                        {app.sha256Checksum || 'Generated upon verified build release'}
                      </code>
                    </div>
                    <p className={styles.securityText}>
                      {app.securityNotice ||
                        'Official builds are signed with author certificate for direct Android verification.'}
                    </p>
                  </div>

                  {/* Sideloading Instructions */}
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>DIRECT SIDELOAD GUIDE</span>
                    <ol className={styles.installSteps}>
                      <li>Download the signed APK directly from this page when available.</li>
                      <li>In Android Settings, allow installation from your browser or file manager.</li>
                      <li>Verify the SHA-256 checksum against this page to guarantee binary authenticity.</li>
                      <li>Launch the app with zero advertising or intrusive telemetry.</li>
                    </ol>
                  </div>

                  {/* Pre-release Roadmap Note */}
                  <div className={styles.noteNotice}>
                    <Terminal size={14} className={styles.terminalIcon} />
                    <span>{app.releaseNotes}</span>
                  </div>
                </HUDFrame>
              </ScrollReveal>
            </aside>
          </div>
        </Container>
      </main>

      <Footer />
    </div>
  );
};

export default AppDetail;
