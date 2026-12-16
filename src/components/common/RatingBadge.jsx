import React from 'react';
import { Star } from 'lucide-react';

export const RatingBadge = ({ rating, reviewCount, size = 'sm', showCount = true }) => {
  return (
    <div className={`inline-flex items-center gap-1 font-medium ${size === 'lg' ? 'text-base' : 'text-sm'}`}>
      <Star className={`${size === 'lg' ? 'w-4 h-4' : 'w-3.5 h-3.5'} text-amber-500 fill-amber-500`} />
      <span className="font-semibold text-slate-900">{rating.toFixed(2)}</span>
      {showCount && reviewCount && (
        <span className="text-slate-500 font-normal">({reviewCount})</span>
      )}
    </div>
  );
};
