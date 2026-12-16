import { apiRequest } from './apiClient';

/**
 * Booking REST Service
 * Communicates with JSON Server endpoints:
 * - GET    /bookings
 * - POST   /bookings
 * - PATCH  /bookings/:id
 * - DELETE /bookings/:id
 */

export const fetchBookingsFromApi = async ({ signal } = {}) => {
  const data = await apiRequest('/bookings', { method: 'GET', signal });
  return Array.isArray(data) ? data : [];
};

export const createBookingInApi = async (bookingRecord) => {
  return apiRequest('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingRecord),
  });
};

export const updateBookingStatusInApi = async (bookingId, status) => {
  return apiRequest(`/bookings/${encodeURIComponent(bookingId)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
  });
};

export const deleteBookingFromApi = async (bookingId) => {
  return apiRequest(`/bookings/${encodeURIComponent(bookingId)}`, {
    method: 'DELETE',
  });
};
