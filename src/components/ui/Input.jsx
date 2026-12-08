/**
 * Input Component
 * Reusable input field with icon support and validation states
 */

import { memo, forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  icon: Icon,
  iconPosition = 'left',
  className = '',
  containerClassName = '',
  fullWidth = true,
  ...props
}, ref) => {
  const baseStyles =
    'surface-input text-cloud-300 rounded-xl px-4 py-3.5 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-sunshine-400/50 transition-all duration-200 placeholder-cloud-400/45';
  const errorStyles = error ? 'border-red-500 focus:ring-red-500/50' : '';
  const iconPaddingLeft = Icon && iconPosition === 'left' ? 'pl-11' : '';
  const iconPaddingRight = Icon && iconPosition === 'right' ? 'pr-11' : '';
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <div className={`${widthClass} ${containerClassName}`}>
      {label && (
        <label className="block text-xs font-semibold uppercase tracking-wider text-cloud-400 mb-2">
          {label}
        </label>
      )}

      <div className="relative">
        {Icon && iconPosition === 'left' && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-sunshine-400 pointer-events-none">
            <Icon size={18} />
          </div>
        )}

        <input
          ref={ref}
          className={`${baseStyles} ${errorStyles} ${iconPaddingLeft} ${iconPaddingRight} ${widthClass} ${className}`}
          {...props}
        />

        {Icon && iconPosition === 'right' && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-sunshine-400 pointer-events-none">
            <Icon size={18} />
          </div>
        )}
      </div>

      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
});

Input.displayName = 'Input';

export default memo(Input);
