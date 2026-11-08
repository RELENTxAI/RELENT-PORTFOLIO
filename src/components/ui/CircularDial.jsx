import React from 'react';
import styles from './CircularDial.module.css';

export const CircularDial = ({
  label = "Building Next Gen",
  subLabel = "Solutions",
  className = '',
}) => {
  return (
    <div className={`${styles.dialWrapper} ${className}`.trim()} aria-hidden="true">
      <svg className={styles.svgDial} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer segmented ring */}
        <circle cx="100" cy="100" r="92" stroke="#292929" strokeWidth="1" strokeDasharray="6 6" />
        
        {/* Glowing primary arc */}
        <path
          d="M 100 8 A 92 92 0 0 1 192 100"
          stroke="#FF6A00"
          strokeWidth="2.5"
          strokeLinecap="round"
          filter="drop-shadow(0 0 6px #FF6A00)"
        />

        {/* Opposite accent arc */}
        <path
          d="M 100 192 A 92 92 0 0 1 8 100"
          stroke="#FF8A24"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Inner concentric ring */}
        <circle cx="100" cy="100" r="76" stroke="#1F1F1F" strokeWidth="1" />
        <circle cx="100" cy="100" r="64" stroke="#292929" strokeWidth="1" strokeDasharray="3 8" />

        {/* Coordinate tick marks */}
        <line x1="100" y1="2" x2="100" y2="12" stroke="#FF6A00" strokeWidth="2" />
        <line x1="100" y1="188" x2="100" y2="198" stroke="#FF6A00" strokeWidth="2" />
        <line x1="2" y1="100" x2="12" y2="100" stroke="#FF6A00" strokeWidth="2" />
        <line x1="188" y1="100" x2="198" y2="100" stroke="#FF6A00" strokeWidth="2" />

        {/* Orbital dots */}
        <circle cx="165" cy="35" r="3" fill="#FF6A00" />
        <circle cx="35" cy="165" r="2.5" fill="#FF8A24" />
      </svg>

      <div className={styles.centerContent}>
        <span className={styles.centerLabel}>{label}</span>
        <span className={styles.centerSub}>{subLabel}</span>
      </div>
    </div>
  );
};

export default CircularDial;
