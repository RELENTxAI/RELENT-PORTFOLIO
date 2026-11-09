import React, { useEffect, useRef, useState, useMemo } from 'react';
import styles from './TextReveal.module.css';

export const TextReveal = ({
  text,
  children,
  as: Component = 'span',
  staggerMs = 50,
  initialDelay = 120,
  className = '',
  ...rest
}) => {
  const containerRef = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const rawText = useMemo(() => {
    if (typeof text === 'string') return text;
    if (typeof children === 'string') return children;
    return '';
  }, [text, children]);

  const words = useMemo(() => {
    if (!rawText) return [];
    return rawText.split(/(\s+)/); // Preserves spaces as distinct chunks
  }, [rawText]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setIsRevealed(true);
      return;
    }

    const checkInitialViewport = () => {
      if (!containerRef.current) return false;
      const rect = containerRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (inView) {
        setIsRevealed(true);
        return true;
      }
      return false;
    };

    // If already in viewport on mount, trigger reveal immediately
    if (checkInitialViewport()) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  if (!rawText && children) {
    return (
      <Component className={className} {...rest}>
        {children}
      </Component>
    );
  }

  return (
    <Component
      ref={containerRef}
      className={`${styles.textRevealWrapper} ${isRevealed ? styles.revealed : ''} ${className}`.trim()}
      aria-label={rawText}
      {...rest}
    >
      <span aria-hidden="true">
        {words.map((chunk, index) => {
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
