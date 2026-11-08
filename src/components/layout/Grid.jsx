import React from 'react';
import styles from './Grid.module.css';

export const Grid = ({
  children,
  columns = 3,
  gap = 'md',
  className = '',
  as: Component = 'div',
  ...rest
}) => {
  const colClass = styles[`cols-${columns}`] || styles['cols-3'];
  const gapClass = styles[`gap-${gap}`] || styles['gap-md'];

  return (
    <Component
      className={`${styles.grid} ${colClass} ${gapClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Grid;
