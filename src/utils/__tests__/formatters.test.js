import { describe, it, expect } from 'vitest';
import {
  formatCurrency,
  calculateNights,
  calculatePricing,
  generateBookingCode,
} from '../formatters';

describe('formatters utility functions', () => {
  it('formats USD currency amounts accurately', () => {
    expect(formatCurrency(680, 'USD')).toBe('$680');
    expect(formatCurrency(1200, 'USD')).toBe('$1,200');
  });

  it('converts and formats EUR and JPY currencies using exchange rates', () => {
    expect(formatCurrency(100, 'EUR')).toBe('€92');
    expect(formatCurrency(100, 'JPY')).toBe('¥15,500');
  });

  it('calculates number of nights between two dates', () => {
    expect(calculateNights('2026-12-20', '2026-12-25')).toBe(5);
    expect(calculateNights('', '')).toBe(0);
  });

  it('calculates stay pricing with 10% extended stay discount for 5+ nights', () => {
    const shortStay = calculatePricing(200, 3, 2, 100);
    expect(shortStay.baseTotal).toBe(600);
    expect(shortStay.discount).toBe(0);
    expect(shortStay.serviceFee).toBe(72);

    const longStay = calculatePricing(200, 5, 2, 100);
    expect(longStay.baseTotal).toBe(1000);
    expect(longStay.discount).toBe(100); // 10% off baseTotal
  });

  it('generates a valid STAY-XXXXXX booking code', () => {
    const code = generateBookingCode();
    expect(code).toMatch(/^STAY-[A-Z2-9]{6}$/);
  });
});
