import React, { useState } from 'react';
import { Star, ChevronDown, Sparkles } from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { formatCurrency, calculateNights, calculatePricing, getOffsetDateString } from '../../utils/formatters';
import { CheckoutModal } from './CheckoutModal';

export const BookingCard = ({ property, onNavigateToBookings }) => {
  const { currency, checkIn: globalCheckIn, checkOut: globalCheckOut, guests: globalGuests } = useFilters();

  // Local state for interactive date/guest adjustments on the details page
  const [checkIn, setCheckIn] = useState(() => globalCheckIn || getOffsetDateString(14));
  const [checkOut, setCheckOut] = useState(() => globalCheckOut || getOffsetDateString(19));
  const [guests, setGuests] = useState(globalGuests || { adults: 2, children: 0, infants: 0, pets: 0 });
  const [isGuestDropdownOpen, setIsGuestDropdownOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const nights = calculateNights(checkIn, checkOut);
  const pricing = calculatePricing(property.price, nights, guests.adults + guests.children, property.cleaningFee || 100);

  const totalGuests = guests.adults + guests.children;

  const updateGuests = (type, delta) => {
    setGuests((prev) => {
      const current = prev[type] || 0;
      const updated = Math.max(0, current + delta);
      if (type === 'adults' && updated === 0) return prev;
      if (totalGuests + delta > property.guests && (type === 'adults' || type === 'children')) return prev;
      return { ...prev, [type]: updated };
    });
  };

  return (
    <>
      <div className="sticky top-28 bg-white rounded-3xl p-6 shadow-card border border-slate-200 space-y-6">
        {/* Header: Price per night & rating */}
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">
              {formatCurrency(property.price, currency)}
            </span>
            <span className="text-xs text-slate-500 font-medium">/ night</span>
            {property.originalPrice && (
              <span className="text-xs text-slate-400 line-through font-normal">
                {formatCurrency(property.originalPrice, currency)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
            <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
            <span>{property.rating.toFixed(2)}</span>
            <span className="text-slate-400 font-normal">({property.reviewCount})</span>
          </div>
        </div>

        {/* Date & Guests Selector Box */}
        <div className="border border-slate-300 rounded-2xl overflow-hidden focus-within:border-slate-900 transition">
          {/* Dates split */}
          <div className="grid grid-cols-2 divide-x divide-slate-300 border-b border-slate-300 bg-slate-50/50">
            <div className="p-3">
              <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">
                Check-in
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full text-xs font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer mt-0.5"
              />
            </div>

            <div className="p-3">
              <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">
                Check-out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn}
                className="w-full text-xs font-bold text-slate-900 bg-transparent focus:outline-none cursor-pointer mt-0.5"
              />
            </div>
          </div>

          {/* Guests dropdown trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsGuestDropdownOpen(!isGuestDropdownOpen)}
              className="w-full p-3 text-left flex items-center justify-between hover:bg-slate-50 transition"
            >
              <div>
                <label className="text-[9px] font-extrabold uppercase tracking-wider text-slate-500 block">
                  Guests
                </label>
                <span className="text-xs font-bold text-slate-900">
                  {totalGuests} {totalGuests === 1 ? 'guest' : 'guests'}
                  {guests.infants > 0 ? `, ${guests.infants} infant` : ''}
                </span>
              </div>
              <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${isGuestDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Guest Popover */}
            {isGuestDropdownOpen && (
              <div className="absolute top-full left-0 right-0 z-30 bg-white border border-slate-200 rounded-2xl shadow-modal p-4 space-y-4 animate-fade-in mt-1">
                {/* Adults */}
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">Adults</span>
                    <span className="text-slate-400">Age 13+</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateGuests('adults', -1)}
                      disabled={guests.adults <= 1}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold">{guests.adults}</span>
                    <button
                      type="button"
                      onClick={() => updateGuests('adults', 1)}
                      disabled={totalGuests >= property.guests}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">Children</span>
                    <span className="text-slate-400">Ages 2–12</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateGuests('children', -1)}
                      disabled={guests.children <= 0}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold">{guests.children}</span>
                    <button
                      type="button"
                      onClick={() => updateGuests('children', 1)}
                      disabled={totalGuests >= property.guests}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Infants */}
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-900 block">Infants</span>
                    <span className="text-slate-400">Under 2</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateGuests('infants', -1)}
                      disabled={guests.infants <= 0}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="w-5 text-center font-bold">{guests.infants}</span>
                    <button
                      type="button"
                      onClick={() => updateGuests('infants', 1)}
                      disabled={guests.infants >= 4}
                      className="w-7 h-7 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 flex items-center justify-center text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-slate-400">Max {property.guests} guests</span>
                  <button
                    type="button"
                    onClick={() => setIsGuestDropdownOpen(false)}
                    className="font-bold text-brand hover:underline"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reserve Button */}
        <button
          type="button"
          onClick={() => setIsCheckoutOpen(true)}
          className="w-full py-4 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-brand/30 hover:shadow-xl hover:scale-[1.01] transition duration-200"
        >
          Reserve Stay
        </button>

        <p className="text-[11px] text-center text-slate-400 font-medium">
          You won't be charged yet
        </p>

        {/* Dynamic Price Breakdown */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
          <div className="flex justify-between text-slate-600">
            <span className="underline">{formatCurrency(pricing.pricePerNight, currency)} x {pricing.numNights} nights</span>
            <span>{formatCurrency(pricing.baseTotal, currency)}</span>
          </div>

          <div className="flex justify-between text-slate-600">
            <span className="underline">Cleaning fee</span>
            <span>{formatCurrency(pricing.cleaningFee, currency)}</span>
          </div>

          <div className="flex justify-between text-slate-600">
            <span className="underline">StayScape service fee</span>
            <span>{formatCurrency(pricing.serviceFee, currency)}</span>
          </div>

          <div className="flex justify-between text-slate-600">
            <span className="underline">Taxes & local occupancy</span>
            <span>{formatCurrency(pricing.occupancyTaxes, currency)}</span>
          </div>

          {pricing.discount > 0 && (
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>Extended stay discount</span>
              <span>-{formatCurrency(pricing.discount, currency)}</span>
            </div>
          )}

          <div className="border-t border-slate-200 pt-3 flex justify-between text-sm font-extrabold text-slate-900">
            <span>Grand Total</span>
            <span className="text-base text-brand">{formatCurrency(pricing.grandTotal, currency)}</span>
          </div>
        </div>

        {/* Rare Find / High Demand Badge */}
        <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-2xl text-xs text-amber-900 border border-amber-200/60">
          <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Rare find:</strong> {property.host.name}'s place is usually fully booked.
          </span>
        </div>
      </div>

      {/* Checkout Modal - conditionally mounted so state starts fresh each open */}
      {isCheckoutOpen && (
        <CheckoutModal
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          property={property}
          pricing={pricing}
          checkIn={checkIn}
          checkOut={checkOut}
          guests={guests}
          onNavigateToBookings={onNavigateToBookings}
        />
      )}
    </>
  );
};
