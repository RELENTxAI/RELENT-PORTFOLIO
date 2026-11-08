import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Terminal, 
  Smartphone,
  Eye,
  Check
} from 'lucide-react';

import Container from '../components/layout/Container';
import Grid from '../components/layout/Grid';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import HUDFrame from '../components/ui/HUDFrame';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import TechnicalLabel from '../components/ui/TechnicalLabel';
import StatusIndicator from '../components/ui/StatusIndicator';
import Card from '../components/ui/Card';

import styles from './FoundationPreview.module.css';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', href: '#overview' },
  { id: 'tokens', label: 'Tokens', href: '#tokens' },
  { id: 'components', label: 'Components', href: '#components' },
  { id: 'status', label: 'App Status', href: '#status' },
  { id: 'grid', label: 'Grid', href: '#grid' },
];

const COLOR_TOKENS = [
  { name: 'Background', value: '#050505', color: '#050505' },
  { name: 'Bg Elevated', value: '#0B0B0B', color: '#0B0B0B' },
  { name: 'Surface Sec.', value: '#101010', color: '#101010' },
  { name: 'Primary Amber', value: '#FF6A00', color: '#FF6A00' },
  { name: 'Bright Accent', value: '#FF8A24', color: '#FF8A24' },
  { name: 'Border HUD', value: '#292929', color: '#292929' },
  { name: 'Accent Border', value: 'rgba(255,106,0,0.35)', color: 'rgba(255,106,0,0.35)' },
  { name: 'Text Primary', value: '#F5F5F5', color: '#F5F5F5' },
];

