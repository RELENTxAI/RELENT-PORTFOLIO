import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const StaggerContext = createContext({
  isRevealed: false,
  baseDelay: 0,
  stepDelay: 80
});

export const StaggerContainer = ({
  children,
  as: Component = 'div',
  baseDelay = 0,
  stepDelay = 70,
  threshold = 0.1,
  className = '',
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
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return (
    <StaggerContext.Provider value={{ isRevealed, baseDelay, stepDelay }}>
      <Component ref={ref} className={className} {...rest}>
        {children}
      </Component>
    </StaggerContext.Provider>
  );
};

export const useStagger = (index = 0) => {
  const { isRevealed, baseDelay, stepDelay } = useContext(StaggerContext);
  const totalDelay = baseDelay + index * stepDelay;
  return { isRevealed, delay: totalDelay };
};

export default StaggerContainer;
