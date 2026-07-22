import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Headphones,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { categories, products } from "@/lib/data/seed";
import { ProductGrid } from "@/components/store/product-grid";

export default function Home() {
  return (
    <>
      <section
        style={{
          background:
            "linear-gradient(110deg,#f6dde2 0%,#f9eae7 52%,#e6c6b4 100%)",
          overflow: "hidden",
        }}
      >
        <div
          className="container hero-grid"
          style={{
            minHeight: 650,
            display: "grid",
            gridTemplateColumns: "1.03fr .97fr",
            alignItems: "center",
            gap: 40,
          }}
        >
          <div style={{ padding: "70px 0", position: "relative", zIndex: 2 }}>
            <div className="eyebrow">The new beauty edit</div>
            <h1
              className="serif"
              style={{
                fontSize: "clamp(3.5rem,7vw,6.6rem)",
                lineHeight: 0.88,
                letterSpacing: "-.06em",
                margin: "20px 0 26px",
              }}
            >
              Your beauty,
              <br />
              <i style={{ color: "#a86e7b", fontWeight: 500 }}>
                beautifully yours.
              </i>
            </h1>
            <p
              className="muted"
              style={{ fontSize: 18, lineHeight: 1.8, maxWidth: 590 }}
            >
              Discover authentic skincare, makeup and fragrance chosen for
              quality, pleasure and the rituals that make every day feel
              special.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 34,
                flexWrap: "wrap",
              }}
            >
              <Link className="btn btn-primary" href="/shop">
                Shop the collection <ArrowRight size={17} />
              </Link>
              <Link className="btn btn-outline" href="/shop?sort=best-selling">
                Explore best sellers
              </Link>
            </div>
            <div style={{ display: "flex", gap: 36, marginTop: 48 }}>
              <span>
                <b style={{ fontSize: 24 }}>250+</b>
                <small className="muted" style={{ display: "block" }}>
                  Curated products
                </small>
              </span>
              <span>
                <b style={{ fontSize: 24 }}>30+</b>
                <small className="muted" style={{ display: "block" }}>
                  Beauty brands
                </small>
              </span>
              <span>
                <b style={{ fontSize: 24 }}>4.9/5</b>
                <small className="muted" style={{ display: "block" }}>
                  Customer love
                </small>
              </span>
            </div>
          </div>
          <div className="hero-media" style={{ height: "100%", minHeight: 570, position: "relative" }}>
            <Image
              priority
              src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1400&q=90"
              alt="Asianline premium skincare selection"
              fill
              sizes="50vw"
              style={{ objectFit: "cover", borderRadius: "180px 0 0 180px" }}
            />
            <div
              className="card"
              style={{
                position: "absolute",
                left: -45,
                bottom: 70,
                padding: "18px 24px",
              }}
            >
              <span className="eyebrow">This week</span>
              <div className="serif" style={{ fontSize: 26 }}>
                Up to 25% off selected rituals
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="category-grid"
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: 20,
              marginBottom: 34,
            }}
          >
            <div>
              <div className="eyebrow">Find your ritual</div>
              <h2 className="section-title" style={{ margin: "10px 0 0" }}>
                Shop by category
              </h2>
            </div>
            <Link href="/shop" className="btn btn-outline">
              View all
            </Link>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 18,
            }}
          >
            {categories.map((category) => (
              <Link
                href={`/category/${category.slug}`}
                key={category.slug}
                className="card"
                style={{
                  overflow: "hidden",
                  position: "relative",
                  aspectRatio: ".9",
                }}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="25vw"
                  style={{ objectFit: "cover" }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: "auto 0 0",
                    padding: 22,
                    background:
                      "linear-gradient(transparent,rgba(25,16,18,.8))",
                    color: "white",
                  }}
                >
                  <h3 className="serif" style={{ fontSize: 25, margin: 0 }}>
                    {category.name}
                  </h3>
                  <small>{category.count} products</small>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: "white" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 38 }}>
            <div className="eyebrow">Loved by our community</div>
            <h2 className="section-title" style={{ margin: "10px 0" }}>
              Beauty worth coming back to
            </h2>
            <p className="muted">
              Our best-selling formulas and latest discoveries.
            </p>
          </div>
          <ProductGrid items={products.slice(0, 4)} />
          <div style={{ textAlign: "center", marginTop: 34 }}>
            <Link href="/shop" className="btn btn-primary">
              Discover all products
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div
          className="container split-grid"
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 26 }}
        >
          <div className="card" style={{ padding: 50, background: "#f6dde2" }}>
            <div className="eyebrow">Asianline Journal</div>
            <h2
              className="section-title"
              style={{ fontSize: "clamp(2rem,4vw,4rem)", margin: "15px 0" }}
            >
              Beauty knowledge, made simple.
            </h2>
            <p className="muted" style={{ lineHeight: 1.8 }}>
              Ingredient guides, routine building and honest product education
              for more confident choices.
            </p>
            <Link className="btn btn-primary" href="/about">
              Read the beauty guide
            </Link>
          </div>
          <div
            style={{
              position: "relative",
              minHeight: 410,
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            <Image
              src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=85"
              alt="Premium skincare editorial"
              fill
              sizes="50vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      <section
        style={{
          background: "var(--charcoal)",
          color: "white",
          padding: "36px 0",
        }}
      >
        <div
          className="container trust-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: 24,
          }}
        >
          {[
            [
              ShieldCheck,
              "Authentic products",
              "Selected from trusted sources",
            ],
            [PackageCheck, "Fast delivery", "Careful dispatch across Morocco"],
            [RotateCcw, "Easy returns", "Clear and simple return policy"],
            [Headphones, "Human support", "Thoughtful help when you need it"],
          ].map(([Icon, title, text]) => {
            const C = Icon as typeof ShieldCheck;
            return (
              <div key={title as string} style={{ display: "flex", gap: 14 }}>
                <C color="#e8a7b5" />
                <div>
                  <b>{title as string}</b>
                  <small
                    style={{ display: "block", color: "#cabdc0", marginTop: 4 }}
                  >
                    {text as string}
                  </small>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="section">
        <div
          className="container card"
          style={{
            padding: "60px 30px",
            textAlign: "center",
            background: "linear-gradient(100deg,#f6dde2,#fff)",
          }}
        >
          <div className="eyebrow">A little beauty in your inbox</div>
          <h2 className="section-title" style={{ margin: "12px 0" }}>
            Join the Asianline circle
          </h2>
          <p className="muted">
            New arrivals, thoughtful advice and private offers.
          </p>
          <form
            action="/api/newsletter"
            method="post"
            style={{
              display: "flex",
              gap: 8,
              maxWidth: 520,
              margin: "24px auto 0",
            }}
          >
            <input
              className="input"
              type="email"
              name="email"
              required
              placeholder="Your email address"
            />
            <button className="btn btn-primary">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
