import React from 'react';

export const ListingCardSkeleton = () => {
  return (
    <div className="flex flex-col animate-pulse">
      {/* Image Skeleton */}
      <div className="relative aspect-[20/19] w-full rounded-2xl bg-slate-200 overflow-hidden mb-3">
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </div>

      {/* Title & Rating Skeleton */}
      <div className="flex items-start justify-between gap-2 mt-1">
        <div className="h-4 bg-slate-200 rounded w-3/4 mb-1.5" />
        <div className="h-4 bg-slate-200 rounded w-10" />
      </div>

      {/* Subtitle / Region Skeleton */}
      <div className="h-3 bg-slate-200 rounded w-1/2 mb-1.5" />

      {/* Date Range Skeleton */}
      <div className="h-3 bg-slate-200 rounded w-1/3 mb-2" />

      {/* Price Skeleton */}
      <div className="h-4 bg-slate-200 rounded w-1/4 mt-1" />
    </div>
  );
};
