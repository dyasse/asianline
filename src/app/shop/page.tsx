import type { Metadata } from "next";
import { ShopCatalog } from "@/components/store/shop-catalog";
import { products } from "@/lib/data/seed";
export const metadata: Metadata = {
  title: "Shop cosmetics",
  description: "Explore Asianline skincare, makeup, haircare and fragrance.",
};
export default function ShopPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Curated beauty</div>
        <h1 className="section-title" style={{ margin: "10px 0" }}>
          The Asianline shop
        </h1>
        <p className="muted" style={{ marginBottom: 34 }}>
          Authentic essentials and thoughtful discoveries, selected for quality
          and pleasure.
        </p>
        <ShopCatalog items={products} />
      </div>
    </section>
  );
}
