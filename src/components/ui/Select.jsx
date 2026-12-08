/**
 * Select Component
 * Reusable dropdown select field with visible chevron and dark options
 */

import { memo, forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(({
  label,
  options = [],
  error,
  className = '',
  containerClassName = '',
  fullWidth = true,
  ...props
}, ref) => {
  const baseStyles =
    'surface-input text-cloud-300 text-sm rounded-xl px-3.5 py-2.5 pr-9 focus:outline-none focus:ring-2 focus:ring-sunshine-400/50 transition-all duration-200 appearance-none cursor-pointer';
  const errorStyles = error ? 'border-red-500 focus:ring-red-500/50' : '';
  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <div className={`${widthClass} ${containerClassName}`}>
      {label && (
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-cloud-400/75 mb-1.5">
          {label}
        </label>
      )}

      <div className="relative">
        <select
          ref={ref}
          className={`${baseStyles} ${errorStyles} ${widthClass} ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-graphite-300 text-cloud-300"
            >
              {option.label}
            </option>
          ))}
        </select>

        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-cloud-400 pointer-events-none">
          <ChevronDown size={16} />
        </div>
      </div>

      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
});

Select.displayName = 'Select';

export default memo(Select);
