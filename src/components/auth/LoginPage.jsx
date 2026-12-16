import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Home, 
  Mail, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  KeyRound
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { FormField, TextInput, PasswordInput, CheckboxInput, FormError } from '../forms';

export const LoginPage = ({ onNavigate }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { addToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const goTo = (path, viewName) => {
    if (onNavigate) {
      onNavigate(viewName || path.replace('/', ''));
    }
    navigate(path);
  };

  // Validation logic
  const validateForm = () => {
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      await login(email, password);
      goTo('/', 'home');
    } catch {
      setErrors({ form: 'Failed to sign in. Please check your credentials.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickDemoLogin = async (demoEmail) => {
    setEmail(demoEmail);
    setPassword('demopassword123');
    setErrors({});
    setIsSubmitting(true);
    try {
      await login(demoEmail, 'demopassword123');
      goTo('/', 'home');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (!forgotEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      addToast('Please provide a valid email address to reset password.', 'error');
      return;
    }
    addToast(`Password reset link sent to ${forgotEmail}`, 'success');
    setForgotPasswordOpen(false);
    setForgotEmail('');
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
            Welcome back
          </h2>
          <p className="text-sm text-slate-500">
            Log in to manage your luxury stays, saved wishlists, and bookings
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white p-8 rounded-3xl shadow-card border border-slate-100 space-y-6">
          
          {/* Quick Demo Login Pill */}
          <div className="p-3.5 bg-rose-50/70 border border-brand/20 rounded-2xl space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-brand">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Demo Sign-in</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('alex.morgan@stayscape.com')}
                className="px-2.5 py-1.5 bg-white hover:bg-rose-100/50 text-slate-800 text-[11px] font-bold rounded-xl border border-rose-200 transition text-left truncate"
              >
                👤 Alex (Traveler)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoLogin('sophia.chen@stayscape.com')}
                className="px-2.5 py-1.5 bg-white hover:bg-rose-100/50 text-slate-800 text-[11px] font-bold rounded-xl border border-rose-200 transition text-left truncate"
              >
                ⭐ Sophia (Host)
              </button>
            </div>
          </div>

          {/* Form Error Banner */}
          <FormError message={errors.form} />

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            
            {/* Email Field with Reusable FormField + TextInput */}
            <FormField
              id="login-email"
              label="Email address"
              error={errors.email}
              required
            >
              <TextInput
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
                }}
                placeholder="name@example.com"
                icon={Mail}
                error={errors.email}
                disabled={isSubmitting}
                autoComplete="email"
              />
            </FormField>

            {/* Password Field with Reusable FormField + PasswordInput */}
            <FormField
              id="login-password"
              label="Password"
              error={errors.password}
              required
              hint={
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(true)}
                  className="text-xs font-semibold text-brand hover:underline"
                >
                  Forgot password?
                </button>
              }
            >
              <PasswordInput
                id="login-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors((prev) => ({ ...prev, password: null }));
                }}
                error={errors.password}
                disabled={isSubmitting}
                autoComplete="current-password"
              />
            </FormField>

            {/* Remember Me Checkbox */}
            <div className="pt-1">
              <CheckboxInput
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                label="Keep me signed in on this device"
                disabled={isSubmitting}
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
                  Signing In...
                </span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Social Sign In Dividers */}
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-slate-400 font-semibold">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleQuickDemoLogin('google.traveler@stayscape.com')}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleQuickDemoLogin('apple.traveler@stayscape.com')}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 transition"
            >
              <svg className="w-4 h-4 fill-current text-slate-900" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.86c.65-.79 1.1-1.9 0.98-3-.95.04-2.09.63-2.77 1.43-.6.68-1.12 1.78-.98 2.85 1.05.08 2.12-.53 2.77-1.28z"/>
              </svg>
              <span>Apple</span>
            </button>
          </div>

          {/* Switch to Sign Up */}
          <div className="text-center pt-2 text-xs text-slate-500">
            <span>Don't have an account? </span>
            <Link
              to="/signup"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  goTo('/signup', 'signup');
                }
              }}
              className="font-bold text-brand hover:underline"
            >
              Sign up for free
            </Link>
          </div>
        </div>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>256-bit SSL encrypted & secure authentication</span>
        </div>

      </div>

      {/* Forgot Password Modal */}
      {forgotPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-modal space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-100 text-brand flex items-center justify-center">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">Reset your password</h3>
                <p className="text-xs text-slate-500">We'll email you a recovery link</p>
              </div>
            </div>

            <form onSubmit={handleForgotPassword} className="space-y-3">
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your registered email"
                className="w-full p-3 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand"
                autoFocus
              />

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setForgotPasswordOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand text-white text-xs font-bold rounded-xl shadow hover:bg-brand-dark transition"
                >
                  Send Reset Link
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
