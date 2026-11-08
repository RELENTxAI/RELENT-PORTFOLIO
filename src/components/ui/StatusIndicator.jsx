import React from 'react';
import styles from './StatusIndicator.module.css';

const DEFAULT_LABELS = {
  development: 'In Development',
  available: 'Available',
  planned: 'Planned Concept',
  soon: 'Coming Soon',
  archived: 'Archived',
};

export const StatusIndicator = ({
  status = 'development',
  label,
  className = '',
  ...rest
}) => {
  const normalizedStatus = status.toLowerCase();
  const variantClass = styles[`variant-${normalizedStatus}`] || styles['variant-development'];
  const displayLabel = label || DEFAULT_LABELS[normalizedStatus] || status;

  return (
    <span
      className={`${styles.badge} ${variantClass} ${className}`.trim()}
      role="status"
      {...rest}
    >
      <span className={styles['indicator-dot']} aria-hidden="true" />
      <span>{displayLabel}</span>
    </span>
  );
};

export default StatusIndicator;
