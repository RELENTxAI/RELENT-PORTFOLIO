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
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import { useSound } from '../context/SoundContext';

import { appsData, appCategories } from '../data/appsData';
import { appsService } from '../lib/supabase';
import styles from './AppStore.module.css';

export const AppStore = ({ onNavigate }) => {
  const [appsList, setAppsList] = useState(appsData);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { play } = useSound();

  useEffect(() => {
    window.scrollTo(0, 0);

    let isMounted = true;
    appsService.getPublicApps().then((data) => {
      if (isMounted && data && data.length > 0) {
        setAppsList(data);
      }
    }).catch((err) => {
      console.warn('App store fetch notice:', err);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredApps = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();

    return appsList.filter((app) => {
      const categoryMatch =
        selectedCategory === 'All' || app.category === selectedCategory;

      if (!categoryMatch) return false;
      if (!q) return true;

      const inName = app.name?.toLowerCase().includes(q);
      const inTagline = app.tagline?.toLowerCase().includes(q);
      const inDesc = (app.short_description || app.shortDescription || app.description || '')
        .toLowerCase()
        .includes(q);
      const inFeatures = (app.features || []).some((f) =>
        f.toLowerCase().includes(q)
      );

      return inName || inTagline || inDesc || inFeatures;
    });
  }, [appsList, searchQuery, selectedCategory]);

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
              titleAccent="& Software Releases"
              description="Personal software distribution repository managed by Rudra Prakash. Application listings and release packages will appear here."
              showRule
            />

            {/* Featured App Showcase: Klyro */}
            <div className={styles.featuredSection}>
              <ScrollReveal direction="up">
                <TiltCard>
                  <HUDFrame
                    label="FEATURED UPCOMING RELEASE // KLYRO"
                    headerMeta="STATUS // IN DEVELOPMENT"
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
                            <span className={styles.klyroPill}>UPCOMING APP</span>
                            <span className={styles.devPill}>IN DEVELOPMENT</span>
                          </div>
                          <p className={styles.klyroDesc}>
                            Upcoming mobile application project currently in development by Rudra Prakash.
                            Official capabilities and release packages will be published directly through this portal.
                          </p>
                        </div>
                      </div>

                      <div className={styles.klyroRight}>
                        <div className={styles.noticeBox}>
                          <AlertTriangle size={16} className={styles.noticeIcon} />
                          <div className={styles.noticeText}>
                            <strong>Development Notice:</strong> Klyro is currently in active development.
                            No APK binary is available for download at this time.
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
                            Download Not Available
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
                    LISTED: <strong>{filteredApps.length}</strong> / {appsList.length} APPLICATIONS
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
                        onClick={() => {
                          play('click');
                          setSelectedCategory(cat);
                        }}
                        onMouseEnter={() => play('hover')}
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
              <StaggerContainer className={styles.grid} stepDelay={80}>
                {filteredApps.map((app, idx) => (
                  <StaggerItem key={app.id} index={idx}>
                    <TiltCard>
                      <AppCard
                        app={app}
                        onSelect={(slug) => {
                          play('click');
                          handleSelectApp(slug);
                        }}
                      />
                    </TiltCard>
                  </StaggerItem>
                ))}
              </StaggerContainer>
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

            {/* Store Architecture & Authenticity Disclosures */}
            <div className={styles.trustSection}>
              <ScrollReveal direction="up" delay={150}>
                <HUDFrame
                  label="AUTHENTICITY STANDARDS // DISTRIBUTION PRINCIPLES"
                  cornerMarks
                >
                  <div className={styles.trustGrid}>
                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <Smartphone size={20} className={styles.trustIcon} />
                        <h4>Authentic Software</h4>
                      </div>
                      <p>
                        Applications published through this repository are personal software projects engineered and managed directly by Rudra Prakash.
                      </p>
                    </div>

                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <ShieldCheck size={20} className={styles.trustIcon} />
                        <h4>In-Development Transparency</h4>
                      </div>
                      <p>
                        Applications currently under construction (such as Klyro) are explicitly labeled. No mock binaries or false release claims are ever displayed.
                      </p>
                    </div>

                    <div className={styles.trustItem}>
                      <div className={styles.trustIconHeader}>
                        <Lock size={20} className={styles.trustIcon} />
                        <h4>Zero Fabricated Metrics</h4>
                      </div>
                      <p>
                        Zero inflated download numbers, artificial star ratings, or ghost reviews. Every status reflects verifiable development progress.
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
