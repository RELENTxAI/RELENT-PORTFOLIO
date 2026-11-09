import React from 'react';
import { 
  ShieldCheck, 
  ExternalLink, 
  LogOut, 
  FolderGit2, 
  Smartphone, 
  LayoutDashboard, 
  KeyRound,
  AlertTriangle
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Container from '../layout/Container';
import Button from '../ui/Button';
import TechnicalLabel from '../ui/TechnicalLabel';
import styles from './AdminLayout.module.css';

export const AdminLayout = ({ 
  currentTab = 'overview', 
  onSelectTab, 
  children 
}) => {
  const { user, isAdmin, logout, isConfigured } = useAuth();

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard size={15} /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 size={15} /> },
    { id: 'apps', label: 'App Store', icon: <Smartphone size={15} /> },
    { id: 'setup', label: 'Security & Setup', icon: <KeyRound size={15} /> },
  ];

  return (
    <div className={styles.layout}>
      {/* Top HUD Admin Bar */}
      <header className={styles.topBar}>
        <Container size="default">
          <div className={styles.topInner}>
            {/* Identity */}
            <div className={styles.brandGroup}>
              <div className={styles.monogram}>RP</div>
              <div className={styles.brandTitles}>
                <span className={styles.brandTitle}>RUDRA PRAKASH // COMMAND CONSOLE</span>
                <span className={styles.brandSubtitle}>SECURE ADMIN PORTAL</span>
              </div>
            </div>

            {/* Status Telemetry */}
            <div className={styles.telemetryGroup}>
              {isConfigured ? (
                <div className={styles.authBadge}>
                  <ShieldCheck size={14} className={styles.shieldActive} />
                  <span>{isAdmin ? 'ADMIN ROLE: VERIFIED' : 'ROLE: RESTRICTED'}</span>
                </div>
              ) : (
                <div className={styles.warningBadge}>
                  <AlertTriangle size={14} />
                  <span>SUPABASE OFFLINE</span>
                </div>
              )}

              {user && (
                <span className={styles.userEmail} title={`Authenticated as ${user.email}`}>
                  {user.email}
                </span>
              )}
            </div>

            {/* Action Bar */}
            <div className={styles.headerActions}>
              <a
                href="#/home"
                className={styles.viewSiteLink}
                data-cursor="interactive"
                title="Return to Public Website"
              >
                <span>Live Site</span>
                <ExternalLink size={13} />
              </a>

              {user && (
                <button
                  type="button"
                  onClick={logout}
                  className={styles.logoutBtn}
                  data-cursor="interactive"
                  aria-label="Sign out from admin session"
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </div>
        </Container>
      </header>

      {/* Admin Navigation Strip */}
      <nav className={styles.navStrip} aria-label="Admin Navigation">
        <Container size="default">
          <div className={styles.navTabs}>
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`${styles.tabBtn} ${isActive ? styles.tabBtnActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  data-cursor="interactive"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </Container>
      </nav>

      {/* Main View Area */}
      <main className={styles.contentArea}>
        <Container size="default">
          {children}
        </Container>
      </main>
    </div>
  );
};

export default AdminLayout;
