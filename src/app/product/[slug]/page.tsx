import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ShieldCheck, Star, Truck } from "lucide-react";
import { money, products } from "@/lib/data/seed";
import { ProductActions } from "@/components/store/product-actions";
import { ProductGrid } from "@/components/store/product-grid";
export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return { title: p?.name ?? "Product", description: p?.description };
}
export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();
  return (
    <>
      <section className="section">
        <div
          className="container split-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr .95fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          <div
            style={{
              position: "relative",
              aspectRatio: 1,
              borderRadius: 28,
              overflow: "hidden",
              background: "#f5ece9",
            }}
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
          <div>
            <div className="eyebrow">
              {product.brand} · {product.category}
            </div>
            <h1 className="section-title" style={{ margin: "14px 0" }}>
              {product.name}
            </h1>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Star size={18} fill="#d4af37" color="#d4af37" />
              <b>{product.rating}</b>
              <span className="muted">{product.reviews} verified reviews</span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, margin: "24px 0" }}>
              {money(product.price)}{" "}
              {product.compareAt && (
                <del className="muted" style={{ fontSize: 17 }}>
                  {money(product.compareAt)}
                </del>
              )}
            </div>
            <p className="muted" style={{ lineHeight: 1.9, fontSize: 16 }}>
              {product.description}
            </p>
            <div className="card" style={{ padding: 18, margin: "24px 0" }}>
              <label style={{ fontWeight: 750 }}>Size</label>
              <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                {["30 ml", "50 ml"].map((size, i) => (
                  <button
                    key={size}
                    className={`btn ${i === 0 ? "btn-primary" : "btn-outline"}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            <ProductActions product={product} />
            <div
              style={{ display: "grid", gap: 12, marginTop: 28, fontSize: 13 }}
            >
              <span>
                <Check
                  size={17}
                  style={{ display: "inline", marginRight: 10 }}
                />
                In stock — {product.stock} available
              </span>
              <span>
                <ShieldCheck
                  size={17}
                  style={{ display: "inline", marginRight: 10 }}
                />
                Authenticity guaranteed
              </span>
              <span>
                <Truck
                  size={17}
                  style={{ display: "inline", marginRight: 10 }}
                />
                Estimated delivery in 2–5 business days
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "white" }}>
        <div
          className="container split-grid"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 50 }}
        >
          <div>
            <div className="eyebrow">Product ritual</div>
            <h2 className="section-title" style={{ fontSize: 38 }}>
              Why you’ll love it
            </h2>
            <p className="muted" style={{ lineHeight: 2 }}>
              A sensorial formula created for easy everyday use. Its considered
              texture layers comfortably into a complete routine and leaves a
              refined finish.
            </p>
            <h3 className="serif" style={{ fontSize: 25 }}>
              How to use
            </h3>
            <p className="muted" style={{ lineHeight: 2 }}>
              Apply a small amount to clean skin. Follow with your preferred
              moisturiser. Always review the product label and discontinue use
              if irritation occurs.
            </p>
          </div>
          <div className="card" style={{ padding: 32 }}>
            <h3 className="serif" style={{ fontSize: 27, marginTop: 0 }}>
              Customer reviews
            </h3>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <b style={{ fontSize: 54 }}>{product.rating}</b>
              <div>
                <div style={{ color: "#d4af37", letterSpacing: 4 }}>★★★★★</div>
                <small className="muted">
                  Based on {product.reviews} reviews
                </small>
              </div>
            </div>
            <button className="btn btn-outline" style={{ marginTop: 22 }}>
              Write a review
            </button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: 38 }}>
            You may also love
          </h2>
          <ProductGrid
            items={products.filter((p) => p.id !== product.id).slice(0, 4)}
          />
        </div>
      </section>
    </>
  );
}
