import React, { useState } from 'react';
import { Star, Search, MessageCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export const ReviewsSection = ({ property }) => {
  const { ratingsBreakdown, reviews, rating, reviewCount } = property;
  const [reviewSearch, setReviewSearch] = useState('');
  const [reviewsList, setReviewsList] = useState(reviews);
  const [isWriteReviewOpen, setIsWriteReviewOpen] = useState(false);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const { addToast } = useToast();

  const metrics = [
    { label: 'Cleanliness', score: ratingsBreakdown?.cleanliness || 4.9 },
    { label: 'Accuracy', score: ratingsBreakdown?.accuracy || 5.0 },
    { label: 'Communication', score: ratingsBreakdown?.communication || 5.0 },
    { label: 'Location', score: ratingsBreakdown?.location || 4.9 },
    { label: 'Check-in', score: ratingsBreakdown?.checkIn || 5.0 },
    { label: 'Value', score: ratingsBreakdown?.value || 4.9 },
  ];

  const filteredReviews = reviewsList.filter((r) =>
    r.comment.toLowerCase().includes(reviewSearch.toLowerCase()) ||
    r.name.toLowerCase().includes(reviewSearch.toLowerCase())
  );

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReviewText.trim()) return;

    const newRev = {
      id: `r-user-${Date.now()}`,
      name: 'You (Verified Guest)',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
      date: 'Just now',
      rating: newReviewRating,
      comment: newReviewText.trim()
    };

    setReviewsList([newRev, ...reviewsList]);
    setNewReviewText('');
    setIsWriteReviewOpen(false);
    addToast('Thank you! Your verified review has been published.', 'success');
  };

  return (
    <div className="py-8 border-b border-slate-100 space-y-8">
      {/* Top Section: Overall Score */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500">
            <Star className="w-6 h-6 fill-amber-500" />
          </div>
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
              <span>{rating.toFixed(2)}</span>
              <span className="text-slate-400 font-normal text-lg">·</span>
              <span className="text-lg font-bold text-slate-700">{reviewCount} Reviews</span>
            </h3>
            <p className="text-xs text-slate-500">Overall guest satisfaction rating</p>
          </div>
        </div>

        <button
          onClick={() => setIsWriteReviewOpen(!isWriteReviewOpen)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:border-slate-900 text-xs font-bold text-slate-800 transition"
        >
          <MessageCircle className="w-4 h-4 text-brand" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Write Review Dropdown */}
      {isWriteReviewOpen && (
        <form onSubmit={handleAddReview} className="p-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4 animate-fade-in">
          <h4 className="text-sm font-bold text-slate-900">Share your stay experience</h4>
          
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">Your Rating:</span>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setNewReviewRating(star)}
                  className="p-1 hover:scale-110 transition"
                >
                  <Star
                    className={`w-5 h-5 ${
                      star <= newReviewRating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <textarea
            rows={3}
            value={newReviewText}
            onChange={(e) => setNewReviewText(e.target.value)}
            placeholder="How was your stay? What did you love most about the host, amenities, or views?"
            className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand bg-white"
            required
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsWriteReviewOpen(false)}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-brand text-white text-xs font-bold rounded-xl shadow-md hover:bg-brand-dark transition"
            >
              Post Review
            </button>
          </div>
        </form>
      )}

      {/* 6 Dimension Rating Metric Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-8 p-4 bg-slate-50 rounded-2xl">
        {metrics.map((metric) => (
          <div key={metric.label} className="space-y-1">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>{metric.label}</span>
              <span className="font-bold text-slate-900">{metric.score.toFixed(1)}</span>
            </div>
            {/* Progress bar */}
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-slate-900 rounded-full"
                style={{ width: `${(metric.score / 5) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Search Reviews Box */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search reviews..."
          value={reviewSearch}
          onChange={(e) => setReviewSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 text-xs font-medium rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand bg-white"
        />
      </div>

      {/* Verified Reviews Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredReviews.map((rev) => (
          <div key={rev.id} className="space-y-3 p-4 rounded-2xl border border-slate-100 bg-white shadow-subtle">
            <div className="flex items-center gap-3">
              <img
                src={rev.avatar}
                alt={rev.name}
                className="w-10 h-10 rounded-full object-cover shadow-sm"
              />
              <div>
                <h4 className="text-sm font-bold text-slate-900">{rev.name}</h4>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <div className="flex items-center text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-500" />
                    ))}
                  </div>
                  <span>·</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              "{rev.comment}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
