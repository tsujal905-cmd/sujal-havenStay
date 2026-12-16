import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trash2, Share2, Compass } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { useFilters } from '../../context/FilterContext';
import { MOCK_PROPERTIES } from '../../data/mockProperties';
import { ListingCard } from '../listings/ListingCard';

export const WishlistPage = ({ onSelectProperty, onNavigateHome }) => {
  const navigate = useNavigate();
  const { wishlistIds, clearWishlist } = useWishlist();
  const { addToast } = useToast();
  const { properties } = useFilters();

  const dataSource = properties && properties.length > 0 ? properties : MOCK_PROPERTIES;
  const savedProperties = dataSource.filter((p) => wishlistIds.includes(p.id));

  const handleShareWishlist = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Wishlist link copied to clipboard!', 'info');
  };

  const handleGoHome = () => {
    if (onNavigateHome) onNavigateHome();
    else navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Your Wishlists
            </h1>
            <span className="bg-rose-100 text-brand text-xs font-extrabold px-2.5 py-0.5 rounded-full">
              {savedProperties.length} saved
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Properties you've saved to your private vacation shortlist
          </p>
        </div>

        {savedProperties.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleShareWishlist}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Wishlist</span>
            </button>

            <button
              onClick={clearWishlist}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-red-600 hover:bg-red-50 border border-red-200 transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      {savedProperties.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-brand mx-auto flex items-center justify-center mb-4">
            <Heart className="w-8 h-8 fill-rose-100 text-brand" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">Your wishlist is empty</h3>
          <p className="text-xs text-slate-500 mt-2 mb-6">
            As you search and explore stays, click the heart icon to save your favorite vacation villas, chalets, and cabins here.
          </p>
          <button
            onClick={handleGoHome}
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition"
          >
            <Compass className="w-4 h-4" />
            <span>Start Exploring Stays</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {savedProperties.map((property) => (
            <ListingCard
              key={property.id}
              property={property}
              onSelect={onSelectProperty}
            />
          ))}
        </div>
      )}
    </div>
  );
};
