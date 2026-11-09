import React, { useEffect, useRef } from 'react';
import styles from './ScrollProgress.module.css';

export const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rAf = null;

    const onScroll = () => {
      if (rAf) return;
      rAf = requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;

        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${progress})`;
        }
        rAf = null;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rAf) cancelAnimationFrame(rAf);
    };
  }, []);

  return (
    <div className={styles.progressTrack} aria-hidden="true">
      <div ref={barRef} className={styles.progressBar} />
    </div>
  );
};

export default ScrollProgress;
