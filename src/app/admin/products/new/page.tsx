"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const STORAGE_KEY = "asian-beauty-shop-draft-products";
const slugify = (value: string) => value.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export default function NewProductPage() {
  const router = useRouter();
  const [saved, setSaved] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const item = {
      id: `draft-${Date.now()}`,
      slug: slugify(name),
      name,
      brand: String(form.get("brand") || "").trim(),
      category: String(form.get("category") || "skincare"),
      price: Number(form.get("price") || 0),
      stock: Number(form.get("stock") || 0),
      image: String(form.get("image") || "").trim(),
      description: String(form.get("description") || "").trim(),
      createdAt: new Date().toISOString(),
    };
    const current = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    localStorage.setItem(STORAGE_KEY, JSON.stringify([item, ...current]));
    setSaved(true);
    setTimeout(() => router.push("/admin/products"), 650);
  }

  return (
    <>
      <div className="eyebrow">Catalog · New product</div>
      <h1 className="section-title" style={{ fontSize: 42, margin: "8px 0" }}>Add a product</h1>
      <p className="muted" style={{ maxWidth: 760 }}>Fill the essentials now. During Stage 1 this saves a draft on this browser; once Supabase is connected the same editor will publish products to the live store.</p>
      <form onSubmit={submit} className="admin-panel" style={{ padding: 26, display: "grid", gap: 16, marginTop: 22 }}>
        <div className="form-grid" style={{ display: "grid", gridTemplateColumns: "1.3fr .7fr", gap: 14 }}>
          <label><b>Product name</b><input className="input" required name="name" placeholder="e.g. Heartleaf 77% Soothing Toner" style={{ marginTop: 7 }} /></label>
          <label><b>Brand</b><input className="input" required name="brand" placeholder="e.g. Anua" style={{ marginTop: 7 }} /></label>
        </div>
        <div className="form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          <label><b>Category</b><select className="input" name="category" style={{ marginTop: 7 }}><option value="skincare">Skincare</option><option value="makeup">Makeup</option><option value="haircare">Haircare</option><option value="body-care">Body Care</option><option value="beauty-tools">Beauty Tools</option><option value="fragrance">Fragrance</option></select></label>
          <label><b>Price (MAD)</b><input className="input" required min="0" step="0.01" type="number" name="price" placeholder="249" style={{ marginTop: 7 }} /></label>
          <label><b>Stock</b><input className="input" required min="0" step="1" type="number" name="stock" placeholder="20" style={{ marginTop: 7 }} /></label>
        </div>
        <label><b>Product image URL</b><input className="input" name="image" type="url" placeholder="https://..." style={{ marginTop: 7 }} /></label>
        <label><b>Description</b><textarea className="input" required name="description" placeholder="What the product is, key benefits, skin type and how it fits the routine..." style={{ marginTop: 7, minHeight: 140, paddingTop: 14, resize: "vertical" }} /></label>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <button className="btn admin-primary" type="submit">Save product draft</button>
          <button className="btn btn-outline" type="button" onClick={() => router.back()}>Cancel</button>
          {saved && <span className="status-pill status-ok">Saved ✓</span>}
        </div>
      </form>
    </>
  );
}
