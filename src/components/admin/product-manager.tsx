"use client";

import { useMemo, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import type { Product } from "@/lib/types";
import { money } from "@/lib/data/seed";

type ProductDraft = Omit<Product, "id" | "rating" | "reviews"> & { id?: string };

const emptyDraft: ProductDraft = {
  slug: "",
  name: "",
  brand: "",
  category: "skincare",
  description: "",
  price: 0,
  stock: 0,
  image: "",
  featured: false,
};

export function ProductManager({ initialProducts }: { initialProducts: Product[] }) {
  const [items, setItems] = useState(initialProducts);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState<ProductDraft | null>(null);

  const filtered = useMemo(
    () =>
      items.filter((p) =>
        `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [items, query],
  );

  function edit(product: Product) {
    setDraft({ ...product });
  }

  function remove(id: string) {
    if (!window.confirm("Delete this product from the current catalog preview?")) return;
    setItems((current) => current.filter((p) => p.id !== id));
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    const id = draft.id ?? crypto.randomUUID();
    const normalized: Product = {
      ...draft,
      id,
      slug:
        draft.slug ||
        draft.name
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, ""),
      rating: draft.id ? items.find((p) => p.id === draft.id)?.rating ?? 0 : 0,
      reviews: draft.id ? items.find((p) => p.id === draft.id)?.reviews ?? 0 : 0,
    };
    setItems((current) =>
      draft.id ? current.map((p) => (p.id === draft.id ? normalized : p)) : [normalized, ...current],
    );
    setDraft(null);
  }

  return (
    <>
      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, categories…"
            aria-label="Search products"
          />
        </div>
        <button className="btn btn-primary" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={17} /> Add product
        </button>
      </div>

      <div className="card admin-table-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Brand</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="admin-product-cell">
                    <div className="admin-product-thumb" style={{ backgroundImage: `url(${p.image})` }} />
                    <div><b>{p.name}</b><small>{p.slug}</small></div>
                  </div>
                </td>
                <td>{p.brand}</td>
                <td style={{ textTransform: "capitalize" }}>{p.category.replaceAll("-", " ")}</td>
                <td><b>{money(p.price)}</b></td>
                <td>{p.stock}</td>
                <td><span className={`stock-pill ${p.stock <= 10 ? "stock-low" : "stock-ok"}`}>{p.stock <= 10 ? "Low stock" : "In stock"}</span></td>
                <td>
                  <div className="admin-actions">
                    <button aria-label={`Edit ${p.name}`} onClick={() => edit(p)}><Pencil size={16} /></button>
                    <button aria-label={`Delete ${p.name}`} onClick={() => remove(p.id)}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <div className="admin-empty">No products match this search.</div>}
      </div>

      {draft && (
        <div className="admin-modal-backdrop" role="presentation" onMouseDown={() => setDraft(null)}>
          <form className="admin-product-modal card" onSubmit={save} onMouseDown={(e) => e.stopPropagation()}>
            <div className="admin-modal-title">
              <div><div className="eyebrow">Catalog editor</div><h2 className="serif">{draft.id ? "Edit product" : "Add a product"}</h2></div>
              <button type="button" aria-label="Close" className="admin-close" onClick={() => setDraft(null)}><X /></button>
            </div>
            <div className="form-grid admin-form-grid">
              <label>Product name<input className="input" required value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></label>
              <label>Brand<input className="input" required value={draft.brand} onChange={(e) => setDraft({ ...draft, brand: e.target.value })} /></label>
              <label>Category<select className="input" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })}><option value="skincare">Skincare</option><option value="makeup">Makeup</option><option value="haircare">Haircare</option><option value="body-care">Body care</option><option value="beauty-tools">Beauty tools</option><option value="fragrance">Fragrance</option></select></label>
              <label>Slug<input className="input" placeholder="auto-generated if empty" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} /></label>
              <label>Price (MAD)<input className="input" required min="0" type="number" value={draft.price} onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })} /></label>
              <label>Stock<input className="input" required min="0" type="number" value={draft.stock} onChange={(e) => setDraft({ ...draft, stock: Number(e.target.value) })} /></label>
              <label className="admin-full">Image URL<input className="input" required type="url" value={draft.image} onChange={(e) => setDraft({ ...draft, image: e.target.value })} /></label>
              <label className="admin-full">Description<textarea className="input admin-textarea" required value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></label>
            </div>
            <p className="admin-note">Stage 1 editor: changes are visible immediately in this dashboard session. Permanent publishing will be connected to the Supabase catalog in the next stage.</p>
            <div className="admin-modal-actions"><button type="button" className="btn btn-outline" onClick={() => setDraft(null)}>Cancel</button><button className="btn btn-primary">Save product</button></div>
          </form>
        </div>
      )}
    </>
  );
}
