import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import FoundationPreview from './pages/FoundationPreview';

export const App = () => {
  // Support hash routing: '#preview' loads the Phase 1 Foundation Preview
  const [currentView, setCurrentView] = useState(() => {
    return window.location.hash === '#preview' ? 'preview' : 'home';
  });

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
    setCurrentView(view);
    if (view === 'preview') {
      window.location.hash = 'preview';
    } else {
      window.location.hash = 'home';
    }
  };

  return (
    <>
      {currentView === 'home' ? (
        <Home onOpenFoundationPreview={() => switchView('preview')} />
      ) : (
        <FoundationPreview />
      )}

      {/* Floating HUD View Switcher in Development */}
      <aside
        style={{
          position: 'fixed',
          bottom: '16px',
          right: '16px',
          zIndex: 9999,
          background: 'rgba(5, 5, 5, 0.9)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-sm)',
          padding: '6px 12px',
          backdropFilter: 'blur(10px)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.6)'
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
            padding: '2px 8px',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)'
          }}
        >
          HOME (PHASE 2)
        </button>
        <button
          type="button"
          onClick={() => switchView('preview')}
          style={{
            background: currentView === 'preview' ? 'var(--color-primary)' : 'transparent',
            color: currentView === 'preview' ? '#050505' : 'var(--color-text-secondary)',
            border: 'none',
            borderRadius: '2px',
            padding: '2px 8px',
            fontSize: '11px',
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)'
          }}
        >
          SPECS (PHASE 1)
        </button>
      </aside>
    </>
  );
};

export default App;
