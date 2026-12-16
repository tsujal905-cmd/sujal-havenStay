import React, { useState, forwardRef } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { TextInput } from './TextInput';

/**
 * Reusable PasswordInput component
 * Includes visibility toggle button and optional password strength indicator.
 */
export const PasswordInput = forwardRef(({
  id,
  name,
  value,
  onChange,
  placeholder = '••••••••',
  error,
  disabled = false,
  required = false,
  showStrengthMeter = false,
  ...props
}, ref) => {
  const [showPassword, setShowPassword] = useState(false);

  // Calculate password strength
  const calculateStrength = (pwd) => {
    if (!pwd) return { score: 0, text: '', color: 'bg-slate-200' };
    let score = 0;
    if (pwd.length >= 8) score += 1;
    if (/[A-Z]/.test(pwd)) score += 1;
    if (/[0-9]/.test(pwd)) score += 1;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 1;

    if (score <= 1) return { score: 1, text: 'Weak', color: 'bg-red-500', width: 'w-1/4' };
    if (score === 2 || score === 3) return { score: 2, text: 'Medium', color: 'bg-amber-500', width: 'w-2/3' };
    return { score: 4, text: 'Strong', color: 'bg-emerald-500', width: 'w-full' };
  };

  const strength = calculateStrength(value || '');

  return (
    <div className="space-y-1.5">
      <TextInput
        ref={ref}
        id={id}
        name={name}
        type={showPassword ? 'text' : 'password'}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        error={error}
        disabled={disabled}
        required={required}
        icon={Lock}
        rightElement={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="text-slate-400 hover:text-slate-700 p-1 focus:outline-none transition"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        }
        {...props}
      />

      {showStrengthMeter && value && (
        <div className="space-y-1 animate-fade-in pt-1">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Security Strength</span>
            <span className={
              strength.score >= 4 ? 'text-emerald-600 font-bold' :
              strength.score >= 2 ? 'text-amber-600 font-bold' : 'text-red-500 font-bold'
            }>
              {strength.text}
            </span>
          </div>
          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div className={`h-full ${strength.color} ${strength.width} transition-all duration-300 rounded-full`} />
          </div>
        </div>
      )}
    </div>
  );
});

PasswordInput.displayName = 'PasswordInput';
