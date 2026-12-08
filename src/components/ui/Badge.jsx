/**
 * Badge Component
 * Small label for tags, types, and metadata using solid palette colors
 */

import { memo } from 'react';

const Badge = ({
  children,
  variant = 'default',
  size = 'medium',
  className = '',
}) => {
  const baseStyles = 'inline-flex items-center gap-1 font-semibold rounded-md tracking-wide';

  const variants = {
    default: 'bg-graphite-50 text-cloud-300 border border-cloud-400/10',
    primary: 'bg-sunshine-400 text-graphite-400',
    subtle: 'bg-sunshine-400/15 text-sunshine-300 border border-sunshine-400/30',
    outline: 'bg-graphite-300 text-cloud-400 border border-graphite-50',
  };

  const sizes = {
    small: 'px-2 py-0.5 text-[11px]',
    medium: 'px-2.5 py-1 text-xs',
    large: 'px-3 py-1.5 text-sm',
  };

  return (
    <span className={`${baseStyles} ${variants[variant] || variants.default} ${sizes[size] || sizes.medium} ${className}`}>
      {children}
    </span>
  );
};

export default memo(Badge);
