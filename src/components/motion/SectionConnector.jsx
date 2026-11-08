import React from 'react';
import styles from './SectionConnector.module.css';

export const SectionConnector = ({
  tag = 'SYS // TRANSITION',
  index = null,
  className = '',
}) => {
  return (
    <div className={`${styles.connectorWrapper} ${className}`.trim()} aria-hidden="true">
      <div className={styles.seamLine} />
      <div className={styles.seamLightTracer} />
      <div className={styles.centerHUDTag}>
        <span className={styles.pulseDot} />
        <span>{tag}</span>
        {index && <span style={{ color: 'var(--color-primary-bright)', fontWeight: 700 }}>// {index}</span>}
      </div>
    </div>
  );
};

export default SectionConnector;
