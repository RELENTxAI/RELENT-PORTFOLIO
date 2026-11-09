import React from 'react';
import { Cpu, ShieldCheck, Database, Smartphone, Activity } from 'lucide-react';
import TravelingBeam from '../motion/TravelingBeam';
import styles from './NexusCore.module.css';

export const NexusCore = ({ className = '' }) => {
  return (
    <div className={`${styles.nexusContainer} ${className}`.trim()} role="region" aria-label="Cybernetic Nexus Telemetry Core">
      {/* Corner Brackets */}
      <span className={styles.cornerTL} aria-hidden="true" />
      <span className={styles.cornerTR} aria-hidden="true" />
      <span className={styles.cornerBL} aria-hidden="true" />
      <span className={styles.cornerBR} aria-hidden="true" />

      {/* Atmospheric Luminous Amber Backglow */}
      <div className={styles.amberBackglow} aria-hidden="true" />

      {/* Perimeter Traveling Light Beam */}
      <TravelingBeam orientation="horizontal" duration={7} />

      {/* Header Telemetry Strip */}
      <div className={styles.telemetryHeader}>
        <div className={styles.coreLabel}>
          <Activity size={14} aria-hidden="true" />
          <span>NEXUS CORE // ARCHITECTURE</span>
        </div>
        <div className={styles.coreStatus}>
          <span className={styles.statusDot} aria-hidden="true" />
          <span>SYS.ACTIVE</span>
        </div>
      </div>

      {/* Central Geometric Kinetic HUD Unit */}
      <div className={styles.centralGraphicUnit} aria-hidden="true">
        {/* Orbital Concentric Rings */}
        <div className={styles.orbitalRingOuter}>
          <span className={styles.orbitalNode} />
        </div>
        <div className={styles.orbitalRingInner}>
          <span className={styles.orbitalNode} style={{ top: 'auto', bottom: '-4px' }} />
        </div>

        {/* Center Geometric Energy Lattice */}
        <svg
          className={styles.centerLattice}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Hexagonal Outer Frame */}
          <polygon
            points="50,6 90,28 90,72 50,94 10,72 10,28"
            stroke="#FF6A00"
            strokeWidth="1.5"
            strokeDasharray="4 2"
          />
          {/* Inner Inverted Triangle */}
          <polygon
            points="50,22 80,74 20,74"
            stroke="#D4AF37"
            strokeWidth="1.2"
          />
          {/* Central Energy Core Point */}
          <circle cx="50" cy="50" r="8" fill="#FF8A24" opacity="0.85" />
          <circle cx="50" cy="50" r="16" stroke="#FF6A00" strokeWidth="1" opacity="0.5" />
        </svg>
      </div>

      {/* Real-time System Telemetry Grid */}
      <div className={styles.telemetryGrid}>
        <div className={styles.metricBlock}>
          <span className={styles.metricLabel}>PLATFORM ARCH</span>
          <span className={styles.metricValue}>REACT 18 + VITE</span>
        </div>
        <div className={styles.metricBlock}>
          <span className={styles.metricLabel}>BACKEND & RLS</span>
          <span className={styles.metricValue}>SUPABASE POSTGRES</span>
        </div>
        <div className={styles.metricBlock}>
          <span className={styles.metricLabel}>DISTRIBUTION</span>
          <span className={styles.metricValue}>SOVEREIGN APPS</span>
        </div>
        <div className={styles.metricBlock}>
          <span className={styles.metricLabel}>MOTION & SOUND</span>
          <span className={styles.metricValue}>WEB AUDIO ENGINE</span>
        </div>
      </div>
    </div>
  );
};

export default NexusCore;
