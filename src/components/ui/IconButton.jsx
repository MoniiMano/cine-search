/**
 * IconButton Component
 * Button with icon only, for compact actions
 */

import { memo, forwardRef } from 'react';
import { motion } from 'framer-motion';

const IconButton = forwardRef(({
  icon: Icon,
  variant = 'ghost',
  size = 'medium',
  disabled = false,
  className = '',
  onClick,
  ariaLabel,
  ...props
}, ref) => {
  const baseStyles =
    'rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-400 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center cursor-pointer';

  const variants = {
    primary: 'bg-sunshine-400 text-graphite-400 hover:bg-sunshine-300',
    ghost: 'bg-transparent text-cloud-300 hover:bg-graphite-100 hover:text-sunshine-400',
    outline: 'bg-graphite-300 text-cloud-300 hover:bg-graphite-100 border border-graphite-50 hover:border-sunshine-400/40',
  };

  const sizes = {
    small: 'w-8 h-8',
    medium: 'w-10 h-10',
    large: 'w-11 h-11',
  };

  const iconSizes = {
    small: 15,
    medium: 18,
    large: 20,
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className={`${baseStyles} ${variants[variant] || variants.ghost} ${sizes[size] || sizes.medium} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={{ scale: disabled ? 1 : 1.06 }}
      whileTap={{ scale: disabled ? 1 : 0.94 }}
      {...props}
    >
      {Icon && <Icon size={iconSizes[size]} />}
    </motion.button>
  );
});

IconButton.displayName = 'IconButton';

export default memo(IconButton);
