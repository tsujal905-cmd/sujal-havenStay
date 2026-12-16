import React, { forwardRef } from 'react';

/**
 * Reusable accessible TextInput component
 * Supports leading icon, trailing element, error styling, and standard input events.
 */
export const TextInput = forwardRef(({
  id,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  disabled = false,
  required = false,
  icon: Icon,
  rightElement,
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

      <input
        ref={ref}
        id={id}
        name={name || id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-2xl border text-sm font-medium transition duration-200 placeholder:text-slate-400 focus:outline-none py-3 ${
          Icon ? 'pl-10' : 'pl-4'
        } ${rightElement ? 'pr-11' : 'pr-4'} ${
          error
            ? 'border-red-400 bg-red-50/20 text-red-950 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10'
        } ${disabled ? 'opacity-60 cursor-not-allowed bg-slate-50' : ''} ${className}`}
        {...props}
      />

      {rightElement && (
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center">
          {rightElement}
        </div>
      )}
    </div>
  );
});

TextInput.displayName = 'TextInput';
