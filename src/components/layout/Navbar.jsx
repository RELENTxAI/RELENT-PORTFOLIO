import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Volume2, VolumeX } from 'lucide-react';
import Container from './Container';
import { useSound } from '../../context/SoundContext';
import styles from './Navbar.module.css';

export const Navbar = ({
  activeSection = 'home',
  items = [
    { id: 'home', label: 'Home', href: '#/home' },
    { id: 'about', label: 'About', href: '#/about' },
    { id: 'skills', label: 'Skills', href: '#/skills' },
    { id: 'projects', label: 'Projects', href: '#/projects' },
    { id: 'apps', label: 'Apps', href: '#/apps' },
    { id: 'services', label: 'Services', href: '#/services' },
    { id: 'contact', label: 'Contact', href: '#/contact' },
  ],
  onSelectSection,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { soundEnabled, toggleSound, play } = useSound();

  const navListRef = useRef(null);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });

  // Update sliding liquid pill indicator position
  const updatePill = (id) => {
    if (!navListRef.current) return;
    const activeEl = navListRef.current.querySelector(`[data-nav-id="${id}"]`);
    if (activeEl) {
      const listRect = navListRef.current.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      setPillStyle({
        left: elRect.left - listRect.left,
        width: elRect.width,
        opacity: 1
      });
    }
  };

  useEffect(() => {
    updatePill(activeSection);
    const onResize = () => updatePill(activeSection);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [activeSection]);

  // Scroll listener for enhanced header backdrop
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const handleLinkClick = (id) => {
    if (onSelectSection) {
      onSelectSection(id);
    }
    updatePill(id);
    closeMobileMenu();
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}>
      <Container size="default">
        <div className={styles.inner}>
          {/* Brand Identity */}
          <a
            href="#/home"
            className={styles.brand}
            aria-label="Rudra Prakash Home"
            onClick={() => handleLinkClick('home')}
            data-cursor="interactive"
          >
            <div className={styles.logoMonogram} aria-hidden="true">
              RP
            </div>
            <div className={styles.brandText}>
              <span className={styles.brandName}>RUDRA PRAKASH</span>
              <span className={styles.brandRole}>AI Creator • Developer</span>
            </div>
          </a>

          {/* Desktop Navigation with Sliding Liquid Pill */}
          <nav aria-label="Primary Navigation">
            <ul
              ref={navListRef}
              className={styles.navLinks}
              onMouseLeave={() => updatePill(activeSection)}
            >
              {/* Liquid Sliding Pill Indicator */}
              <li
                className={styles.liquidActivePill}
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity
                }}
                aria-hidden="true"
              />

              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} style={{ position: 'relative', zIndex: 2 }}>
                    <a
                      data-nav-id={item.id}
                      href={item.href}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => {
                        play('click');
                        handleLinkClick(item.id);
                      }}
                      onMouseEnter={() => {
                        play('hover');
                        updatePill(item.id);
                      }}
                      data-cursor="interactive"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Header Action Indicator & Sound Toggle */}
          <div className={styles.navActions}>
            <button
              type="button"
              className={`${styles.soundToggle} ${soundEnabled ? styles.soundToggleActive : ''}`}
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Disable UI Audio' : 'Enable UI Audio'}
              title={soundEnabled ? 'Sound is enabled (Click to mute)' : 'Sound is muted (Click to enable)'}
              data-cursor="interactive"
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span>{soundEnabled ? 'AUDIO: ON' : 'AUDIO: OFF'}</span>
              {soundEnabled && (
                <span className={styles.audioEqualizer} aria-hidden="true">
                  <span className={styles.eqBar1} />
                  <span className={styles.eqBar2} />
                  <span className={styles.eqBar3} />
                </span>
              )}
            </button>

            <div className={styles.badgePill}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>SYS // OPERATIONAL</span>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
            data-cursor="interactive"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className={styles.mobileDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div style={{ display: 'flex', gap: '8px', marginBottom: 'var(--space-4)', width: '100%' }}>
            <div className={styles.badgePill} style={{ flex: 1, justifyContent: 'center' }}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>SYS // ONLINE</span>
            </div>
            <button
              type="button"
              className={`${styles.soundToggle} ${soundEnabled ? styles.soundToggleActive : ''}`}
              onClick={toggleSound}
              style={{ flex: 1, justifyContent: 'center' }}
              aria-label={soundEnabled ? 'Disable UI Audio' : 'Enable UI Audio'}
            >
              {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
              <span>{soundEnabled ? 'AUDIO: ON' : 'AUDIO: OFF'}</span>
              {soundEnabled && (
                <span className={styles.audioEqualizer} aria-hidden="true">
                  <span className={styles.eqBar1} />
                  <span className={styles.eqBar2} />
                  <span className={styles.eqBar3} />
                </span>
              )}
            </button>
          </div>
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => {
                  play('click');
                  handleLinkClick(item.id);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
};

export default Navbar;
