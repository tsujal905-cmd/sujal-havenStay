import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Reusable FormField container
 * Handles accessible labels, required badges, error messaging, and helper hints.
 */
export const FormField = ({
  id,
  label,
  error,
  hint,
  required = false,
  children,
  className = ''
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label
            htmlFor={id}
            className="block text-xs font-bold uppercase tracking-wider text-slate-700"
          >
            {label}
            {required && <span className="text-brand ml-1">*</span>}
          </label>
          {hint && !error && (
            <span className="text-[11px] text-slate-400 font-normal">{hint}</span>
          )}
        </div>
      )}

      {children}

      {error && (
        <div
          id={`${id}-error`}
          className="flex items-center gap-1.5 text-xs font-semibold text-red-600 animate-fade-in mt-1"
          role="alert"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-500" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
