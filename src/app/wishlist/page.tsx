"use client";
import Link from "next/link";
import { ProductGrid } from "@/components/store/product-grid";
import { useStore } from "@/components/store/store-provider";
import { products } from "@/lib/data/seed";
export default function WishlistPage() {
  const { wishlist } = useStore();
  const saved = products.filter((p) => wishlist.includes(p.id));
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Saved for later</div>
        <h1 className="section-title">Your wishlist</h1>
        {saved.length ? (
          <ProductGrid items={saved} />
        ) : (
          <div className="card" style={{ padding: 70, textAlign: "center" }}>
            <h2 className="serif">No favourites yet</h2>
            <p className="muted">
              Tap the heart on anything you would love to revisit.
            </p>
            <Link className="btn btn-primary" href="/shop">
              Start discovering
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
