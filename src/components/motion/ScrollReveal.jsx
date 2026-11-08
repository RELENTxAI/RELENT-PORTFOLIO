import React, { useEffect, useRef, useState } from 'react';
import styles from './ScrollReveal.module.css';

export const ScrollReveal = ({
  children,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'fade'
  delay = 0, // delay in ms
  threshold = 0.15,
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect(); // Fire once and stay revealed
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  const dirClass = styles[`direction-${direction}`] || '';

  return (
    <Component
      ref={ref}
      className={`${styles.revealContainer} ${dirClass} ${isRevealed ? styles.revealed : ''} ${className}`.trim()}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default ScrollReveal;
