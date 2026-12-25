"use client";

import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@nextui-org/react";
import { Key } from "@react-types/shared";
import Icon from "./Icon";
import { useLocalizedRouter } from "@/hooks/useLocalizedRouter";
import { usePathname } from "next/navigation";

export const LanguageSwitcher = () => {
  const { replace, currentLang } = useLocalizedRouter();
  const pathname = usePathname();

  const handleLanguageChange = (key: Key) => {
    const selectedLang = String(key);
    if (selectedLang !== currentLang) {
      replace(pathname, selectedLang);
    }
  };

  return (
    <Dropdown>
      <DropdownTrigger>
        <Button
          variant="light"
          className="flex items-center gap-1 px-1 text-sm font-medium text-gray transition-all"
        >
          <Icon name="globe" className="w-4 h-4" color="grey" />
          {currentLang.toUpperCase()}
        </Button>
      </DropdownTrigger>

      <DropdownMenu
        aria-label="Language switcher"
        onAction={handleLanguageChange}
        className="bg-white border border-primary rounded-md shadow-md text-primary"
      >
        <DropdownItem
          key="en"
          className={`px-4 py-2 rounded-md transition-all ${
            currentLang === "en"
              ? "bg-primary text-white"
              : "hover:bg-primary hover:text-white"
          }`}
        >
          🇺🇸 English
        </DropdownItem>

        <DropdownItem
          key="ur"
          className={`px-4 py-2 rounded-md transition-all ${
            currentLang === "ur"
              ? "bg-primary text-white"
              : "hover:bg-primary hover:text-white"
          }`}
        >
          🇵🇰 اردو
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
};
