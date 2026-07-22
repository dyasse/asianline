import Link from "next/link";
import { money, products } from "@/lib/data/seed";
export default function AdminProducts() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div className="eyebrow">Catalog</div>
          <h1 className="section-title" style={{ fontSize: 44 }}>
            Products
          </h1>
        </div>
        <button className="btn btn-primary">Add product</button>
      </div>
      <div className="card" style={{ padding: 20, overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left" }}>
              <th>Product</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} style={{ borderTop: "1px solid #eee" }}>
                <td style={{ padding: "16px 0" }}>
                  <b>{p.name}</b>
                  <small className="muted" style={{ display: "block" }}>
                    AS-{p.id.padStart(4, "0")}
                  </small>
                </td>
                <td>{p.brand}</td>
                <td>{money(p.price)}</td>
                <td>{p.stock}</td>
                <td>
                  <span
                    style={{
                      background: "#e6f4e7",
                      padding: "6px 9px",
                      borderRadius: 20,
                      fontSize: 11,
                    }}
                  >
                    Active
                  </span>
                </td>
                <td>
                  <Link className="btn btn-outline" href={`/product/${p.slug}`}>
                    View
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
