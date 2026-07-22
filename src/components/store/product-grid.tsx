import type { Product } from "@/lib/types";
import { ProductCard } from "./product-card";
export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit,minmax(min(230px,100%),1fr))",
        gap: 22,
      }}
    >
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
