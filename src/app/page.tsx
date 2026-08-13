import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Headphones, PackageCheck, RotateCcw, ShieldCheck } from "lucide-react";
import { categories, products } from "@/lib/data/seed";
import { ProductGrid } from "@/components/store/product-grid";

export default function Home() {
  return (
    <>
      <section style={{ background: "linear-gradient(110deg,#fdecef 0%,#fff9f7 48%,#f5d9df 100%)", overflow: "hidden" }}>
        <div className="container hero-grid" style={{ minHeight: 610, display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", gap: 42 }}>
          <div style={{ padding: "66px 0", position: "relative", zIndex: 2 }}>
            <div className="eyebrow">K-Beauty · Asian Beauty · Authentic Care</div>
            <h1 className="serif" style={{ fontSize: "clamp(3.2rem,6.6vw,6rem)", lineHeight: .92, letterSpacing: "-.055em", margin: "18px 0 24px", color: "var(--plum-dark)" }}>
              Glow naturally,<br /><i style={{ color: "#bd5d82", fontWeight: 500 }}>shine beautifully.</i>
            </h1>
            <p className="muted" style={{ fontSize: 17, lineHeight: 1.8, maxWidth: 570 }}>
              Discover authentic Korean and Asian skincare, makeup and beauty essentials selected for simple routines and beautiful everyday results.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href="/shop">Shop best sellers <ArrowRight size={17} /></Link>
              <Link className="btn btn-outline" href="/shop?sort=newest">Discover new arrivals</Link>
            </div>
            <div style={{ display: "flex", gap: 32, marginTop: 42, flexWrap: "wrap" }}>
              <span><b style={{ fontSize: 22, color: "var(--plum)" }}>100%</b><small className="muted" style={{ display: "block" }}>Authenticity focus</small></span>
              <span><b style={{ fontSize: 22, color: "var(--plum)" }}>K-Beauty</b><small className="muted" style={{ display: "block" }}>Curated selection</small></span>
              <span><b style={{ fontSize: 22, color: "var(--plum)" }}>Morocco</b><small className="muted" style={{ display: "block" }}>Local delivery ready</small></span>
            </div>
          </div>
          <div className="hero-media" style={{ height: "100%", minHeight: 540, position: "relative", margin: "30px 0" }}>
            <Image priority src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1400&q=90" alt="Korean and Asian skincare selection" fill sizes="50vw" style={{ objectFit: "cover", borderRadius: 36 }} />
            <div className="card" style={{ position: "absolute", left: -34, bottom: 38, padding: "17px 22px", background: "rgba(255,255,255,.94)" }}>
              <span className="eyebrow">Asian Beauty Shop</span>
              <div className="serif" style={{ fontSize: 23, color: "var(--plum-dark)" }}>Your beauty ritual starts here</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 20, marginBottom: 30, flexWrap: "wrap" }}>
            <div><div className="eyebrow">Find your ritual</div><h2 className="section-title" style={{ margin: "8px 0 0" }}>Shop by category</h2></div>
            <Link href="/shop" className="btn btn-outline">View all</Link>
          </div>
          <div className="category-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {categories.slice(0,8).map((category) => <Link href={`/category/${category.slug}`} key={category.slug} className="card" style={{ overflow: "hidden", position: "relative", aspectRatio: ".92" }}><Image src={category.image} alt={category.name} fill sizes="25vw" style={{ objectFit: "cover" }} /><div style={{ position: "absolute", inset: "auto 0 0", padding: 20, background: "linear-gradient(transparent,rgba(49,17,44,.82))", color: "white" }}><h3 className="serif" style={{ fontSize: 23, margin: 0 }}>{category.name}</h3><small>Shop now →</small></div></Link>)}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 34 }}><div className="eyebrow">Featured beauty</div><h2 className="section-title" style={{ margin: "8px 0" }}>Products worth discovering</h2><p className="muted">Start with the preview catalog now, then replace it with your real Korean beauty inventory from the dashboard.</p></div>
          <ProductGrid items={products.slice(0, 4)} />
          <div style={{ textAlign: "center", marginTop: 32 }}><Link href="/shop" className="btn btn-primary">Explore all products</Link></div>
        </div>
      </section>

      <section style={{ background: "var(--plum-dark)", color: "white", padding: "34px 0" }}>
        <div className="container trust-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {[[ShieldCheck,"Authentic products","Beauty you can trust"],[PackageCheck,"Fast delivery","Careful dispatch across Morocco"],[RotateCcw,"Easy returns","Clear customer-friendly policy"],[Headphones,"Human support","Help before and after your order"]].map(([Icon,title,text]) => { const C=Icon as typeof ShieldCheck; return <div key={title as string} style={{display:"flex",gap:13}}><C color="#efb4c2"/><div><b>{title as string}</b><small style={{display:"block",color:"#e7cfd9",marginTop:4}}>{text as string}</small></div></div>; })}
        </div>
      </section>

      <section className="section">
        <div className="container card" style={{ padding: "54px 28px", textAlign: "center", background: "linear-gradient(105deg,#f9dfe6,#fff)" }}>
          <div className="eyebrow">Stay in the glow</div><h2 className="section-title" style={{ margin: "10px 0" }}>Join the Asian Beauty Shop circle</h2><p className="muted">New arrivals, beauty tips and private offers.</p>
          <form action="/api/newsletter" method="post" style={{ display: "flex", gap: 8, maxWidth: 520, margin: "22px auto 0" }}><input className="input" type="email" name="email" required placeholder="Your email address"/><button className="btn btn-primary">Subscribe</button></form>
        </div>
      </section>
    </>
  );
}
