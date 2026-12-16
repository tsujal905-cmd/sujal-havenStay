import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchProperties, fetchPropertyById, setSimulateError } from '../propertyService';
import { createBookingInApi } from '../bookingService';

describe('REST API Service Layer (Fetch API)', () => {
  beforeEach(() => {
    setSimulateError(false);
  });

  it('fetchProperties sends GET /properties and returns array data', async () => {
    const mockProperties = [{ id: 'haven-01', title: 'Villa Miramare', price: 680 }];
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => mockProperties,
    });

    const result = await fetchProperties();
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/properties'),
      expect.objectContaining({ method: 'GET' })
    );
    expect(result).toEqual(mockProperties);
  });

  it('fetchPropertyById sends GET /properties/:id and returns single property', async () => {
    const mockProperty = { id: 'haven-02', title: 'Nordic Chalet' };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => mockProperty,
    });

    const result = await fetchPropertyById('haven-02');
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/properties/haven-02'),
      expect.objectContaining({ method: 'GET' })
    );
    expect(result.title).toBe('Nordic Chalet');
  });

  it('throws a clear error when simulateError is enabled', async () => {
    setSimulateError(true);
    await expect(fetchProperties()).rejects.toThrow(/Simulated API failure/i);
  });

  it('throws a helpful error when JSON Server is unreachable', async () => {
    global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(fetchProperties()).rejects.toThrow(/Could not connect to REST API/i);
  });

  it('createBookingInApi sends a POST request to /bookings with JSON payload', async () => {
    const payload = { id: 'STAY-123456', propertyId: 'haven-01', totalAmount: 1500 };
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => payload,
    });

    const created = await createBookingInApi(payload);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/bookings'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(payload),
      })
    );
    expect(created.id).toBe('STAY-123456');
  });
});
