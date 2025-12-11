import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItems } from "../types/cartItems";
import { FoodItem } from "../types/foodItem";

interface CartStore {
  cart: CartItems;

  addToCart: (item: FoodItem) => void;
  reduceItemInCart: (id: CartItems[number]["id"]) => void;
  increaseItemInCart: (id: CartItems[number]["id"]) => void;
  removeFromCart: (id: CartItems[number]["id"]) => void;
  clearCart: () => void;

  currency: string;
  deliveryFee: number;
  tax: number;

  isCartOpen: boolean;

  setIsCartOpen: () => void;
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (item) =>
        set((state) => {
          const exists = state.cart.find((i) => i.id === item.id);

          if (exists) {
            return {
              cart: state.cart.map((i) =>
                i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }

          return {
            cart: [...state.cart, { ...item, quantity: 1 }],
          };
        }),

      reduceItemInCart: (id) =>
        set((state) => {
          const item = state.cart.find((i) => i.id === id);
          if (!item) return { cart: state.cart };

          if (item.quantity === 1) {
            return {
              cart: state.cart.filter((i) => i.id !== id),
            };
          }

          return {
            cart: state.cart.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity - 1 } : i
            ),
          };
        }),

      increaseItemInCart: (id) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        })),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter((i) => i.id !== id),
        })),

      clearCart: () => set({ cart: [] }),

      currency: "₦",
      deliveryFee: 1000,
      tax: 7.5,

      // NOT persisted
      isCartOpen: false,

      setIsCartOpen: () =>
        set((state) => ({
          isCartOpen: !state.isCartOpen,
        })),
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({
        cart: state.cart,
        currency: state.currency,
      }),
    }
  )
);

export const useCartSubTotal = () =>
  useCart((state) =>
    state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  );

export const useTax = () =>
  useCart((state) => {
    const subtotal = state.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    return (state.tax / 100) * subtotal;
  });

export const total = () => useCartSubTotal() + useTax();

export const useCartTotal = () =>
  useCart((state) => {
    const subtotal = state.cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const tax = (state.tax / 100) * subtotal;

    return subtotal + tax + state.deliveryFee;
  });
