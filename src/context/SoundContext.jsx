import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { playSound } from '../lib/soundEngine';

const SoundContext = createContext({
  soundEnabled: false,
  toggleSound: () => {},
  play: () => {}
});

const STORAGE_KEY = 'rudra_cyber_sound_enabled';

export const SoundProvider = ({ children }) => {
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'true') {
        setSoundEnabled(true);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Ignore
      }
      if (next) {
        // Immediate acoustic feedback upon enabling
        playSound('switch');
      }
      return next;
    });
  }, []);

  const play = useCallback((type = 'click') => {
    if (!soundEnabled) return;
    playSound(type);
  }, [soundEnabled]);

  return (
    <SoundContext.Provider value={{ soundEnabled, toggleSound, play }}>
      {children}
    </SoundContext.Provider>
  );
};

export const useSound = () => useContext(SoundContext);

export default SoundContext;
