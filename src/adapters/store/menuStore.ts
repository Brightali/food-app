import { create } from "zustand";

interface MenuCategory {
  selectedMenuCategory: string;
  setMenuCategory: (category: string) => void;
  foodSearchQuery: string;
  setFoodSearchQuery: (food: string) => void;
}

export const useMenuStore = create<MenuCategory>((set) => ({
  selectedMenuCategory: "all",
  setMenuCategory: (category) => set({ selectedMenuCategory: category }),
  foodSearchQuery: "",
  setFoodSearchQuery: (food) => set({ foodSearchQuery: food }),
}));
