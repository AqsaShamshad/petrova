import React from "react";
import Icon from "@/components/Icon";

interface SearchBarProps {
  query: string;
  setQuery: (val: string) => void;
}

export default function SearchBar({ query, setQuery }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 w-full md:w-1/2 bg-white">
      <Icon name="search" size={18} />
      <input
        type="text"
        placeholder="Search doctors by name, city or specialization..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full outline-none bg-transparent text-gray-700 placeholder-gray-400"
      />
    </div>
  );
}
