"use client";
import { Heart, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStore } from "./store-provider";
export function ProductActions({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  return (
    <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
      <button
        disabled={!product.stock}
        onClick={() => addToCart(product)}
        className="btn btn-primary"
        style={{ flex: 1 }}
      >
        <ShoppingBag size={18} />
        Add to cart
      </button>
      <button
        onClick={() => toggleWishlist(product.id)}
        className="btn btn-outline"
      >
        <Heart
          size={18}
          fill={wishlist.includes(product.id) ? "#e8a7b5" : "none"}
        />
        Save
      </button>
    </div>
  );
}
