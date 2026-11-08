import React from 'react';
import styles from './TravelingBeam.module.css';

export const TravelingBeam = ({
  orientation = 'horizontal',
  delay = 0,
  duration = 6,
  className = '',
}) => {
  return (
    <div
      className={`${styles.beamContainer} ${styles[orientation]} ${className}`.trim()}
      aria-hidden="true"
    >
      <div
        className={styles.beamLine}
        style={{
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
      />
    </div>
  );
};

export default TravelingBeam;
