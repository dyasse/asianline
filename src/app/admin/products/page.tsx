import { ProductManager } from "@/components/admin/product-manager";
import { products } from "@/lib/data/seed";

export default function AdminProducts() {
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <div className="eyebrow">Catalog</div>
          <h1 className="section-title admin-title">Products</h1>
          <p className="muted">Add, edit, search and organize the products that will power Asian Beauty Shop.</p>
        </div>
        <div className="admin-heading-chip"><b>{products.length}</b><span>starter products</span></div>
      </div>
      <ProductManager initialProducts={products} />
    </>
  );
}
