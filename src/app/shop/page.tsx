import type { Metadata } from "next";
import { ShopCatalog } from "@/components/store/shop-catalog";
import { products } from "@/lib/data/seed";

export const metadata: Metadata = {
  title: "Shop Korean & Asian beauty",
  description: "Explore Asian Beauty Shop skincare, makeup, haircare, body care and beauty essentials.",
};

export default function ShopPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Curated K-Beauty & Asian Beauty</div>
        <h1 className="section-title" style={{ margin: "10px 0" }}>Asian Beauty Shop</h1>
        <p className="muted" style={{ marginBottom: 34 }}>Authentic essentials and thoughtful discoveries selected for quality, simple routines and everyday beauty.</p>
        <ShopCatalog items={products} />
      </div>
    </section>
  );
}
