import React from 'react';
import styles from './TechnicalLabel.module.css';

export const TechnicalLabel = ({
  children,
  indicator = 'slash',
  color = 'primary',
  className = '',
  as: Component = 'span',
  ...rest
}) => {
  const colorClass = styles[`color-${color}`] || styles['color-primary'];

  return (
    <Component
      className={`${styles.label} ${colorClass} ${className}`.trim()}
      {...rest}
    >
      {indicator === 'slash' && <span className={styles.indicator} aria-hidden="true">//</span>}
      {indicator === 'dot' && <span className={styles.dot} aria-hidden="true" />}
      {indicator === 'pulse' && <span className={styles['dot-pulse']} aria-hidden="true" />}
      {indicator === 'cross' && <span className={styles.indicator} aria-hidden="true">+</span>}
      <span>{children}</span>
    </Component>
  );
};

export default TechnicalLabel;
