import React, { useEffect, useRef } from 'react';
import styles from './AmberNexus.module.css';

export const AmberNexus = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    // Interactive pointer state
    let mouseX = width * 0.5;
    let mouseY = height * 0.4;
    let smoothMouseX = mouseX;
    let smoothMouseY = mouseY;
    let isPointerActive = false;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isPointerActive = true;
    };

    if (isDesktop) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    // Layer 4: Micro-Particles Pool
    const PARTICLE_COUNT = 36;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const z = Math.random() * 0.8 + 0.2; // 0.2 (distant) to 1.0 (foreground)
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: (Math.random() * 1.5 + 0.6) * z,
        vx: (Math.random() - 0.5) * 0.2 * z,
        vy: (-Math.random() * 0.35 - 0.1) * z,
        alpha: (Math.random() * 0.4 + 0.2) * z,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        color: Math.random() > 0.45 ? '#D4AF37' : '#FF6A00'
      };
    });

    // Layer 2: Energy Pulses along grid perspective lines
    const PULSE_COUNT = 6;
    const gridPulses = Array.from({ length: PULSE_COUNT }, () => ({
      rayIndex: Math.floor(Math.random() * 18),
      progress: Math.random(),
      speed: Math.random() * 0.006 + 0.003,
      length: Math.random() * 0.15 + 0.1
    }));

    let animationFrameId;
    let clock = 0;

    // Static render for reduced-motion
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);

      // Simple elegant static perspective grid
      const horizonY = height * 0.42;
      ctx.strokeStyle = 'rgba(212, 175, 55, 0.07)';
      ctx.lineWidth = 1;

      // Longitudinal lines
      const rays = 16;
      for (let i = 0; i <= rays; i++) {
        const bottomX = (width / rays) * i;
        ctx.beginPath();
        ctx.moveTo(width * 0.5, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Transverse lines
      const steps = 8;
      for (let i = 1; i <= steps; i++) {
        const y = horizonY + (height - horizonY) * Math.pow(i / steps, 2.2);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      return () => {
        window.removeEventListener('resize', resize);
        if (isDesktop) window.removeEventListener('mousemove', onMouseMove);
      };
    }

    // Dynamic animation loop
    const render = () => {
      clock += 0.016;

      // Pointer smoothing
      smoothMouseX += (mouseX - smoothMouseX) * 0.06;
      smoothMouseY += (mouseY - smoothMouseY) * 0.06;

      ctx.clearRect(0, 0, width, height);

      const horizonX = width * 0.5 + ((smoothMouseX / width) - 0.5) * 32;
      const horizonY = height * 0.42;

      // -----------------------------------------------------------
      // LAYER 5: INTERACTIVE AMBIENT LIGHT FIELD
      // -----------------------------------------------------------
      const lightGrad = ctx.createRadialGradient(
        smoothMouseX, smoothMouseY, 10,
        smoothMouseX, smoothMouseY, Math.max(width, height) * 0.4
      );
      lightGrad.addColorStop(0, 'rgba(212, 175, 55, 0.07)');
      lightGrad.addColorStop(0.3, 'rgba(255, 106, 0, 0.025)');
      lightGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, width, height);

      // -----------------------------------------------------------
      // LAYER 2: PERSPECTIVE ENERGY GRID
      // -----------------------------------------------------------
      const RAY_COUNT = 18;
      const rayBottomXs = [];

      ctx.lineWidth = 1;
      for (let i = 0; i <= RAY_COUNT; i++) {
        // Perspective spread across bottom
        const bottomX = ((width * 1.4) / RAY_COUNT) * i - (width * 0.2);
        rayBottomXs.push(bottomX);

        ctx.strokeStyle = 'rgba(212, 175, 55, 0.055)';
        ctx.beginPath();
        ctx.moveTo(horizonX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Transverse horizontal grid lines with exponential depth perspective
      const TRANSVERSE_STEPS = 10;
      const gridTimeOffset = (clock * 0.15) % 1; // Continuous forward glide

      for (let i = 0; i <= TRANSVERSE_STEPS; i++) {
        const normalized = (i + gridTimeOffset) / TRANSVERSE_STEPS;
        if (normalized <= 0 || normalized > 1) continue;

        const y = horizonY + (height - horizonY) * Math.pow(normalized, 2.3);
        const alpha = Math.min(0.09, normalized * 0.12);

        ctx.strokeStyle = `rgba(255, 106, 0, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Grid Traveling Energy Pulses
      for (let p = 0; p < PULSE_COUNT; p++) {
        const pulse = gridPulses[p];
        pulse.progress += pulse.speed;
        if (pulse.progress > 1) {
          pulse.progress = 0;
          pulse.rayIndex = Math.floor(Math.random() * RAY_COUNT);
        }

        const bottomX = rayBottomXs[pulse.rayIndex] || width * 0.5;
        const startNorm = Math.max(0, pulse.progress - pulse.length);
        const endNorm = Math.min(1, pulse.progress);

        const startY = horizonY + (height - horizonY) * Math.pow(startNorm, 2.3);
        const endY = horizonY + (height - horizonY) * Math.pow(endNorm, 2.3);

        const startX = horizonX + (bottomX - horizonX) * startNorm;
        const endX = horizonX + (bottomX - horizonX) * endNorm;

        const pulseGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        pulseGrad.addColorStop(0, 'rgba(255, 106, 0, 0)');
        pulseGrad.addColorStop(1, 'rgba(212, 175, 55, 0.35)');

        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      // -----------------------------------------------------------
      // LAYER 3: DYNAMIC ENERGY WAVES (ORGANIC HARMONIC RIBBONS)
      // -----------------------------------------------------------
      const drawWaveRibbon = (offsetY, amp1, freq1, amp2, freq2, speed, colorStr) => {
        ctx.beginPath();
        const step = 20;
        for (let x = 0; x <= width + step; x += step) {
          const y = horizonY + offsetY +
            Math.sin(x * freq1 + clock * speed) * amp1 +
            Math.cos(x * freq2 - clock * (speed * 0.6)) * amp2;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = colorStr;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      };

      drawWaveRibbon(-15, 16, 0.0028, 10, 0.0055, 0.6, 'rgba(212, 175, 55, 0.16)');
      drawWaveRibbon(25, 22, 0.0022, 14, 0.0042, 0.45, 'rgba(255, 106, 0, 0.12)');

      // -----------------------------------------------------------
      // LAYER 4: FLOATING MICRO-PARTICLES WITH DEPTH & REPULSION
      // -----------------------------------------------------------
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const pt = particles[i];

        // Cursor avoidance interaction (desktop only)
        if (isDesktop && isPointerActive) {
          const dx = pt.x - smoothMouseX;
          const dy = pt.y - smoothMouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 110 && dist > 0) {
            const force = (110 - dist) / 110;
            pt.x += (dx / dist) * force * 1.8;
            pt.y += (dy / dist) * force * 1.8;
          }
        }

        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha += Math.sin(clock * 10 * pt.pulseSpeed) * 0.005;

        // Wrap boundaries
        if (pt.y < 0) pt.y = height;
        if (pt.y > height) pt.y = 0;
        if (pt.x < 0) pt.x = width;
        if (pt.x > width) pt.x = 0;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0.08, Math.min(0.65, pt.alpha));
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (isDesktop) window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={styles.nexusContainer} aria-hidden="true">
      {/* Layer B: Atmospheric Amber Luminous Fields */}
      <div className={styles.ambientFieldPrimary} />
      <div className={styles.ambientFieldSecondary} />

      {/* Layer A, 2, 3, 4, 5: Amber Nexus Perspective Grid, Waves & Micro-Particles Canvas */}
      <canvas ref={canvasRef} className={styles.nexusCanvas} />

      {/* Layer C: Subtle HUD Horizontal Scan Beam */}
      <div className={styles.hudScanBeam} />
    </div>
  );
};

export default AmberNexus;
