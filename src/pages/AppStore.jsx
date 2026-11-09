import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Smartphone, 
  ShieldCheck, 
  Lock, 
  ArrowLeft, 
  Terminal, 
  RotateCcw,
  Sparkles,
  Download,
  AlertTriangle
} from 'lucide-react';
import Container from '../components/layout/Container';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SectionHeading from '../components/ui/SectionHeading';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import HUDFrame from '../components/ui/HUDFrame';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import AppCard from '../components/app-store/AppCard';
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';
import TravelingBeam from '../components/motion/TravelingBeam';

import { appsData, appCategories } from '../data/appsData';
import styles from './AppStore.module.css';

export const AppStore = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return appsData.filter((app) => {
      const categoryMatch =
        selectedCategory === 'All' || app.category === selectedCategory;

      if (!categoryMatch) return false;
      if (!q) return true;

      const inName = app.name?.toLowerCase().includes(q);
      const inTagline = app.tagline?.toLowerCase().includes(q);
      const inDesc = (app.shortDescription || app.description || '')
        .toLowerCase()
        .includes(q);
      const inFeatures = (app.features || []).some((f) =>
        f.toLowerCase().includes(q)
      );

      return inName || inTagline || inDesc || inFeatures;
    });
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  const handleSelectApp = (slug) => {
    if (onNavigate) {
      onNavigate(`apps/${slug}`);
    } else {
      window.location.hash = `apps/${slug}`;
    }
  };

  return (
    <div className={styles.page}>
      <Navbar activeSection="apps" onSelectSection={(id) => {
        if (id === 'apps') return;
        window.location.hash = id === 'home' ? 'home' : id;
      }} />

      <main className={styles.main}>
        <section className={styles.heroSection}>
          <Container size="default">
            {/* Header Telemetry */}
            <div className={styles.headerEyebrow}>
              <a
                href="#home"
                className={styles.backLink}
                data-cursor="interactive"
                aria-label="Back to Homepage"
              >
                <ArrowLeft size={14} /> Back to Overview
              </a>
              <TechnicalLabel indicator="pulse" color="primary">
                <TextScramble text="SOVEREIGN SOFTWARE // APP STORE ACTIVE" />
              </TechnicalLabel>
            </div>

            <SectionHeading
              eyebrow="DIRECT DISTRIBUTION HUB"
              index="02"
              title="Personal App Store"
              titleAccent="& Android Releases"
              description="Autonomous application repository engineered for direct distribution of Rudra Prakash's verified Android APK packages without third-party gatekeeping."
              showRule
            />

            {/* Featured App Showcase: Klyro */}
            <div className={styles.featuredSection}>
              <ScrollReveal direction="up">
                <TiltCard>
                  <HUDFrame
                    label="FEATURED UPCOMING RELEASE // KLYRO"
                    headerMeta="FLAGSHIP PROJECT // ON-DEVICE AI"
                    cornerMarks
                    accent
                    className={styles.klyroBanner}
                  >
                    <TravelingBeam orientation="horizontal" duration={5} />
                    <div className={styles.klyroBannerInner}>
                      <div className={styles.klyroLeft}>
                        <div className={styles.klyroIconBox}>
                          <Smartphone size={36} />
                        </div>
                        <div className={styles.klyroMeta}>
                          <div className={styles.klyroTitleRow}>
                            <h2 className={styles.klyroTitle}>Klyro</h2>
                            <span className={styles.klyroPill}>AI VIDEO CLIPPER</span>
                            <span className={styles.devPill}>PRE-RELEASE ALPHA</span>
                          </div>
                          <p className={styles.klyroDesc}>
                            Automated on-device vertical video re-framing and neural speech intelligence.
                            Designed for creators seeking seamless short-form clip generation without cloud subscriptions.
                          </p>
                        </div>
                      </div>

                      <div className={styles.klyroRight}>
                        <div className={styles.noticeBox}>
                          <AlertTriangle size={16} className={styles.noticeIcon} />
                          <div className={styles.noticeText}>
                            <strong>Development Notice:</strong> Build v0.4.0 is in internal testing.
                            Signed APK binaries will be published directly here upon release completion.
                          </div>
                        </div>

                        <div className={styles.klyroActions}>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={() => handleSelectApp('klyro')}
                          >
                            Explore Klyro Specs
                          </Button>
                          <Button
                            variant="secondary"
                            size="sm"
                            disabled
                            leftIcon={<Lock size={13} />}
                          >
                            APK In Development
                          </Button>
                        </div>
                      </div>
                    </div>
                  </HUDFrame>
                </TiltCard>
              </ScrollReveal>
            </div>

            {/* Filter and Search Console */}
            <HUDFrame
              label="MARKETPLACE CONSOLE // CATALOG QUERY"
              cornerMarks
              className={styles.consoleFrame}
            >
              <div className={styles.controlsRow}>
                {/* Search Box */}
                <div className={styles.searchBox}>
                  <Search size={16} className={styles.searchIcon} aria-hidden="true" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search apps by name, capability, or platform..."
                    className={styles.searchInput}
                    aria-label="Search apps"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className={styles.clearSearchBtn}
                      aria-label="Clear search query"
                    >
                      Clear
                    </button>
                  )}
                </div>

                {/* Counter readout */}
                <div className={styles.counterReadout}>
                  <Terminal size={14} />
                  <span>
                    LISTED: <strong>{filteredApps.length}</strong> / {appsData.length} APPLICATIONS
                  </span>
                </div>
              </div>

              {/* Category Filters */}
              <div className={styles.categoriesBar} role="group" aria-label="Filter applications by category">
                <span className={styles.filterPrompt}>
                  <Filter size={12} /> CATEGORY:
                </span>
                <div className={styles.categoryButtons}>
                  {appCategories.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`${styles.categoryBtn} ${isSelected ? styles.categoryBtnActive : ''}`}
                        aria-pressed={isSelected}
                        data-cursor="interactive"
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </HUDFrame>

            {/* Apps Listing Grid */}
            {filteredApps.length > 0 ? (
              <div className={styles.grid}>
                {filteredApps.map((app, idx) => (
                  <ScrollReveal key={app.id} direction="up" delay={idx * 80}>
                    <TiltCard>
                      <AppCard app={app} onSelect={handleSelectApp} />
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              /* Empty Search State */
              <div className={styles.emptyState}>
                <HUDFrame label="CATALOG LOG // ZERO MATCHES" cornerMarks>
                  <div className={styles.emptyInner}>
                    <span className={styles.emptyGlitch}>[!]</span>
                    <h3 className={styles.emptyTitle}>No Applications Found</h3>
                    <p className={styles.emptyDesc}>
                      No applications matched your search query "
                      <strong>{searchQuery}</strong>" in category "
                      <strong>{selectedCategory}</strong>".
                    </p>
                    <div style={{ marginTop: 'var(--space-4)' }}>
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<RotateCcw size={14} />}
                        onClick={handleResetFilters}
                      >
                        Reset Search Filters
                      </Button>
                    </div>
                  </div>
                </HUDFrame>
              </div>
            )}

            {/* Sovereign Store Architecture & Trust Disclosures */}
            <div className={styles.trustSection}>
              <ScrollReveal direction="up" delay={150}>
                <HUDFrame
                  label="DISTRIBUTION SPECIFICATION // ZERO GATEKEEPING"
                  cornerMarks
                >
                  <div className={styles.trustGrid}>
                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <ShieldCheck size={20} className={styles.trustIcon} />
                        <h4>Tamper-Evident SHA-256</h4>
                      </div>
                      <p>
                        Every release published to this store includes a public cryptographic SHA-256 hash so you can independently verify binary integrity before installation.
                      </p>
                    </div>

                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <Smartphone size={20} className={styles.trustIcon} />
                        <h4>Direct Android Sideloading</h4>
                      </div>
                      <p>
                        Install APK packages directly without mandatory Google Play login or third-party store constraints. Standard Android package security remains 100% active.
                      </p>
                    </div>

                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <Lock size={20} className={styles.trustIcon} />
                        <h4>Honest Metrics Guarantee</h4>
                      </div>
                      <p>
                        Zero inflated download numbers, fabricated star ratings, or ghost reviews. Pre-release applications are strictly marked in development.
                      </p>
                    </div>
                  </div>
                </HUDFrame>
              </ScrollReveal>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default AppStore;
