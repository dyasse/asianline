"use client";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductGrid } from "./product-grid";
export function ShopCatalog({
  items,
  initialCategory,
}: {
  items: Product[];
  initialCategory?: string;
}) {
  const [category, setCategory] = useState(initialCategory ?? "all");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () =>
      items
        .filter(
          (p) =>
            (category === "all" || p.category === category) &&
            `${p.name} ${p.brand}`.toLowerCase().includes(query.toLowerCase()),
        )
        .sort((a, b) =>
          sort === "price-low"
            ? a.price - b.price
            : sort === "price-high"
              ? b.price - a.price
              : sort === "rating"
                ? b.rating - a.rating
                : 0,
        ),
    [items, category, sort, query],
  );
  return (
    <div>
      <div
        className="card catalog-tools"
        style={{
          padding: 18,
          display: "grid",
          gridTemplateColumns: "1fr 190px 190px",
          gap: 10,
          marginBottom: 24,
        }}
      >
        <label style={{ position: "relative" }}>
          <span className="sr-only">Search catalog</span>
          <input
            className="input"
            placeholder="Search the collection"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          className="input"
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All categories</option>
          {[...new Set(items.map((p) => p.category))].map((c) => (
            <option key={c} value={c}>
              {c.replace("-", " ")}
            </option>
          ))}
        </select>
        <select
          className="input"
          aria-label="Sort products"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price: low to high</option>
          <option value="price-high">Price: high to low</option>
          <option value="rating">Highest rated</option>
        </select>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <span className="muted">
          <SlidersHorizontal
            size={16}
            style={{ display: "inline", marginRight: 8 }}
          />
          {visible.length} products
        </span>
        <button
          className="btn btn-outline"
          onClick={() => {
            setCategory("all");
            setQuery("");
          }}
        >
          Clear filters
        </button>
      </div>
      {visible.length ? (
        <ProductGrid items={visible} />
      ) : (
        <div className="card" style={{ padding: 60, textAlign: "center" }}>
          <h2 className="serif">No beauty matches yet</h2>
          <p className="muted">Try a broader search or clear your filters.</p>
        </div>
      )}
    </div>
  );
}
