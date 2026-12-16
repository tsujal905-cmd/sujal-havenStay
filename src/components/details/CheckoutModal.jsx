import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck, 
  Sparkles, 
  Lock, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Mail, 
  Users 
} from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext';
import { useFilters } from '../../context/FilterContext';
import { 
  formatCurrency, 
  formatDateShort, 
  calculateNights, 
  calculatePricing,
  getOffsetDateString
} from '../../utils/formatters';
import { Modal } from '../common/Modal';
import { FormField, TextInput, DateInput, SelectInput, FormError } from '../forms';

export const CheckoutModal = ({
  isOpen, 
  onClose, 
  property, 
  pricing: initialPricing, 
  checkIn: initialCheckIn, 
  checkOut: initialCheckOut, 
  guests: initialGuests, 
  onNavigateToBookings 
}) => {
  const navigate = useNavigate();
  const { createBooking } = useBooking();
  const { user } = useAuth();
  const { currency } = useFilters();

  const todayStr = useMemo(() => getOffsetDateString(0), []);

  // Step 1: Trip & Guest Details, Step 2: Simulated Payment, Step 3: Confirmation
  const [step, setStep] = useState(1);

  // Form Fields
  const [guestName, setGuestName] = useState(user?.name || 'Alex Morgan');
  const [guestEmail, setGuestEmail] = useState(user?.email || 'traveler@stayscape.com');
  const [checkIn, setCheckIn] = useState(() => initialCheckIn || getOffsetDateString(1));
  const [checkOut, setCheckOut] = useState(() => initialCheckOut || getOffsetDateString(5));
  const [guestCount, setGuestCount] = useState(
    typeof initialGuests === 'object'
      ? (initialGuests.adults || 1) + (initialGuests.children || 0)
      : Number(initialGuests) || 2
  );
  const [specialRequests, setSpecialRequests] = useState('');

  // Payment Form State (Simulated)
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState(user?.name || 'Alex Morgan');

  // Validation & Processing State
  const [errors, setErrors] = useState({});
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Dynamic price calculation
  const calculatedNights = useMemo(() => {
    return calculateNights(checkIn, checkOut);
  }, [checkIn, checkOut]);

  const livePricing = useMemo(() => {
    if (!property) return initialPricing;
    return calculatePricing(
      property.price,
      calculatedNights,
      guestCount,
      property.cleaningFee || 100
    );
  }, [property, calculatedNights, guestCount, initialPricing]);

  if (!isOpen || !property) return null;

  // Validation for Step 1
  const validateTripForm = () => {
    const newErrors = {};

    if (!guestName.trim()) {
      newErrors.guestName = 'Guest name is required';
    } else if (guestName.trim().length < 2) {
      newErrors.guestName = 'Name must be at least 2 characters';
    }

    if (!guestEmail.trim()) {
      newErrors.guestEmail = 'Contact email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      newErrors.guestEmail = 'Please provide a valid email format';
    }

    if (!checkIn) {
      newErrors.checkIn = 'Check-in date is required';
    } else if (checkIn < todayStr) {
      newErrors.checkIn = 'Check-in date cannot be in the past';
    }

    if (!checkOut) {
      newErrors.checkOut = 'Check-out date is required';
    } else if (checkIn && checkOut <= checkIn) {
      newErrors.checkOut = 'Check-out date must be later than check-in date';
    }

    if (!guestCount || guestCount < 1) {
      newErrors.guestCount = 'Guest count must be at least 1';
    } else if (guestCount > property.guests) {
      newErrors.guestCount = `Property capacity limit is ${property.guests} guests`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleProceedToPayment = () => {
    if (validateTripForm()) {
      setStep(2);
    }
  };

  const handleCompleteBooking = async () => {
    setIsProcessing(true);

    try {
      const bookingRecord = await createBooking({
        propertyId: property.id,
        propertyTitle: property.title,
        propertyImage: property.images[0],
        location: `${property.location.city}, ${property.location.country}`,
        guestName: guestName.trim(),
        guestEmail: guestEmail.trim().toLowerCase(),
        checkIn,
        checkOut,
        nights: livePricing.numNights,
        guestCount,
        specialRequests: specialRequests.trim() || undefined,
        totalAmount: livePricing.grandTotal,
        currency,
        hostName: property.host.name,
        hostAvatar: property.host.avatar,
        paymentMethod: paymentMethod === 'card' ? `Visa ending in 4242` : paymentMethod,
      });

      setConfirmedBooking(bookingRecord);
      setStep(3);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleViewTrips = () => {
    onClose();
    if (onNavigateToBookings) {
      onNavigateToBookings();
    } else {
      navigate('/trips');
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === 3 ? 'Reservation Confirmed!' : `Reserve • ${property.title.slice(0, 32)}...`}
      maxWidth="max-w-2xl"
    >
      <div className="space-y-6">
        
        {/* Step Indicator */}
        {step < 3 && (
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 text-xs font-bold">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-brand' : 'text-slate-400'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-brand text-white' : 'bg-slate-200'}`}>
                1
              </span>
              <span>Trip & Guest Details</span>
            </div>
            <div className="h-0.5 w-12 bg-slate-200" />
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-brand' : 'text-slate-400'}`}>
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-brand text-white' : 'bg-slate-200'}`}>
                2
              </span>
              <span>Simulated Payment</span>
            </div>
          </div>
        )}

        {/* STEP 1: TRIP & GUEST FORM */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            {/* Property summary mini card */}
            <div className="flex items-center gap-4 p-3.5 bg-slate-50 rounded-2xl border border-slate-100">
              <img
                src={property.images[0]}
                alt={property.title}
                className="w-20 h-20 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                  {property.type} in {property.location.city}
                </p>
                <h4 className="text-sm font-bold text-slate-900 truncate mt-0.5">
                  {property.title}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Hosted by {property.host.name} · {property.rating} ★ ({property.reviewCount} reviews) · Max {property.guests} guests
                </p>
              </div>
            </div>

            <FormError message={errors.form} />

            {/* Guest Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormField
                id="booking-guest-name"
                label="Lead Guest Name"
                error={errors.guestName}
                required
              >
                <TextInput
                  id="booking-guest-name"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    if (errors.guestName) setErrors((prev) => ({ ...prev, guestName: null }));
                  }}
                  placeholder="Primary guest full name"
                  icon={User}
                  error={errors.guestName}
                />
              </FormField>

              <FormField
                id="booking-guest-email"
                label="Confirmation Email"
                error={errors.guestEmail}
                required
              >
                <TextInput
                  id="booking-guest-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => {
                    setGuestEmail(e.target.value);
                    if (errors.guestEmail) setErrors((prev) => ({ ...prev, guestEmail: null }));
                  }}
                  placeholder="name@example.com"
                  icon={Mail}
                  error={errors.guestEmail}
                />
              </FormField>
            </div>

            {/* Dates & Guest Count Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <FormField
                id="booking-checkin"
                label="Check-in Date"
                error={errors.checkIn}
                required
              >
                <DateInput
                  id="booking-checkin"
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    if (errors.checkIn) setErrors((prev) => ({ ...prev, checkIn: null }));
                  }}
                  min={todayStr}
                  error={errors.checkIn}
                />
              </FormField>

              <FormField
                id="booking-checkout"
                label="Check-out Date"
                error={errors.checkOut}
                required
              >
                <DateInput
                  id="booking-checkout"
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    if (errors.checkOut) setErrors((prev) => ({ ...prev, checkOut: null }));
                  }}
                  min={checkIn || todayStr}
                  error={errors.checkOut}
                />
              </FormField>

              <FormField
                id="booking-guests"
                label="Total Guests"
                error={errors.guestCount}
                required
              >
                <SelectInput
                  id="booking-guests"
                  value={guestCount}
                  onChange={(e) => {
                    setGuestCount(Number(e.target.value));
                    if (errors.guestCount) setErrors((prev) => ({ ...prev, guestCount: null }));
                  }}
                  icon={Users}
                  error={errors.guestCount}
                  options={Array.from({ length: property.guests }, (_, i) => ({
                    value: i + 1,
                    label: `${i + 1} ${i === 0 ? 'guest' : 'guests'}`
                  }))}
                />
              </FormField>
            </div>

            {/* Special Requests (Optional) */}
            <div className="space-y-1.5">
              <label htmlFor="special-requests" className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Special Requests or Notes (Optional)
              </label>
              <textarea
                id="special-requests"
                rows={2}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Early check-in requests, arrival estimated time, or questions for the host..."
                className="w-full p-3 rounded-2xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>

            {/* Shopping Cart Style Price Breakdown */}
            <div className="space-y-2.5 p-4 rounded-2xl bg-slate-50 text-xs border border-slate-100">
              <div className="flex items-center justify-between font-bold text-slate-900 border-b border-slate-200 pb-2">
                <span>Pricing Summary ({livePricing.numNights} {livePricing.numNights === 1 ? 'night' : 'nights'})</span>
                <span className="text-slate-500 font-normal">{currency}</span>
              </div>
              
              <div className="flex justify-between text-slate-600">
                <span>{formatCurrency(livePricing.pricePerNight, currency)} x {livePricing.numNights} nights</span>
                <span>{formatCurrency(livePricing.baseTotal, currency)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Cleaning fee</span>
                <span>{formatCurrency(livePricing.cleaningFee, currency)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>StayScape service fee (12%)</span>
                <span>{formatCurrency(livePricing.serviceFee, currency)}</span>
              </div>

              <div className="flex justify-between text-slate-600">
                <span>Occupancy taxes (8%)</span>
                <span>{formatCurrency(livePricing.occupancyTaxes, currency)}</span>
              </div>

              {livePricing.discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Extended stay discount (10% off for 5+ nights)</span>
                  <span>-{formatCurrency(livePricing.discount, currency)}</span>
                </div>
              )}

              <div className="border-t border-slate-200 pt-2 flex justify-between text-sm font-extrabold text-slate-900">
                <span>Grand Total</span>
                <span className="text-brand text-base">{formatCurrency(livePricing.grandTotal, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleProceedToPayment}
              className="w-full py-3.5 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-brand/25 transition flex items-center justify-center gap-2"
            >
              <span>Continue to Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: SIMULATED PAYMENT DEMONSTRATION */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            {/* Demo Notice */}
            <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl text-xs text-blue-900 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div className="leading-relaxed">
                <strong className="font-bold">Simulated Demonstration:</strong> No actual payment is processed or credit card charged. This flow showcases multi-step booking checkout state management.
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Select Demo Payment Method</h4>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'card', label: 'Credit Card', icon: CreditCard },
                  { id: 'apple', label: 'Apple Pay', icon: Sparkles },
                  { id: 'paypal', label: 'PayPal', icon: Lock }
                ].map((pm) => {
                  const Icon = pm.icon;
                  const isSelected = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-xs font-bold transition ${
                        isSelected
                          ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                          : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-white'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{pm.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Card Details Form */}
            {paymentMethod === 'card' && (
              <div className="space-y-3 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700">Card Number (Simulated)</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-mono font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand bg-white"
                    />
                    <CreditCard className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">Expiration</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand bg-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700">CVV</label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand bg-white"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700">Cardholder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand bg-white"
                  />
                </div>
              </div>
            )}

            {/* Trip Summary Quick Card */}
            <div className="p-3.5 bg-slate-50 rounded-2xl text-xs space-y-1 text-slate-600 border border-slate-200">
              <div className="flex justify-between">
                <span>Guest:</span>
                <span className="font-bold text-slate-900">{guestName} ({guestEmail})</span>
              </div>
              <div className="flex justify-between">
                <span>Dates:</span>
                <span className="font-bold text-slate-900">{formatDateShort(checkIn)} – {formatDateShort(checkOut)} ({livePricing.numNights} nights)</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-1 text-slate-900 font-extrabold text-sm">
                <span>Total Due:</span>
                <span className="text-brand">{formatCurrency(livePricing.grandTotal, currency)}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                disabled={isProcessing}
                className="px-5 py-3 border border-slate-200 hover:border-slate-400 rounded-xl text-xs font-bold text-slate-700 transition flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteBooking}
                disabled={isProcessing}
                className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Confirming Reservation...</span>
                  </span>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Pay {formatCurrency(livePricing.grandTotal, currency)} & Confirm</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: INSTANT CONFIRMATION RECEIPT */}
        {step === 3 && confirmedBooking && (
          <div className="space-y-6 text-center animate-fade-in py-2">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                Booking Confirmed
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 mt-2">
                You're heading to {property.location.city}!
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Booking Reference Code: <strong className="text-slate-900 font-mono text-sm">{confirmedBooking.bookingCode || confirmedBooking.id}</strong>
              </p>
            </div>

            {/* Trip Details Box */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-3 text-xs">
              <div className="flex items-center gap-3">
                <img
                  src={property.images[0]}
                  alt={property.title}
                  className="w-16 h-16 rounded-xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{property.title}</h4>
                  <p className="text-slate-500">{property.location.displayAddress}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Reserved by {confirmedBooking.guestName}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-2 grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-400 block">Check-in</span>
                  <span className="font-bold text-slate-800">{formatDateShort(confirmedBooking.checkIn)} (3:00 PM)</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Check-out</span>
                  <span className="font-bold text-slate-800">{formatDateShort(confirmedBooking.checkOut)} (11:00 AM)</span>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-2 flex justify-between font-bold text-slate-900">
                <span>Total Paid:</span>
                <span className="text-brand text-sm">{formatCurrency(confirmedBooking.totalAmount, currency)}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                onClick={handleViewTrips}
                className="w-full sm:flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                View in My Trips
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full sm:flex-1 py-3 border border-slate-200 hover:border-slate-400 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                Done
              </button>
            </div>
          </div>
        )}

      </div>
    </Modal>
  );
};
