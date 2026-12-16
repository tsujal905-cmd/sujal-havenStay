import React from 'react';
import { 
  RotateCcw, 
  Wifi, 
  Waves, 
  Bath, 
  Car, 
  Zap, 
  Wind, 
  Utensils, 
  Laptop, 
  Heart, 
  Flame, 
  Dumbbell, 
  Sparkles,
  Home,
  Building2,
  TreePine,
  Tent,
  Crown
} from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { FILTER_AMENITY_CHIPS } from '../../data/amenitiesList';
import { Modal } from '../common/Modal';

const AMENITY_ICONS = {
  wifi: Wifi,
  pool: Waves,
  'hot-tub': Bath,
  'free-parking': Car,
  'ev-charger': Zap,
  ac: Wind,
  kitchen: Utensils,
  workspace: Laptop,
  'pet-friendly': Heart,
  fireplace: Flame,
  bbq: Flame,
  'ocean-view': Waves,
  gym: Dumbbell
};

const PROPERTY_TYPES = [
  { id: 'Villa', label: 'Villa', icon: Crown, desc: 'Luxury detached residences' },
  { id: 'Cabin', label: 'Cabin', icon: Home, desc: 'Rustic timber retreats' },
  { id: 'House', label: 'House', icon: Home, desc: 'Entire standalone homes' },
  { id: 'Treehouse', label: 'Treehouse', icon: TreePine, desc: 'Elevated canopy sanctuaries' },
  { id: 'Tiny Home', label: 'Tiny Home', icon: Tent, desc: 'Eco-minimalist dwellings' },
  { id: 'Mansion', label: 'Mansion', icon: Building2, desc: 'Palatial historic estates' }
];

