import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Container from './Container';
import styles from './Navbar.module.css';

export const Navbar = ({
  activeSection = 'overview',
  items = [
    { id: 'overview', label: 'Overview', href: '#overview' },
    { id: 'components', label: 'Components', href: '#components' },
    { id: 'status', label: 'App Status', href: '#status' },
    { id: 'grid', label: 'Responsive Grid', href: '#grid' },
  ],
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <Container size="default">
        <div className={styles.inner}>
          {/* Brand Identity */}
          <a href="#overview" className={styles.brand} aria-label="Rudra Prakash Home">
            <div className={styles.logoMonogram} aria-hidden="true">
              RP
            </div>
            <div className={styles.brandText}>
              <span className={styles.brandName}>RUDRA PRAKASH</span>
              <span className={styles.brandRole}>AI Creator • Developer</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation">
            <ul className={styles.navLinks}>
              {items.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Header Action Indicator */}
          <div className={styles.navActions}>
            <div className={styles.badgePill}>
              <span className={styles.badgeDot} aria-hidden="true" />
              <span>PHASE 1 // FOUNDATION</span>
            </div>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            className={styles.mobileToggle}
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </Container>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer} role="dialog" aria-modal="true">
          <div className={styles.badgePill} style={{ marginBottom: 'var(--space-4)' }}>
            <span className={styles.badgeDot} aria-hidden="true" />
            <span>PHASE 1 // FOUNDATION ACTIVE</span>
          </div>
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`${styles.navLink} ${activeSection === item.id ? styles.navLinkActive : ''}`}
              onClick={closeMobileMenu}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
