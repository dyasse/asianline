import { DollarSign, Package, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { products, money } from "@/lib/data/seed";

const orders = [
  { id: "ABS-1048", customer: "Sara El Amrani", total: 879, status: "Processing" },
  { id: "ABS-1047", customer: "Nadia Benali", total: 549, status: "Shipped" },
  { id: "ABS-1046", customer: "Lina Idrissi", total: 1198, status: "Confirmed" },
];

export default function AdminDashboard() {
  return (
    <>
      <div className="eyebrow">Store overview</div>
      <h1 className="section-title" style={{ fontSize: 42, margin: "8px 0 24px" }}>Welcome back, Asian Beauty Shop</h1>
      <div className="admin-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14 }}>
        {[
          [DollarSign, "Revenue", "42,890 MAD", "+12.4%"],
          [ShoppingCart, "Orders", "184", "+8.2%"],
          [Users, "Customers", "1,248", "+18.7%"],
          [Package, "Products", String(products.length), "Catalog ready"],
        ].map(([Icon, label, value, trend]) => {
          const C = Icon as typeof DollarSign;
          return (
            <article className="admin-panel" key={label as string} style={{ padding: 20 }}>
              <div style={{ width: 42, height: 42, display: "grid", placeItems: "center", borderRadius: 14, background: "var(--rose)", color: "var(--plum)" }}><C size={20} /></div>
              <small className="muted" style={{ display: "block", margin: "12px 0 4px" }}>{label as string}</small>
              <b style={{ fontSize: 23 }}>{value as string}</b>
              <small style={{ display: "block", color: "#628264", marginTop: 8 }}><TrendingUp size={13} style={{ display: "inline" }} /> {trend as string}</small>
            </article>
          );
        })}
      </div>
      <div className="split-grid" style={{ display: "grid", gridTemplateColumns: "1.15fr .85fr", gap: 18, marginTop: 18 }}>
        <div className="admin-panel" style={{ padding: 24 }}>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 0 }}>Recent orders</h2>
          <div className="table-wrap"><table style={{ width: "100%", borderCollapse: "collapse" }}><thead><tr style={{ textAlign: "left" }}><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead><tbody>{orders.map((o) => <tr key={o.id} style={{ borderTop: "1px solid #f0e2e7" }}><td style={{ padding: "14px 0" }}><b>{o.id}</b></td><td>{o.customer}</td><td>{money(o.total)}</td><td><span className="status-pill" style={{ background: "var(--rose)", color: "var(--plum-dark)" }}>{o.status}</span></td></tr>)}</tbody></table></div>
        </div>
        <div className="admin-panel" style={{ padding: 24 }}>
          <h2 className="serif" style={{ fontSize: 26, marginTop: 0 }}>Stock watch</h2>
          {products.slice().sort((a,b)=>a.stock-b.stock).slice(0,5).map((p) => <p key={p.id} style={{ display: "flex", justifyContent: "space-between", gap: 14, borderBottom: "1px solid #f0e2e7", paddingBottom: 12 }}><span>{p.name}</span><b style={{ color: p.stock <= 10 ? "#b45737" : "var(--plum)" }}>{p.stock}</b></p>)}
        </div>
      </div>
    </>
  );
}
