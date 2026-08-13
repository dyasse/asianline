"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { money, products } from "@/lib/data/seed";

type DraftProduct = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  stock: number;
  image?: string;
  description?: string;
  createdAt: string;
};

const STORAGE_KEY = "asian-beauty-shop-draft-products";
const LOW_STOCK_THRESHOLD = 12;

export function ProductManager() {
  const [drafts, setDrafts] = useState<DraftProduct[]>([]);

  useEffect(() => {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      if (value) setDrafts(JSON.parse(value));
    } catch {}
  }, []);

  function removeDraft(id: string) {
    const next = drafts.filter((item) => item.id !== id);
    setDrafts(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 18, flexWrap: "wrap" }}>
        <div>
          <div className="eyebrow">Catalog management</div>
          <h1 className="section-title" style={{ fontSize: 42, margin: "8px 0" }}>Products</h1>
          <p className="muted" style={{ marginTop: 0 }}>Prepare your catalog here. Drafts are kept in this browser until the live Supabase catalog is connected.</p>
        </div>
        <Link className="btn admin-primary" href="/admin/products/new">+ Add product</Link>
      </div>

      {drafts.length > 0 && (
        <div className="admin-panel" style={{ padding: 20, margin: "18px 0" }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
            <div><b>Draft catalog</b><small className="muted" style={{ display: "block", marginTop: 4 }}>{drafts.length} product{drafts.length === 1 ? "" : "s"} prepared for publishing</small></div>
            <span className="status-pill" style={{ background: "var(--rose)", color: "var(--plum)" }}>Stage 1</span>
          </div>
          <div className="table-wrap" style={{ marginTop: 14 }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr style={{ textAlign: "left" }}><th>Product</th><th>Brand</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
              <tbody>{drafts.map((p) => <tr key={p.id} style={{ borderTop: "1px solid #f0e2e7" }}><td style={{ padding: "14px 0" }}><b>{p.name}</b><small className="muted" style={{ display: "block" }}>{p.slug}</small></td><td>{p.brand}</td><td>{p.category}</td><td>{money(p.price)}</td><td>{p.stock}</td><td><button className="btn btn-outline" onClick={() => removeDraft(p.id)}>Delete draft</button></td></tr>)}</tbody>
            </table>
          </div>
        </div>
      )}

      <div className="admin-panel" style={{ padding: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", marginBottom: 12 }}>
          <div><b>Current preview catalog</b><small className="muted" style={{ display: "block", marginTop: 4 }}>Demo products currently visible in the storefront preview</small></div>
          <span className="status-pill status-ok">{products.length} products</span>
        </div>
        <div className="table-wrap"><table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ textAlign: "left" }}><th>Product</th><th>Brand</th><th>Price</th><th>Stock</th><th>Status</th><th>Action</th></tr></thead><tbody>{products.map((p) => <tr key={p.id} style={{ borderTop: "1px solid #f0e2e7" }}><td style={{ padding: "16px 0" }}><b>{p.name}</b><small className="muted" style={{ display: "block" }}>ABS-{p.id.padStart(4, "0")}</small></td><td>{p.brand}</td><td>{money(p.price)}</td><td>{p.stock}</td><td><span className={`status-pill ${p.stock <= LOW_STOCK_THRESHOLD ? "status-low" : "status-ok"}`}>{p.stock <= LOW_STOCK_THRESHOLD ? "Low stock" : "Active"}</span></td><td><Link className="btn btn-outline" href={`/product/${p.slug}`}>View</Link></td></tr>)}</tbody></table></div>
      </div>
    </>
  );
}
