import React from 'react';
import styles from './Container.module.css';

export const Container = ({
  children,
  className = '',
  size = 'default',
  as: Component = 'div',
  ...rest
}) => {
  const sizeClass = styles[size] || styles.default;
  return (
    <Component
      className={`${styles.container} ${sizeClass} ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Container;
