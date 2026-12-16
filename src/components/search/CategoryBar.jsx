import React, { useRef, useState, useEffect } from 'react';
import { 
  Sparkles, 
  Palmtree, 
  Home, 
  Crown, 
  Waves, 
  Building2, 
  TreePine, 
  Sun, 
  Snowflake, 
  Gem, 
  Compass, 
  Tent, 
  Flower2, 
  Anchor, 
  Flame,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  Map,
  Grid
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useFilters } from '../../context/FilterContext';

const ICON_MAP = {
  Sparkles,
  Palmtree,
  Home,
  Crown,
  Waves,
  Building2,
  TreePine,
  Sun,
  Snowflake,
  Gem,
  Compass,
  Tent,
  Flower2,
  Anchor,
  Flame
};

export const CategoryBar = () => {
  const { 
    selectedCategory, 
    setSelectedCategory, 
    setIsFilterModalOpen, 
    activeFilterCount,
    viewMode,
    setViewMode 
  } = useFilters();

  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScrollArrows = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScrollArrows();
    window.addEventListener('resize', checkScrollArrows);
    return () => window.removeEventListener('resize', checkScrollArrows);
  }, []);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScrollArrows, 300);
    }
  };

  return (
    <div className="sticky top-20 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100 py-3 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        
        {/* Scrollable Categories List */}
        <div className="relative flex-1 overflow-hidden">
          
          {/* Left Arrow */}
          {showLeftArrow && (
            <div className="absolute left-0 top-0 bottom-0 z-10 flex items-center bg-gradient-to-r from-white via-white to-transparent pr-6">
              <button
                type="button"
                onClick={() => handleScroll('left')}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-50 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Categories Container */}
          <div
            ref={scrollRef}
            onScroll={checkScrollArrows}
            className="flex items-center gap-6 overflow-x-auto no-scrollbar scroll-smooth py-1 px-1"
          >
            {CATEGORIES.map((cat) => {
              const IconComponent = ICON_MAP[cat.icon] || Sparkles;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex flex-col items-center gap-1.5 pb-2 transition-all shrink-0 group border-b-2 cursor-pointer ${
                    isSelected
                      ? 'border-slate-900 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                  }`}
                  title={cat.description}
                >
                  <IconComponent
                    className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${
                      isSelected ? 'text-slate-900' : 'text-slate-500 group-hover:text-slate-800'
                    }`}
                  />
                  <span className="text-xs tracking-tight whitespace-nowrap">
                    {cat.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Arrow */}
          {showRightArrow && (
            <div className="absolute right-0 top-0 bottom-0 z-10 flex items-center bg-gradient-to-l from-white via-white to-transparent pl-6">
              <button
                type="button"
                onClick={() => handleScroll('right')}
                className="w-7 h-7 rounded-full border border-slate-200 bg-white hover:bg-slate-50 shadow-sm flex items-center justify-center text-slate-700 hover:scale-105 transition"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right Tools: Filter Modal Trigger & Map/Grid Toggle */}
        <div className="flex items-center gap-2 shrink-0 pl-2">
          {/* Filter Button */}
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 border border-slate-200 hover:border-slate-400 rounded-xl text-xs font-bold text-slate-700 hover:text-slate-900 bg-white shadow-subtle hover:shadow-card transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-[10px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>

          {/* View Mode Toggle (Grid vs Split Map) */}
          <button
            type="button"
            onClick={() => setViewMode(viewMode === 'grid' ? 'split' : 'grid')}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 border border-slate-200 hover:border-slate-400 rounded-xl text-xs font-semibold text-slate-700 bg-white shadow-subtle hover:shadow-card transition"
            title="Toggle Map View"
          >
            {viewMode === 'grid' ? (
              <>
                <Map className="w-3.5 h-3.5 text-brand" />
                <span>Show Map</span>
              </>
            ) : (
              <>
                <Grid className="w-3.5 h-3.5 text-brand" />
                <span>Grid Only</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
