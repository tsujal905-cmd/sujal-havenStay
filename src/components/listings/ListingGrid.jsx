import React from 'react';
import {
  RotateCcw,
  ArrowUpDown,
  MapPin,
  SlidersHorizontal,
  AlertTriangle,
  RefreshCw,
  Bug,
  Database,
  Server,
} from 'lucide-react';
import { ListingCard } from './ListingCard';
import { ListingCardSkeleton } from './ListingCardSkeleton';
import { PropertyMap } from './PropertyMap';
import { useFilters } from '../../context/FilterContext';

export const ListingGrid = ({ onSelectProperty }) => {
  const {
    filteredProperties,
    resetAllSearch,
    viewMode,
    sortBy,
    setSortBy,
    searchQuery,
    setIsFilterModalOpen,
    activeFilterCount,
    isLoading,
    error,
    dataSourceMode,
    reloadProperties,
    useDemoFallback,
    isSimulateErrorActive,
    toggleSimulateError,
  } = useFilters();

  return (
    <section
      aria-label="Vacation property listings"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      {/* Header bar: Results count, API status, Sort & Error simulation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {searchQuery ? `Stays in "${searchQuery}"` : 'Handpicked Vacation Stays'}
            </h2>
            {!isLoading && !error && (
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                  dataSourceMode === 'api'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border-amber-200'
                }`}
              >
                {dataSourceMode === 'api' ? (
                  <>
                    <Server className="w-3 h-3" />
                    <span>Live REST API</span>
                  </>
                ) : (
                  <>
                    <Database className="w-3 h-3" />
                    <span>Static Demo Data</span>
                  </>
                )}
              </span>
            )}
          </div>

          <p className="text-xs text-slate-500 mt-0.5">
            {isLoading ? (
              <span className="inline-flex items-center gap-1.5 text-brand font-semibold">
                <span className="w-2 h-2 rounded-full bg-brand animate-ping" />
                Fetching stays via REST API (GET /properties)...
              </span>
            ) : error ? (
              <span className="text-red-500 font-semibold">REST API connection failed</span>
            ) : (
              <>
                Showing <span className="font-bold text-slate-900">{filteredProperties.length}</span> exceptional properties worldwide
              </>
            )}
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Dev-only Network Error Simulation Toggle */}
          <button
            type="button"
            onClick={toggleSimulateError}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition ${
              isSimulateErrorActive
                ? 'bg-red-50 border-red-300 text-red-700 shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
            title="Testing control: Simulate REST API error to verify error handling and retry"
          >
            <Bug className="w-3.5 h-3.5" />
            <span>Simulate Error:</span>
            <span className="uppercase text-[10px] font-extrabold">
              {isSimulateErrorActive ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* Sort dropdown */}
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
            <label htmlFor="sort-properties" className="sr-only">Sort properties</label>
            <span>Sort:</span>
            <select
              id="sort-properties"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-bold text-slate-900 focus:outline-none cursor-pointer"
              disabled={isLoading || Boolean(error)}
            >
              <option value="recommended">Recommended</option>
              <option value="rating">Top Rated (★)</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Quick Filter Pill */}
          <button
            type="button"
            onClick={() => setIsFilterModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:border-slate-400 bg-white text-xs font-bold text-slate-700 transition"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-slate-900 text-white text-[9px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Transparent Offline Demo Mode Banner */}
      {!isLoading && !error && dataSourceMode === 'demo' && (
        <div className="mb-6 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900">
          <div className="flex items-start sm:items-center gap-2.5">
            <Database className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Offline Demo Mode:</strong> Viewing static demo dataset (<code className="font-mono">mockProperties.js</code>). Start JSON Server with <code className="font-mono bg-amber-100 px-1 rounded">npm run server</code> for live REST API persistence.
            </span>
          </div>
          <button
            type="button"
            onClick={reloadProperties}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-900 hover:bg-amber-800 text-white font-bold rounded-xl shrink-0 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reconnect REST API</span>
          </button>
        </div>
      )}

      {/* 1. ASYNC LOADING STATE: Skeleton Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
          {Array.from({ length: 8 }).map((_, idx) => (
            <ListingCardSkeleton key={idx} />
          ))}
        </div>
      ) : error ? (
        /* 2. ERROR STATE: Helpful REST API message with Retry & Demo Fallback */
        <div className="py-12 text-center max-w-xl mx-auto bg-red-50/50 border border-red-200/80 rounded-3xl p-8 space-y-4 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 mx-auto flex items-center justify-center shadow-sm">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Unable to connect to REST API</h3>
            <p className="text-xs text-red-700 font-medium mt-1 leading-relaxed">
              {error}
            </p>
            <p className="text-[11px] text-slate-500 mt-2">
              Run <code className="font-mono bg-slate-200 px-1.5 py-0.5 rounded text-slate-800">npm run server</code> to launch the local JSON Server REST backend, or preview the static demo dataset below.
            </p>
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reloadProperties()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry REST API</span>
            </button>

            {isSimulateErrorActive ? (
              <button
                type="button"
                onClick={toggleSimulateError}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                Disable Simulated Error
              </button>
            ) : (
              <button
                type="button"
                onClick={useDemoFallback}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-slate-300 hover:border-slate-400 text-slate-700 font-bold text-xs rounded-xl transition"
              >
                <Database className="w-3.5 h-3.5 text-amber-600" />
                <span>Load Static Demo Data</span>
              </button>
            )}
          </div>
        </div>
      ) : filteredProperties.length === 0 ? (
        /* 3. EMPTY STATE */
        <div className="py-20 text-center max-w-md mx-auto">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-brand mx-auto flex items-center justify-center mb-4">
            <MapPin className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-slate-900">No exact matches found</h3>
          <p className="text-xs text-slate-500 mt-2 mb-6">
            Try adjusting or resetting your search dates, price range, or category filters to find available vacation stays.
          </p>
          <button
            type="button"
            onClick={resetAllSearch}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset all filters</span>
          </button>
        </div>
      ) : (
        /* 4. SUCCESS DATA STATE */
        <>
          {viewMode === 'split' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProperties.map((property) => (
                  <ListingCard
                    key={property.id}
                    property={property}
                    onSelect={onSelectProperty}
                  />
                ))}
              </div>

              {/* Right Column Sticky Map */}
              <div className="hidden lg:block lg:col-span-5 sticky top-36">
                <PropertyMap
                  properties={filteredProperties}
                  onSelectProperty={onSelectProperty}
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
              {filteredProperties.map((property) => (
                <ListingCard
                  key={property.id}
                  property={property}
                  onSelect={onSelectProperty}
                />
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
};
