export type OptionType = {
  value: string;
  label: string; // Keep English label as fallback
  related?: string[];
};

export const categories: OptionType[] = [
  {
    value: "CATTLE",
    label: "Cattle Farming",
    related: ["dairy", "fodder-feed", "animal-health", "breeding"]
  },
  {
    value: "poultry",
    label: "Poultry",
    related: ["animal-health", "fodder-feed", "breeding", "equipment"]
  },
  {
    value: "goat-sheep",
    label: "Goat & Sheep",
    related: ["dairy", "animal-health", "breeding", "fodder-feed"]
  },
  {
    value: "dairy",
    label: "Dairy",
    related: ["CATTLE", "goat-sheep", "animal-health", "equipment"]
  },
  {
    value: "animal-health",
    label: "Animal Health",
    related: ["CATTLE", "poultry", "goat-sheep", "dairy"]
  },
  {
    value: "fodder-feed",
    label: "Fodder & Feed",
    related: ["CATTLE", "poultry", "goat-sheep", "dairy"]
  },
  {
    value: "breeding",
    label: "Breeding",
    related: ["CATTLE", "poultry", "goat-sheep", "animal-health"]
  },
  {
    value: "equipment",
    label: "Equipment",
    related: ["poultry", "dairy", "fodder-feed"]
  },
];