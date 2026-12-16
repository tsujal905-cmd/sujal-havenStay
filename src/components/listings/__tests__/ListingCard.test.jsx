import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ToastProvider } from '../../../context/ToastContext';
import { WishlistProvider } from '../../../context/WishlistContext';
import { FilterProvider } from '../../../context/FilterContext';
import { ListingCard } from '../ListingCard';

const sampleProperty = {
  id: 'haven-99',
  title: 'Alpine Glass Cabin',
  tagline: 'Private sauna and snowy peaks',
  price: 420,
  rating: 4.95,
  reviewCount: 48,
  bedrooms: 2,
  beds: 3,
  badge: 'Guest Favorite',
  isSuperhost: true,
  images: ['https://example.com/cabin.jpg'],
  location: { city: 'Zermatt', country: 'Switzerland' },
};

describe('ListingCard component', () => {
  beforeEach(() => {
    // Prevent real fetch during FilterProvider mount
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      headers: { get: () => 'application/json' },
      json: async () => [sampleProperty],
    });
  });

  it('renders property city, country, rating, and nightly price', async () => {
    render(
      <MemoryRouter>
        <ToastProvider>
          <WishlistProvider>
            <FilterProvider>
              <ListingCard property={sampleProperty} />
            </FilterProvider>
          </WishlistProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(screen.getByText('Zermatt, Switzerland')).toBeInTheDocument();
    expect(screen.getByText('4.95')).toBeInTheDocument();
    expect(screen.getByText('$420')).toBeInTheDocument();
    expect(screen.getByText('Guest Favorite')).toBeInTheDocument();
  });

  it('toggles wishlist favorite state when heart button is clicked', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <ToastProvider>
          <WishlistProvider>
            <FilterProvider>
              <ListingCard property={sampleProperty} />
            </FilterProvider>
          </WishlistProvider>
        </ToastProvider>
      </MemoryRouter>
    );

    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    const favButton = screen.getByRole('button', { name: /Save to wishlist/i });
    await user.click(favButton);

    expect(screen.getByRole('button', { name: /Remove from wishlist/i })).toBeInTheDocument();
  });
});
