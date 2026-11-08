import React from 'react';
import styles from './Button.module.css';

export const Button = React.forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  pill = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  as: Component = 'button',
  type = 'button',
  ...rest
}, ref) => {
  const variantClass = styles[`variant-${variant}`] || styles['variant-primary'];
  const sizeClass = styles[`size-${size}`] || styles['size-md'];
  const pillClass = pill ? styles.pill : '';

  const buttonProps = Component === 'button' ? { type, disabled } : { 'aria-disabled': disabled };

  return (
    <Component
      ref={ref}
      className={`${styles.btn} ${variantClass} ${sizeClass} ${pillClass} ${className}`.trim()}
      {...buttonProps}
      {...rest}
    >
      {leftIcon && <span className={styles.icon} aria-hidden="true">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className={styles.icon} aria-hidden="true">{rightIcon}</span>}
    </Component>
  );
});

Button.displayName = 'Button';

export default Button;
