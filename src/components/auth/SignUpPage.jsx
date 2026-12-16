import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { 
  Home, 
  User, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck 
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { FormField, TextInput, PasswordInput, CheckboxInput, FormError } from '../forms';

export const SignUpPage = ({ onNavigate }) => {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const goTo = (path, viewName) => {
    if (onNavigate) {
      onNavigate(viewName || path.replace('/', ''));
    }
    navigate(path);
  };

  // Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = 'Full name is required';
    } else if (name.trim().length < 2) {
      newErrors.name = 'Full name must be at least 2 characters';
    }

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!agreeTerms) {
      newErrors.agreeTerms = 'You must agree to the Terms of Service and Privacy Policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await signup(name, email, password);

      // Trigger celebratory confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback if confetti isn't supported
      }

      goTo('/', 'home');
    } catch {
      setErrors({ form: 'An error occurred during registration. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-5rem)] bg-gradient-to-b from-slate-50 to-white flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="max-w-md w-full mx-auto space-y-8">
        
        {/* Top Header Card */}
        <div className="text-center space-y-2">
          <Link
            to="/"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                goTo('/', 'home');
              }
            }}
            className="inline-flex items-center gap-2 cursor-pointer group mb-2"
          >
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand to-rose-400 flex items-center justify-center text-white shadow-lg shadow-brand/20 group-hover:scale-105 transition-transform">
              <Home className="w-6 h-6" />
            </div>
          </Link>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Create an account
          </h2>
          <p className="text-sm text-slate-500">
            Join thousands of travelers unlocking private villas and curated stays
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-6">
          
          {/* Form-level Error Banner */}
          <FormError message={errors.form} />

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Full Name */}
            <FormField
              id="signup-name"
              label="Full Name"
              error={errors.name}
              required
            >
              <TextInput
                id="signup-name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
                }}
                placeholder="Jane Doe"
                icon={User}
                error={errors.name}
                disabled={isSubmitting}
                autoComplete="name"
              />
            </FormField>

            {/* Email Field */}
            <FormField
              id="signup-email"
              label="Email address"
              error={errors.email}
              required
            >
              <TextInput
                id="signup-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                }}
                placeholder="jane@example.com"
                icon={Mail}
                error={errors.email}
                disabled={isSubmitting}
                autoComplete="email"
              />
            </FormField>

            {/* Password Field with Strength Meter */}
            <FormField
              id="signup-password"
              label="Password"
              error={errors.password}
              required
              hint="Min. 8 characters"
            >
              <PasswordInput
                id="signup-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
                }}
                placeholder="Create a strong password"
                error={errors.password}
                disabled={isSubmitting}
                showStrengthMeter={true}
                autoComplete="new-password"
              />
            </FormField>

            {/* Confirm Password */}
            <FormField
              id="signup-confirm-password"
              label="Confirm Password"
              error={errors.confirmPassword}
              required
            >
              <PasswordInput
                id="signup-confirm-password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: null }));
                }}
                placeholder="Re-enter password"
                error={errors.confirmPassword}
                disabled={isSubmitting}
                autoComplete="new-password"
              />
            </FormField>

            {/* Terms and Conditions Checkbox */}
            <div className="pt-1">
              <CheckboxInput
                id="agreeTerms"
                checked={agreeTerms}
                onChange={(e) => {
                  setAgreeTerms(e.target.checked);
                  if (errors.agreeTerms) setErrors((prev) => ({ ...prev, agreeTerms: null }));
                }}
                label={
                  <span>
                    I agree to the{' '}
                    <span className="text-brand font-semibold hover:underline">
                      Terms of Service
                    </span>{' '}
                    and{' '}
                    <span className="text-brand font-semibold hover:underline">
                      Privacy Policy
                    </span>
                  </span>
                }
                error={errors.agreeTerms}
                disabled={isSubmitting}
                required
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand/25 transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating Account...
                </span>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4 ml-auto" />
                </>
              )}
            </button>
          </form>

          {/* Switch to Sign In */}
          <div className="text-center pt-2 text-xs text-slate-500">
            <span>Already have an account? </span>
            <Link
              to="/login"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  goTo('/login', 'login');
                }
              }}
              className="font-bold text-brand hover:underline"
            >
              Log in here
            </Link>
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Demo authentication mode • Safe client-side environment</span>
        </div>

      </div>
    </div>
  );
};
