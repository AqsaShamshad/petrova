import useQueryString from "@/hooks/useQueryString";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Icon from "../Icon";
import { Input } from "@nextui-org/react";
import { useTranslation } from "react-i18next";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
import debounce from "lodash.debounce"
const SearchInput = () => {
  const router = useRouter();
  const { createQueryString } = useQueryString();
  const { t } = useTranslation();
  const [searchInput, setSearchInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const { push } = useLocalizedRouter();

  const fetchSuggestions = async (query: string) => {
    if (!query.trim()) return setSuggestions([]);
    const res = await fetch(`/api/search-suggestions?query=${query}`);
    const data = await res.json();
    setSuggestions(data);
  };

  // Debounce to limit API calls
  const debouncedFetch = debounce(fetchSuggestions, 300);

  useEffect(() => {
    if (searchInput) {
      debouncedFetch(searchInput);
      setShowDropdown(true);
    } else {
      setSuggestions([]);
      setShowDropdown(false);
    }

    return () => {
      debouncedFetch.cancel();
    };
  }, [searchInput]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    push(`/search?${createQueryString("q", searchInput)}`);
    setSearchInput("");
    setShowDropdown(false);
  };

  const handleSuggestionClick = (title: string) => {
    push(`/search?${createQueryString("q", title)}`);
    setSearchInput("");
    setShowDropdown(false);
  };

  return (
    <div className="relative">
      <form autoComplete="off" onSubmit={handleSubmit} className="relative">
        <Input
          classNames={{
            base: "h-10",
            mainWrapper: "h-full",
            input: "text-small",
            inputWrapper:
              "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
          }}
          placeholder={t("typeToSearch")}
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          size="sm"
          startContent={
            <button type="submit">
              <Icon name="search" />
            </button>
          }
          type="search"
          onFocus={() => {
            if (suggestions.length > 0) setShowDropdown(true);
          }}
          onBlur={() => setTimeout(() => setShowDropdown(false), 100)} // timeout to allow click
        />
      </form>

      {showDropdown && suggestions.length > 0 && (
        <ul className="absolute z-50 w-full mt-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg max-h-64 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-700">
          {suggestions.map((item: any) => (
            <li
              key={item.id}
              onMouseDown={() => handleSuggestionClick(item.title)} // Change from onClick to onMouseDown
              className="px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-sm text-gray-800 dark:text-gray-200 transition-colors duration-150 truncate"
              title={item.title}
            >
              {item.title}
            </li>

          ))}
        </ul>
      )}

    </div>
  );
};

export default SearchInput;
