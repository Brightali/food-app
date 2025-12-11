import { FoodItem } from "./foodItem";

export interface CartItem extends FoodItem {
  quantity: number;
}

export type CartItems = CartItem[];
