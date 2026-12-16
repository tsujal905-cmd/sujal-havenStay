export const CURRENCIES = {
  USD: { symbol: '$', rate: 1, label: 'USD ($)' },
  EUR: { symbol: '€', rate: 0.92, label: 'EUR (€)' },
  GBP: { symbol: '£', rate: 0.79, label: 'GBP (£)' },
  CAD: { symbol: 'CA$', rate: 1.36, label: 'CAD ($)' },
  AUD: { symbol: 'AU$', rate: 1.52, label: 'AUD ($)' },
  JPY: { symbol: '¥', rate: 155, label: 'JPY (¥)' }
};

export const formatCurrency = (amount, currencyCode = 'USD') => {
  const currency = CURRENCIES[currencyCode] || CURRENCIES.USD;
  const converted = Math.round(amount * currency.rate);
  
  if (currencyCode === 'JPY') {
    return `${currency.symbol}${converted.toLocaleString()}`;
  }
  return `${currency.symbol}${converted.toLocaleString()}`;
};

export const calculateNights = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
};

export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateShort = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const formatDateRange = (checkIn, checkOut) => {
  if (!checkIn && !checkOut) return 'Add dates';
  if (checkIn && !checkOut) return `${formatDateShort(checkIn)} - Check-out`;
  return `${formatDateShort(checkIn)} – ${formatDateShort(checkOut)}`;
};

export const calculatePricing = (pricePerNight, nights, guests = 1, cleaningFee = 100) => {
  const numNights = nights > 0 ? nights : 1;
  const baseTotal = pricePerNight * numNights;
  const serviceFee = Math.round(baseTotal * 0.12);
  const occupancyTaxes = Math.round((baseTotal + serviceFee) * 0.08);
  const discount = numNights >= 5 ? Math.round(baseTotal * 0.1) : 0;
  const grandTotal = baseTotal + cleaningFee + serviceFee + occupancyTaxes - discount;

  return {
    numNights,
    pricePerNight,
    baseTotal,
    cleaningFee,
    serviceFee,
    occupancyTaxes,
    discount,
    grandTotal
  };
};

export const getOffsetDateString = (daysOffset = 0) => {
  const target = new Date();
  target.setDate(target.getDate() + daysOffset);
  return target.toISOString().split('T')[0];
};

export const generateBookingCode = () => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'STAY-';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
