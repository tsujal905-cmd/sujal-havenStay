import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Share2, Heart } from 'lucide-react';
import { useWishlist } from '../../context/WishlistContext';
import { useToast } from '../../context/ToastContext';

export const PhotoGalleryModal = ({ isOpen, onClose, property, initialPhotoIdx = 0 }) => {
  const [currentIdx, setCurrentIdx] = useState(initialPhotoIdx);
  const { isFavorite, toggleWishlist } = useWishlist();
  const { addToast } = useToast();

  useEffect(() => {
    setCurrentIdx(initialPhotoIdx);
  }, [initialPhotoIdx, isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') setCurrentIdx((prev) => (prev === 0 ? property.images.length - 1 : prev - 1));
      if (e.key === 'ArrowRight') setCurrentIdx((prev) => (prev === property.images.length - 1 ? 0 : prev + 1));
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, property.images.length]);

  if (!isOpen) return null;

  const favorited = isFavorite(property.id);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast('Link copied to clipboard!', 'info');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 text-white flex flex-col animate-fade-in">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 shrink-0">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-sm font-semibold text-white/80 hover:text-white transition px-3 py-1.5 rounded-full hover:bg-white/10"
        >
          <X className="w-5 h-5" />
          <span>Close gallery</span>
        </button>

        <span className="text-sm font-bold tracking-wider text-white/90">
          {currentIdx + 1} / {property.images.length}
        </span>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
            title="Share"
          >
            <Share2 className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => toggleWishlist(property, e)}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
            title="Save to Wishlist"
          >
            <Heart className={`w-5 h-5 ${favorited ? 'fill-brand text-brand' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Image Viewer */}
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-hidden">
        {/* Prev button */}
        <button
          onClick={() => setCurrentIdx((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))}
          className="absolute left-6 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition hover:scale-105"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Hero image display */}
        <img
          src={property.images[currentIdx]}
          alt={`${property.title} photo ${currentIdx + 1}`}
          className="max-h-[75vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl transition-all duration-300"
        />

        {/* Next button */}
        <button
          onClick={() => setCurrentIdx((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))}
          className="absolute right-6 z-10 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center backdrop-blur-md transition hover:scale-105"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="h-24 bg-black/60 border-t border-white/10 px-6 flex items-center justify-center gap-3 overflow-x-auto no-scrollbar shrink-0">
        {property.images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIdx(idx)}
            className={`relative h-16 w-24 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
              currentIdx === idx ? 'border-brand scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
};
