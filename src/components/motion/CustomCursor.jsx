import React, { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

const TRAIL_COUNT = 4;

export const CustomCursor = () => {
  const wrapperRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const glowRef = useRef(null);
  const trailRefs = useRef([]);

  useEffect(() => {
    // Check pointer fine and hover capability
    const isDesktopPointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer || prefersReducedMotion) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let glowX = -200;
    let glowY = -200;

    // Trail particle positions with individual lerp rates
    const trails = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -200,
      y: -200,
      lerp: 0.35
    }));

    let isHovering = false;
    let isClicking = false;
    let isVisible = false;
    let animationFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible && wrapperRef.current) {
        isVisible = true;
        wrapperRef.current.style.opacity = '1';
      }

      // Detect interactive targets
      const target = e.target;
      const interactive = target && (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('[data-cursor="interactive"]')
      );

      isHovering = Boolean(interactive);
    };

    const onMouseDown = () => {
      isClicking = true;
    };

    const onMouseUp = () => {
      isClicking = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      if (wrapperRef.current) {
        wrapperRef.current.style.opacity = '0';
      }
    };

    const render = () => {
      // 1. Direct instantaneous transform for central dot
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      // 2. Smooth ring interpolation
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      // 3. Gentle ambient glow interpolation
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      // 4. Subtle trailing particles cascade
      let prevX = mouseX;
      let prevY = mouseY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const t = trails[i];
        t.x += (prevX - t.x) * (0.38 - i * 0.06);
        t.y += (prevY - t.y) * (0.38 - i * 0.06);

        const el = trailRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${t.x.toFixed(2)}px, ${t.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }
        prevX = t.x;
        prevY = t.y;
      }

      // 5. Update state classes
      if (wrapperRef.current) {
        if (isHovering) {
          wrapperRef.current.classList.add(styles.cursorHover);
        } else {
          wrapperRef.current.classList.remove(styles.cursorHover);
        }

        if (isClicking) {
          wrapperRef.current.classList.add(styles.cursorClick);
        } else {
          wrapperRef.current.classList.remove(styles.cursorClick);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={styles.cursorWrapper} aria-hidden="true" style={{ opacity: 0 }}>
      {/* Ambient Radial Aura */}
      <div ref={glowRef} className={styles.cursorGlow} />

      {/* Trailing Micro-Dots */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className={styles.trailDot}
          style={{
            width: `${Math.max(2, 4 - i * 0.6)}px`,
            height: `${Math.max(2, 4 - i * 0.6)}px`,
            opacity: Math.max(0.08, 0.32 - i * 0.07)
          }}
        />
      ))}

      {/* Precision Core Dot */}
      <div ref={dotRef} className={styles.cursorDot} />

      {/* Cybernetic Reticle Ring */}
      <div ref={ringRef} className={styles.cursorRing} />
    </div>
  );
};

export default CustomCursor;
