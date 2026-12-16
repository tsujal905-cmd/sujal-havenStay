import React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Reusable FormError banner component for displaying form-level submission or validation errors
 */
export const FormError = ({ message, className = '' }) => {
  if (!message) return null;

  return (
    <div
      className={`p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 flex items-start gap-2.5 text-xs font-semibold animate-fade-in ${className}`}
      role="alert"
      aria-live="polite"
    >
      <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
      <span className="leading-relaxed">{message}</span>
    </div>
  );
};
