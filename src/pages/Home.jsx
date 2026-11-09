import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Smartphone, 
  Terminal, 
  FolderGit2, 
  Mail, 
  MapPin, 
  ExternalLink,
  ChevronDown,
  Cpu,
  Lock,
  Send,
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
import HalftonePortrait from '../components/ui/HalftonePortrait';
import CircularDial from '../components/ui/CircularDial';

// Motion Components (RUDRA // MOTION SYSTEM)
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';
import TravelingBeam from '../components/motion/TravelingBeam';
import SectionConnector from '../components/motion/SectionConnector';

import siteConfig from '../data/siteConfig';
import projectsData from '../data/projectsData';
import appsData from '../data/appsData';
import skillsData from '../data/skillsData';

import styles from './Home.module.css';

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#/home' },
  { id: 'about', label: 'About', href: '#/about' },
  { id: 'skills', label: 'Skills', href: '#/skills' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'apps', label: 'Apps', href: '#/apps' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

export const Home = ({ onOpenFoundationPreview, onNavigate, initialAnchor }) => {
  const [activeSection, setActiveSection] = useState(initialAnchor || 'home');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  // Scroll to initial anchor if specified
  useEffect(() => {
    if (initialAnchor && initialAnchor !== 'home') {
      const el = document.getElementById(initialAnchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [initialAnchor]);

  // ScrollSpy via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['home', 'about', 'skills', 'projects', 'apps', 'contact'];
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

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactEmail || !contactMessage) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${contactName || 'Visitor'}`);
    const body = encodeURIComponent(`${contactMessage}\n\nFrom: ${contactName} (${contactEmail})`);
    window.location.href = `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;

    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className={styles.page}>
      <Navbar
        items={HOME_NAV_ITEMS}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className={styles.main}>
        {/* ========================================================= */}
        {/* SECTION 1: HERO UNIT (CINEMATIC CHOREOGRAPHED REVEAL)    */}
        {/* ========================================================= */}
        <section id="home" className={styles.heroSection}>
          <Container size="default">
            <div className={styles.heroGrid}>
              {/* Left Column: Identity, Roles & CTA */}
              <div className={styles.heroLeft}>
                <div className={styles.heroEyebrowReveal}>
                  <TechnicalLabel indicator="pulse" color="primary">
                    <TextScramble text="CREATOR PORTFOLIO // SYSTEM ACTIVE" />
                  </TechnicalLabel>
                </div>

                <div className={styles.heroTitleReveal}>
                  <h1 className={styles.heroTitle}>
                    RUDRA <br />
                    <span className={styles.titlePrakash}>PRAKASH</span>
                  </h1>
                  <p className={styles.heroRole}>{siteConfig.roleHeadline}</p>
                </div>

                <div className={styles.heroDescReveal}>
                  <p className={styles.heroMission}>
                    "{siteConfig.tagline}"
                  </p>
                </div>

                <div className={styles.heroButtonsReveal}>
                  <Button
                    variant="primary"
                    magnetic={true}
                    rightIcon={<ArrowRight size={16} />}
                    onClick={() => scrollToSection('projects')}
                  >
                    Explore Projects
                  </Button>

                  <Button
                    variant="secondary"
                    magnetic={true}
                    rightIcon={<Smartphone size={16} />}
                    onClick={() => scrollToSection('apps')}
                  >
                    My Apps Store
                  </Button>
                </div>

                <div className={styles.heroMetaReveal}>
                  <div className={styles.metaItem}>
                    <Terminal size={14} aria-hidden="true" />
                    <span>SYS.VER // ASTRA // MOTION 2.5</span>
                  </div>
                  <div className={styles.metaItem}>
                    <Cpu size={14} aria-hidden="true" />
                    <span>PLATFORM // ANDROID + WEB</span>
                  </div>
                  {onOpenFoundationPreview && (
                    <button
                      type="button"
                      onClick={onOpenFoundationPreview}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--color-primary-bright)',
                        cursor: 'pointer',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        textDecoration: 'underline'
                      }}
                      data-cursor="interactive"
                    >
                      [PHASE 1 SPECS]
                    </button>
                  )}
                </div>
              </div>

              {/* Right Column: Monochrome Halftone Portrait with Orbital HUD Rings */}
              <div className={styles.heroRight}>
                <HalftonePortrait
                  imageSrc={siteConfig.portraitImage}
                  alt="Rudra Prakash - Creator & Developer"
                />

                {/* Configured Quote HUD Card (Gracefully Hidden if null) */}
                {siteConfig.quote && (
                  <HUDFrame cornerMarks={false} className={styles.heroAsideCard}>
                    <p style={{ fontStyle: 'italic', fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>
                      "{siteConfig.quote}"
                    </p>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-primary-bright)', display: 'block', marginTop: 'var(--space-2)' }}>
                      — {siteConfig.name}
                    </span>
                  </HUDFrame>
                )}
              </div>
            </div>

            <div className={styles.scrollDownIndicator} aria-hidden="true">
              <ChevronDown size={14} />
              <span>SCROLL TO EXPLORE</span>
            </div>
          </Container>
        </section>

        {/* SECTION CONNECTOR: HERO -> ABOUT */}
        <SectionConnector tag="STORYLINE // IDENTITY MATRIX" index="01" />

        {/* ========================================================= */}
        {/* SECTION 2: ABOUT / WHO AM I? (BENTO MODULE)              */}
        {/* ========================================================= */}
        <section id="about" className={styles.section}>
          <Container size="default">
            <ScrollReveal direction="up">
              <SectionHeading
                eyebrow="CREATOR PROFILE"
                index="01"
                title="Who Am I?"
                titleAccent="// Identity & Mission"
                description="Personal profile, engineering philosophy, and creative trajectory."
                showRule
              />
            </ScrollReveal>

            <div className={styles.introGrid}>
              <ScrollReveal direction="up" delay={100}>
                <TiltCard>
                  <HUDFrame
                    label="ABOUT // RUDRA PRAKASH"
                    headerMeta="STATUS // INDEPENDENT CREATOR"
                    cornerMarks
                    interactive
                    className={styles.introTextCard}
                  >
                    <TravelingBeam orientation="horizontal" duration={7} />
                    <div>
                      <p className={styles.introLead}>
                        {siteConfig.bio}
                      </p>
                      <p className={styles.introSub} style={{ marginTop: 'var(--space-4)' }}>
                        My work is driven by the conviction that modern software engineering and artificial intelligence can drastically simplify complex creative workflows.
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', marginTop: 'var(--space-6)' }}>
                      <Button
                        variant="secondary"
                        size="sm"
                        rightIcon={<ArrowRight size={14} />}
                        onClick={() => scrollToSection('skills')}
                      >
                        View Technical Focus
                      </Button>
                    </div>
                  </HUDFrame>
                </TiltCard>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={200}>
                <TiltCard>
                  <HUDFrame
                    label="PHILOSOPHY // CORE METRIC"
                    cornerMarks
                    className={styles.introAsideCard}
                  >
                    <CircularDial label="Creative" subLabel="Engineering" />
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', maxWidth: '240px' }}>
                      Merging high-contrast HUD design systems with scalable computational tools.
                    </p>
                  </HUDFrame>
                </TiltCard>
              </ScrollReveal>
            </div>
          </Container>
        </section>

        {/* SECTION CONNECTOR: ABOUT -> SKILLS */}
        <SectionConnector tag="STORYLINE // DOMAIN INTELLIGENCE" index="02" />

        {/* ========================================================= */}
        {/* SECTION 3: TECH & SKILLS FOCUS                           */}
        {/* ========================================================= */}
        <section id="skills" className={styles.section}>
          <Container size="default">
            <ScrollReveal direction="up">
              <SectionHeading
                eyebrow="DOMAIN CAPABILITIES"
                index="02"
                title="Tech Focus"
                titleAccent="& Engineering Domains"
                description="Core technical concentrations without subjective percentage ratings."
                showRule
              />
            </ScrollReveal>

            <div className={styles.skillsGrid}>
              {skillsData.map((domain, idx) => (
                <ScrollReveal key={domain.id} direction="up" delay={idx * 80}>
                  <TiltCard>
                    <Card
                      title={domain.category}
                      headerAction={<TechnicalLabel indicator="slash">DOMAIN</TechnicalLabel>}
                      hoverable
                    >
                      <div className={styles.skillDomainCard}>
                        <p className={styles.domainDesc}>{domain.description}</p>
                        <div className={styles.toolChips}>
                          {domain.tools.map((tool) => (
                            <span key={tool} className={styles.toolChip}>
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>

        {/* SECTION CONNECTOR: SKILLS -> PROJECTS */}
        <SectionConnector tag="STORYLINE // REPOSITORY STAGING" index="03" />

        {/* ========================================================= */}
        {/* SECTION 4: FEATURED PROJECTS                             */}
        {/* ========================================================= */}
        <section id="projects" className={styles.section}>
          <Container size="default">
            <ScrollReveal direction="up">
              <SectionHeading
                eyebrow="PORTFOLIO HIGHLIGHTS"
                index="03"
                title="Featured Projects"
                titleAccent="& Software Works"
                description="Current engineering initiatives and technical case studies."
                showRule
              />
            </ScrollReveal>

            <div className={styles.projectsGrid}>
              {projectsData.map((project, idx) => (
                <ScrollReveal key={project.id} direction="up" delay={idx * 100}>
                  <TiltCard>
                    <Card
                      accent={project.featured}
                      hoverable
                    >
                      <div className={styles.projectCard}>
                        <div>
                          <div className={styles.projectHeader}>
                            <div className={styles.projectTitleGroup}>
                              <h3 className={styles.projectTitle}>{project.title}</h3>
                              <span className={styles.projectSubtitle}>// {project.subtitle}</span>
                            </div>
                            <StatusIndicator status={project.status} />
                          </div>

                          <p className={styles.projectDesc} style={{ marginTop: 'var(--space-3)' }}>
                            {project.description}
                          </p>

                          {project.note && (
                            <div style={{
                              marginTop: 'var(--space-3)',
                              padding: 'var(--space-2) var(--space-3)',
                              background: 'rgba(255, 255, 255, 0.02)',
                              borderLeft: '2px solid var(--color-border)',
                              fontSize: 'var(--text-xs)',
                              color: 'var(--color-text-muted)'
                            }}>
                              {project.note}
                            </div>
                          )}
                        </div>

                        <div className={styles.projectFooter}>
                          <div className={styles.projectTags}>
                            {project.tags.map((t) => (
                              <span key={t} className={styles.projectTag}>
                                #{t}
                              </span>
                            ))}
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
                            <a
                              href={`#/projects/${project.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onNavigate) onNavigate(`projects/${project.slug}`);
                                else window.location.hash = `#/projects/${project.slug}`;
                              }}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontFamily: 'var(--font-mono)',
                                fontSize: 'var(--text-xs)',
                                color: 'var(--color-primary-bright)',
                                fontWeight: 700
                              }}
                              data-cursor="interactive"
                            >
                              View Details <ArrowRight size={12} />
                            </a>

                            {project.repoUrl ? (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                  fontFamily: 'var(--font-mono)',
                                  fontSize: 'var(--text-xs)',
                                  color: 'var(--color-text-muted)'
                                }}
                                data-cursor="interactive"
                              >
                                <FolderGit2 size={13} /> <ExternalLink size={11} />
                              </a>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </TiltCard>
                </ScrollReveal>
              ))}
            </div>

            <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
              <Button
                variant="primary"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => {
                  if (onNavigate) onNavigate('projects');
                  else window.location.hash = '#/projects';
                }}
              >
                View Full Projects Catalog ({projectsData.length} Case Studies)
              </Button>
            </div>
          </Container>
        </section>

        {/* SECTION CONNECTOR: PROJECTS -> APPS */}
        <SectionConnector tag="STORYLINE // SOVEREIGN RELEASES" index="04" />

        {/* ========================================================= */}
        {/* SECTION 5: PERSONAL APP STORE PREVIEW (FEATURING KLYRO)  */}
        {/* ========================================================= */}
        <section id="apps" className={styles.section}>
          <Container size="default">
            <ScrollReveal direction="up">
              <SectionHeading
                eyebrow="DISTRIBUTION PLATFORM"
                index="04"
                title="Personal App Store"
                titleAccent="& Android Releases"
                description="Dedicated sovereign software marketplace. Featured upcoming application: Klyro (AI Video Clipper)."
                showRule
              />
            </ScrollReveal>

            <div className={styles.appsGrid}>
              {/* Klyro Featured Card */}
              {appsData.map((app) => (
                <ScrollReveal key={app.id} direction="up" delay={100}>
                  <TiltCard>
                    <HUDFrame
                      label="FEATURED APPLICATION // IN DEVELOPMENT"
                      headerMeta="PLATFORM // ANDROID"
                      cornerMarks
                      accent
                      className={styles.klyroHeroCard}
                    >
                      <TravelingBeam orientation="horizontal" duration={6} />
                      <div className={styles.appBrandHeader}>
                        <div className={styles.appIdentityGroup}>
                          <div className={styles.appIconBox}>
                            <Smartphone size={28} />
                          </div>
                          <div className={styles.appNameGroup}>
                            <h3 className={styles.appName}>{app.name}</h3>
                            <span className={styles.appTagline}>{app.tagline}</span>
                          </div>
                        </div>
                        <StatusIndicator status="development" label="In Development" />
                      </div>

                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                        {app.description}
                      </p>

                      <div>
                        <TechnicalLabel indicator="dot" style={{ marginBottom: 'var(--space-2)' }}>
                          TARGETED CAPABILITIES
                        </TechnicalLabel>
                        <ul className={styles.featureList}>
                          {app.features.map((feat) => (
                            <li key={feat} className={styles.featureItem}>
                              <span className={styles.featureBullet} aria-hidden="true" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={styles.appActionNotice}>
                        <strong>Authenticity Specification:</strong> Klyro is currently in pre-release development.
                        No simulated APK binaries, mock download buttons, or fake user ratings are presented.
                      </div>

                      <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', alignItems: 'center' }}>
                        <Button
                          variant="primary"
                          size="sm"
                          rightIcon={<ArrowRight size={14} />}
                          onClick={() => {
                            if (onNavigate) onNavigate(`apps/${app.slug}`);
                            else window.location.hash = `#/apps/${app.slug}`;
                          }}
                        >
                          View Klyro Specifications
                        </Button>
                        <Button variant="secondary" size="sm" disabled leftIcon={<Lock size={14} />}>
                          APK Build Coming Soon
                        </Button>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>
                          Target: {app.targetAndroid}
                        </span>
                      </div>
                    </HUDFrame>
                  </TiltCard>
                </ScrollReveal>
              ))}

              {/* Personal App Store Architecture Spec */}
              <ScrollReveal direction="up" delay={200}>
                <TiltCard>
                  <HUDFrame
                    label="MARKETPLACE ARCHITECTURE"
                    cornerMarks
                    className={styles.appArchCard}
                  >
                    <div>
                      <TechnicalLabel indicator="slash">SOVEREIGN DISTRIBUTION</TechnicalLabel>
                      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-3)', lineHeight: 1.6 }}>
                        The Personal App Store is engineered for direct distribution of Rudra Prakash's verified Android APK packages without third-party gatekeeping.
                      </p>

                      <div style={{ marginTop: 'var(--space-6)' }}>
                        <div className={styles.specRow}>
                          <span className={styles.specKey}>PLATFORM</span>
                          <span className={styles.specVal}>Android (APK)</span>
                        </div>
                        <div className={styles.specRow}>
                          <span className={styles.specKey}>INTEGRITY CHECK</span>
                          <span className={styles.specVal}>SHA-256 Checksums</span>
                        </div>
                        <div className={styles.specRow}>
                          <span className={styles.specKey}>DISTRIBUTION PIPELINE</span>
                          <span className={styles.specVal}>Direct Cloud Storage</span>
                        </div>
                        <div className={styles.specRow}>
                          <span className={styles.specKey}>STORE ENGINE PHASE</span>
                          <span className={styles.specVal}>Scheduled for Phase 4</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ padding: 'var(--space-3)', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xs)' }}>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-primary-bright)' }}>
                        // FUTURE APPS WILL APPEAR HERE AUTOMATICALLY VIA CMS
                      </span>
                    </div>
                  </HUDFrame>
                </TiltCard>
              </ScrollReveal>
            </div>

            <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
              <Button
                variant="primary"
                rightIcon={<ArrowRight size={16} />}
                onClick={() => {
                  if (onNavigate) onNavigate('apps');
                  else window.location.hash = '#/apps';
                }}
              >
                Enter Personal App Store Catalog
              </Button>
            </div>
          </Container>
        </section>

        {/* SECTION CONNECTOR: APPS -> CONTACT */}
        <SectionConnector tag="STORYLINE // DIRECT DISPATCH" index="05" />

        {/* ========================================================= */}
        {/* SECTION 6: GET IN TOUCH / CREATOR CONTACT                */}
        {/* ========================================================= */}
        <section id="contact" className={styles.section}>
          <Container size="default">
            <ScrollReveal direction="up">
              <SectionHeading
                eyebrow="COMMUNICATION CHANNELS"
                index="05"
                title="Get In Touch"
                titleAccent="// Direct Connect"
                description="Reach out for software inquiries, collaborative projects, or technical consulting."
                showRule
              />
            </ScrollReveal>

            <div className={styles.contactGrid}>
              {/* Contact Info */}
              <ScrollReveal direction="up" delay={100} className={styles.contactInfoCard}>
                <HUDFrame label="VERIFIED CHANNELS" cornerMarks>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                    Open for interesting technical opportunities, AI pipelines, and software development collaborations.
                  </p>

                  <div className={styles.contactChannelList}>
                    {siteConfig.contact.email && (
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className={styles.contactChannelItem}
                        data-cursor="interactive"
                      >
                        <Mail size={18} color="var(--color-primary)" />
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                            PRIMARY EMAIL
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                            {siteConfig.contact.email}
                          </div>
                        </div>
                      </a>
                    )}

                    {siteConfig.contact.location && (
                      <div className={styles.contactChannelItem}>
                        <MapPin size={18} color="var(--color-primary)" />
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                            LOCATION
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                            {siteConfig.contact.location}
                          </div>
                        </div>
                      </div>
                    )}

                    {siteConfig.contact.github && (
                      <a
                        href={siteConfig.contact.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contactChannelItem}
                        data-cursor="interactive"
                      >
                        <FolderGit2 size={18} color="var(--color-primary)" />
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                            GITHUB PROFILE
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                            github.com/{siteConfig.handle}
                          </div>
                        </div>
                      </a>
                    )}
                  </div>
                </HUDFrame>
              </ScrollReveal>

              {/* Direct Mail Dispatch Form */}
              <ScrollReveal direction="up" delay={200}>
                <HUDFrame label="DISPATCH MESSAGE" cornerMarks interactive className={styles.contactFormCard}>
                  <TravelingBeam orientation="horizontal" duration={9} />
                  <form onSubmit={handleContactSubmit}>
                    <div className={styles.formGroup}>
                      <label htmlFor="contact-name" className={styles.formLabel}>Your Name</label>
                      <input
                        id="contact-name"
                        type="text"
                        className={styles.formInput}
                        placeholder="e.g. Alex Hunter"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                      />
                    </div>

                    <div className={styles.formGroup} style={{ marginTop: 'var(--space-3)' }}>
                      <label htmlFor="contact-email" className={styles.formLabel}>Your Email *</label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className={styles.formInput}
                        placeholder="name@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </div>

                    <div className={styles.formGroup} style={{ marginTop: 'var(--space-3)' }}>
                      <label htmlFor="contact-message" className={styles.formLabel}>Message *</label>
                      <textarea
                        id="contact-message"
                        required
                        className={styles.formTextarea}
                        placeholder="Share details about your project or inquiry..."
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                      />
                    </div>

                    <div style={{ marginTop: 'var(--space-5)' }}>
                      <Button
                        type="submit"
                        variant="primary"
                        magnetic={true}
                        rightIcon={<Send size={14} />}
                      >
                        Dispatch Email
                      </Button>
                    </div>

                    {formSubmitted && (
                      <div style={{
                        marginTop: 'var(--space-3)',
                        padding: 'var(--space-2) var(--space-3)',
                        background: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid #10B981',
                        borderRadius: 'var(--radius-xs)',
                        color: '#10B981',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 'var(--text-xs)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-2)'
                      }}>
                        <Check size={14} /> Opening your email client to dispatch message.
                      </div>
                    )}
                  </form>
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

export default Home;
