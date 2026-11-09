import React, { useState, useEffect, useCallback } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import AppStore from './pages/AppStore';
import AppDetail from './pages/AppDetail';
import FoundationPreview from './pages/FoundationPreview';
import Services from './pages/Services';
import PrivacyPolicy from './pages/legal/PrivacyPolicy';
import TermsOfService from './pages/legal/TermsOfService';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SoundProvider, useSound } from './context/SoundContext';
import CustomCursor from './components/motion/CustomCursor';
import BackgroundEngine from './components/motion/BackgroundEngine';
import ScrollProgress from './components/motion/ScrollProgress';

/**
 * Hash Route Parser
 * Supports:
 * - #/home, #/about, #/skills, #/contact, empty => Home view (with scroll targeting)
 * - #/projects => Projects catalog view
 * - #/projects/:slug => Dedicated Project Detail view
 * - #/apps => Personal App Store view
 * - #/apps/:slug => Dedicated App Detail view
 * - #/preview => Phase 1 Foundation Preview view
 * - #/admin, #/admin/login => Admin Login Gateway
 * - #/admin/dashboard => Admin Command Dashboard (Protected)
 */
const parseHash = (hash) => {
  const clean = hash.replace(/^#\/?/, '').trim();

  if (clean === 'admin' || clean === 'admin/login') {
    return { view: 'admin-login', slug: null, anchor: null };
  }

  if (clean === 'admin/dashboard') {
    return { view: 'admin-dashboard', slug: null, anchor: null };
  }

  if (clean === 'preview') {
    return { view: 'preview', slug: null, anchor: null };
  }

  if (clean === 'privacy') {
    return { view: 'privacy', slug: null, anchor: null };
  }

  if (clean === 'terms') {
    return { view: 'terms', slug: null, anchor: null };
  }

  if (clean === 'services') {
    return { view: 'services', slug: null, anchor: null };
  }

  if (clean === 'projects') {
    return { view: 'projects', slug: null, anchor: null };
  }

  if (clean.startsWith('projects/')) {
    const slug = clean.slice('projects/'.length).replace(/\/$/, '');
    return { view: 'project-detail', slug, anchor: null };
  }

  if (clean === 'apps') {
    return { view: 'apps', slug: null, anchor: null };
  }

  if (clean.startsWith('apps/')) {
    const slug = clean.slice('apps/'.length).replace(/\/$/, '');
    return { view: 'app-detail', slug, anchor: null };
  }

  // Anchor sections on Home
  const validAnchors = ['home', 'about', 'skills', 'projects', 'apps', 'contact'];
  const anchor = validAnchors.includes(clean) ? clean : 'home';

  return { view: 'home', slug: null, anchor };
};

// Protected Admin View wrapper
const AdminProtected = ({ onNavigate }) => {
  const { user, isAdmin, loading, isConfigured } = useAuth();

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--color-primary-bright)' }}>
          [VERIFYING SERVER CREDENTIALS...]
        </span>
      </div>
    );
  }

  // If Supabase is not configured yet or user is not logged in / not admin, show AdminLogin
  if (!isConfigured || !user || !isAdmin) {
    return <AdminLogin onNavigate={onNavigate} />;
  }

  return <AdminDashboard onNavigate={onNavigate} />;
};

