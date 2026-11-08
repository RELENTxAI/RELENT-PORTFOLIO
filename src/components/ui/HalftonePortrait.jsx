import React from 'react';
import TravelingBeam from '../motion/TravelingBeam';
import styles from './HalftonePortrait.module.css';

export const HalftonePortrait = ({
  imageSrc = null,
  alt = "Rudra Prakash Portrait",
  className = '',
}) => {
  return (
    <div className={`${styles.portraitContainer} ${className}`.trim()} role="img" aria-label={alt}>
      {/* Corner Brackets */}
      <span className={styles.cornerTL} aria-hidden="true" />
      <span className={styles.cornerTR} aria-hidden="true" />
      <span className={styles.cornerBL} aria-hidden="true" />
      <span className={styles.cornerBR} aria-hidden="true" />

      {/* Atmospheric Luminous Backglow */}
      <div className={styles.amberBackglow} aria-hidden="true" />

      {/* Orbital Celestial HUD Rings */}
      <div className={styles.orbitalRingOuter} aria-hidden="true">
        <span className={styles.orbitalNode} />
      </div>
      <div className={styles.orbitalRingInner} aria-hidden="true">
        <span className={styles.orbitalNode} style={{ top: 'auto', bottom: '-3px' }} />
      </div>

      {/* Celestial Crescent Arc Motif */}
      <div className={styles.crescentArc} aria-hidden="true" />
      <div className={styles.crescentInnerGlow} aria-hidden="true" />

      {/* Perimeter Traveling Light Beam */}
      <TravelingBeam orientation="horizontal" duration={8} />

      {/* Portrait Content */}
      {imageSrc ? (
        <img
          src={imageSrc}
          alt={alt}
          className={styles.realImage}
          loading="eager"
        />
      ) : (
        <div className={styles.placeholderCanvas}>
          <div className={styles.silhouetteWrapper}>
            {/* High-tech stylized vector bust with RP jacket branding */}
            <svg
              className={styles.silhouetteGraphic}
              viewBox="0 0 200 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="bustGrad" x1="100" y1="20" x2="100" y2="260" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E5E5E5" />
                  <stop offset="40%" stopColor="#737373" />
                  <stop offset="100%" stopColor="#141414" />
                </linearGradient>
                <linearGradient id="headGrad" x1="100" y1="25" x2="100" y2="120" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="65%" stopColor="#A3A3A3" />
                  <stop offset="100%" stopColor="#383838" />
                </linearGradient>
              </defs>

              {/* Head Silhouette */}
              <ellipse cx="100" cy="70" rx="34" ry="44" fill="url(#headGrad)" />

              {/* Futuristic Visor / Sunglasses Horizon with Amber Neon Streak */}
              <rect x="74" y="62" width="52" height="16" rx="3" fill="#0A0A0A" />
              <line x1="76" y1="70" x2="124" y2="70" stroke="#FF6A00" strokeWidth="1.5" opacity="0.95" />

              {/* Neck & Trapezius */}
              <path d="M85 106 L115 106 L124 135 L76 135 Z" fill="#525252" />

              {/* Tech Hood / Jacket Profile */}
              <path
                d="M40 260 C40 180 60 135 78 132 C88 150 112 150 122 132 C140 135 160 180 160 260 Z"
                fill="url(#bustGrad)"
              />

              {/* Chamfered RP Emblem on Chest / Jacket */}
              <rect x="86" y="170" width="28" height="20" rx="2" fill="#0A0A0A" stroke="#FF6A00" strokeWidth="1" />
              <text
                x="100"
                y="184"
                fill="#FF6A00"
                fontSize="10"
                fontWeight="bold"
                fontFamily="Space Grotesk, sans-serif"
                textAnchor="middle"
              >
                RP
              </text>
            </svg>
          </div>

          <div className={styles.placeholderNotice}>
            // PORTRAIT PLACEHOLDER (REPLACEABLE)
          </div>
        </div>
      )}

      {/* Halftone Raster Pattern Overlay */}
      <div className={styles.halftoneOverlay} aria-hidden="true" />
      <div className={styles.scanlines} aria-hidden="true" />
    </div>
  );
};

export default HalftonePortrait;
