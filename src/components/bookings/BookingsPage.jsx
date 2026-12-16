import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  ExternalLink, 
  Trash2, 
  Compass,
  AlertCircle
} from 'lucide-react';
import { useBooking } from '../../context/BookingContext';
import { useFilters } from '../../context/FilterContext';
import { formatCurrency, formatDateShort } from '../../utils/formatters';
import { Modal } from '../common/Modal';

export const BookingsPage = ({ onSelectPropertyById, onNavigateHome }) => {
  const navigate = useNavigate();
  const { bookings, cancelBooking, deleteBooking } = useBooking();
  const { currency } = useFilters();
  const [cancellingBookingId, setCancellingBookingId] = useState(null);

  const activeBookings = bookings.filter((b) => b.status === 'confirmed');
  const pastBookings = bookings.filter((b) => b.status === 'cancelled');

  const handleConfirmCancel = () => {
    if (cancellingBookingId) {
      cancelBooking(cancellingBookingId);
      setCancellingBookingId(null);
    }
  };

  const handleGoHome = () => {
    if (onNavigateHome) onNavigateHome();
    else navigate('/');
  };

  const handleViewProperty = (propId) => {
    if (onSelectPropertyById) onSelectPropertyById(propId);
    navigate(`/property/${propId}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Trips & Reservations
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage your upcoming vacation bookings, check-in instructions, and payment receipts
          </p>
        </div>

        <button
          onClick={handleGoHome}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-sm transition"
        >
          <Compass className="w-4 h-4" />
          <span>Explore More Stays</span>
        </button>
      </div>

      {/* Zero Bookings State */}
      {bookings.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 mx-auto flex items-center justify-center mb-4">
            <Briefcase className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">No trips booked... yet!</h3>
          <p className="text-xs text-slate-500 mt-2 mb-6">
            Time to dust off your bags and start planning your next getaway. Explore beachfront villas, cozy cabins, and mountain chalets.
          </p>
          <button
            onClick={handleGoHome}
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-dark text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            Start Searching
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* ACTIVE / CONFIRMED BOOKINGS */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span>Upcoming Stays</span>
              <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-bold">
                {activeBookings.length}
              </span>
            </h2>

            {activeBookings.length === 0 ? (
              <p className="text-xs text-slate-500 italic p-4 bg-slate-50 rounded-2xl">
                No active upcoming trips.
              </p>
            ) : (
              <div className="space-y-4">
                {activeBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-5 rounded-3xl border border-slate-200 bg-white shadow-card hover:shadow-card-hover transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    {/* Left: Thumbnail & Info */}
                    <div className="flex items-start sm:items-center gap-4">
                      <img
                        src={booking.propertyImage}
                        alt={booking.propertyTitle}
                        className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover shrink-0 cursor-pointer"
                        onClick={() => handleViewProperty(booking.propertyId)}
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Confirmed
                          </span>
                          <span className="text-xs font-mono font-bold text-slate-400">
                            Code: {booking.bookingCode || booking.id}
                          </span>
                        </div>

                        <h3 
                          onClick={() => handleViewProperty(booking.propertyId)}
                          className="text-base font-bold text-slate-900 truncate cursor-pointer hover:text-brand transition"
                        >
                          {booking.propertyTitle}
                        </h3>

                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{booking.location}</span>
                        </p>

                        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700 pt-1">
                          <div className="flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg">
                            <Calendar className="w-3.5 h-3.5 text-brand" />
                            <span>
                              {formatDateShort(booking.checkIn)} – {formatDateShort(booking.checkOut)} ({booking.nights} nights)
                            </span>
                          </div>
                          <span className="text-slate-400">·</span>
                          <span>Hosted by {booking.hostName}</span>
                          {booking.guestName && (
                            <>
                              <span className="text-slate-400">·</span>
                              <span className="text-slate-500 font-normal">Guest: {booking.guestName}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right: Pricing & Actions */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100 shrink-0">
                      <div className="text-left md:text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Paid</span>
                        <span className="text-lg font-extrabold text-brand">
                          {formatCurrency(booking.totalAmount, currency)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleViewProperty(booking.propertyId)}
                          className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition flex items-center gap-1"
                        >
                          <span>View Listing</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() => setCancellingBookingId(booking.id)}
                          className="px-3.5 py-2 text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 rounded-xl transition"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* PAST / CANCELLED BOOKINGS */}
          {pastBookings.length > 0 && (
            <div className="space-y-4 pt-6 border-t border-slate-200">
              <h2 className="text-lg font-bold text-slate-500 flex items-center gap-2">
                <span>Cancelled / Past Trips</span>
                <span className="bg-slate-100 text-slate-600 text-xs px-2 py-0.5 rounded-full font-bold">
                  {pastBookings.length}
                </span>
              </h2>

              <div className="space-y-3">
                {pastBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-4 opacity-75 hover:opacity-100 transition"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={booking.propertyImage}
                        alt={booking.propertyTitle}
                        className="w-14 h-14 rounded-xl object-cover grayscale"
                      />
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
                            Cancelled
                          </span>
                          <span className="text-xs font-mono text-slate-400">
                            {booking.bookingCode || booking.id}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-slate-800">{booking.propertyTitle}</h4>
                        <p className="text-xs text-slate-500">{booking.location}</p>
                      </div>
                    </div>

                    <button
                      onClick={() => deleteBooking(booking.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-white rounded-xl transition"
                      title="Remove from history"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* Cancellation Confirmation Modal */}
      <Modal
        isOpen={!!cancellingBookingId}
        onClose={() => setCancellingBookingId(null)}
        title="Confirm Reservation Cancellation"
        maxWidth="max-w-md"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-red-50 text-red-800 rounded-2xl text-xs">
            <AlertCircle className="w-6 h-6 text-red-600 shrink-0" />
            <p>
              Are you sure you want to cancel this booking? Under StayScape demo policy, the reservation status will be updated to cancelled in your trips record (demonstration workflow).
            </p>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              onClick={() => setCancellingBookingId(null)}
              className="px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-xl"
            >
              Keep Reservation
            </button>
            <button
              onClick={handleConfirmCancel}
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-md transition"
            >
              Yes, Cancel Trip
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