export const FilterModal = () => {
  const {
    isFilterModalOpen,
    setIsFilterModalOpen,
    priceRange,
    setPriceRange,
    propertyTypes,
    setPropertyTypes,
    bedrooms,
    setBedrooms,
    beds,
    setBeds,
    bathrooms,
    setBathrooms,
    selectedAmenities,
    setSelectedAmenities,
    superhostOnly,
    setSuperhostOnly,
    sortBy,
    setSortBy,
    filteredProperties,
    resetFilters
  } = useFilters();

  const togglePropertyType = (type) => {
    setPropertyTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleAmenity = (amenityId) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityId) ? prev.filter((id) => id !== amenityId) : [...prev, amenityId]
    );
  };

  // Mock histogram bars for price distribution
  const histogramBars = [
    12, 28, 45, 78, 92, 110, 85, 95, 70, 60, 48, 35, 25, 20, 18, 15, 12, 10, 8, 5
  ];

  return (
    <Modal
      isOpen={isFilterModalOpen}
      onClose={() => setIsFilterModalOpen(false)}
      title="Filters"
      maxWidth="max-w-3xl"
    >
      <div className="space-y-8 pb-6">
        
        {/* 1. SORT BY */}
        <div>
          <h4 className="text-base font-bold text-slate-900 mb-3">Sort Results</h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              { id: 'recommended', label: 'Recommended' },
              { id: 'rating', label: 'Top Rated (★)' },
              { id: 'price-low', label: 'Price: Low to High' },
              { id: 'price-high', label: 'Price: High to Low' }
            ].map((sort) => (
              <button
                key={sort.id}
                type="button"
                onClick={() => setSortBy(sort.id)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition ${
                  sortBy === sort.id
                    ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:border-slate-400 bg-white'
                }`}
              >
                {sort.label}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* 2. PRICE RANGE */}
        <div>
          <h4 className="text-base font-bold text-slate-900 mb-1">Price Range</h4>
          <p className="text-xs text-slate-500 mb-4">Nightly prices before taxes and fees</p>

          {/* Histogram Visualization */}
          <div className="flex items-end gap-1 h-16 mb-4 px-2">
            {histogramBars.map((height, idx) => {
              const barPrice = (idx / histogramBars.length) * 2000;
              const isInRange = barPrice >= priceRange[0] && barPrice <= priceRange[1];
              return (
                <div
                  key={idx}
                  className={`flex-1 rounded-t transition-all ${
                    isInRange ? 'bg-brand' : 'bg-slate-200'
                  }`}
                  style={{ height: `${(height / 110) * 100}%` }}
                />
              );
            })}
          </div>

          {/* Price Range Inputs & Slider */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              {/* Min input */}
              <div className="flex-1 border border-slate-200 rounded-2xl p-3 focus-within:border-slate-900">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Minimum
                </label>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-sm font-bold text-slate-500">$</span>
                  <input
                    type="number"
                    min="0"
                    max={priceRange[1]}
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value) || 0, priceRange[1]])}
                    className="w-full text-sm font-bold text-slate-900 focus:outline-none bg-transparent"
                  />
                </div>
              </div>

              <span className="text-slate-300 font-bold">–</span>

              {/* Max input */}
              <div className="flex-1 border border-slate-200 rounded-2xl p-3 focus-within:border-slate-900">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Maximum
                </label>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-sm font-bold text-slate-500">$</span>
                  <input
                    type="number"
                    min={priceRange[0]}
                    max="2000"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 2000])}
                    className="w-full text-sm font-bold text-slate-900 focus:outline-none bg-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Range slider */}
            <input
              type="range"
              min="0"
              max="2000"
              step="50"
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
              className="w-full accent-brand cursor-pointer"
            />
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* 3. PROPERTY TYPES */}
        <div>
          <h4 className="text-base font-bold text-slate-900 mb-3">Property Type</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PROPERTY_TYPES.map((type) => {
              const Icon = type.icon;
              const isSelected = propertyTypes.includes(type.id);
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => togglePropertyType(type.id)}
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50 shadow-sm ring-1 ring-slate-900'
                      : 'border-slate-200 hover:border-slate-400 bg-white'
                  }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${isSelected ? 'text-brand' : 'text-slate-600'}`} />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{type.label}</div>
                    <div className="text-[11px] text-slate-500">{type.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* 4. ROOMS & BEDS */}
        <div className="space-y-4">
          <h4 className="text-base font-bold text-slate-900">Rooms & Beds</h4>

          {/* Bedrooms */}
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-2 block">Bedrooms</label>
            <div className="flex flex-wrap gap-2">
              {['Any', 1, 2, 3, 4, 5, 6, '7+'].map((num, idx) => {
                const val = idx === 0 ? 0 : idx === 7 ? 7 : num;
                const isSelected = bedrooms === val;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setBedrooms(val)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 hover:border-slate-900 text-slate-700 bg-white'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Beds */}
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-2 block">Beds</label>
            <div className="flex flex-wrap gap-2">
              {['Any', 1, 2, 3, 4, 5, 6, '7+'].map((num, idx) => {
                const val = idx === 0 ? 0 : idx === 7 ? 7 : num;
                const isSelected = beds === val;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setBeds(val)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 hover:border-slate-900 text-slate-700 bg-white'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bathrooms */}
          <div>
            <label className="text-xs font-semibold text-slate-700 mb-2 block">Bathrooms</label>
            <div className="flex flex-wrap gap-2">
              {['Any', 1, 2, 3, 4, '5+'].map((num, idx) => {
                const val = idx === 0 ? 0 : idx === 5 ? 5 : num;
                const isSelected = bathrooms === val;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setBathrooms(val)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition ${
                      isSelected
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 hover:border-slate-900 text-slate-700 bg-white'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* 5. AMENITIES */}
        <div>
          <h4 className="text-base font-bold text-slate-900 mb-3">Amenities</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {FILTER_AMENITY_CHIPS.map((chip) => {
              const Icon = AMENITY_ICONS[chip.id] || Sparkles;
              const isSelected = selectedAmenities.includes(chip.id);
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => toggleAmenity(chip.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-2xl border text-left transition ${
                    isSelected
                      ? 'border-brand bg-rose-50/60 ring-1 ring-brand text-slate-900'
                      : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-brand' : 'text-slate-500'}`} />
                  <span className="text-xs font-medium">{chip.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-100" />

        {/* 6. SUPERHOST TOGGLE */}
        <div className="flex items-center justify-between py-2">
          <div>
            <h4 className="text-sm font-bold text-slate-900">Superhost Only</h4>
            <p className="text-xs text-slate-500">Stay with recognized top-rated hosts</p>
          </div>
          <button
            type="button"
            onClick={() => setSuperhostOnly(!superhostOnly)}
            className={`w-12 h-7 rounded-full transition-colors relative p-0.5 ${
              superhostOnly ? 'bg-brand' : 'bg-slate-200'
            }`}
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                superhostOnly ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

      </div>

      {/* Footer Actions */}
      <div className="sticky bottom-0 bg-white border-t border-slate-100 pt-4 -mx-6 -mb-6 px-6 pb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:underline"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Clear all filters</span>
        </button>

        <button
          type="button"
          onClick={() => setIsFilterModalOpen(false)}
          className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition"
        >
          Show {filteredProperties.length} {filteredProperties.length === 1 ? 'stay' : 'stays'}
        </button>
      </div>
    </Modal>
  );
};
