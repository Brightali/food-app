"use client";

import { useMenuStore } from "@/adapters/store/menuStore";
import { foodMenu } from "@/mockApi/foodItems";

const categories = foodMenu.map((item) => item.category);

export function MenuCategories() {
  const { selectedMenuCategory, setMenuCategory } = useMenuStore();

  return (
    <div className="mb-8">
      <h2 className="text-lg font-semibold text-foreground mb-4">
        Browse by Category
      </h2>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => {
            setMenuCategory("all");
          }}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            selectedMenuCategory === "all"
              ? "bg-primary text-primary-foreground shadow-lg"
              : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
          }`}
        >
          All
        </button>
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => {
              setMenuCategory(category);
            }}
            className={`px-6 py-2 rounded-lg font-medium transition-all ${
              selectedMenuCategory === category
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            <span className="capitalize">{category}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
