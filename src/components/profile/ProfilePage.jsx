import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Calendar,
  Briefcase,
  Heart,
  ShieldCheck,
  LogOut,
  Save,
  LogIn,
  Layers,
  Settings,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useBooking } from '../../context/BookingContext';
import { FormField, TextInput, FormError } from '../forms';

/**
 * Default nested route (/profile) rendering controlled Profile Settings form.
 */
export const ProfileAccountTab = () => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Full name is required';
    else if (name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

    if (!email.trim()) errs.email = 'Email address is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = 'Please enter a valid email address';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    if (!validate()) return;

    updateProfile({ name: name.trim(), email: email.trim().toLowerCase() });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  return (
    <section className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-card space-y-6">
      <div>
        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">
          Personal Information & Profile Settings
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Controlled form with client-side validation and LocalStorage persistence
        </p>
      </div>

      <FormError message={errors.form} />

      {isSaved && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold animate-fade-in flex items-center gap-2">
          <span>Profile details updated successfully!</span>
        </div>
      )}

      <form onSubmit={handleUpdate} className="space-y-4 max-w-xl" noValidate>
        <FormField id="profile-name" label="Full Name" error={errors.name} required>
          <TextInput
            id="profile-name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: null }));
            }}
            icon={User}
            placeholder="Your name"
            error={errors.name}
          />
        </FormField>

        <FormField id="profile-email" label="Email Address" error={errors.email} required>
          <TextInput
            id="profile-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: null }));
            }}
            icon={Mail}
            placeholder="Your email address"
            error={errors.email}
          />
        </FormField>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>
      </form>
    </section>
  );
};

/**
 * Profile Parent Layout Page
 * Uses React Router <Outlet /> to render nested sub-routes:
 * - /profile             -> ProfileAccountTab
 * - /profile/preferences -> ReduxDemoSection
 * - /profile/trips       -> BookingsPage
 */
export const ProfilePage = () => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { wishlistCount } = useWishlist();
  const { activeBookingsCount, bookings } = useBooking();

  // If not authenticated, show sign-in prompt
  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center animate-fade-in space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-brand flex items-center justify-center mx-auto shadow-sm">
          <User className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Guest Traveler Profile
          </h2>
          <p className="text-xs text-slate-500">
            Please log in or register to manage your personal details, reservation history, and saved properties.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            <LogIn className="w-4 h-4" />
            <span>Log In to Account</span>
          </Link>
          <Link
            to="/signup"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 hover:border-slate-300 font-bold text-xs text-slate-700 rounded-xl transition"
          >
            <span>Create Account</span>
          </Link>
        </div>
      </div>
    );
  }

  const tabClass = ({ isActive }) =>
    `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
      isActive
        ? 'bg-slate-900 text-white shadow-sm'
        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
    }`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-8">
      {/* Top Banner & Quick Stats */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold tracking-tight">{user.name}</h1>
                <span className="bg-brand/80 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Verified Member
                </span>
              </div>
              <p className="text-xs text-slate-400 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" />
                <span>{user.email}</span>
              </p>
              <p className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-0.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Member since {user.joinedDate || '2024'}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition border border-white/10"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Quick Stat Counter Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-white/10">
          <Link
            to="/trips"
            className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Upcoming Trips</span>
              <Briefcase className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-2xl font-extrabold text-white mt-1">{activeBookingsCount}</p>
          </Link>

          <Link
            to="/wishlist"
            className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition group"
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Saved Stays</span>
              <Heart className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-2xl font-extrabold text-white mt-1">{wishlistCount}</p>
          </Link>

          <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Total Bookings</span>
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
            </div>
            <p className="text-2xl font-extrabold text-white mt-1">{bookings.length}</p>
          </div>
        </div>
      </section>

      {/* Nested Route Navigation Tabs */}
      <nav aria-label="Profile sections" className="flex flex-wrap items-center gap-2">
        <NavLink to="/profile" end className={tabClass}>
          <Settings className="w-4 h-4" />
          <span>Account Details</span>
        </NavLink>
        <NavLink to="/profile/preferences" className={tabClass}>
          <Layers className="w-4 h-4" />
          <span>Travel Preferences (Redux)</span>
        </NavLink>
        <NavLink to="/profile/trips" className={tabClass}>
          <Briefcase className="w-4 h-4" />
          <span>Booking History</span>
        </NavLink>
      </nav>

      {/* Nested Route Outlet */}
      <Outlet />
    </div>
  );
};
