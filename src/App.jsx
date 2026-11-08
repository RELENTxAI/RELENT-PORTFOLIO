import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import FoundationPreview from './pages/FoundationPreview';
import CustomCursor from './components/motion/CustomCursor';
import BackgroundEngine from './components/motion/BackgroundEngine';

export const App = () => {
  // Support hash routing: '#preview' loads the Phase 1 Foundation Preview
  const [currentView, setCurrentView] = useState(() => {
    return window.location.hash === '#preview' ? 'preview' : 'home';
  });

  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#preview') {
        setCurrentView('preview');
      } else if (window.location.hash === '' || window.location.hash.startsWith('#home')) {
        setCurrentView('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const switchView = (view) => {
    if (view === currentView) return;
    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentView(view);
      if (view === 'preview') {
        window.location.hash = 'preview';
      } else {
        window.location.hash = 'home';
      }
      setIsTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 180);
  };

  return (
    <>
      {/* Signature Motion Layer: Dynamic Ambient Background Engine */}
      <BackgroundEngine />

      {/* Signature Motion Layer: Precision Multi-State Custom Cursor */}
      <CustomCursor />

      {/* Viewport with Page Transition */}
      <div
        style={{
          opacity: isTransitioning ? 0 : 1,
          transform: isTransitioning ? 'scale(0.995)' : 'scale(1)',
          transition: 'opacity 180ms ease, transform 180ms ease',
          minHeight: '100vh'
        }}
      >
        {currentView === 'home' ? (
          <Home onOpenFoundationPreview={() => switchView('preview')} />
        ) : (
          <FoundationPreview />
        )}
      </div>

      {/* Floating HUD View Switcher in Development */}
      <aside
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 9999,
          background: 'rgba(5, 5, 5, 0.92)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '6px 12px',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
          userSelect: 'none'
        }}
        aria-label="Development Phase Switcher"
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-text-muted)' }}>
          VIEW:
        </span>
        <button
          type="button"
          onClick={() => switchView('home')}
          style={{
            background: currentView === 'home' ? 'var(--color-primary)' : 'transparent',
            color: currentView === 'home' ? '#050505' : 'var(--color-text-secondary)',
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
          HOME (PHASE 2.5)
        </button>
        <button
          type="button"
          onClick={() => switchView('preview')}
          style={{
            background: currentView === 'preview' ? 'var(--color-primary)' : 'transparent',
            color: currentView === 'preview' ? '#050505' : 'var(--color-text-secondary)',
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
          SPECS (PHASE 1)
        </button>
      </aside>
    </>
  );
};

export default App;
