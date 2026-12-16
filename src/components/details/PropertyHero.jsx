import React, { useState } from 'react';
import { Heart, Share2, Star, Sparkles, MapPin, Grid, Award } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';
import { PhotoGalleryModal } from './PhotoGalleryModal';

export const PropertyHero = ({ property }) => {
  const { isFavorite, toggleWishlist } = useWishlist();
  const { addToast } = useToast();
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0);

  const favorited = isFavorite(property.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Listing link copied to clipboard!', 'info');
  };

  const openPhoto = (idx) => {
    setSelectedPhotoIdx(idx);
    setIsGalleryOpen(true);
  };

  return (
    <div className="space-y-4">
      {/* Title & Top Action Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {property.badge && (
            <span className="inline-flex items-center gap-1 bg-rose-50 text-brand text-xs font-extrabold px-3 py-1 rounded-full border border-rose-100">
              <Sparkles className="w-3.5 h-3.5" />
              {property.badge}
            </span>
          )}
          {property.isSuperhost && (
            <span className="inline-flex items-center gap-1 bg-slate-900 text-white text-xs font-bold px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Superhost
            </span>
          )}
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {property.title}
          </h1>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition border border-slate-200"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            <button
              onClick={(e) => toggleWishlist(property, e)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition border ${
                favorited
                  ? 'border-brand bg-rose-50 text-brand'
                  : 'border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-brand text-brand' : ''}`} />
              <span>{favorited ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>

        {/* Sub-header info: Rating, Reviews, Location */}
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600">
          <div className="flex items-center gap-1 font-bold text-slate-900">
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            <span>{property.rating.toFixed(2)}</span>
            <span className="text-slate-500 font-normal">
              · <strong className="underline font-semibold cursor-pointer">{property.reviewCount} reviews</strong>
            </span>
          </div>
          <span>·</span>
          <div className="flex items-center gap-1 text-slate-700 font-medium">
            <MapPin className="w-3.5 h-3.5 text-slate-500" />
            <span className="underline cursor-pointer">{property.location.displayAddress}</span>
          </div>
        </div>
      </div>

      {/* 5-Photo Mosaic Layout */}
      <div className="relative rounded-3xl overflow-hidden shadow-card">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 h-[340px] sm:h-[440px] md:h-[480px]">
          
          {/* Main Large Left Photo */}
          <div
            onClick={() => openPhoto(0)}
            className="md:col-span-2 relative h-full cursor-pointer group overflow-hidden"
          >
            <img
              src={property.images[0]}
              alt={property.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
          </div>

          {/* Right 2x2 Grid Photos */}
          <div className="hidden md:grid md:col-span-2 grid-cols-2 gap-2 h-full">
            {property.images.slice(1, 5).map((img, idx) => (
              <div
                key={idx}
                onClick={() => openPhoto(idx + 1)}
                className="relative h-full cursor-pointer group overflow-hidden"
              >
                <img
                  src={img}
                  alt={`${property.title} preview ${idx + 2}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
              </div>
            ))}
          </div>

        </div>

        {/* "Show all photos" floating button */}
        <button
          onClick={() => openPhoto(0)}
          className="absolute bottom-4 right-4 z-10 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/95 backdrop-blur-sm text-slate-900 font-bold text-xs shadow-md hover:bg-white hover:scale-105 transition"
        >
          <Grid className="w-4 h-4" />
          <span>Show all {property.images.length} photos</span>
        </button>
      </div>

      {/* Photo Gallery Lightbox */}
      <PhotoGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        property={property}
        initialPhotoIdx={selectedPhotoIdx}
      />
    </div>
  );
};
