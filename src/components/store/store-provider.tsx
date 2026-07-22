"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/lib/types";

type CartItem = Product & { quantity: number };
type StoreContextValue = {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  addToCart: (p: Product) => void;
  toggleWishlist: (id: string) => void;
  removeFromCart: (id: string) => void;
  setQuantity: (id: string, q: number) => void;
};
const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        setCart(JSON.parse(localStorage.getItem("asianline-cart") ?? "[]"));
        setWishlist(
          JSON.parse(localStorage.getItem("asianline-wishlist") ?? "[]"),
        );
      } catch {}
      setHydrated(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem("asianline-cart", JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated)
      localStorage.setItem("asianline-wishlist", JSON.stringify(wishlist));
  }, [wishlist, hydrated]);
  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlist,
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      addToCart: (product) =>
        setCart((current) => {
          const found = current.find((item) => item.id === product.id);
          return found
            ? current.map((item) =>
                item.id === product.id
                  ? {
                      ...item,
                      quantity: Math.min(item.quantity + 1, item.stock),
                    }
                  : item,
              )
            : [...current, { ...product, quantity: 1 }];
        }),
      toggleWishlist: (id) =>
        setWishlist((current) =>
          current.includes(id)
            ? current.filter((x) => x !== id)
            : [...current, id],
        ),
      removeFromCart: (id) =>
        setCart((current) => current.filter((item) => item.id !== id)),
      setQuantity: (id, quantity) =>
        setCart((current) =>
          current.map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: Math.max(1, Math.min(quantity, item.stock)),
                }
              : item,
          ),
        ),
    }),
    [cart, wishlist],
  );
  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
