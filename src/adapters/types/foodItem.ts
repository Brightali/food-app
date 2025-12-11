import { StaticImageData } from "next/image";

export type FoodItem = {
  id: number;
  name: string;
  price: number;
  image: string | StaticImageData;
  isAvailable: boolean;
  description?: string;
};

export type FoodCategory = {
  category: string;
  image?: string;
  items: FoodItem[];
};

// export type RecentlyOrderedItems = {
//   id: number;
//   name: string;
//   price: number;
//   image: string | StaticImageData;
//   category: string;
// };
