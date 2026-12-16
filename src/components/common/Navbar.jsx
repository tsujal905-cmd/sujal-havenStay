import React, { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { 
  Search, 
  Heart, 
  Briefcase, 
  Globe, 
  Menu, 
  User, 
  Sparkles, 
  SlidersHorizontal, 
  Home,
  LogIn,
  UserPlus,
  LogOut,
  MessageSquare,
  Settings,
  ShieldCheck,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useWishlist } from '../../context/WishlistContext';
import { useBooking } from '../../context/BookingContext';
import { useFilters } from '../../context/FilterContext';
import { CURRENCIES } from '../../utils/formatters';
import { Modal } from './Modal';

export const Navbar = ({ currentView: _currentView, onNavigate, onOpenSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const { activeBookingsCount } = useBooking();
  const { 
    searchQuery, 
    checkIn, 
    checkOut, 
    totalGuests, 
    currency, 
    setCurrency, 
    setIsFilterModalOpen,
    activeFilterCount 
  } = useFilters();

  const [isCurrencyModalOpen, setIsCurrencyModalOpen] = useState(false);
  const [isHostModalOpen, setIsHostModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const isHomeOrExplore = location.pathname === '/' || location.pathname === '/explore';

  const goTo = (path, viewName) => {
    setIsUserMenuOpen(false);
    if (onNavigate) {
      onNavigate(viewName || path.replace('/', '') || 'home');
    }
    navigate(path);
  };

  // Search summary text for compact pill
  const locationText = searchQuery ? searchQuery : 'Anywhere';
  const datesText = checkIn && checkOut ? `${checkIn.slice(5)} - ${checkOut.slice(5)}` : 'Any week';
  const guestsText = totalGuests > 1 ? `${totalGuests} guests` : 'Add guests';

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Logo */}
            <Link
              to="/"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  goTo('/', 'home');
                }
              }}
              className="flex items-center gap-2 cursor-pointer group shrink-0"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand to-rose-400 flex items-center justify-center text-white shadow-md shadow-brand/20 group-hover:scale-105 transition-transform">
                <Home className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-brand to-rose-600 bg-clip-text text-transparent">
                  StayScape
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-400 -mt-1">
                  Vacations
                </span>
              </div>
            </Link>

            {/* Compact Search Bar Pill (Desktop / Tablet) */}
            {isHomeOrExplore ? (
              <div 
                onClick={onOpenSearch}
                className="hidden md:flex items-center divide-x divide-slate-200 border border-slate-200 hover:border-slate-300 rounded-full py-2 px-4 shadow-subtle hover:shadow-card cursor-pointer transition-all duration-200 bg-white"
              >
                <div className="px-3 text-sm font-semibold text-slate-800 hover:text-brand transition truncate max-w-[140px]">
                  {locationText}
                </div>
                <div className="px-3 text-sm font-semibold text-slate-800 hover:text-brand transition">
                  {datesText}
                </div>
                <div className="pl-3 pr-1 flex items-center gap-3">
                  <span className="text-sm font-normal text-slate-500">
                    {guestsText}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shrink-0 hover:bg-brand-dark transition">
                    <Search className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => goTo('/', 'home')}
                className="hidden md:flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-brand cursor-pointer px-4 py-2 rounded-full hover:bg-slate-50 border border-slate-200"
              >
                <Search className="w-4 h-4 text-brand" />
                <span>Explore Stays</span>
              </button>
            )}

            {/* Right Nav Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              
              {/* Filter Button (on Home/Explore) */}
              {isHomeOrExplore && (
                <button
                  onClick={() => setIsFilterModalOpen(true)}
                  className="relative hidden lg:flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filters</span>
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </button>
              )}

              {/* Contact Us button */}
              <NavLink
                to="/contact"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    goTo('/contact', 'contact');
                  }
                }}
                className={({ isActive }) =>
                  `hidden md:flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full transition ${
                    isActive || location.pathname === '/contact'
                      ? 'bg-rose-50 text-brand'
                      : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                  }`
                }
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Contact</span>
              </NavLink>

              {/* Host link */}
              <button
                onClick={() => setIsHostModalOpen(true)}
                className="hidden sm:block text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 px-3.5 py-2 rounded-full transition"
              >
                StayScape your home
              </button>

              {/* Currency Selector */}
              <button
                onClick={() => setIsCurrencyModalOpen(true)}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 p-2 rounded-full transition"
                title="Change currency"
              >
                <Globe className="w-4 h-4" />
                <span className="hidden sm:inline uppercase">{currency}</span>
              </button>

              {/* Wishlist Link */}
              <NavLink
                to="/wishlist"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    goTo('/wishlist', 'wishlist');
                  }
                }}
                className={({ isActive }) =>
                  `relative p-2.5 rounded-full transition ${
                    isActive || location.pathname === '/wishlist'
                      ? 'bg-rose-50 text-brand'
                      : 'text-slate-600 hover:text-brand hover:bg-slate-100'
                  }`
                }
                title="Wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlistCount > 0 ? 'fill-brand text-brand' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </NavLink>

              {/* Trips / Bookings Link */}
              <NavLink
                to="/trips"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    goTo('/trips', 'bookings');
                  }
                }}
                className={({ isActive }) =>
                  `relative p-2.5 rounded-full transition ${
                    isActive || location.pathname === '/trips'
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:text-blue-600 hover:bg-slate-100'
                  }`
                }
                title="My Trips & Bookings"
              >
                <Briefcase className="w-5 h-5" />
                {activeBookingsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {activeBookingsCount}
                  </span>
                )}
              </NavLink>

              {/* User Dropdown Pill */}
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-2 border border-slate-200 hover:border-slate-300 rounded-full p-1.5 pl-3 hover:shadow-subtle transition bg-white"
                  aria-label="User navigation menu"
                >
                  <Menu className="w-4 h-4 text-slate-600" />
                  {user ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </button>

                {/* Dropdown Menu */}
                {isUserMenuOpen && (
                  <div 
                    className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-modal border border-slate-100 py-2 z-50 animate-fade-in"
                  >
                    {user ? (
                      <>
                        <div 
                          onClick={() => goTo('/profile', 'profile')}
                          className="px-4 py-3 border-b border-slate-100 cursor-pointer hover:bg-slate-50 transition"
                        >
                          <p className="text-xs font-medium text-slate-400">Signed in as</p>
                          <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
                          <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>

                        <button
                          onClick={() => goTo('/profile', 'profile')}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <Settings className="w-4 h-4 text-slate-400" />
                          <span>Profile & RTK Demo</span>
                        </button>
                        
                        <button
                          onClick={() => goTo('/wishlist', 'wishlist')}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                        >
                          <span>Wishlists</span>
                          {wishlistCount > 0 && (
                            <span className="bg-rose-100 text-brand text-xs px-2 py-0.5 rounded-full font-bold">
                              {wishlistCount}
                            </span>
                          )}
                        </button>

                        <button
                          onClick={() => goTo('/trips', 'bookings')}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                        >
                          <span>My Trips & Bookings</span>
                          {activeBookingsCount > 0 && (
                            <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">
                              {activeBookingsCount}
                            </span>
                          )}
                        </button>

                        <button
                          onClick={() => goTo('/contact', 'contact')}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4 text-slate-400" />
                          <span>Contact Support</span>
                        </button>

                        <div className="border-t border-slate-100 my-1" />

                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsHostModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <Sparkles className="w-4 h-4 text-brand" />
                          <span>Host your property</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsCurrencyModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                        >
                          <span>Currency</span>
                          <span className="text-xs text-slate-500 font-bold uppercase">{currency}</span>
                        </button>

                        <div className="border-t border-slate-100 my-1" />

                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            logout();
                            navigate('/');
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2"
                        >
                          <LogOut className="w-4 h-4 text-red-500" />
                          <span>Log Out</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => goTo('/login', 'login')}
                          className="w-full text-left px-4 py-2.5 text-sm font-bold text-brand hover:bg-rose-50 flex items-center gap-2"
                        >
                          <LogIn className="w-4 h-4 text-brand" />
                          <span>Log In</span>
                        </button>

                        <button
                          onClick={() => goTo('/signup', 'signup')}
                          className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <UserPlus className="w-4 h-4 text-slate-500" />
                          <span>Sign Up</span>
                        </button>

                        <div className="border-t border-slate-100 my-1" />

                        <button
                          onClick={() => goTo('/contact', 'contact')}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <MessageSquare className="w-4 h-4 text-slate-400" />
                          <span>Contact Support</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsHostModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                        >
                          <Sparkles className="w-4 h-4 text-brand" />
                          <span>Host your property</span>
                        </button>

                        <button
                          onClick={() => {
                            setIsUserMenuOpen(false);
                            setIsCurrencyModalOpen(true);
                          }}
                          className="w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                        >
                          <span>Currency</span>
                          <span className="text-xs text-slate-500 font-bold uppercase">{currency}</span>
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </header>

      {/* Currency Modal */}
      <Modal
        isOpen={isCurrencyModalOpen}
        onClose={() => setIsCurrencyModalOpen(false)}
        title="Select your preferred currency"
        maxWidth="max-w-md"
      >
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(CURRENCIES).map(([code, info]) => (
            <button
              key={code}
              onClick={() => {
                setCurrency(code);
                setIsCurrencyModalOpen(false);
              }}
              className={`p-4 rounded-2xl border text-left transition flex items-center justify-between ${
                currency === code
                  ? 'border-brand bg-rose-50/50 shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <p className="font-extrabold text-sm text-slate-900">{info.label}</p>
                <p className="text-xs text-slate-500">1 USD = {info.rate} {code}</p>
              </div>
              {currency === code && (
                <Check className="w-4 h-4 text-brand stroke-[3]" />
              )}
            </button>
          ))}
        </div>
      </Modal>

      {/* Host Modal */}
      <Modal
        isOpen={isHostModalOpen}
        onClose={() => setIsHostModalOpen(false)}
        title="Host your home on StayScape"
        maxWidth="max-w-lg"
      >
        <div className="space-y-6">
          <div className="aspect-video w-full rounded-2xl overflow-hidden relative shadow-md">
            <img
              src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
              alt="StayScape Hosting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-300">Earn with StayScape</span>
                <h3 className="text-xl font-extrabold leading-tight">You could earn an estimated $2,450/month</h3>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-xs text-slate-600">
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold block">Top-tier Damage Protection</strong>
                <span>Up to $3,000,000 USD damage protection included with every booking.</span>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
              <Sparkles className="w-5 h-5 text-brand shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-900 font-bold block">Dedicated Superhost Guidance</strong>
                <span>Free 1-on-1 mentorship with an experienced Superhost in your region.</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              setIsHostModalOpen(false);
              goTo('/signup', 'signup');
            }}
            className="w-full py-3.5 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-brand/25 transition"
          >
            Start Hosting Today
          </button>
        </div>
      </Modal>
    </>
  );
};
