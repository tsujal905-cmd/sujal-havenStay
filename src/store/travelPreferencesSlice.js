import { createSlice } from '@reduxjs/toolkit';

/**
 * Redux Toolkit Slice: Travel Preferences & Telemetry
 * 
 * Demonstrates:
 * - createSlice API with named reducers and auto-generated action creators
 * - Direct mutation syntax powered by Immer.js under the hood
 * - Pure action payload handling
 * - Dedicated state selectors
 */

const initialState = {
  travelStyle: 'luxury', // 'luxury' | 'adventure' | 'nature' | 'wellness'
  temperatureUnit: 'celsius', // 'celsius' | 'fahrenheit'
  mapPinDetail: 'price', // 'price' | 'rating' | 'photo'
  autoPlayCarousels: true,
  actionDispatchCount: 0,
  lastActionTimestamp: null
};

export const travelPreferencesSlice = createSlice({
  name: 'travelPreferences',
  initialState,
  reducers: {
    setTravelStyle: (state, action) => {
      state.travelStyle = action.payload;
      state.actionDispatchCount += 1;
      state.lastActionTimestamp = new Date().toLocaleTimeString();
    },
    setTemperatureUnit: (state, action) => {
      state.temperatureUnit = action.payload;
      state.actionDispatchCount += 1;
      state.lastActionTimestamp = new Date().toLocaleTimeString();
    },
    setMapPinDetail: (state, action) => {
      state.mapPinDetail = action.payload;
      state.actionDispatchCount += 1;
      state.lastActionTimestamp = new Date().toLocaleTimeString();
    },
    toggleAutoPlayCarousels: (state) => {
      state.autoPlayCarousels = !state.autoPlayCarousels;
      state.actionDispatchCount += 1;
      state.lastActionTimestamp = new Date().toLocaleTimeString();
    },
    resetPreferences: () => {
      return {
        ...initialState,
        actionDispatchCount: 1,
        lastActionTimestamp: new Date().toLocaleTimeString()
      };
    }
  }
});

// Action creators
export const {
  setTravelStyle,
  setTemperatureUnit,
  setMapPinDetail,
  toggleAutoPlayCarousels,
  resetPreferences
} = travelPreferencesSlice.actions;

// Selectors
export const selectTravelPreferences = (state) => state.travelPreferences;
export const selectTravelStyle = (state) => state.travelPreferences.travelStyle;
export const selectDispatchCount = (state) => state.travelPreferences.actionDispatchCount;

export default travelPreferencesSlice.reducer;
