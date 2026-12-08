/**
 * Skeleton Component
 * Loading placeholder using solid Graphite shades (no gradients)
 */

import { memo } from 'react';

const Skeleton = ({
  variant = 'rectangular',
  width = '100%',
  height = '100%',
  className = '',
  count = 1,
}) => {
  const baseStyles = 'bg-graphite-50/45 animate-pulse';

  const variants = {
    rectangular: 'rounded-xl',
    circular: 'rounded-full',
    text: 'rounded-md h-4',
  };

  const skeletonElement = (
    <div
      className={`${baseStyles} ${variants[variant] || variants.rectangular} ${className}`}
      style={{ width, height }}
    />
  );

  if (count === 1) {
    return skeletonElement;
  }

  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index}>{skeletonElement}</div>
      ))}
    </div>
  );
};

export default memo(Skeleton);
