import React, { useState, useEffect, useRef } from 'react';

const CIPHER_GLYPHS = '0123456789ABCDEF01X#/_%';

export const TextScramble = ({
  text,
  scrambleOnMount = true,
  delayMs = 0,
  durationMs = 500,
  glyphs = CIPHER_GLYPHS,
  className = '',
  as: Component = 'span',
  ...rest
}) => {
  const [displayText, setDisplayText] = useState(text);
  const isScramblingRef = useRef(false);

  const scramble = () => {
    if (isScramblingRef.current) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    isScramblingRef.current = true;
    const startTime = Date.now() + delayMs;
    const endTime = startTime + durationMs;

    const interval = setInterval(() => {
      const now = Date.now();
      if (now < startTime) {
        // Show scrambled state before reveal window starts
        setDisplayText(() =>
          text
            .split('')
            .map((char) => (char === ' ' ? ' ' : glyphs[Math.floor(Math.random() * glyphs.length)]))
            .join('')
        );
        return;
      }

      const progress = Math.min(1, (now - startTime) / durationMs);
      const revealedLength = Math.floor(progress * text.length);

      setDisplayText(() =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < revealedLength) {
              return text[index];
            }
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join('')
      );

      if (progress >= 1) {
        clearInterval(interval);
        setDisplayText(text);
        isScramblingRef.current = false;
      }
    }, 28);
  };

  useEffect(() => {
    if (scrambleOnMount) {
      scramble();
    }
  }, [text, delayMs, durationMs]);

  return (
    <Component
      className={className}
      onMouseEnter={scramble}
      style={{ willChange: 'contents', fontFamily: 'inherit' }}
      {...rest}
    >
      {displayText}
    </Component>
  );
};

export default TextScramble;