export const AppContent = () => {
  const [routeState, setRouteState] = useState(() =>
    parseHash(window.location.hash)
  );

  const [isTransitioning, setIsTransitioning] = useState(false);
  const { soundEnabled, toggleSound, play } = useSound();

  // Synchronize hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHash(window.location.hash);
      setIsTransitioning(true);
      play('transition');

      setTimeout(() => {
        setRouteState(parsed);
        setIsTransitioning(false);

        // If it's an anchor on the home page, scroll to it; otherwise scroll to top
        if (parsed.view === 'home' && parsed.anchor && parsed.anchor !== 'home') {
          const el = document.getElementById(parsed.anchor);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 120);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [play]);

  const navigate = useCallback((path) => {
    play('click');
    const formatted = path.startsWith('#') ? path : `#/${path.replace(/^\//, '')}`;
    window.location.hash = formatted;
  }, [play]);

  // Render the active view
  const renderView = () => {
    switch (routeState.view) {
      case 'admin-login':
        return <AdminLogin onNavigate={navigate} />;
      case 'admin-dashboard':
        return <AdminProtected onNavigate={navigate} />;
      case 'projects':
        return <Projects onNavigate={navigate} />;
      case 'project-detail':
        return <ProjectDetail slug={routeState.slug} onNavigate={navigate} />;
      case 'apps':
        return <AppStore onNavigate={navigate} />;
      case 'app-detail':
        return <AppDetail slug={routeState.slug} onNavigate={navigate} />;
      case 'preview':
        return <FoundationPreview />;
      case 'privacy':
        return <PrivacyPolicy onNavigate={navigate} />;
      case 'terms':
        return <TermsOfService onNavigate={navigate} />;
      case 'services':
        return <Services onNavigate={navigate} />;
      case 'home':
      default:
        return (
          <Home
            initialAnchor={routeState.anchor}
            onOpenFoundationPreview={() => navigate('preview')}
            onNavigate={navigate}
          />
        );
    }
  };

  const isAdminRoute = routeState.view === 'admin-login' || routeState.view === 'admin-dashboard';

  return (
    <>
      {/* Signature Motion Layer: Dynamic Ambient Background Engine */}
      <BackgroundEngine />

      {/* Signature Motion Layer: Precision Multi-State Custom Cursor */}
      <CustomCursor />

      {/* Signature Motion Layer: Fluid Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Viewport with Page Transition */}
      <div
        style={{
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'scale(0.997)' : 'scale(1)',
          transition: 'opacity 140ms ease, transform 140ms ease',
          minHeight: '100vh'
        }}
      >
        {renderView()}
      </div>

      {/* Quick Navigation HUD Telemetry Bar */}
      <aside
        style={{
          position: 'fixed',
          bottom: '12px',
          right: '12px',
          zIndex: 9999,
          background: 'rgba(5, 5, 5, 0.94)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '4px 8px',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.8)',
          userSelect: 'none',
          maxWidth: 'calc(100vw - 24px)',
          overflowX: 'auto'
        }}
        aria-label="Navigation & Phase Bar"
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
          NAV:
        </span>

        <button
          type="button"
          onClick={() => navigate('home')}
          style={{
            background: routeState.view === 'home' ? 'var(--color-primary)' : 'transparent',
            color: routeState.view === 'home' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '3px 8px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease'
          }}
          data-cursor="interactive"
        >
          HOME
        </button>

        <button
          type="button"
          onClick={() => navigate('projects')}
          style={{
            background: routeState.view === 'projects' || routeState.view === 'project-detail' ? 'var(--color-primary)' : 'transparent',
            color: routeState.view === 'projects' || routeState.view === 'project-detail' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '3px 8px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease'
          }}
          data-cursor="interactive"
        >
          PROJECTS
        </button>

        <button
          type="button"
          onClick={() => navigate('apps')}
          style={{
            background: routeState.view === 'apps' || routeState.view === 'app-detail' ? 'var(--color-primary)' : 'transparent',
            color: routeState.view === 'apps' || routeState.view === 'app-detail' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '3px 8px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease'
          }}
          data-cursor="interactive"
        >
          APP STORE
        </button>

        <button
          type="button"
          onClick={() => navigate('services')}
          style={{
            background: routeState.view === 'services' ? 'var(--color-primary)' : 'transparent',
            color: routeState.view === 'services' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '3px 8px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease'
          }}
          data-cursor="interactive"
        >
          SERVICES
        </button>

        <button
          type="button"
          onClick={() => navigate('preview')}
          style={{
            background: routeState.view === 'preview' ? 'var(--color-primary)' : 'transparent',
            color: routeState.view === 'preview' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '3px 8px',
            fontSize: '11px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease'
          }}
          data-cursor="interactive"
        >
          SPECS
        </button>

        <span style={{ color: 'var(--color-border)', margin: '0 2px' }}>|</span>

        <button
          type="button"
          onClick={toggleSound}
          style={{
            background: soundEnabled ? 'rgba(255, 106, 0, 0.2)' : 'transparent',
            color: soundEnabled ? 'var(--color-primary-bright)' : 'var(--color-text-muted)',
            border: '1px solid ' + (soundEnabled ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.1)'),
            borderRadius: '2px',
            padding: '2px 6px',
            fontSize: '10px',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            transition: 'all 150ms ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px'
          }}
          data-cursor="interactive"
          aria-label={soundEnabled ? 'Disable UI Audio' : 'Enable UI Audio'}
          title={soundEnabled ? 'Sound enabled (Click to mute)' : 'Sound muted (Click to enable)'}
        >
          {soundEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
          <span>{soundEnabled ? 'AUDIO' : 'MUTED'}</span>
        </button>
      </aside>
    </>
  );
};

export const App = () => (
  <AuthProvider>
    <SoundProvider>
      <AppContent />
    </SoundProvider>
  </AuthProvider>
);

export default App;
