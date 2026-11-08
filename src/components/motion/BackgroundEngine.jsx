import React, { useEffect, useRef } from 'react';
import styles from './BackgroundEngine.module.css';

export const BackgroundEngine = () => {
  const canvasRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // 1. Mouse Parallax for Technical Grid (Subtle tilt, desktop only)
    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      targetX = ((e.clientX / innerWidth) - 0.5) * 16;
      targetY = ((e.clientY / innerHeight) - 0.5) * 16;
    };

    if (isDesktop) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    // 2. Atmospheric Micro-Particle Canvas
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    // Particle pool (restrained density: 35 particles)
    const PARTICLE_COUNT = 35;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -Math.random() * 0.35 - 0.1, // Gently floating upwards
      alpha: Math.random() * 0.5 + 0.2,
      pulseSpeed: Math.random() * 0.02 + 0.01,
      color: Math.random() > 0.4 ? '#FF6A00' : '#FF8A24'
    }));

    let animationFrameId;

    const loop = () => {
      // Parallax update
      if (gridRef.current && isDesktop) {
        currentX += (targetX - currentX) * 0.05;
        currentY += (targetY - currentY) * 0.05;
        gridRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }

      // Particle render
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha += Math.sin(Date.now() * p.pulseSpeed) * 0.006;

        // Wrap around boundaries
        if (p.y < 0) p.y = height;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.1, Math.min(0.65, p.alpha));
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      if (isDesktop) {
        window.removeEventListener('mousemove', onMouseMove);
      }
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={styles.backgroundContainer} aria-hidden="true">
      {/* Layer A: Technical Grid */}
      <div ref={gridRef} className={styles.gridLayer} />

      {/* Layer B: Ambient Amber Fields */}
      <div className={styles.ambientFieldPrimary} />
      <div className={styles.ambientFieldSecondary} />

      {/* Layer C: Micro-particles Canvas */}
      <canvas ref={canvasRef} className={styles.particleCanvas} />

      {/* Layer D: Faint HUD Horizontal Scan Beam */}
      <div className={styles.hudScanBeam} />
    </div>
  );
};

export default BackgroundEngine;
