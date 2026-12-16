import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './store';
import { ToastProvider } from './context/ToastContext';
import { WishlistProvider } from './context/WishlistContext';
import { BookingProvider } from './context/BookingContext';
import { FilterProvider } from './context/FilterContext';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { MobileNav } from './components/common/MobileNav';
import { SearchBar } from './components/search/SearchBar';
import { CategoryBar } from './components/search/CategoryBar';
import { FilterModal } from './components/search/FilterModal';
import { ListingGrid } from './components/listings/ListingGrid';
import './App.css';

// Lazy-loaded route pages for code splitting and smaller initial bundle size
const PropertyDetailsPage = lazy(() =>
  import('./components/details/PropertyDetailsPage').then((m) => ({ default: m.PropertyDetailsPage }))
);
const WishlistPage = lazy(() =>
  import('./components/wishlist/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);
const BookingsPage = lazy(() =>
  import('./components/bookings/BookingsPage').then((m) => ({ default: m.BookingsPage }))
);
const LoginPage = lazy(() =>
  import('./components/auth/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const SignUpPage = lazy(() =>
  import('./components/auth/SignUpPage').then((m) => ({ default: m.SignUpPage }))
);
const ProfilePage = lazy(() =>
  import('./components/profile/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const ProfileAccountTab = lazy(() =>
  import('./components/profile/ProfilePage').then((m) => ({ default: m.ProfileAccountTab }))
);
const ReduxDemoSection = lazy(() =>
  import('./components/profile/ReduxDemoSection').then((m) => ({ default: m.ReduxDemoSection }))
);
const ContactUsPage = lazy(() =>
  import('./components/contact/ContactUsPage').then((m) => ({ default: m.ContactUsPage }))
);
const NotFoundPage = lazy(() =>
  import('./components/common/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

/**
 * Fallback loader displayed while lazy-loaded route chunks are downloaded
 */
const PageLoader = () => (
  <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-500 animate-fade-in">
    <div className="w-9 h-9 border-3 border-brand border-t-transparent rounded-full animate-spin" />
    <p className="text-xs font-semibold tracking-wide">Loading page...</p>
  </div>
);

/**
 * Explore / Home View Component
 */
const ExploreView = ({ isSearchOpen, setIsSearchOpen }) => {
  return (
    <div>
      {/* Search Pill / Expanded Search Widget */}
      <section aria-label="Search vacation stays" className="pt-6 px-4 sm:px-6 lg:px-8">
        <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      </section>

      {/* Category Navigation Bar */}
      <CategoryBar />

      {/* Listings Grid with REST API Loading, Error Boundary, & Retry */}
      <ListingGrid />
    </div>
  );
};

/**
 * Shared App Shell Layout using React Router <Outlet /> for nested child routes
 */
const SharedLayout = ({ setIsSearchOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();

  // Backward compatibility migration for legacy hash links (#haven-01, #wishlist, etc.)
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;

    if (hash.startsWith('haven-')) {
      navigate(`/property/${hash}`, { replace: true });
    } else if (hash === 'wishlist') {
      navigate('/wishlist', { replace: true });
    } else if (hash === 'bookings' || hash === 'trips') {
      navigate('/trips', { replace: true });
    } else if (hash === 'login') {
      navigate('/login', { replace: true });
    } else if (hash === 'signup' || hash === 'register') {
      navigate('/signup', { replace: true });
    } else if (hash === 'contact' || hash === 'help') {
      navigate('/contact', { replace: true });
    } else if (hash === 'profile') {
      navigate('/profile', { replace: true });
    }
    window.history.replaceState(null, '', window.location.pathname);
  }, [navigate]);

  const handleOpenSearch = () => {
    if (location.pathname !== '/' && location.pathname !== '/explore') {
      navigate('/');
    }
    setIsSearchOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-brand selection:text-white">
      {/* Top Navbar */}
      <Navbar onOpenSearch={handleOpenSearch} />

      {/* Main Content Area rendering active nested route */}
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Global Deep Filter Modal */}
      <FilterModal />

      {/* Global Footer */}
      <Footer />

      {/* Sticky Mobile Bottom Navigation Bar */}
      <MobileNav onOpenSearch={handleOpenSearch} />
    </div>
  );
};

export default function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(true);

  return (
    <ReduxProvider store={store}>
      <ToastProvider>
        <AuthProvider>
          <WishlistProvider>
            <BookingProvider>
              <FilterProvider>
                <BrowserRouter>
                  <Routes>
                    {/* Root Shared Layout Parent Route */}
                    <Route
                      path="/"
                      element={
                        <SharedLayout
                          setIsSearchOpen={setIsSearchOpen}
                        />
                      }
                    >
                      {/* Home & Explore */}
                      <Route
                        index
                        element={
                          <ExploreView
                            isSearchOpen={isSearchOpen}
                            setIsSearchOpen={setIsSearchOpen}
                          />
                        }
                      />
                      <Route
                        path="explore"
                        element={
                          <ExploreView
                            isSearchOpen={isSearchOpen}
                            setIsSearchOpen={setIsSearchOpen}
                          />
                        }
                      />

                      {/* Dynamic Property Details Route */}
                      <Route path="property/:id" element={<PropertyDetailsPage />} />

                      {/* Wishlist & Trips */}
                      <Route path="wishlist" element={<WishlistPage />} />
                      <Route path="trips" element={<BookingsPage />} />
                      <Route path="bookings" element={<BookingsPage />} />

                      {/* Nested Profile Dashboard Routes */}
                      <Route path="profile" element={<ProfilePage />}>
                        <Route index element={<ProfileAccountTab />} />
                        <Route path="preferences" element={<ReduxDemoSection />} />
                        <Route path="trips" element={<BookingsPage />} />
                      </Route>

                      {/* Authentication & Support */}
                      <Route path="login" element={<LoginPage />} />
                      <Route path="signup" element={<SignUpPage />} />
                      <Route path="contact" element={<ContactUsPage />} />

                      {/* 404 Catch-all Route */}
                      <Route path="*" element={<NotFoundPage />} />
                    </Route>
                  </Routes>
                </BrowserRouter>
              </FilterProvider>
            </BookingProvider>
          </WishlistProvider>
        </AuthProvider>
      </ToastProvider>
    </ReduxProvider>
  );
}
