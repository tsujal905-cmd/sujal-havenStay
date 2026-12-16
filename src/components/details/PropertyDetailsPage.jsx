import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Sparkles,
  Sun,
  Waves,
  Key,
  TreePine,
  Utensils,
  Eye,
  Snowflake,
  Flower2,
  Tv,
  Bath,
  Wifi,
  Car,
  Flame,
  Compass,
  ChevronRight,
  MapPinOff,
  Home,
} from 'lucide-react';
import { PropertyHero } from './PropertyHero';
import { HostSection } from './HostSection';
import { SleepingArrangements } from './SleepingArrangements';
import { AmenitiesModal } from './AmenitiesModal';
import { ReviewsSection } from './ReviewsSection';
import { BookingCard } from './BookingCard';
import { useFilters } from '../../context/FilterContext';
import { formatCurrency } from '../../utils/formatters';
import { fetchPropertyById, getDemoPropertyById } from '../../services/propertyService';

const HIGHLIGHT_ICONS = {
  Sun,
  Waves,
  Key,
  TreePine,
  Utensils,
  Eye,
  Snowflake,
  Flower2,
  Tv,
  Bath,
  Sparkles,
  Compass,
  Flame,
  Wifi,
  Car,
};

export const PropertyDetailsPage = ({ property: propFromProps, onBack, onNavigateToBookings }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currency, dataSourceMode } = useFilters();

  const [property, setProperty] = useState(propFromProps || null);
  const [isLoading, setIsLoading] = useState(!propFromProps);
  const [error, setError] = useState(null);
  const [isAmenitiesModalOpen, setIsAmenitiesModalOpen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // Fetch property dynamically by route parameter ID (GET /properties/:id)
  useEffect(() => {
    if (propFromProps && propFromProps.id === id) {
      return;
    }

    if (!id) return;

    let isMounted = true;
    const controller = new AbortController();

    const loadProperty = async () => {
      try {
        const data = await fetchPropertyById(id, { signal: controller.signal });
        if (isMounted) {
          setProperty(data);
          setError(null);
          setIsLoading(false);
        }
      } catch (err) {
        if (!isMounted || err.name === 'AbortError') return;

        // If user is explicitly in Offline Demo Mode, allow lookup in demo dataset
        if (dataSourceMode === 'demo') {
          const demoProp = getDemoPropertyById(id);
          if (demoProp) {
            setProperty(demoProp);
            setError(null);
            setIsLoading(false);
            return;
          }
        }

        setError(err.message || 'Property not found');
        setProperty(null);
        setIsLoading(false);
      }
    };

    loadProperty();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [id, propFromProps, dataSourceMode]);

  // Scroll to top on property change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id, property?.id]);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigate(-1);
    }
  };

  const handleGoToBookings = () => {
    if (onNavigateToBookings) {
      onNavigateToBookings();
    } else {
      navigate('/trips');
    }
  };

  // 1. Loading State
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse space-y-8">
        <div className="h-6 w-32 bg-slate-200 rounded-full" />
        <div className="h-8 w-2/3 bg-slate-200 rounded-xl" />
        <div className="h-[420px] w-full bg-slate-200 rounded-3xl" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-6">
          <div className="lg:col-span-7 space-y-4">
            <div className="h-6 w-1/2 bg-slate-200 rounded" />
            <div className="h-20 w-full bg-slate-200 rounded-2xl" />
            <div className="h-40 w-full bg-slate-200 rounded-2xl" />
          </div>
          <div className="lg:col-span-5">
            <div className="h-96 w-full bg-slate-200 rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  // 2. Error / 404 Invalid Property State
  if (error || !property) {
    return (
      <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center px-4 py-16 animate-fade-in">
        <div className="max-w-md w-full text-center space-y-6 bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-sm">
          <div className="w-16 h-16 rounded-full bg-rose-100 text-brand flex items-center justify-center mx-auto shadow-sm">
            <MapPinOff className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand bg-rose-50 px-3 py-1 rounded-full">
              Invalid Property Reference
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Property Not Found
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed">
              We couldn't locate any vacation listing matching ID <code className="font-mono text-slate-800 bg-slate-200 px-1 py-0.5 rounded">{id}</code>.
            </p>
            {error && <p className="text-[11px] text-red-600">{error}</p>}
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold rounded-xl shadow-md transition"
            >
              <Home className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>
            <Link
              to="/explore"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl transition"
            >
              <Compass className="w-4 h-4 text-slate-500" />
              <span>Browse All Stays</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 animate-fade-in">
      {/* Back to Results Navigation */}
      <button
        type="button"
        onClick={handleBack}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-full mb-6 transition"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to all stays</span>
      </button>

      {/* Hero & Photo Gallery */}
      <PropertyHero property={property} />

      {/* Main Details Layout (2 Columns on Desktop) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8 items-start">
        {/* Left Column: Details & Amenities (7/12 cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Quick Specs & Type */}
          <section className="border-b border-slate-100 pb-6">
            <h2 className="text-xl font-bold text-slate-900">
              Entire {property.type.toLowerCase()} hosted by {property.host.name}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              {property.guests} guests · {property.bedrooms} bedrooms · {property.beds} beds · {property.baths} baths
            </p>
          </section>

          {/* Highlights */}
          {property.highlights && property.highlights.length > 0 && (
            <section className="space-y-4 border-b border-slate-100 pb-6">
              {property.highlights.map((hl, idx) => {
                const IconComponent = HIGHLIGHT_ICONS[hl.icon] || Sparkles;
                return (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-800 shrink-0 mt-0.5">
                      <IconComponent className="w-4 h-4 text-slate-700" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{hl.title}</h4>
                      <p className="text-xs text-slate-500">{hl.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {/* About this space */}
          <section className="border-b border-slate-100 pb-6 space-y-3">
            <h3 className="text-lg font-bold text-slate-900">About this place</h3>
            <p className={`text-sm text-slate-600 leading-relaxed ${isDescriptionExpanded ? '' : 'line-clamp-4'}`}>
              {property.description}
            </p>
            <button
              type="button"
              onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
              className="text-xs font-bold text-slate-900 underline flex items-center gap-1 hover:text-brand transition"
            >
              <span>{isDescriptionExpanded ? 'Show less' : 'Show more'}</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isDescriptionExpanded ? '-rotate-90' : 'rotate-90'}`} />
            </button>
          </section>

          {/* Sleeping arrangements */}
          <SleepingArrangements rooms={property.sleepingArrangements} />

          {/* Amenities Preview */}
          <section className="border-b border-slate-100 pb-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">What this place offers</h3>
            <div className="grid grid-cols-2 gap-3">
              {property.amenities.slice(0, 8).map((amenityId) => (
                <div key={amenityId} className="flex items-center gap-3 text-xs text-slate-700">
                  <Sparkles className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="capitalize">{amenityId.replace('-', ' ')}</span>
                </div>
              ))}
            </div>

            {property.amenities.length > 8 && (
              <button
                type="button"
                onClick={() => setIsAmenitiesModalOpen(true)}
                className="mt-2 px-5 py-2.5 border border-slate-900 rounded-xl text-xs font-bold text-slate-900 hover:bg-slate-50 transition"
              >
                Show all {property.amenities.length} amenities
              </button>
            )}
          </section>

          {/* Host Section */}
          <HostSection property={property} />

          {/* Reviews Section */}
          <ReviewsSection property={property} />

          {/* Policies & Safety */}
          <section className="border-t border-slate-100 pt-6 space-y-4 text-xs text-slate-600">
            <h4 className="text-sm font-bold text-slate-900">Things to know</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h5 className="font-bold text-slate-900 mb-2">House Rules</h5>
                <ul className="space-y-1 text-slate-500">
                  <li>• Check-in: After 3:00 PM</li>
                  <li>• Checkout: 11:00 AM</li>
                  <li>• No smoking inside the residence</li>
                </ul>
              </div>
              <div>
                <h5 className="font-bold text-slate-900 mb-2">Cancellation policy</h5>
                <p className="leading-relaxed text-slate-500">
                  Free cancellation for 48 hours. Cancel before check-in for a full refund minus service fee.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Sticky Booking Card (5/12 cols) */}
        <aside className="hidden lg:block lg:col-span-5" aria-label="Booking calculator">
          <BookingCard
            property={property}
            onNavigateToBookings={handleGoToBookings}
          />
        </aside>
      </div>

      {/* Mobile Floating Reservation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 px-6 py-3 flex items-center justify-between">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-base font-extrabold text-slate-900">
              {formatCurrency(property.price, currency)}
            </span>
            <span className="text-xs text-slate-500">/ night</span>
          </div>
          <span className="text-[11px] text-slate-400 font-medium underline">
            {property.rating} ★ ({property.reviewCount} reviews)
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            const cardEl = document.querySelector('.sticky');
            cardEl?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="px-6 py-3 bg-gradient-to-r from-brand to-rose-600 text-white font-bold text-xs rounded-xl shadow-md"
        >
          Reserve Stay
        </button>
      </div>

      {/* Full Amenities Modal */}
      <AmenitiesModal
        isOpen={isAmenitiesModalOpen}
        onClose={() => setIsAmenitiesModalOpen(false)}
        propertyAmenities={property.amenities}
      />
    </article>
  );
};
