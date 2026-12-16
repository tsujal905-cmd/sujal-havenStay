import React, { useState } from 'react';
import { Star, X, Compass, ExternalLink } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';
import { useFilters } from '../../context/FilterContext';

export const PropertyMap = ({ properties, onSelectProperty }) => {
  const { currency } = useFilters();
  const [activeProperty, setActiveProperty] = useState(null);

  // Map coordinates normalization to SVG percentage coordinates
  // Lat: -90 to 90, Lng: -180 to 180
  const getCoordinates = (lat, lng) => {
    // Equirectangular projection
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return { x: Math.max(5, Math.min(95, x)), y: Math.max(10, Math.min(85, y)) };
  };

  return (
    <div className="relative w-full h-[600px] bg-slate-900 rounded-3xl overflow-hidden shadow-card border border-slate-800">
      {/* Map Background Canvas (Styled dark world map with landmasses and grid) */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px), radial-gradient(#64748b 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            backgroundPosition: '0 0, 20px 20px'
          }}
        />

        {/* Global Continental Outlines (stylized SVG world map path) */}
        <svg
          className="w-full h-full opacity-35"
          viewBox="0 0 1000 500"
          fill="none"
          preserveAspectRatio="none"
        >
          {/* North America */}
          <path
            d="M 120 80 Q 200 60 280 100 Q 260 180 200 220 Q 150 200 130 140 Z"
            fill="#334155"
          />
          {/* South America */}
          <path
            d="M 230 240 Q 300 270 280 380 Q 240 440 220 370 Q 200 300 230 240 Z"
            fill="#334155"
          />
          {/* Europe */}
          <path
            d="M 450 70 Q 560 60 550 140 Q 480 160 450 120 Z"
            fill="#334155"
          />
          {/* Africa */}
          <path
            d="M 460 160 Q 580 180 560 320 Q 500 400 460 300 Q 430 220 460 160 Z"
            fill="#334155"
          />
          {/* Asia */}
          <path
            d="M 570 70 Q 820 60 850 180 Q 750 260 620 200 Q 580 140 570 70 Z"
            fill="#334155"
          />
          {/* Australia */}
          <path
            d="M 760 310 Q 860 300 870 380 Q 800 420 750 370 Z"
            fill="#334155"
          />
        </svg>
      </div>

      {/* Floating Info Pill */}
      <div className="absolute top-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white px-4 py-2 rounded-2xl flex items-center gap-2 shadow-lg">
        <Compass className="w-4 h-4 text-brand animate-spin" style={{ animationDuration: '10s' }} />
        <span className="text-xs font-semibold">
          Interactive World Map · {properties.length} Destinations
        </span>
      </div>

      {/* Interactive Price Pins */}
      <div className="absolute inset-0 p-4">
        {properties.map((prop) => {
          const { x, y } = getCoordinates(prop.location.lat, prop.location.lng);
          const isSelected = activeProperty?.id === prop.id;

          return (
            <div
              key={prop.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 z-10"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <button
                type="button"
                onClick={() => setActiveProperty(prop)}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold shadow-lg transition-all transform hover:scale-110 active:scale-95 ${
                  isSelected
                    ? 'bg-slate-900 text-white ring-2 ring-brand scale-110'
                    : 'bg-white text-slate-900 hover:bg-brand hover:text-white'
                }`}
              >
                <span>{formatCurrency(prop.price, currency)}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Property Hover/Click Popup Card */}
      {activeProperty && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 w-full max-w-sm px-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-3 shadow-modal border border-slate-200 flex items-center gap-3 relative">
            <button
              onClick={() => setActiveProperty(null)}
              className="absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-slate-900 text-white hover:bg-brand flex items-center justify-center shadow-md transition"
            >
              <X className="w-4 h-4" />
            </button>

            <img
              src={activeProperty.images[0]}
              alt={activeProperty.title}
              className="w-20 h-20 rounded-2xl object-cover shrink-0"
            />

            <div className="flex-1 min-w-0 pr-2">
              <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{activeProperty.rating.toFixed(2)}</span>
                <span className="text-slate-400 font-normal">({activeProperty.reviewCount})</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                {activeProperty.title}
              </h4>
              <p className="text-[11px] text-slate-500 truncate">
                {activeProperty.location.city}, {activeProperty.location.country}
              </p>
              <div className="mt-1 flex items-center justify-between">
                <span className="text-xs font-extrabold text-brand">
                  {formatCurrency(activeProperty.price, currency)} / night
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProperty(activeProperty)}
                  className="flex items-center gap-1 text-[11px] font-bold text-slate-900 hover:text-brand hover:underline"
                >
                  <span>Details</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
