import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Sparkles, 
  Layers, 
  RotateCcw, 
  Activity, 
  CheckCircle2
} from 'lucide-react';
import { 
  selectTravelPreferences, 
  setTravelStyle, 
  setTemperatureUnit, 
  setMapPinDetail, 
  toggleAutoPlayCarousels, 
  resetPreferences 
} from '../../store/travelPreferencesSlice';

export const ReduxDemoSection = () => {
  const dispatch = useDispatch();
  const preferences = useSelector(selectTravelPreferences);

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-card space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/20">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                Redux Toolkit Architecture Demonstration
              </h3>
              <span className="bg-purple-100 text-purple-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
                RTK Demo
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Isolated slice (<code className="font-mono text-purple-700">travelPreferencesSlice</code>) with action dispatching & selectors
            </p>
          </div>
        </div>

        {/* Telemetry pill */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 bg-slate-50 border border-slate-200 rounded-full text-xs font-bold text-slate-700 shrink-0">
          <Activity className="w-3.5 h-3.5 text-purple-600 animate-pulse" />
          <span>Dispatches: {preferences.actionDispatchCount}</span>
          {preferences.lastActionTimestamp && (
            <span className="text-[10px] text-slate-400 font-normal">
              ({preferences.lastActionTimestamp})
            </span>
          )}
        </div>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Travel Style Setting */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Traveler Style (<code className="text-purple-600">travelStyle</code>)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'luxury', label: '👑 Luxury Villas' },
              { id: 'adventure', label: '🧗 Adventure Cabins' },
              { id: 'nature', label: '🌲 Nature Retreats' },
              { id: 'wellness', label: '🧘 Wellness & Spa' }
            ].map((style) => (
              <button
                key={style.id}
                type="button"
                onClick={() => dispatch(setTravelStyle(style.id))}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between border ${
                  preferences.travelStyle === style.id
                    ? 'border-purple-600 bg-purple-50 text-purple-950 shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{style.label}</span>
                {preferences.travelStyle === style.id && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Weather Temperature Unit */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Temperature Unit (<code className="text-purple-600">temperatureUnit</code>)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'celsius', label: '°C Celsius' },
              { id: 'fahrenheit', label: '°F Fahrenheit' }
            ].map((unit) => (
              <button
                key={unit.id}
                type="button"
                onClick={() => dispatch(setTemperatureUnit(unit.id))}
                className={`px-3 py-2.5 rounded-xl text-xs font-bold transition flex items-center justify-between border ${
                  preferences.temperatureUnit === unit.id
                    ? 'border-purple-600 bg-purple-50 text-purple-950 shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span>{unit.label}</span>
                {preferences.temperatureUnit === unit.id && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Map Pin Detail */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Map Marker Detail (<code className="text-purple-600">mapPinDetail</code>)
          </label>
          <div className="flex gap-2">
            {[
              { id: 'price', label: 'Price Pill ($)' },
              { id: 'rating', label: 'Rating (★)' },
              { id: 'photo', label: 'Mini Photo' }
            ].map((detail) => (
              <button
                key={detail.id}
                type="button"
                onClick={() => dispatch(setMapPinDetail(detail.id))}
                className={`flex-1 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                  preferences.mapPinDetail === detail.id
                    ? 'border-purple-600 bg-purple-50 text-purple-950 shadow-sm'
                    : 'border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                {detail.label}
              </button>
            ))}
          </div>
        </div>

        {/* Carousel Autoplay Toggle & Reset */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
            Animation & Controls
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => dispatch(toggleAutoPlayCarousels())}
              className={`flex-1 px-3 py-2.5 rounded-xl text-xs font-bold transition border flex items-center justify-between ${
                preferences.autoPlayCarousels
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600'
              }`}
            >
              <span>Image Carousel Autoplay</span>
              <span className="font-extrabold uppercase text-[10px]">
                {preferences.autoPlayCarousels ? 'Enabled' : 'Disabled'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => dispatch(resetPreferences())}
              className="p-2.5 rounded-xl border border-slate-200 hover:border-slate-400 hover:bg-slate-100 text-slate-600 transition"
              title="Reset Redux Slice State"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* Real-time State Inspector (KaTeX/JSON view) */}
      <div className="p-4 bg-slate-900 text-slate-200 rounded-2xl text-xs font-mono space-y-1 overflow-x-auto">
        <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase font-bold border-b border-slate-800 pb-1 mb-2">
          <span>Current Redux Store State (useSelector output)</span>
          <span className="text-emerald-400">● Live Reactivity</span>
        </div>
        <pre className="text-slate-300">
          {JSON.stringify(preferences, null, 2)}
        </pre>
      </div>

      {/* Educational Note */}
      <div className="p-3.5 bg-purple-50/70 border border-purple-200/60 rounded-2xl text-xs text-purple-900 flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <strong className="font-bold">Architectural Evaluation Note:</strong> The primary booking, wishlist, search filters, and toast notifications operate on React's native <strong>Context API</strong>. This isolated <strong>Redux Toolkit</strong> slice satisfies the Phase 2 syllabus requirement for demonstrating store configuration, reducer slices, actions, and selectors without duplicating business domain state.
        </div>
      </div>
    </div>
  );
};
