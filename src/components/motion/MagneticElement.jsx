import React, { useRef, useEffect } from 'react';

export const MagneticElement = ({
  children,
  strength = 0.22,
  maxOffset = 8,
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  const ref = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReducedMotion) return;

    const el = ref.current;
    if (!el) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isHovering = false;
    let rAfId = null;

    const onMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distX = (e.clientX - centerX) * strength;
      const distY = (e.clientY - centerY) * strength;

      targetX = Math.max(-maxOffset, Math.min(maxOffset, distX));
      targetY = Math.max(-maxOffset, Math.min(maxOffset, distY));
      isHovering = true;
    };

    const onMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      isHovering = false;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (el) {
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      }

      // If close to 0 and not hovering, we can idle until next hover
      if (isHovering || Math.abs(currentX) > 0.05 || Math.abs(currentY) > 0.05) {
        rAfId = requestAnimationFrame(animate);
      }
    };

    const handleMouseEnter = () => {
      if (!rAfId) {
        rAfId = requestAnimationFrame(animate);
      }
    };

    el.addEventListener('mousemove', onMouseMove, { passive: true });
    el.addEventListener('mouseenter', handleMouseEnter, { passive: true });
    el.addEventListener('mouseleave', onMouseLeave, { passive: true });

    return () => {
      el.removeEventListener('mousemove', onMouseMove);
      el.removeEventListener('mouseenter', handleMouseEnter);
      el.removeEventListener('mouseleave', onMouseLeave);
      if (rAfId) cancelAnimationFrame(rAfId);
      if (el) el.style.transform = '';
    };
  }, [strength, maxOffset]);

  return (
    <Component
      ref={ref}
      className={className}
      style={{ willChange: 'transform', display: 'inline-block' }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default MagneticElement;
