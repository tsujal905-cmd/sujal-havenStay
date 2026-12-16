import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from 'react';
import { getStoredCurrency, setStoredCurrency } from '../utils/storage';
import {
  fetchProperties,
  getDemoProperties,
  setSimulateError,
  getSimulateError,
} from '../services/propertyService';

const FilterContext = createContext();

const INITIAL_GUESTS = { adults: 1, children: 0, infants: 0, pets: 0 };
const DEFAULT_PRICE_RANGE = [0, 2000];

export const FilterProvider = ({ children }) => {
  // Asynchronous property loading state
  const [properties, setProperties] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dataSourceMode, setDataSourceMode] = useState('api'); // 'api' | 'demo' | 'error'
  const [isSimulateErrorActive, setIsSimulateErrorActive] = useState(() => getSimulateError());

  // Search & Filter state
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(INITIAL_GUESTS);
  const [priceRange, setPriceRange] = useState(DEFAULT_PRICE_RANGE);
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [bedrooms, setBedrooms] = useState(0); // 0 = any
  const [beds, setBeds] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [superhostOnly, setSuperhostOnly] = useState(false);
  const [sortBy, setSortBy] = useState('recommended');
  const [currency, setCurrencyState] = useState(() => getStoredCurrency());
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'split'

  // Load properties dynamically from REST API (GET /properties)
  const loadProperties = useCallback(async (signal) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchProperties({ signal });
      setProperties(data);
      setDataSourceMode('api');
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load properties from REST API.');
        setDataSourceMode('error');
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const runInitialFetch = async () => {
      try {
        const data = await fetchProperties({ signal: controller.signal });
        setProperties(data);
        setDataSourceMode('api');
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Failed to load properties from REST API.');
          setDataSourceMode('error');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    runInitialFetch();
    return () => controller.abort();
  }, []);

  // Explicit fallback to static demo data when JSON Server is offline
  const useDemoFallback = useCallback(() => {
    setSimulateError(false);
    setIsSimulateErrorActive(false);
    setError(null);
    setProperties(getDemoProperties());
    setDataSourceMode('demo');
    setIsLoading(false);
  }, []);

  const toggleSimulateError = useCallback(() => {
    const nextVal = !getSimulateError();
    setSimulateError(nextVal);
    setIsSimulateErrorActive(nextVal);
    loadProperties();
  }, [loadProperties]);

  const setCurrency = useCallback((curr) => {
    setCurrencyState(curr);
    setStoredCurrency(curr);
  }, []);

  const totalGuests = useMemo(() => {
    return guests.adults + guests.children;
  }, [guests]);

  const totalAllGuests = useMemo(() => {
    return guests.adults + guests.children + guests.infants;
  }, [guests]);

  // Derived filtered properties from loaded dataset
  const filteredProperties = useMemo(() => {
    return properties
      .filter((property) => {
        // 1. Category Filter
        if (selectedCategory !== 'all' && property.category !== selectedCategory) {
          if (selectedCategory === 'trending' && !['Guest Favorite', 'Top 5%'].includes(property.badge)) {
            return false;
          } else if (selectedCategory !== 'trending') {
            return false;
          }
        }

        // 2. Search Query (City, Region, Country, Title, Type)
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase().trim();
          const matchesLocation =
            property.location.city.toLowerCase().includes(q) ||
            property.location.region.toLowerCase().includes(q) ||
            property.location.country.toLowerCase().includes(q) ||
            property.location.displayAddress.toLowerCase().includes(q);
          const matchesTitle = property.title.toLowerCase().includes(q);
          const matchesType = property.type.toLowerCase().includes(q);

          if (!matchesLocation && !matchesTitle && !matchesType) {
            return false;
          }
        }

        // 3. Guest count
        if (totalGuests > 1 && property.guests < totalGuests) {
          return false;
        }

        // 4. Price range
        if (property.price < priceRange[0] || property.price > priceRange[1]) {
          return false;
        }

        // 5. Property types
        if (propertyTypes.length > 0 && !propertyTypes.includes(property.type)) {
          return false;
        }

        // 6. Rooms & Beds
        if (bedrooms > 0 && property.bedrooms < bedrooms) return false;
        if (beds > 0 && property.beds < beds) return false;
        if (bathrooms > 0 && property.baths < bathrooms) return false;

        // 7. Amenities
        if (selectedAmenities.length > 0) {
          const hasAllAmenities = selectedAmenities.every((amenityId) =>
            property.amenities.includes(amenityId)
          );
          if (!hasAllAmenities) return false;
        }

        // 8. Superhost
        if (superhostOnly && !property.isSuperhost) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'reviews') return b.reviewCount - a.reviewCount;
        return 0;
      });
  }, [
    properties,
    selectedCategory,
    searchQuery,
    totalGuests,
    priceRange,
    propertyTypes,
    bedrooms,
    beds,
    bathrooms,
    selectedAmenities,
    superhostOnly,
    sortBy,
  ]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (priceRange[0] > DEFAULT_PRICE_RANGE[0] || priceRange[1] < DEFAULT_PRICE_RANGE[1]) count++;
    if (propertyTypes.length > 0) count += propertyTypes.length;
    if (bedrooms > 0) count++;
    if (beds > 0) count++;
    if (bathrooms > 0) count++;
    if (selectedAmenities.length > 0) count += selectedAmenities.length;
    if (superhostOnly) count++;
    return count;
  }, [priceRange, propertyTypes, bedrooms, beds, bathrooms, selectedAmenities, superhostOnly]);

  const resetFilters = useCallback(() => {
    setPriceRange(DEFAULT_PRICE_RANGE);
    setPropertyTypes([]);
    setBedrooms(0);
    setBeds(0);
    setBathrooms(0);
    setSelectedAmenities([]);
    setSuperhostOnly(false);
    setSortBy('recommended');
  }, []);

  const resetAllSearch = useCallback(() => {
    resetFilters();
    setSelectedCategory('all');
    setSearchQuery('');
    setCheckIn('');
    setCheckOut('');
    setGuests(INITIAL_GUESTS);
  }, [resetFilters]);

  return (
    <FilterContext.Provider
      value={{
        properties,
        isLoading,
        error,
        dataSourceMode,
        reloadProperties: () => loadProperties(),
        useDemoFallback,
        isSimulateErrorActive,
        toggleSimulateError,
        selectedCategory,
        setSelectedCategory,
        searchQuery,
        setSearchQuery,
        checkIn,
        setCheckIn,
        checkOut,
        setCheckOut,
        guests,
        setGuests,
        totalGuests,
        totalAllGuests,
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
        currency,
        setCurrency,
        isFilterModalOpen,
        setIsFilterModalOpen,
        viewMode,
        setViewMode,
        filteredProperties,
        activeFilterCount,
        resetFilters,
        resetAllSearch,
      }}
    >
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) throw new Error('useFilters must be used within a FilterProvider');
  return context;
};
