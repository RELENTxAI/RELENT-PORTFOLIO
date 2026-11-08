import React from 'react';
import styles from './Card.module.css';

export const Card = ({
  children,
  title = null,
  headerAction = null,
  footer = null,
  accent = false,
  hoverable = true,
  className = '',
  as: Component = 'article',
  ...rest
}) => {
  return (
    <Component
      className={`
        ${styles.card}
        ${accent ? styles.accent : ''}
        ${hoverable ? styles.hoverable : ''}
        ${className}
      `.trim()}
      {...rest}
    >
      {(title || headerAction) && (
        <div className={styles.cardTop}>
          {title && <h3 className={styles.cardTitle}>{title}</h3>}
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      <div className={styles.cardBody}>
        {children}
      </div>

      {footer && (
        <div className={styles.cardFooter}>
          {footer}
        </div>
      )}
    </Component>
  );
};

export default Card;
