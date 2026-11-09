import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { initAudio, playSound } from '../lib/soundEngine';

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

  const toggleSound = useCallback(async () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);

    try {
      localStorage.setItem(STORAGE_KEY, String(nextState));
    } catch {
      // Ignore storage errors
    }

    if (nextState) {
      // Unlock AudioContext directly within user gesture stack
      await initAudio();
      // Play affirmative chime
      await playSound('switch');
    }
  }, [soundEnabled]);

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
