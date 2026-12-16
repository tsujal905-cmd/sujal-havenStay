import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Star, ChevronLeft, ChevronRight, Sparkles, Award } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useFilters } from '../../context/FilterContext';
import { formatCurrency } from '../../utils/formatters';

export const ListingCard = ({ property, onSelect }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleWishlist } = useWishlist();
  const { currency } = useFilters();
  const [currentImageIdx, setCurrentImageIdx] = useState(0);

  const favorited = isFavorite(property.id);

  const handleCardClick = () => {
    if (onSelect) {
      onSelect(property);
    }
    navigate(`/property/${property.id}`);
  };

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImageIdx((prev) =>
      prev === 0 ? property.images.length - 1 : prev - 1
    );
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImageIdx((prev) =>
      prev === property.images.length - 1 ? 0 : prev + 1
    );
  };

  const handleDotClick = (e, idx) => {
    e.stopPropagation();
    setCurrentImageIdx(idx);
  };

  return (
    <article
      onClick={handleCardClick}
      className="group flex flex-col cursor-pointer transition-all duration-300"
    >
      {/* Image Gallery Box */}
      <div className="relative aspect-[20/19] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm group-hover:shadow-card transition-all">
        {/* Current Image */}
        <img
          src={property.images[currentImageIdx]}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {property.badge && (
            <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-sm text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-sm">
              <Sparkles className="w-3 h-3 text-brand" />
              {property.badge}
            </span>
          )}
          {property.isSuperhost && !property.badge && (
            <span className="inline-flex items-center gap-1 bg-slate-900/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
              <Award className="w-3 h-3 text-amber-400" />
              Superhost
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          type="button"
          onClick={(e) => toggleWishlist(property, e)}
          className="absolute top-3 right-3 z-10 p-2 rounded-full hover:scale-110 active:scale-95 transition"
          aria-label={favorited ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart
            className={`w-6 h-6 stroke-[2] transition-colors duration-200 ${
              favorited
                ? 'fill-brand text-brand drop-shadow-md'
                : 'text-white fill-black/30 hover:fill-black/50'
            }`}
          />
        </button>

        {/* Image Prev/Next Chevrons (Desktop on hover) */}
        {property.images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevImage}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105 z-10"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105 z-10"
              aria-label="Next photo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Dot Pagination */}
            <div className="absolute bottom-2.5 left-0 right-0 flex justify-center gap-1.5 z-10">
              {property.images.slice(0, 5).map((_, idx) => (
                <span
                  key={idx}
                  onClick={(e) => handleDotClick(e, idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    currentImageIdx === idx
                      ? 'w-4 bg-white shadow-sm'
                      : 'w-1.5 bg-white/60 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Card Info */}
      <div className="mt-3 flex flex-col gap-0.5">
        {/* Top line: Location & Star Rating */}
        <div className="flex items-center justify-between text-sm">
          <h3 className="font-bold text-slate-900 truncate max-w-[200px] sm:max-w-[240px]">
            {property.location.city}, {property.location.country}
          </h3>
          <div className="flex items-center gap-1 shrink-0 font-semibold text-slate-900">
            <Star className="w-3.5 h-3.5 fill-slate-900 text-slate-900" />
            <span>{property.rating.toFixed(2)}</span>
            <span className="text-slate-400 font-normal text-xs">({property.reviewCount})</span>
          </div>
        </div>

        {/* Tagline / Distance */}
        <p className="text-xs text-slate-500 truncate">
          {property.tagline}
        </p>

        {/* Bedroom count */}
        <p className="text-xs text-slate-400">
          {property.bedrooms} {property.bedrooms === 1 ? 'bedroom' : 'bedrooms'} · {property.beds} {property.beds === 1 ? 'bed' : 'beds'}
        </p>

        {/* Price Line */}
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-bold text-slate-900 text-sm">
            {formatCurrency(property.price, currency)}
          </span>
          <span className="text-xs text-slate-500 font-normal">night</span>
          {property.originalPrice && (
            <span className="text-xs text-slate-400 line-through font-normal">
              {formatCurrency(property.originalPrice, currency)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
