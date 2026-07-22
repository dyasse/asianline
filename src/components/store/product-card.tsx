"use client";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/data/seed";
import { useStore } from "./store-provider";
export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const saved = wishlist.includes(product.id);
  return (
    <article
      className="card"
      style={{ overflow: "hidden", position: "relative" }}
    >
      <Link
        href={`/product/${product.slug}`}
        style={{
          display: "block",
          position: "relative",
          aspectRatio: ".92",
          background: "#f4ece9",
        }}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 700px) 50vw, 25vw"
          style={{ objectFit: "cover" }}
        />
      </Link>
      {product.badge && (
        <span
          style={{
            position: "absolute",
            top: 14,
            left: 14,
            background: "white",
            borderRadius: 20,
            padding: "7px 11px",
            fontSize: 11,
            fontWeight: 800,
          }}
        >
          {product.badge}
        </span>
      )}
      <button
        onClick={() => toggleWishlist(product.id)}
        aria-label="Toggle wishlist"
        style={{
          position: "absolute",
          right: 14,
          top: 14,
          width: 38,
          height: 38,
          borderRadius: 20,
          border: 0,
          background: "white",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
        }}
      >
        <Heart size={18} fill={saved ? "#e8a7b5" : "none"} />
      </button>
      <div style={{ padding: 18 }}>
        <small className="eyebrow">{product.brand}</small>
        <Link href={`/product/${product.slug}`}>
          <h3 className="serif" style={{ fontSize: 20, margin: "7px 0" }}>
            {product.name}
          </h3>
        </Link>
        <div
          style={{
            display: "flex",
            gap: 6,
            alignItems: "center",
            fontSize: 12,
          }}
        >
          <Star size={14} fill="#d4af37" color="#d4af37" />
          <b>{product.rating}</b>
          <span className="muted">({product.reviews})</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 15,
          }}
        >
          <div>
            <b>{money(product.price)}</b>
            {product.compareAt && (
              <del className="muted" style={{ fontSize: 12, marginLeft: 8 }}>
                {money(product.compareAt)}
              </del>
            )}
          </div>
          <button
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className="btn btn-primary"
            style={{ padding: 12, minHeight: 42 }}
          >
            <ShoppingBag size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
