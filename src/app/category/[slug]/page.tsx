import { notFound } from "next/navigation";
import Image from "next/image";
import { categories, products } from "@/lib/data/seed";
import { ShopCatalog } from "@/components/store/shop-catalog";
export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}
export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  return (
    <>
      <section
        style={{
          position: "relative",
          height: 350,
          display: "grid",
          placeItems: "center",
          overflow: "hidden",
        }}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          style={{ objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(30,20,22,.48)",
          }}
        />
        <div
          style={{ position: "relative", textAlign: "center", color: "white" }}
        >
          <div className="eyebrow" style={{ color: "#f6dde2" }}>
            Asianline collection
          </div>
          <h1
            className="section-title"
            style={{ fontSize: "clamp(3rem,7vw,6rem)", margin: 10 }}
          >
            {category.name}
          </h1>
          <p>{category.count} curated beauty essentials</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <ShopCatalog items={products} initialCategory={slug} />
        </div>
      </section>
    </>
  );
}
