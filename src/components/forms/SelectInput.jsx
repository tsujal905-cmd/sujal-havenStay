import React, { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Reusable SelectInput component
 */
export const SelectInput = forwardRef(({
  id,
  name,
  value,
  onChange,
  options = [],
  error,
  disabled = false,
  required = false,
  icon: Icon,
  placeholder,
  children,
  className = '',
  ...props
}, ref) => {
  return (
    <div className="relative rounded-2xl">
      {Icon && (
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Icon className="w-4 h-4" />
        </div>
      )}

      <select
        ref={ref}
        id={id}
        name={name || id}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-2xl border text-sm font-semibold transition duration-200 bg-white text-slate-900 focus:outline-none appearance-none py-3 pr-10 cursor-pointer ${
          Icon ? 'pl-10' : 'pl-4'
        } ${
          error
            ? 'border-red-400 bg-red-50/20 text-red-950 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-slate-200 hover:border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
        } ${disabled ? 'opacity-60 cursor-not-allowed bg-slate-50' : ''} ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.length > 0
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))
          : children}
      </select>

      <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
        <ChevronDown className="w-4 h-4" />
      </div>
    </div>
  );
});

SelectInput.displayName = 'SelectInput';
