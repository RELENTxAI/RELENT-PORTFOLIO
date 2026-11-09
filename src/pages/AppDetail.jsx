import React, { useState, useEffect } from 'react';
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
import { appsService } from '../lib/supabase';
import styles from './AppDetail.module.css';

export const AppDetail = ({ slug, onNavigate }) => {
  const [app, setApp] = useState(() => 
    appsData.find((a) => a.slug === slug || a.id === slug) || null
  );

  useEffect(() => {
    window.scrollTo(0, 0);

    let isMounted = true;
    appsService.getPublicAppBySlug(slug).then((data) => {
      if (isMounted && data) {
        setApp(data);
      }
    }).catch((err) => {
      console.warn('App lookup notice:', err);
    });

    return () => {
      isMounted = false;
    };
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
                label={`APPLICATION PROFILE // ${app.name.toUpperCase()}`}
                headerMeta="STATUS // IN DEVELOPMENT"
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
                      Status: {app.currentVersion}
                    </span>
                    <span className={styles.targetMeta}>
                      Platform: {app.platform}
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
                        In Development — Download Not Available
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        size="md"
                        leftIcon={<Download size={16} />}
                        onClick={() => window.open(app.downloadUrl, '_blank')}
                      >
                        Download Official Build
                      </Button>
                    )}
                  </div>

                  <div className={styles.authenticityBadge}>
                    <ShieldCheck size={16} className={styles.shieldIcon} />
                    <span>
                      Application in development. No mock download files or fake ratings are presented.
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

                  {/* Authenticity & Verification Standard */}
                  <div className={styles.sidebarSection}>
                    <span className={styles.metaLabel}>AUTHENTICITY STANDARD</span>
                    <p className={styles.securityText}>
                      {app.securityNotice ||
                        'Official release details and package information will be published when verified builds are finalized.'}
                    </p>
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
