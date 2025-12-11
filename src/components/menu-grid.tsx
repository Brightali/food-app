import { useMenuStore } from "@/adapters/store/menuStore";
import { MenuCard } from "./menu-card";
import { foodMenu } from "@/mockApi/foodItems";
import { useCart } from "@/adapters/store/cartStore";

export function MenuGrid() {
  const { selectedMenuCategory, foodSearchQuery } = useMenuStore();

  let filteredItems =
    selectedMenuCategory === "all"
      ? foodMenu
      : foodMenu.filter((item) => item.category === selectedMenuCategory);

  if (foodSearchQuery) {
    // Create a new "Search Results" category with all matching items
    filteredItems = [
      {
        category: "Search Results",
        items: filteredItems
          .flatMap((category) => category.items) // Get all items from all categories
          .filter((item) =>
            item.name.toLowerCase().includes(foodSearchQuery.toLowerCase())
          ),
      },
    ];
  }

  {
    console.log(filteredItems);
  }

  return (
    <div>
      <h2 className="text-lg font-semibold text-foreground mb-6">
        {filteredItems.length === 0 ? "No dishes found" : "Our Menu"}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* {filteredItems.map((item, i) => (
        <MenuCard key={i} item={foodMenu} />

      ))} */}
      </div>
    </div>
  );
}
