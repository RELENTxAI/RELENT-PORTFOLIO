import React, { useState, useEffect, useRef } from 'react';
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
  Check,
  MessageCircle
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
import CircularDial from '../components/ui/CircularDial';

// Motion Components (RUDRA // MOTION SYSTEM)
import ScrollReveal from '../components/motion/ScrollReveal';
import TiltCard from '../components/motion/TiltCard';
import TextScramble from '../components/motion/TextScramble';
import TravelingBeam from '../components/motion/TravelingBeam';
import SectionConnector from '../components/motion/SectionConnector';
import TextReveal from '../components/motion/TextReveal';
import StaggerContainer from '../components/motion/StaggerContainer';
import StaggerItem from '../components/motion/StaggerItem';
import MagneticElement from '../components/motion/MagneticElement';
import { useSound } from '../context/SoundContext';

import siteConfig from '../data/siteConfig';
import projectsData from '../data/projectsData';
import appsData from '../data/appsData';
import skillsData from '../data/skillsData';
import { projectsService, appsService } from '../lib/supabase';

import styles from './Home.module.css';

const HOME_NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#/home' },
  { id: 'about', label: 'About', href: '#/about' },
  { id: 'skills', label: 'Skills', href: '#/skills' },
  { id: 'projects', label: 'Projects', href: '#/projects' },
  { id: 'apps', label: 'Apps', href: '#/apps' },
  { id: 'services', label: 'Services', href: '#/services' },
  { id: 'contact', label: 'Contact', href: '#/contact' },
];

