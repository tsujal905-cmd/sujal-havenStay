import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStoredBookings, setStoredBookings } from '../utils/storage';
import { generateBookingCode } from '../utils/formatters';
import {
  fetchBookingsFromApi,
  createBookingInApi,
  updateBookingStatusInApi,
  deleteBookingFromApi,
} from '../services/bookingService';
import { useToast } from './ToastContext';
import confetti from 'canvas-confetti';

const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState(() => getStoredBookings());
  const [isSyncing, setIsSyncing] = useState(false);
  const { addToast } = useToast();

  // Sync initial bookings from local JSON Server REST API if online
  useEffect(() => {
    const controller = new AbortController();

    const syncFromApi = async () => {
      try {
        const apiBookings = await fetchBookingsFromApi({ signal: controller.signal });
        if (Array.isArray(apiBookings) && apiBookings.length > 0) {
          setBookings(apiBookings);
        }
      } catch {
        // Silently keep localStorage demo bookings when JSON Server is offline
      }
    };

    syncFromApi();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    setStoredBookings(bookings);
  }, [bookings]);

  /**
   * Create a booking:
   * Attempts POST /bookings on JSON Server first, and always updates local state + localStorage.
   */
  const createBooking = useCallback(async (bookingData) => {
    const code = generateBookingCode();
    const newBooking = {
      id: code,
      bookingCode: code,
      status: 'confirmed',
      bookedAt: new Date().toISOString(),
      ...bookingData,
    };

    setIsSyncing(true);
    let savedToServer = false;
    let finalRecord = newBooking;

    try {
      const created = await createBookingInApi(newBooking);
      finalRecord = created || newBooking;
      setBookings((prev) => [finalRecord, ...prev]);
      savedToServer = true;
    } catch {
      // Offline fallback: save locally without pretending it reached the backend
      setBookings((prev) => [newBooking, ...prev]);
    } finally {
      setIsSyncing(false);
    }

    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // Ignore if canvas-confetti fails
    }

    const displayCode = finalRecord.bookingCode || finalRecord.id;
    addToast(
      savedToServer
        ? `Reservation Confirmed & saved to REST API! Code: ${displayCode}`
        : `Reservation Confirmed (Local Demo Mode)! Code: ${displayCode}`,
      'success',
      5000
    );

    return { ...finalRecord, savedToServer };
  }, [addToast]);

  const cancelBooking = useCallback(async (bookingId) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );

    try {
      await updateBookingStatusInApi(bookingId, 'cancelled');
      addToast('Reservation cancelled on REST API and marked in My Trips.', 'info');
    } catch {
      addToast('Reservation cancelled locally (REST API offline).', 'info');
    }
  }, [addToast]);

  const deleteBooking = useCallback(async (bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));

    try {
      await deleteBookingFromApi(bookingId);
      addToast('Booking removed from REST API history.', 'info');
    } catch {
      addToast('Booking removed from local history.', 'info');
    }
  }, [addToast]);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        isSyncing,
        createBooking,
        cancelBooking,
        deleteBooking,
        activeBookingsCount: bookings.filter((b) => b.status === 'confirmed').length,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error('useBooking must be used within a BookingProvider');
  return context;
};

// Alias for syllabus specification
export const useBookings = useBooking;
