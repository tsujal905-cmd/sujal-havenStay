import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Compass, Heart, Briefcase, User, Search } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';

export const MobileNav = ({ onOpenSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { wishlistCount } = useWishlist();
  const { activeBookingsCount } = useBooking();
  const { user } = useAuth();

  const handleSearchClick = () => {
    if (location.pathname !== '/' && location.pathname !== '/explore') {
      navigate('/');
    }
    if (onOpenSearch) onOpenSearch();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 transition ${
      isActive ? 'text-brand' : 'text-slate-500 hover:text-slate-800'
    }`;

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-4 py-2"
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {/* Explore / Home */}
        <NavLink
          to="/"
          className={navLinkClass}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Explore</span>
        </NavLink>

        {/* Wishlists */}
        <NavLink
          to="/wishlist"
          className={navLinkClass}
        >
          {({ isActive }) => (
            <>
              <div className="relative">
                <Heart className={`w-5 h-5 ${wishlistCount > 0 && isActive ? 'fill-brand text-brand' : ''}`} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-brand text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold">Wishlists</span>
            </>
          )}
        </NavLink>

        {/* Trips / Bookings */}
        <NavLink
          to="/trips"
          className={navLinkClass}
        >
          {() => (
            <>
              <div className="relative">
                <Briefcase className="w-5 h-5" />
                {activeBookingsCount > 0 && (
                  <span className="absolute -top-1 -right-2 bg-blue-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {activeBookingsCount}
                  </span>
                )}
              </div>
              <span className="text-[10px] font-semibold">Trips</span>
            </>
          )}
        </NavLink>

        {/* Search Trigger */}
        <button
          onClick={handleSearchClick}
          className="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-800 transition"
          aria-label="Open search"
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] font-semibold">Search</span>
        </button>

        {/* User / Profile */}
        <NavLink
          to={user ? '/profile' : '/login'}
          className={navLinkClass}
        >
          {user ? (
            <div className="w-5 h-5 rounded-full overflow-hidden border border-slate-300">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            </div>
          ) : (
            <User className="w-5 h-5" />
          )}
          <span className="text-[10px] font-semibold">{user ? 'Profile' : 'Log In'}</span>
        </NavLink>
      </div>
    </nav>
  );
};
