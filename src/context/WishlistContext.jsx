import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStoredWishlist, setStoredWishlist } from '../utils/storage';
import { useToast } from './ToastContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlistIds, setWishlistIds] = useState(() => getStoredWishlist());
  const { addToast } = useToast();

  useEffect(() => {
    setStoredWishlist(wishlistIds);
  }, [wishlistIds]);

  const isFavorite = useCallback((id) => {
    return wishlistIds.includes(id);
  }, [wishlistIds]);

  const toggleWishlist = useCallback((property, e) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }

    const id = typeof property === 'string' ? property : property.id;
    const title = typeof property === 'object' ? property.title : 'Property';

    setWishlistIds((prev) => {
      if (prev.includes(id)) {
        addToast(`Removed "${title.slice(0, 28)}..." from wishlist`, 'info');
        return prev.filter((item) => item !== id);
      } else {
        addToast(`Saved to your Wishlist!`, 'heart');
        return [...prev, id];
      }
    });
  }, [addToast]);

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    addToast('Wishlist cleared', 'info');
  }, [addToast]);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        isFavorite,
        toggleWishlist,
        clearWishlist,
        wishlistCount: wishlistIds.length
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within a WishlistProvider');
  return context;
};
