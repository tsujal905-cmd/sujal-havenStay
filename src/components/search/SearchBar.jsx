import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Calendar, 
  Plus, 
  Minus, 
  Sparkles 
} from 'lucide-react';
import { useFilters } from '../../context/FilterContext';
import { POPULAR_DESTINATIONS } from '../../data/categories';
import { formatDateShort } from '../../utils/formatters';

export const SearchBar = ({ isOpen, onClose }) => {
  const {
    searchQuery,
    setSearchQuery,
    checkIn,
    setCheckIn,
    checkOut,
    setCheckOut,
    guests,
    setGuests,
    totalGuests,
    filteredProperties
  } = useFilters();

  const [activeTab, setActiveTab] = useState('where'); // 'where' | 'dates' | 'who'
  const searchRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        if (isOpen && onClose) {
          // keep open or close
        }
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const updateGuests = (type, delta) => {
    setGuests((prev) => {
      const current = prev[type] || 0;
      const updated = Math.max(0, current + delta);
      // Adults must be at least 1 if children are present
      if (type === 'adults' && updated === 0 && prev.children > 0) return prev;
      return { ...prev, [type]: updated };
    });
  };

  const handleDestinationSelect = (destName) => {
    setSearchQuery(destName);
    setActiveTab('dates');
  };

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    if (onClose) onClose();
  };

  const clearAllSearch = () => {
    setSearchQuery('');
    setCheckIn('');
    setCheckOut('');
    setGuests({ adults: 1, children: 0, infants: 0, pets: 0 });
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto mb-6" ref={searchRef}>
      {/* Outer Shell */}
      <div className="bg-white rounded-3xl shadow-card border border-slate-200 overflow-hidden transition-all duration-300">
        
        {/* Top Segmented Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100 bg-slate-50/70 p-2">
          
          {/* Where */}
          <button
            type="button"
            onClick={() => setActiveTab('where')}
            className={`flex flex-col text-left px-5 py-3 rounded-2xl transition-all ${
              activeTab === 'where'
                ? 'bg-white shadow-subtle border border-slate-200/80 ring-2 ring-slate-900/5'
                : 'hover:bg-slate-100/70'
            }`}
          >
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              Where
            </span>
            <input
              type="text"
              placeholder="Search destinations (e.g. Positano, Malibu)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setActiveTab('where')}
              className="text-sm font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-normal bg-transparent focus:outline-none w-full truncate mt-0.5"
            />
          </button>

          {/* When / Dates */}
          <button
            type="button"
            onClick={() => setActiveTab('dates')}
            className={`flex flex-col text-left px-5 py-3 rounded-2xl transition-all ${
              activeTab === 'dates'
                ? 'bg-white shadow-subtle border border-slate-200/80 ring-2 ring-slate-900/5'
                : 'hover:bg-slate-100/70'
            }`}
          >
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              When
            </span>
            <div className="text-sm font-semibold text-slate-900 mt-0.5 truncate">
              {checkIn && checkOut ? (
                `${formatDateShort(checkIn)} – ${formatDateShort(checkOut)}`
              ) : checkIn ? (
                `${formatDateShort(checkIn)} – Add check-out`
              ) : (
                <span className="text-slate-400 font-normal">Add dates</span>
              )}
            </div>
          </button>

          {/* Who / Guests + Search CTA */}
          <div
            className={`flex items-center justify-between px-5 py-2.5 rounded-2xl transition-all ${
              activeTab === 'who'
                ? 'bg-white shadow-subtle border border-slate-200/80 ring-2 ring-slate-900/5'
                : 'hover:bg-slate-100/70'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab('who')}
              className="flex flex-col text-left flex-1"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Who
              </span>
              <span className="text-sm font-semibold text-slate-900 mt-0.5 truncate">
                {totalGuests > 1 || guests.infants > 0 || guests.pets > 0 ? (
                  `${totalGuests} guests${guests.infants > 0 ? `, ${guests.infants} infant` : ''}${guests.pets > 0 ? `, ${guests.pets} pet` : ''}`
                ) : (
                  <span className="text-slate-400 font-normal">Add guests</span>
                )}
              </span>
            </button>

            {/* Search Trigger Button */}
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-brand to-rose-600 hover:from-brand-dark hover:to-rose-700 text-white rounded-full font-bold text-sm shadow-md shadow-brand/30 hover:shadow-lg transition shrink-0 ml-2"
            >
              <Search className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>

        </div>

        {/* Dropdown Popover Panels */}
        <div className="p-6 border-t border-slate-100 bg-white">
          
          {/* TAB 1: WHERE / POPULAR DESTINATIONS */}
          {activeTab === 'where' && (
            <div className="animate-fade-in">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-brand" />
                  Popular Dream Destinations
                </h4>
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="text-xs text-brand hover:underline font-semibold"
                  >
                    Clear search
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {POPULAR_DESTINATIONS.map((dest) => (
                  <button
                    key={dest.name}
                    type="button"
                    onClick={() => handleDestinationSelect(dest.name)}
                    className="flex flex-col text-left group p-2 rounded-2xl hover:bg-slate-50 border border-transparent hover:border-slate-200 transition"
                  >
                    <img
                      src={dest.img}
                      alt={dest.name}
                      className="w-full h-24 sm:h-28 object-cover rounded-xl group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="mt-2">
                      <p className="text-xs font-bold text-slate-900 group-hover:text-brand transition truncate">
                        {dest.name}
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">{dest.state}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: WHEN / DATE PICKER */}
          {activeTab === 'dates' && (
            <div className="animate-fade-in max-w-xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Select Trip Dates
                </h4>
                {(checkIn || checkOut) && (
                  <button
                    onClick={() => {
                      setCheckIn('');
                      setCheckOut('');
                    }}
                    className="text-xs text-brand hover:underline font-semibold"
                  >
                    Reset dates
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand" />
                    Check-in Date
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-brand" />
                    Check-out Date
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs text-slate-400 font-medium">Quick presets:</span>
                {[
                  { label: 'Weekend Getaway', days: 3 },
                  { label: '1 Week Stay', days: 7 },
                  { label: '2 Weeks Retreat', days: 14 }
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      const today = new Date();
                      const start = new Date(today);
                      start.setDate(today.getDate() + 14); // 2 weeks from now
                      const end = new Date(start);
                      end.setDate(start.getDate() + preset.days);
                      setCheckIn(start.toISOString().split('T')[0]);
                      setCheckOut(end.toISOString().split('T')[0]);
                    }}
                    className="text-xs font-semibold px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full transition"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: WHO / GUESTS COUNTER */}
          {activeTab === 'who' && (
            <div className="animate-fade-in max-w-lg mx-auto divide-y divide-slate-100">
              {/* Adults */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h5 className="text-sm font-bold text-slate-900">Adults</h5>
                  <p className="text-xs text-slate-500">Ages 13 or above</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('adults', -1)}
                    disabled={guests.adults <= 1}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 disabled:hover:border-slate-300 flex items-center justify-center text-slate-700 transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-sm text-slate-900">
                    {guests.adults}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateGuests('adults', 1)}
                    disabled={guests.adults >= 16}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Children */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h5 className="text-sm font-bold text-slate-900">Children</h5>
                  <p className="text-xs text-slate-500">Ages 2–12</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('children', -1)}
                    disabled={guests.children <= 0}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 disabled:hover:border-slate-300 flex items-center justify-center text-slate-700 transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-sm text-slate-900">
                    {guests.children}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateGuests('children', 1)}
                    disabled={guests.children >= 8}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Infants */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h5 className="text-sm font-bold text-slate-900">Infants</h5>
                  <p className="text-xs text-slate-500">Under 2 years</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('infants', -1)}
                    disabled={guests.infants <= 0}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 disabled:hover:border-slate-300 flex items-center justify-center text-slate-700 transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-sm text-slate-900">
                    {guests.infants}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateGuests('infants', 1)}
                    disabled={guests.infants >= 4}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Pets */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h5 className="text-sm font-bold text-slate-900">Pets</h5>
                  <p className="text-xs text-slate-500">Bringing a service animal or pet?</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => updateGuests('pets', -1)}
                    disabled={guests.pets <= 0}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 disabled:opacity-30 disabled:hover:border-slate-300 flex items-center justify-center text-slate-700 transition"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-sm text-slate-900">
                    {guests.pets}
                  </span>
                  <button
                    type="button"
                    onClick={() => updateGuests('pets', 1)}
                    disabled={guests.pets >= 3}
                    className="w-8 h-8 rounded-full border border-slate-300 hover:border-slate-800 flex items-center justify-center text-slate-700 transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results preview summary bar */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>
              Showing <strong className="text-slate-900 font-bold">{filteredProperties.length}</strong> stays matching your search
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearAllSearch}
                className="font-semibold text-slate-600 hover:underline"
              >
                Clear all
              </button>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="font-bold text-brand hover:underline"
                >
                  Done
                </button>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
