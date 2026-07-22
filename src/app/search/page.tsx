import { ShopCatalog } from "@/components/store/shop-catalog";
import { products } from "@/lib/data/seed";
export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const matched = products.filter((p) =>
    `${p.name} ${p.brand} ${p.category}`
      .toLowerCase()
      .includes(q.toLowerCase()),
  );
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Search</div>
        <h1 className="section-title">Results for “{q}”</h1>
        <ShopCatalog items={matched} />
      </div>
    </section>
  );
}
