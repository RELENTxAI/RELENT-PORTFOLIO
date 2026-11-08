import React, { useRef, useState } from 'react';
import styles from './TiltCard.module.css';

export const TiltCard = ({
  children,
  maxTilt = 7, // Max rotation degrees
  className = '',
  ...rest
}) => {
  const cardRef = useRef(null);
  const [glareStyle, setGlareStyle] = useState({});
  const [transformStyle, setTransformStyle] = useState({});

  const onMouseMove = (e) => {
    if (!cardRef.current) return;
    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReducedMotion) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransformStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(6px)`
    });

    setGlareStyle({
      background: `radial-gradient(circle at ${x}px ${y}px, rgba(255, 106, 0, 0.15) 0%, transparent 60%)`
    });
  };

  const onMouseLeave = () => {
    setTransformStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)'
    });
    setGlareStyle({ opacity: 0 });
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.tiltWrapper} ${className}`.trim()}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor="interactive"
      {...rest}
    >
      <div className={styles.tiltInner} style={transformStyle}>
        <div className={styles.glareOverlay} style={glareStyle} />
        {children}
      </div>
    </div>
  );
};

export default TiltCard;
