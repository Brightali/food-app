"use client";

import { useCart } from "@/adapters/store/cartStore";
import { Plus } from "lucide-react";
import { FoodCategory } from "@/adapters/types/foodItem";

export function MenuCard(item: FoodCategory) {
  const { addToCart } = useCart();
  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all hover:border-accent">
      <div className="relative h-48 bg-secondary overflow-hidden">
        <img
          src={item.items.image || "/placeholder.svg"}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-foreground mb-1 truncate">
          {item.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">
            ${item.price.toFixed(2)}
          </span>
          <button
            onClick={() => addToCart(item)}
            className="bg-accent hover:bg-accent/90 text-accent-foreground p-2 rounded-lg transition-colors"
            aria-label="Add to cart"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