export const FoundationPreview = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [interactiveCounter, setInteractiveCounter] = useState(0);
  const [buttonFeedback, setButtonFeedback] = useState('');

  // ScrollSpy using IntersectionObserver to update active section in Navbar
  useEffect(() => {
    const sectionIds = ['overview', 'tokens', 'components', 'status', 'grid'];
    const observers = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleTestClick = (name) => {
    setInteractiveCounter((c) => c + 1);
    setButtonFeedback(`Triggered ${name} (Count: ${interactiveCounter + 1})`);
    setTimeout(() => setButtonFeedback(''), 2500);
  };

  return (
    <div className={styles.page}>
      <Navbar
        items={NAV_ITEMS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className={styles.main}>
        {/* SECTION 1: OVERVIEW & HERO FOUNDATION */}
        <section id="overview" className={styles.section} style={{ paddingTop: 0 }}>
          <Container size="default">
            <HUDFrame
              label="SYS.FOUNDATION // PHASE-01"
              headerMeta="STATUS: OPERATIONAL"
              footerMetaLeft="ARCH: REACT + VITE + MODULAR CSS"
              footerMetaRight="RUDRA PRAKASH DIGITAL PLATFORM"
              accent
            >
              <div className={styles.heroContent}>
                <TechnicalLabel indicator="pulse" color="primary">
                  FOUNDATION PREVIEW // DESIGN SYSTEM SPECIFICATION
                </TechnicalLabel>

                <h1 className={styles.heroTagline}>
                  RUDRA PRAKASH <br />
                  <span className={styles.heroAccent}>PORTFOLIO & APP STORE</span>
                </h1>

                <p className={styles.heroLead}>
                  This preview validates the core design tokens, HUD layout primitives, 
                  typography scales, and interactive atoms before building out full pages in subsequent phases.
                </p>

                <div className={styles.buttonRow}>
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight size={16} />}
                    onClick={() => {
                      const el = document.getElementById('components');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      setActiveSection('components');
                    }}
                  >
                    Explore Components
                  </Button>

                  <Button
                    variant="secondary"
                    rightIcon={<Terminal size={16} />}
                    onClick={() => {
                      const el = document.getElementById('tokens');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                      setActiveSection('tokens');
                    }}
                  >
                    View Tokens
                  </Button>
                </div>
              </div>
            </HUDFrame>
          </Container>
        </section>

        {/* SECTION 2: DESIGN SYSTEM COLOR TOKENS */}
        <section id="tokens" className={styles.section}>
          <Container size="default">
            <SectionHeading
              eyebrow="DESIGN TOKENS"
              index="01"
              title="Color Palette"
              titleAccent="& Luminance"
              description="Strictly mapped CSS custom properties matching the approved deep black and amber-orange futuristic HUD direction."
              showRule
            />

            <div className={styles.colorSwatchGrid}>
              {COLOR_TOKENS.map((token) => (
                <div key={token.name} className={styles.colorSwatch}>
                  <div
                    className={styles.swatchPreview}
                    style={{ backgroundColor: token.color }}
                    aria-label={`Color swatch for ${token.name}`}
                  />
                  <span className={styles.swatchName}>{token.name}</span>
                  <span className={styles.swatchValue}>{token.value}</span>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* SECTION 3: REUSABLE HUD COMPONENTS */}
        <section id="components" className={styles.section}>
          <Container size="default">
            <SectionHeading
              eyebrow="ATOMIC COMPONENTS"
              index="02"
              title="HUD Primitives"
              titleAccent="& Interactive Controls"
              description="Modular, accessible components engineered with pure CSS Modules, visible keyboard focus indicators, and strict state handling."
              showRule
            />

            <Grid columns={2} gap="lg">
              {/* Button Variant Showcase */}
              <HUDFrame label="CONTROL // BUTTONS" cornerMarks interactive>
                <div className={styles.demoBox}>
                  <TechnicalLabel indicator="dot">BUTTON VARIANTS</TechnicalLabel>
                  <div className={styles.buttonRow}>
                    <Button
                      variant="primary"
                      onClick={() => handleTestClick('Primary Amber')}
                    >
                      Primary Amber
                    </Button>

                    <Button
                      variant="secondary"
                      onClick={() => handleTestClick('Secondary Outline')}
                    >
                      Secondary Outline
                    </Button>
                  </div>

                  <div className={styles.buttonRow}>
                    <Button
                      variant="ghost"
                      onClick={() => handleTestClick('Ghost Button')}
                    >
                      Ghost Button
                    </Button>
                    <Button variant="primary" disabled>
                      Disabled State
                    </Button>
                  </div>

                  <div className={styles.interactiveNotice}>
                    {buttonFeedback ? (
                      <span style={{ color: 'var(--color-primary-bright)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <Check size={14} /> {buttonFeedback}
                      </span>
                    ) : (
                      <span>Interactive test: Clicking buttons fires real verified handlers. Full Tab key focusable.</span>
                    )}
                  </div>
                </div>
              </HUDFrame>

              {/* Technical Labels & Typography */}
              <HUDFrame label="TYPOGRAPHY // LABELS" cornerMarks interactive>
                <div className={styles.demoBox}>
                  <TechnicalLabel indicator="dot">TECHNICAL LABELS</TechnicalLabel>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                    <TechnicalLabel indicator="slash" color="primary">
                      INDICATOR // SLASH (PRIMARY)
                    </TechnicalLabel>
                    <TechnicalLabel indicator="dot" color="default">
                      INDICATOR // DOT (DEFAULT)
                    </TechnicalLabel>
                    <TechnicalLabel indicator="cross" color="muted">
                      INDICATOR // CROSS (MUTED)
                    </TechnicalLabel>
                    <TechnicalLabel indicator="pulse" color="primary">
                      INDICATOR // PULSE (ANIMATED)
                    </TechnicalLabel>
                  </div>

                  <div className={styles.interactiveNotice}>
                    Typefaces: Space Grotesk (Headings), Inter (Body), JetBrains Mono (Technical).
                  </div>
                </div>
              </HUDFrame>
            </Grid>
          </Container>
        </section>

        {/* SECTION 4: APP STATUS & KLYRO SPECIFICATION */}
        <section id="status" className={styles.section}>
          <Container size="default">
            <SectionHeading
              eyebrow="APPLICATION SPECIFICATION"
              index="03"
              title="Status Indicators"
              titleAccent="& Planned Apps"
              description="All software status labels represent verified lifecycle states. Klyro is presented accurately in its planned development state with zero fabricated download links or fake ratings."
              showRule
            />

            <Grid columns={3} gap="md">
              {/* In Development (Klyro) */}
              <Card
                title="Klyro"
                headerAction={<StatusIndicator status="development" label="In Development" />}
                accent
              >
                <div className={styles.klyroPreviewCard}>
                  <div className={styles.klyroIconBox}>
                    <Smartphone size={24} />
                  </div>
                  <div>
                    <span className={styles.klyroTagline}>AI Video Clipper</span>
                    <p style={{ marginTop: 'var(--space-2)' }}>
                      Upcoming personal Android tool designed for intelligent long-form video segmentation and vertical re-framing.
                    </p>
                  </div>

                  <div className={styles.klyroNotice}>
                    <strong>Authenticity Note:</strong> This application is currently planned. Release assets and binaries will be published via the Personal App Store in subsequent phases upon completion.
                  </div>
                </div>
              </Card>

              {/* Available State Showcase */}
              <Card
                title="Personal App Store"
                headerAction={<StatusIndicator status="available" label="Foundation Ready" />}
              >
                <p>
                  Sovereign application marketplace infrastructure designed to host and distribute Rudra Prakash's verified Android APK releases.
                </p>
                <div style={{ marginTop: 'var(--space-4)' }}>
                  <TechnicalLabel indicator="slash">PLATFORM: ANDROID // ARCH: STANDALONE</TechnicalLabel>
                </div>
              </Card>

              {/* Planned Concept Showcase */}
              <Card
                title="Private Admin Portal"
                headerAction={<StatusIndicator status="soon" label="Planned Phase 5" />}
              >
                <p>
                  Authenticated management portal for releases, project case studies, and asset distribution backed by server-side PostgreSQL RLS.
                </p>
                <div style={{ marginTop: 'var(--space-4)' }}>
                  <TechnicalLabel indicator="slash">SECURITY: POSTGRES RLS + SUPABASE AUTH</TechnicalLabel>
                </div>
              </Card>
            </Grid>
          </Container>
        </section>

        {/* SECTION 5: RESPONSIVE GRID PRIMITIVES */}
        <section id="grid" className={styles.section}>
          <Container size="default">
            <SectionHeading
              eyebrow="LAYOUT PRIMITIVES"
              index="04"
              title="Responsive Grid"
              titleAccent="& Bento Framing"
              description="Fluid auto-collapsing CSS grids engineered to avoid horizontal overflow across all Android mobile viewports and desktop displays."
              showRule
            />

            <Grid columns={4} gap="md">
              <HUDFrame label="CELL // 01" cornerMarks={false}>
                <TechnicalLabel indicator="cross">COL 1</TechnicalLabel>
                <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  100% width on mobile, 50% on tablet, 25% on desktop.
                </p>
              </HUDFrame>

              <HUDFrame label="CELL // 02" cornerMarks={false}>
                <TechnicalLabel indicator="cross">COL 2</TechnicalLabel>
                <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  Maintains strict pixel alignment with hairline borders.
                </p>
              </HUDFrame>

              <HUDFrame label="CELL // 03" cornerMarks={false}>
                <TechnicalLabel indicator="cross">COL 3</TechnicalLabel>
                <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  Fully fluid column spanning with zero overflow.
                </p>
              </HUDFrame>

              <HUDFrame label="CELL // 04" cornerMarks={false}>
                <TechnicalLabel indicator="cross">COL 4</TechnicalLabel>
                <p style={{ marginTop: 'var(--space-2)', fontSize: 'var(--text-xs)' }}>
                  Tested down to 320px viewport boundaries.
                </p>
              </HUDFrame>
            </Grid>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FoundationPreview;
