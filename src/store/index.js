import { configureStore } from '@reduxjs/toolkit';
import travelPreferencesReducer from './travelPreferencesSlice';

/**
 * Redux Toolkit Centralized Store
 * 
 * Provides an isolated demonstration of Redux Toolkit architecture (slices, reducers,
 * middleware, and selectors) alongside Context API.
 */
export const store = configureStore({
  reducer: {
    travelPreferences: travelPreferencesReducer
  }
});

export default store;
