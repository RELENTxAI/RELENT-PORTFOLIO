import React, { useRef, useState } from 'react';
import styles from './Button.module.css';

export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  disabled = false,
  magnetic = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  as: Component = 'button',
  type = 'button',
  onClick,
  ...rest
}, forwardedRef) => {
  const localRef = useRef(null);
  const buttonRef = forwardedRef || localRef;
  const [ripples, setRipples] = useState([]);
  const [transformStyle, setTransformStyle] = useState({});

  const variantClass = styles[`variant-${variant}`] || styles['variant-primary'];
  const sizeClass = styles[`size-${size}`] || styles['size-md'];
  const pillClass = pill ? styles.pill : '';

  // Magnetic interaction on desktop
  const handleMouseMove = (e) => {
    if (!magnetic || disabled) return;
    const isDesktop = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isDesktop || prefersReducedMotion) return;

    const el = buttonRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Small controlled magnetic response (max 6px)
    setTransformStyle({
      transform: `translate3d(${(x * 0.25).toFixed(1)}px, ${(y * 0.25).toFixed(1)}px, 0)`
    });
  };

  const handleMouseLeave = () => {
    if (!magnetic || disabled) return;
    setTransformStyle({
      transform: 'translate3d(0, 0, 0)',
      transition: 'transform 250ms var(--ease-out-expo)'
    });
  };

  // Click ripple pulse
  const handleClick = (e) => {
    if (disabled) {
      e.preventDefault();
      return;
    }

    const el = buttonRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const rippleX = e.clientX - rect.left;
      const rippleY = e.clientY - rect.top;
      const rippleId = Date.now();

      setRipples((prev) => [...prev, { id: rippleId, x: rippleX, y: rippleY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== rippleId));
      }, 500);
    }

    if (onClick) {
      onClick(e);
    }
  };

  const buttonProps = Component === 'button'
    ? { type, disabled, onClick: handleClick }
    : {
        'aria-disabled': disabled,
        tabIndex: disabled ? -1 : 0,
        onClick: handleClick,
      };

  return (
    <Component
      ref={buttonRef}
      className={`${styles.btn} ${variantClass} ${sizeClass} ${pillClass} ${className}`.trim()}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={transformStyle}
      data-cursor="interactive"
      {...buttonProps}
      {...rest}
    >
      {/* Click Ripples */}
      {ripples.map((r) => (
        <span
          key={r.id}
          className={styles.ripple}
          style={{ top: r.y, left: r.x }}
          aria-hidden="true"
        />
      ))}

      {leftIcon && <span className={styles.icon} aria-hidden="true">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className={styles.icon} aria-hidden="true">{rightIcon}</span>}
    </Component>
  );
});

Button.displayName = 'Button';

export default Button;
