import React, { useState, useEffect, useRef } from 'react';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#________';

export const TextScramble = ({
  text,
  scrambleOnMount = true,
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
    let iteration = 0;
    const maxIterations = text.length * 2.5;

    const interval = setInterval(() => {
      setDisplayText(() =>
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration / 2.5) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      if (iteration >= maxIterations) {
        clearInterval(interval);
        setDisplayText(text);
        isScramblingRef.current = false;
      }

      iteration += 1;
    }, 28);
  };

  useEffect(() => {
    if (scrambleOnMount) {
      scramble();
    }
  }, [text]);

  return (
    <Component
      className={className}
      onMouseEnter={scramble}
      style={{ willChange: 'contents' }}
      {...rest}
    >
      {displayText}
    </Component>
  );
};

export default TextScramble;
