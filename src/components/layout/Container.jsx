/**
 * Container Component
 * Responsive container wrapper for consistent layout
 */

import { memo } from 'react';

const Container = ({ 
  children, 
  size = 'default',
  className = '' 
}) => {
  const sizes = {
    small: 'max-w-4xl',
    default: 'max-w-7xl',
    large: 'max-w-[1920px]',
    full: 'max-w-full',
  };

  return (
    <div className={`container mx-auto px-4 md:px-6 lg:px-8 ${sizes[size]} ${className}`}>
      {children}
    </div>
  );
};

export default memo(Container);