export const Home = ({ onOpenFoundationPreview, onNavigate, initialAnchor }) => {
  const [activeSection, setActiveSection] = useState(initialAnchor || 'home');
  const [liveProjects, setLiveProjects] = useState(projectsData);
  const [liveApps, setLiveApps] = useState(appsData);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const { play } = useSound();
  const heroLeftRef = useRef(null);

  // 3D Cockpit Foreground Parallax (Opposite float up to 8px with lerp 0.05)
  useEffect(() => {
    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReducedMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rAf = null;

    const onMouseMove = (e) => {
      const normX = (e.clientX / window.innerWidth) - 0.5;
      const normY = (e.clientY / window.innerHeight) - 0.5;
      targetX = -normX * 8; // Float up to 8px in opposite direction
      targetY = -normY * 8;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.05;
      currentY += (targetY - currentY) * 0.05;
      if (heroLeftRef.current) {
        heroLeftRef.current.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }
      rAf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rAf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rAf) cancelAnimationFrame(rAf);
    };
  }, []);

  // Fetch live published data if configured (safe fallback to static)
  useEffect(() => {
    let isMounted = true;
    projectsService.getPublicProjects().then((data) => {
      if (isMounted && data) setLiveProjects(data);
    }).catch(() => {});

    appsService.getPublicApps().then((data) => {
      if (isMounted && data && data.length > 0) setLiveApps(data);
    }).catch(() => {});

    return () => { isMounted = false; };
  }, []);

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
    play('click');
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
            {/* Centerpiece Name Typography Composition with Cockpit Parallax */}
            <div ref={heroLeftRef} className={styles.heroCentered}>
              {/* Subtle Ambient Energy Field behind the centered name */}
              <div className={styles.heroAuraBackdrop} aria-hidden="true" />

              {/* 1. Uppercase Subtitle / Tag */}
              <div className={styles.heroEyebrowReveal}>
                <TechnicalLabel indicator="pulse" color="primary">
                  <TextScramble text="CREATOR PORTFOLIO // SYSTEM ACTIVE" delayMs={0} durationMs={450} />
                </TechnicalLabel>
              </div>

              {/* 2. Primary Centerpiece Name Typography */}
              <div className={styles.heroTitleReveal}>
                <h1 className={styles.heroTitleCentered}>
                  <span className={styles.nameLightSweep}>
                    <span className={styles.heroTitleLine}>
                      <span className={`${styles.titleMaskItem} ${styles.titleRudra}`}>
                        <span className={styles.nameRudra}>RUDRA</span>
                      </span>
                    </span>
                    <span className={styles.heroTitleLine}>
                      <span className={`${styles.titleMaskItem} ${styles.titlePrakash}`}>
                        <span className={`${styles.titlePrakashGlitch} ${styles.namePrakash}`}>PRAKASH</span>
                      </span>
                    </span>
                  </span>
                </h1>
                <p className={styles.heroRole}>{siteConfig.roleHeadline}</p>
              </div>

              {/* 3. Supporting Mission Statement */}
              <div className={styles.heroDescReveal}>
                <p className={styles.heroMission}>"{siteConfig.tagline}"</p>
              </div>

              {/* 4. Refined CTA Buttons Stagger */}
              <div className={styles.heroButtonsReveal}>
                <MagneticElement strength={0.25} maxOffset={6}>
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight size={16} />}
                    onClick={() => scrollToSection('projects')}
                    onMouseEnter={() => play('hover')}
                  >
                    Explore Projects
                  </Button>
                </MagneticElement>

                <MagneticElement strength={0.25} maxOffset={6}>
                  <Button
                    variant="secondary"
                    rightIcon={<Smartphone size={16} />}
                    onClick={() => scrollToSection('apps')}
                    onMouseEnter={() => play('hover')}
                  >
                    My Apps Store
                  </Button>
                </MagneticElement>
              </div>

              {/* 5. Telemetry Meta Info */}
              <div className={styles.heroMetaReveal}>
                <div className={styles.metaItem}>
                  <Terminal size={14} aria-hidden="true" />
                  <TextScramble text="SYS.VER // ASTRA // MOTION 2.5" delayMs={60} durationMs={450} />
                </div>
                <div className={styles.metaItem}>
                  <Cpu size={14} aria-hidden="true" />
                  <TextScramble text="PLATFORM // ANDROID + WEB" delayMs={120} durationMs={450} />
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
                    <TextScramble text="[PHASE 1 SPECS]" delayMs={180} durationMs={450} />
                  </button>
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

            <StaggerContainer className={styles.skillsGrid} stepDelay={80}>
              {skillsData.map((domain, idx) => (
                <StaggerItem key={domain.id} index={idx}>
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
                </StaggerItem>
              ))}
            </StaggerContainer>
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
                titleAccent="& Case Studies"
                description="Current engineering initiatives and technical case studies."
                showRule
              />
            </ScrollReveal>

            {liveProjects.length > 0 ? (
              <div className={styles.projectsGrid}>
                {liveProjects.map((project, idx) => (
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
                              {project.shortDescription || project.description}
                            </p>
                          </div>

                          <div className={styles.projectFooter}>
                            <div className={styles.projectTags}>
                              {(project.tags || []).map((t) => (
                                <span key={t} className={styles.projectTag}>
                                  #{t}
                                </span>
                              ))}
                            </div>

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
                          </div>
                        </div>
                      </Card>
                    </TiltCard>
                  </ScrollReveal>
                ))}
              </div>
            ) : (
              <ScrollReveal direction="up" delay={100}>
                <HUDFrame label="PROJECT REPOSITORY // STANDBY" cornerMarks accent>
                  <div style={{ padding: 'var(--space-8) var(--space-4)', textAlign: 'center' }}>
                    <p style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)', color: 'var(--color-primary-bright)', letterSpacing: '0.08em', marginBottom: 'var(--space-2)' }}>
                      [STANDBY // REPOSITORY READY]
                    </p>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-xl)', color: 'var(--color-text-primary)', marginBottom: 'var(--space-2)' }}>
                      Case Studies In Preparation
                    </h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', maxWidth: '500px', margin: '0 auto', lineHeight: 1.6 }}>
                      No public software projects or case studies have been published yet.
                      Engineering projects and case studies will be displayed here as they are officially released.
                    </p>
                  </div>
                </HUDFrame>
              </ScrollReveal>
            )}

            <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
              <Button
                variant="secondary"
                size="sm"
                rightIcon={<ArrowRight size={14} />}
                onClick={() => {
                  if (onNavigate) onNavigate('projects');
                  else window.location.hash = '#/projects';
                }}
              >
                Explore Projects Directory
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
                titleAccent="& Software Releases"
                description="Dedicated sovereign software distribution hub. Featured upcoming application: Klyro (In Development)."
                showRule
              />
            </ScrollReveal>

            <StaggerContainer className={styles.appsGrid} stepDelay={100}>
              {/* Klyro Featured Card */}
              {liveApps.map((app, idx) => (
                <StaggerItem key={app.id} index={idx}>
                  <TiltCard>
                    <HUDFrame
                      label="FEATURED APPLICATION // IN DEVELOPMENT"
                      headerMeta="STATUS // IN DEVELOPMENT"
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
                        {app.description || app.shortDescription}
                      </p>

                      <div>
                        <TechnicalLabel indicator="dot" style={{ marginBottom: 'var(--space-2)' }}>
                          DEVELOPMENT OVERVIEW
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
                          View Klyro Details
                        </Button>
                        <Button variant="secondary" size="sm" disabled leftIcon={<Lock size={14} />}>
                          Download Not Available
                        </Button>
                      </div>
                    </HUDFrame>
                  </TiltCard>
                </StaggerItem>
              ))}
            </StaggerContainer>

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

                    {siteConfig.contact.whatsapp && (
                      <a
                        href={siteConfig.contact.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contactChannelItem}
                        data-cursor="interactive"
                      >
                        <MessageCircle size={18} color="var(--color-primary)" />
                        <div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>
                            WHATSAPP // DIRECT CHAT
                          </div>
                          <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                            {siteConfig.contact.whatsappNumber || '+91 8908425487'}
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
