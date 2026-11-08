import React from 'react';
import styles from './HUDFrame.module.css';

export const HUDFrame = ({
  children,
  label = null,
  headerMeta = null,
  footerMetaLeft = null,
  footerMetaRight = null,
  cornerMarks = true,
  accent = false,
  interactive = false,
  flush = false,
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  const showHeader = Boolean(label || headerMeta);
  const showFooter = Boolean(footerMetaLeft || footerMetaRight);

  return (
    <Component
      className={`
        ${styles.frame} 
        ${accent ? styles.accentBorder : ''} 
        ${interactive ? styles.interactive : ''} 
        ${className}
      `.trim()}
      {...rest}
    >
      {/* Precision Corner Marks */}
      {cornerMarks && (
        <>
          <span className={styles.cornerMarkTL} aria-hidden="true" />
          <span className={styles.cornerMarkTR} aria-hidden="true" />
          <span className={styles.cornerMarkBL} aria-hidden="true" />
          <span className={styles.cornerMarkBR} aria-hidden="true" />
        </>
      )}

      {/* Top Technical Header */}
      {showHeader && (
        <header className={styles.metaHeader}>
          <span>{label}</span>
          {headerMeta && <span>{headerMeta}</span>}
        </header>
      )}

      {/* Body Content */}
      <div className={`${styles.content} ${flush ? styles.flush : ''}`}>
        {children}
      </div>

      {/* Bottom Technical Footer */}
      {showFooter && (
        <footer className={styles.metaFooter}>
          <span>{footerMetaLeft}</span>
          <span>{footerMetaRight}</span>
        </footer>
      )}
    </Component>
  );
};

export default HUDFrame;
