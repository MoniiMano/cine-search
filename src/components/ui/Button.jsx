/**
 * Button Component
 * Reusable button with solid palette variants, sizes, and states
 */

import { memo, forwardRef } from 'react';
import { motion } from 'framer-motion';

const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  className = '',
  onClick,
  type = 'button',
  ...props
}, ref) => {
  const baseStyles =
    'font-semibold rounded-xl transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sunshine-400 focus-visible:ring-offset-2 focus-visible:ring-offset-graphite-200 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 cursor-pointer select-none';

  const variants = {
    primary:
      'bg-sunshine-400 text-graphite-400 hover:bg-sunshine-300 active:bg-sunshine-500 shadow-glow-sunshine',
    secondary:
      'bg-graphite-100 text-cloud-300 border border-graphite-50 hover:border-sunshine-400/50 hover:bg-graphite-50/60',
    outline:
      'bg-transparent text-cloud-300 border border-graphite-50 hover:border-sunshine-400 hover:text-sunshine-400 hover:bg-graphite-100/60',
    ghost:
      'bg-transparent text-cloud-400 hover:text-cloud-300 hover:bg-graphite-100',
    danger:
      'bg-graphite-300 text-cloud-300 border border-red-500/40 hover:bg-red-500/15 hover:text-red-300 hover:border-red-400',
  };

  const sizes = {
    small: 'px-3.5 py-2 text-xs',
    medium: 'px-4 py-2.5 text-sm',
    large: 'px-6 py-3 text-base',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      ref={ref}
      type={type}
      className={`${baseStyles} ${variants[variant] || variants.primary} ${sizes[size] || sizes.medium} ${widthClass} ${className}`}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      {...props}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </motion.button>
  );
});

Button.displayName = 'Button';

export default memo(Button);
