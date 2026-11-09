import React, { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.css';

export const CustomCursor = () => {
  const wrapperRef = useRef(null);
  const reticleRef = useRef(null);
  const crosshairRef = useRef(null);
  const dotRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const isDesktopPointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktopPointer || prefersReducedMotion) return;

    let mouseX = -200;
    let mouseY = -200;
    let targetX = -200;
    let targetY = -200;

    // Spring physics coordinates for tactical reticle: stiffness: 180, damping: 22
    let reticleX = -200;
    let reticleY = -200;
    let vx = 0;
    let vy = 0;
    const STIFFNESS = 180;
    const DAMPING = 22;

    let isVisible = false;
    let isLockedOn = false;
    let isClicking = false;
    let lastMoveTime = Date.now();
    let idleRotation = 0;
    let animationFrameId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      lastMoveTime = Date.now();

      if (!isVisible && wrapperRef.current) {
        isVisible = true;
        wrapperRef.current.style.opacity = '1';
      }

      // Detect interactive targets (Explore Projects, My Apps, Nav links, Audio, Phase 1 Specs, etc.)
      const target = e.target;
      const interactiveEl = target && (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('[role="button"]') ||
        target.closest('input') ||
        target.closest('textarea') ||
        target.closest('[data-cursor="interactive"]')
      );

      if (interactiveEl) {
        const rect = interactiveEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        // Snap / magnetize reticle toward center of hovered element
        targetX = centerX * 0.7 + mouseX * 0.3;
        targetY = centerY * 0.7 + mouseY * 0.3;
        isLockedOn = true;
      } else {
        targetX = mouseX;
        targetY = mouseY;
        isLockedOn = false;
      }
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
      const now = Date.now();
      const dt = 0.016; // 60FPS step

      // 1. Direct instantaneous precision central dot tracking
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      // 2. Spring Physics Calculation (stiffness: 180, damping: 22)
      const ax = STIFFNESS * (targetX - reticleX) - DAMPING * vx;
      const ay = STIFFNESS * (targetY - reticleY) - DAMPING * vy;
      vx += ax * dt;
      vy += ay * dt;
      reticleX += vx * dt;
      reticleY += vy * dt;

      // 3. Idle Radar Rotation: starts when mouse stops moving for > 1.5s
      const isIdle = (now - lastMoveTime) > 1500 && !isLockedOn;
      if (isIdle) {
        // 360deg over 12s => 30 deg/sec => 0.5 deg per frame
        idleRotation = (idleRotation + 0.5) % 360;
      } else if (!isLockedOn) {
        idleRotation = 0;
      }

      // 4. Update Reticle Position & Rotation
      if (reticleRef.current) {
        const rotation = isLockedOn ? 0 : idleRotation;
        reticleRef.current.style.transform = `translate3d(${reticleX.toFixed(2)}px, ${reticleY.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${rotation.toFixed(1)}deg)`;
      }

      // 5. Crosshair Orientation (45deg inner rotation on target lock-on)
      if (crosshairRef.current) {
        const crosshairRot = isLockedOn ? 45 : 0;
        crosshairRef.current.style.transform = `translate(-50%, -50%) rotate(${crosshairRot}deg)`;
      }

      // 6. Ambient Glow Interpolation
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${reticleX.toFixed(2)}px, ${reticleY.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      // 7. Update Wrapper State Classes
      if (wrapperRef.current) {
        if (isLockedOn) {
          wrapperRef.current.classList.add(styles.lockOn);
        } else {
          wrapperRef.current.classList.remove(styles.lockOn);
        }

        if (isClicking) {
          wrapperRef.current.classList.add(styles.cursorClick);
        } else {
          wrapperRef.current.classList.remove(styles.cursorClick);
        }

        if (isIdle) {
          wrapperRef.current.classList.add(styles.cursorIdle);
        } else {
          wrapperRef.current.classList.remove(styles.cursorIdle);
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
      {/* Ambient Neon Atmosphere Glow */}
      <div ref={glowRef} className={styles.cursorGlow} />

      {/* Center Precision Target Dot */}
      <div ref={dotRef} className={styles.cursorDot} />

      {/* Spring-Tracked Tactical Radar Reticle */}
      <div ref={reticleRef} className={styles.reticleRing}>
        {/* Outer Concentric Radar Circle with Cardinal Ticks */}
        <div className={styles.outerRadarRing}>
          <span className={`${styles.cardinalTick} ${styles.tickN}`} />
          <span className={`${styles.cardinalTick} ${styles.tickS}`} />
          <span className={`${styles.cardinalTick} ${styles.tickE}`} />
          <span className={`${styles.cardinalTick} ${styles.tickW}`} />
        </div>

        {/* ⊕ Inner Crosshair Target */}
        <div ref={crosshairRef} className={styles.innerCrosshair}>
          <span className={styles.crosshairH} />
          <span className={styles.crosshairV} />
          <span className={styles.crosshairCore} />
        </div>

        {/* Tactical Corner Lock-on Brackets */}
        <div className={styles.cornerBracketTopLeft} />
        <div className={styles.cornerBracketTopRight} />
        <div className={styles.cornerBracketBottomLeft} />
        <div className={styles.cornerBracketBottomRight} />
      </div>
    </div>
  );
};

export default CustomCursor;
