"use client";

import { categoryOption } from "@/utils/doctorSpecialization";
import React, { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import Icon from "@/components/Icon";
import { useRouter } from "next/navigation";
import { startTransition } from "react";

type FilterType = "all" | "name" | "category" | "service";
interface DoctorSearchProps {
  city?: string;
}

export default function DoctorSearch({ city }: DoctorSearchProps) {

  const router = useRouter();

  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [debouncedQuery] = useDebounce(query, 400);

useEffect(() => {
  if (debouncedQuery.length < 2) {
    setResults([]);
    return;
  }

  const controller = new AbortController();
  setLoading(true);

  fetch(`/api/search/specializations?q=${debouncedQuery}`, {
    signal: controller.signal,
  })
    .then((res) => res.json())
    .then((data) => setResults(data))
    .catch(() => {})
    .finally(() => setLoading(false));

  return () => controller.abort();
}, [debouncedQuery]);

  const getCategoryLabel = (value: string) => {
    const match = categoryOption.find((c) => c.value === value);
    return match ? match.label : value;
  };

  const clearSearch = () => {
    setQuery("");
    setResults([]);
  };

  const defaultCategories = categoryOption.slice(0, 5);


const handleRoute = (params: Record<string, string>) => {
  const searchParams = new URLSearchParams();

  if (city) searchParams.set("city", city);

  Object.entries(params).forEach(([key, value]) => {
    searchParams.set(key, value);
  });

  startTransition(() => {
    router.push(`/all-doctor?${searchParams.toString()}`);
  });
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
          type="text"
          value={query}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search doctors, specialties, services..."
          className="w-full pl-10 pr-10 py-3 border border-neutral-gray rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary
                   bg-neutral-white text-neutral-charcoal placeholder-neutral-gray
                   transition-all duration-200"
        />

        {query && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 
                     text-neutral-gray hover:text-neutral-charcoal transition-colors"
          >
            <Icon name="x" size={18} />
          </button>
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (
        <div className="absolute top-full left-0 right-0 bg-neutral-white border border-neutral-light 
                      rounded-lg shadow-lg mt-2 max-h-80 overflow-auto z-20">

          {/* Default Categories Section */}
          {!query && (
            <div>
              <div className="p-3 border-b border-neutral-light bg-neutral-light">
                <h3 className="text-sm font-medium text-neutral-charcoal flex items-center gap-2">
                  <Icon name="star" size={16} className="text-accent-yellow" />
                  Popular Specialties
                </h3>
              </div>
              <ul className="py-2">
                {defaultCategories.map((cat) => (
                  <li
                    key={cat.value}
                    onMouseDown={() => {
                      setQuery(cat.label);
                      setShowSuggestions(false);

                      handleRoute({
                        category: cat.value,
                      });
                    }}

                    className="px-4 py-3 hover:bg-primary-light/20 cursor-pointer transition-colors
                             border-b border-neutral-light last:border-b-0 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <Icon name="stethoscope" size={16} className="text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-neutral-charcoal group-hover:text-primary-dark">
                          {cat.label}
                        </div>
                        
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
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="p-4">
              <div className="flex items-center justify-center gap-3 text-neutral-gray">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent"></div>
                <span className="text-sm">Searching doctors...</span>
              </div>
            </div>
          )}

          {/* Search Results */}
          {!loading && query && results.length > 0 && (
            <div>
              <div className="p-3 border-b border-neutral-light bg-neutral-light">
                <h3 className="text-sm font-medium text-neutral-charcoal flex items-center gap-2">
                  <Icon name="users" size={16} className="text-secondary" />
                  Found {results.length} Doctors
                </h3>
              </div>
              <ul className="py-2">
                {results.map((doc) => (
                  <li
                    key={doc.id}
                    onMouseDown={() => {
                      setQuery(doc.name);
                      setShowSuggestions(false);
                      handleRoute({ doctor: doc.id }); // 👈 navigate to doctor list with query
                    }}
                    className="px-4 py-3 hover:bg-primary-light/20 cursor-pointer transition-colors
                             border-b border-neutral-light last:border-b-0 group"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <Icon name="user" size={18} className="text-secondary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-neutral-charcoal group-hover:text-primary-dark truncate">
                          Dr. {doc.name}
                        </div>
                        <div className="text-sm text-neutral-gray mt-1 flex items-center gap-2 flex-wrap">
                          <span className="flex items-center gap-1">
                            <Icon name="folder" size={12} />
                            {getCategoryLabel(doc.category)}
                          </span>
                          {doc.city && (
                            <span className="flex items-center gap-1">
                              <Icon name="map-pin" size={12} />
                              {doc.city}
                            </span>
                          )}
                        </div>
                        {doc.experience && (
                          <div className="text-xs text-accent-teal mt-1 flex items-center gap-1">
                            <Icon name="award" size={12} />
                            {doc.experience} years experience
                          </div>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* No Results State */}
          {!loading && query && results.length === 0 && (
            <div className="p-6 text-center">
              <Icon name="search" size={32} className="text-neutral-gray mx-auto mb-2" />
              <p className="text-neutral-charcoal font-medium">No doctors found</p>
              <p className="text-sm text-neutral-gray mt-1">
                Try adjusting your search terms or filters
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
