import React, { useEffect, useRef, useState, useMemo } from 'react';
import styles from './TextReveal.module.css';

export const TextReveal = ({
  text,
  as: Component = 'span',
  staggerMs = 45,
  initialDelay = 100,
  className = '',
  ...rest
}) => {
  const containerRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const words = useMemo(() => {
    if (typeof text !== 'string') return [];
    return text.split(/(\s+)/); // Preserves spacing
  }, [text]);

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
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={containerRef}
      className={`${styles.textRevealWrapper} ${isRevealed ? styles.revealed : ''} ${className}`.trim()}
      aria-label={text}
      {...rest}
    >
      <span aria-hidden="true">
        {words.map((chunk, index) => {
          // If chunk is whitespace, output directly without animation
          if (/^\s+$/.test(chunk)) {
            return chunk;
          }
          const delay = initialDelay + index * staggerMs;
          return (
            <span
              key={index}
              className={styles.wordSpan}
              style={{ transitionDelay: `${delay}ms` }}
            >
              {chunk}
            </span>
          );
        })}
      </span>
    </Component>
  );
};

export default TextReveal;
