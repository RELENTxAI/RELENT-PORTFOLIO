import React from 'react';
import { useStagger } from './StaggerContainer';

export const StaggerItem = ({
  children,
  index = 0,
  as: Component = 'div',
  direction = 'up',
  className = '',
  style = {},
  ...rest
}) => {
  const { isRevealed, delay } = useStagger(index);

  const getInitialTransform = () => {
    switch (direction) {
      case 'down': return 'translateY(-16px)';
      case 'left': return 'translateX(16px)';
      case 'right': return 'translateX(-16px)';
      case 'up':
      default:
        return 'translateY(16px)';
    }
  };

  const itemStyle = {
    opacity: isRevealed ? 1 : 0,
    transform: isRevealed ? 'none' : getInitialTransform(),
    transition: `opacity 650ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 650ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
    willChange: 'opacity, transform',
    ...style
  };

  return (
    <Component className={className} style={itemStyle} {...rest}>
      {children}
    </Component>
  );
};

export default StaggerItem;
