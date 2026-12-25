"use client";

import React, { useEffect, useState } from "react";
import { useDebounce } from "use-debounce";
import Icon from "@/components/Icon";

interface City {
  city: string;
  country: string;
}

interface CitySearchProps {
  onSelect: (city: City) => void;
  defaultCity: string
}

const TOP_CITIES: City[] = [
  { city: "Karachi", country: "Pakistan" },
  { city: "Lahore", country: "Pakistan" },
  { city: "Islamabad", country: "Pakistan" },
  { city: "Rawalpindi", country: "Pakistan" },
  { city: "Faisalabad", country: "Pakistan" },
  { city: "Multan", country: "Pakistan" },
  { city: "Peshawar", country: "Pakistan" },
  { city: "Quetta", country: "Pakistan" },
];

export default function CitySearch({ onSelect , defaultCity }: CitySearchProps) {
  const [inputValue, setInputValue] = useState(defaultCity);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [debouncedQuery] = useDebounce(inputValue, 400);
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);

 useEffect(() => {
  if (!showSuggestions) return;

  if (!debouncedQuery || debouncedQuery.length < 2) {
    setResults(TOP_CITIES);
    setLoading(false);
    return;
  }

  setLoading(true);
  fetch(`/api/search/cities?text=${debouncedQuery}`)
    .then((res) => res.json())
    .then((data) => setResults(data))
    .finally(() => setLoading(false));
}, [debouncedQuery, showSuggestions]);

  const handleSelect = (city: City) => {
    setSelectedCity(city.city);
    setInputValue(city.city);
    setResults([]);
    setShowSuggestions(false);
    onSelect(city);
  };

  const clearInput = () => {
    setInputValue("");
    setSelectedCity(null);
    setResults(TOP_CITIES);
  };

  return (
    <div className="w-full max-w-lg mx-auto relative">
      {/* Search Input */}
      <div className="relative">
        <Icon
          name="search"
          size={20}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-gray"
        />


        <input
          value={inputValue}
          onFocus={() => {
            setShowSuggestions(true);
            if (!inputValue) setResults(TOP_CITIES);
          }}
          onBlur={() => {
            setTimeout(() => setShowSuggestions(false), 200);
          }}
          onChange={(e) => {
            setInputValue(e.target.value);
            setSelectedCity(null);
          }}
          placeholder="Search for a city..."
          className="w-full pl-10 pr-10 py-3 border border-neutral-gray rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                   bg-neutral-white text-neutral-charcoal placeholder-neutral-gray
                   transition-all duration-200"
        />
        {inputValue && (
          <button
            onClick={clearInput}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 
                     text-neutral-gray hover:text-neutral-charcoal transition-colors"
          >
            <Icon name="x" size={18} />
          </button>
        )}
      </div>

      {/* Loading State */}
      {loading && debouncedQuery && (
        <div className="absolute top-full left-0 right-0 bg-neutral-white border border-neutral-light 
                      rounded-lg shadow-lg mt-1 p-4 z-20">
          <div className="flex items-center justify-center gap-3 text-neutral-gray">
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent"></div>
            <span className="text-sm">Searching cities...</span>
          </div>
        </div>
      )}

      {/* Suggestions Dropdown */}
      {showSuggestions && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 bg-neutral-white border border-neutral-light 
                      rounded-lg shadow-lg mt-1 max-h-80 overflow-auto z-20">

          {/* Header */}
          <div className="p-3 border-b border-neutral-light bg-neutral-light">
            <h3 className="text-sm font-medium text-neutral-charcoal flex items-center gap-2">
              <Icon name="map-pin" size={16} className="text-primary" />
              {!debouncedQuery || debouncedQuery.length < 2 ? "Popular Cities" : "Search Results"}
            </h3>
          </div>

          {/* Results List */}
          <ul className="py-2">
            {results.map((city, i) => (
              <li
                key={`${city.city}-${city.country}-${i}`}
                onMouseDown={() => handleSelect(city)}
                className="px-4 py-3 hover:bg-primary-light/20 cursor-pointer transition-colors
                         border-b border-neutral-light last:border-b-0
                         group hover:border-primary/20"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-neutral-charcoal group-hover:text-primary-dark">
                      {city.city}
                    </p>
                    <p className="text-sm text-neutral-gray flex items-center gap-1 mt-1">
                      <Icon name="globe" size={14} />
                      {city.country}
                    </p>
                  </div>
                  <Icon
                    name="chevron-right"
                    size={16}
                    className="text-neutral-gray group-hover:text-primary transition-transform group-hover:translate-x-0.5"
                  />
                </div>
              </li>
            ))}
          </ul>

          {/* Footer */}
          {debouncedQuery && debouncedQuery.length >= 2 && (
            <div className="p-3 border-t border-neutral-light bg-neutral-light">
              <p className="text-xs text-neutral-gray text-center">
                Found {results.length} cities
              </p>
            </div>
          )}
        </div>
      )}

      {/* No Results State */}
      {showSuggestions && debouncedQuery && debouncedQuery.length >= 2 && !loading && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 bg-neutral-white border border-neutral-light 
                      rounded-lg shadow-lg mt-1 p-6 z-20 text-center">
          <Icon name="map-pin" size={32} className="text-neutral-gray mx-auto mb-2" />
          <p className="text-neutral-charcoal font-medium">No cities found</p>
          <p className="text-sm text-neutral-gray mt-1">
            Try searching with different keywords
          </p>
        </div>
      )}
    </div>
  );
}