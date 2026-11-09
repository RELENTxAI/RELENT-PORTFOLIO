import React, { useEffect, useRef } from 'react';
import styles from './AmberNexus.module.css';

export const AmberNexus = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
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

    // Interactive pointer state with heavy 3D inertia (lerp 0.05)
    let mouseX = width * 0.5;
    let mouseY = height * 0.5;
    let smoothMouseX = mouseX;
    let smoothMouseY = mouseY;
    let isPointerActive = false;

    // 3D Cockpit Grid tilt variables (rotateX: -3deg to 3deg, rotateY: -4deg to 4deg)
    let currentTiltX = 0;
    let currentTiltY = 0;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isPointerActive = true;
    };

    if (isDesktop) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
    }

    // Micro-Particles Pool (stratified 3D depth)
    const PARTICLE_COUNT = 40;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => {
      const z = Math.random() * 0.8 + 0.2; // 0.2 to 1.0 depth
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        size: (Math.random() * 1.6 + 0.6) * z,
        vx: (Math.random() - 0.5) * 0.22 * z,
        vy: (-Math.random() * 0.4 - 0.12) * z,
        alpha: (Math.random() * 0.45 + 0.2) * z,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        color: Math.random() > 0.45 ? '#FF6B00' : '#FF5500'
      };
    });

    // Traveling Photon Pulses along perspective rays
    const PULSE_COUNT = 8;
    const gridPulses = Array.from({ length: PULSE_COUNT }, () => ({
      rayIndex: Math.floor(Math.random() * 24),
      progress: Math.random(),
      speed: Math.random() * 0.008 + 0.004,
      length: Math.random() * 0.18 + 0.1
    }));

    let animationFrameId;
    let clock = 0;

    // Static fallback for reduced-motion users
    if (prefersReducedMotion) {
      ctx.clearRect(0, 0, width, height);
      const horizonY = height * 0.42;
      ctx.strokeStyle = 'rgba(255, 107, 0, 0.1)';
      ctx.lineWidth = 1;

      const rays = 18;
      for (let i = 0; i <= rays; i++) {
        const bottomX = (width / rays) * i;
        ctx.beginPath();
        ctx.moveTo(width * 0.5, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      const steps = 8;
      for (let i = 1; i <= steps; i++) {
        const y = horizonY + (height - horizonY) * Math.pow(i / steps, 2.3);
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

    // High-performance 60FPS animation loop
    const render = () => {
      clock += 0.016;

      // Heavy realistic inertia (lerp factor 0.05)
      smoothMouseX += (mouseX - smoothMouseX) * 0.05;
      smoothMouseY += (mouseY - smoothMouseY) * 0.05;

      // Cockpit Parallax tilt calculation: rotateX (-3deg to 3deg), rotateY (-4deg to 4deg)
      const normY = (smoothMouseY / Math.max(1, height)) - 0.5; // -0.5 to 0.5
      const normX = (smoothMouseX / Math.max(1, width)) - 0.5;  // -0.5 to 0.5
      const targetTiltX = -normY * 6; // Clamped by physics within [-3, 3]
      const targetTiltY = normX * 8;  // Clamped by physics within [-4, 4]
      currentTiltX += (targetTiltX - currentTiltX) * 0.05;
      currentTiltY += (targetTiltY - currentTiltY) * 0.05;

      if (isDesktop && container) {
        container.style.transform = `perspective(1200px) rotateX(${currentTiltX.toFixed(2)}deg) rotateY(${currentTiltY.toFixed(2)}deg) scale3d(1.04, 1.04, 1)`;
      }

      ctx.clearRect(0, 0, width, height);

      // Central vanishing point with subtle parallax sway
      const horizonX = width * 0.5 + normX * 28;
      const horizonY = height * 0.42;

      // -----------------------------------------------------------
      // 1. HORIZON CORE PULSE & RADIAL BLOOM
      // Breathing atmospheric glow (0.35 to 0.75 over 4-second sine-wave cycle)
      // -----------------------------------------------------------
      const horizonPulse = 0.35 + 0.40 * (Math.sin(clock * (2 * Math.PI / 4.0)) * 0.5 + 0.5);
      const coreBloom = ctx.createRadialGradient(horizonX, horizonY, 2, horizonX, horizonY, Math.min(width, height) * 0.6);
      coreBloom.addColorStop(0, `rgba(255, 107, 0, ${horizonPulse * 0.5})`);
      coreBloom.addColorStop(0.18, `rgba(255, 85, 0, ${horizonPulse * 0.22})`);
      coreBloom.addColorStop(0.45, `rgba(255, 107, 0, ${horizonPulse * 0.07})`);
      coreBloom.addColorStop(1, 'transparent');

      ctx.fillStyle = coreBloom;
      ctx.fillRect(0, 0, width, height);

      // Interactive Pointer Light Field
      const pointerLight = ctx.createRadialGradient(
        smoothMouseX, smoothMouseY, 5,
        smoothMouseX, smoothMouseY, Math.max(width, height) * 0.38
      );
      pointerLight.addColorStop(0, 'rgba(255, 107, 0, 0.08)');
      pointerLight.addColorStop(0.35, 'rgba(255, 85, 0, 0.03)');
      pointerLight.addColorStop(1, 'transparent');
      ctx.fillStyle = pointerLight;
      ctx.fillRect(0, 0, width, height);

      // -----------------------------------------------------------
      // 2. FORWARD TERRAIN PROPULSION — 3D PERSPECTIVE WIREFRAME GRID
      // Infinite Z-axis loop flowing continuously toward the viewer
      // -----------------------------------------------------------
      const RAY_COUNT = 24;
      const rayBottomXs = [];

      ctx.lineWidth = 1;
      for (let i = 0; i <= RAY_COUNT; i++) {
        // Perspective spread across bottom
        const bottomX = ((width * 1.6) / RAY_COUNT) * i - (width * 0.3);
        rayBottomXs.push(bottomX);

        ctx.strokeStyle = 'rgba(255, 107, 0, 0.075)';
        ctx.beginPath();
        ctx.moveTo(horizonX, horizonY);
        ctx.lineTo(bottomX, height);
        ctx.stroke();
      }

      // Transverse horizontal grid lines with exponential forward propulsion
      const TRANSVERSE_STEPS = 16;
      const terrainSpeed = 0.28; // Steady hypnotic flight speed
      const gridTimeOffset = (clock * terrainSpeed) % 1;

      for (let i = 0; i <= TRANSVERSE_STEPS; i++) {
        const normalized = (i + gridTimeOffset) / TRANSVERSE_STEPS;
        if (normalized <= 0 || normalized > 1) continue;

        // Exponential projection for authentic 3D terrain
        const y = horizonY + (height - horizonY) * Math.pow(normalized, 2.4);
        const alpha = Math.min(0.24, Math.pow(normalized, 1.35) * 0.26);

        ctx.strokeStyle = `rgba(255, 107, 0, ${alpha})`;
        ctx.lineWidth = 1 + normalized * 0.8;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Grid Traveling Photon Pulses along rays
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

        const startY = horizonY + (height - horizonY) * Math.pow(startNorm, 2.4);
        const endY = horizonY + (height - horizonY) * Math.pow(endNorm, 2.4);

        const startX = horizonX + (bottomX - horizonX) * startNorm;
        const endX = horizonX + (bottomX - horizonX) * endNorm;

        const pulseGrad = ctx.createLinearGradient(startX, startY, endX, endY);
        pulseGrad.addColorStop(0, 'rgba(255, 85, 0, 0)');
        pulseGrad.addColorStop(1, 'rgba(255, 107, 0, 0.45)');

        ctx.strokeStyle = pulseGrad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }

      // -----------------------------------------------------------
      // 3. ORGANIC HARMONIC SINE-WAVE RIBBONS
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

      drawWaveRibbon(-12, 14, 0.0028, 9, 0.0055, 0.6, 'rgba(255, 107, 0, 0.18)');
      drawWaveRibbon(24, 20, 0.0022, 12, 0.0042, 0.45, 'rgba(255, 85, 0, 0.14)');

      // -----------------------------------------------------------
      // 4. FLOATING MICRO-PARTICLES WITH CURSOR REPULSION
      // -----------------------------------------------------------
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const pt = particles[i];

        if (isDesktop && isPointerActive) {
          const dx = pt.x - smoothMouseX;
          const dy = pt.y - smoothMouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120 && dist > 0) {
            const force = (120 - dist) / 120;
            pt.x += (dx / dist) * force * 2.2;
            pt.y += (dy / dist) * force * 2.2;
          }
        }

        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.alpha += Math.sin(clock * 10 * pt.pulseSpeed) * 0.005;

        // Screen boundary wrapping
        if (pt.y < 0) pt.y = height;
        if (pt.y > height) pt.y = 0;
        if (pt.x < 0) pt.x = width;
        if (pt.x > width) pt.x = 0;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = Math.max(0.08, Math.min(0.7, pt.alpha));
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
      {/* 3D Perspective Cockpit Wrapper */}
      <div ref={containerRef} className={styles.cockpitWrapper}>
        {/* Layer B: Atmospheric Amber Luminous Fields */}
        <div className={styles.ambientFieldPrimary} />
        <div className={styles.ambientFieldSecondary} />

        {/* Layer A: Amber Nexus Perspective Grid, Waves & Micro-Particles Canvas */}
        <canvas ref={canvasRef} className={styles.nexusCanvas} />
      </div>

      {/* Layer C: Subtle HUD Horizontal Scan Beam */}
      <div className={styles.hudScanBeam} />
    </div>
  );
};

export default AmberNexus;
