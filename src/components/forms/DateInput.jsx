import React, { forwardRef } from 'react';
import { Calendar } from 'lucide-react';

/**
 * Reusable DateInput component with calendar icon and boundary handling
 */
export const DateInput = forwardRef(({
  id,
  name,
  value,
  onChange,
  min,
  max,
  error,
  disabled = false,
  required = false,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="relative rounded-2xl">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
        <Calendar className="w-4 h-4" />
      </div>

      <input
        ref={ref}
        id={id}
        name={name || id}
        type="date"
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-2xl border text-sm font-semibold transition duration-200 bg-white text-slate-900 focus:outline-none py-3 pl-10 pr-4 cursor-pointer ${
          error
            ? 'border-red-400 bg-red-50/20 text-red-950 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-slate-200 hover:border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
        } ${disabled ? 'opacity-60 cursor-not-allowed bg-slate-50' : ''} ${className}`}
        {...props}
      />
    </div>
  );
});

DateInput.displayName = 'DateInput';
