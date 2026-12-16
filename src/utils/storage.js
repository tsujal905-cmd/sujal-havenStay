const WISHLIST_KEY = 'stayscape_wishlist';
const BOOKINGS_KEY = 'stayscape_bookings';
const CURRENCY_KEY = 'stayscape_currency';
const USER_KEY = 'stayscape_user';

export const getStoredWishlist = () => {
  try {
    const item = localStorage.getItem(WISHLIST_KEY);
    return item ? JSON.parse(item) : ['haven-01', 'haven-04']; // default saved favorites for quick demo
  } catch (error) {
    console.error('Error reading wishlist from localStorage', error);
    return ['haven-01', 'haven-04'];
  }
};

export const setStoredWishlist = (ids) => {
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids));
  } catch (error) {
    console.error('Error saving wishlist to localStorage', error);
  }
};

export const getStoredBookings = () => {
  try {
    const item = localStorage.getItem(BOOKINGS_KEY);
    if (item) return JSON.parse(item);
    
    // Sample initial booking to showcase the "My Trips" page right away!
    const sampleBooking = [
      {
        id: "STAY-7X9P2K",
        propertyId: "haven-01",
        propertyTitle: "Villa Miramare • Cliffside Infinity Pool & Capri Views",
        propertyImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
        location: "Positano, Amalfi Coast, Italy",
        checkIn: "2026-09-15",
        checkOut: "2026-09-20",
        nights: 5,
        guests: { adults: 2, children: 0, infants: 0, pets: 0 },
        totalAmount: 3740,
        currency: "USD",
        status: "confirmed",
        bookedAt: new Date().toISOString(),
        hostName: "Matteo & Sofia",
        hostAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
      }
    ];
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(sampleBooking));
    return sampleBooking;
  } catch (error) {
    console.error('Error reading bookings from localStorage', error);
    return [];
  }
};

export const setStoredBookings = (bookings) => {
  try {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
  } catch (error) {
    console.error('Error saving bookings to localStorage', error);
  }
};

export const getStoredCurrency = () => {
  try {
    return localStorage.getItem(CURRENCY_KEY) || 'USD';
  } catch {
    return 'USD';
  }
};

export const setStoredCurrency = (curr) => {
  try {
    localStorage.setItem(CURRENCY_KEY, curr);
  } catch (error) {
    console.error('Error saving currency to localStorage', error);
  }
};

export const getStoredUser = () => {
  try {
    const item = localStorage.getItem(USER_KEY);
    return item ? JSON.parse(item) : {
      name: 'Alex Morgan',
      email: 'traveler@stayscape.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      joinedDate: 'March 2024'
    };
  } catch (error) {
    console.error('Error reading user from localStorage', error);
    return null;
  }
};

export const setStoredUser = (user) => {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (error) {
    console.error('Error saving user to localStorage', error);
  }
};

export const removeStoredUser = () => {
  try {
    localStorage.removeItem(USER_KEY);
  } catch (error) {
    console.error('Error removing user from localStorage', error);
  }
};
