import React, { forwardRef } from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Reusable CheckboxInput component
 */
export const CheckboxInput = forwardRef(({
  id,
  name,
  checked,
  onChange,
  label,
  error,
  disabled = false,
  required = false,
  className = '',
  ...props
}, ref) => {
  return (
    <div className={`space-y-1 ${className}`}>
      <label
        htmlFor={id}
        className={`flex items-start gap-3 cursor-pointer select-none ${
          disabled ? 'opacity-60 cursor-not-allowed' : ''
        }`}
      >
        <input
          ref={ref}
          id={id}
          name={name || id}
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand/30 accent-brand transition cursor-pointer"
          {...props}
        />
        <span className="text-xs font-medium text-slate-700 leading-relaxed">
          {label}
          {required && <span className="text-brand ml-0.5">*</span>}
        </span>
      </label>

      {error && (
        <div
          id={`${id}-error`}
          className="flex items-center gap-1.5 text-xs font-semibold text-red-600 animate-fade-in pl-7"
          role="alert"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
});

CheckboxInput.displayName = 'CheckboxInput';
