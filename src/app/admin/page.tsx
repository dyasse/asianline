import {
  DollarSign,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import { products, money } from "@/lib/data/seed";
const orders = [
  {
    id: "AS-1048",
    customer: "Sara El Amrani",
    total: 879,
    status: "Processing",
  },
  { id: "AS-1047", customer: "Nadia Benali", total: 549, status: "Shipped" },
  { id: "AS-1046", customer: "Lina Idrissi", total: 1198, status: "Confirmed" },
];
export default function AdminDashboard() {
  return (
    <>
      <div className="eyebrow">Overview</div>
      <h1 className="section-title" style={{ fontSize: 44 }}>
        Good morning, Asianline
      </h1>
      <div className="admin-metrics"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
        }}
      >
        {[
          [DollarSign, "Revenue", "42,890 MAD", "+12.4%"],
          [ShoppingCart, "Orders", "184", "+8.2%"],
          [Users, "Customers", "1,248", "+18.7%"],
          [Package, "Products", "250", "12 low stock"],
        ].map(([Icon, label, value, trend]) => {
          const C = Icon as typeof DollarSign;
          return (
            <article
              className="card"
              key={label as string}
              style={{ padding: 20 }}
            >
              <C size={20} color="#a86e7b" />
              <small
                className="muted"
                style={{ display: "block", margin: "12px 0 4px" }}
              >
                {label as string}
              </small>
              <b style={{ fontSize: 24 }}>{value as string}</b>
              <small
                style={{ display: "block", color: "#628264", marginTop: 8 }}
              >
                <TrendingUp size={13} style={{ display: "inline" }} />{" "}
                {trend as string}
              </small>
            </article>
          );
        })}
      </div>
      <div className="split-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr .8fr",
          gap: 18,
          marginTop: 18,
        }}
      >
        <div className="card" style={{ padding: 24 }}>
          <h2 className="serif" style={{ fontSize: 26 }}>
            Recent orders
          </h2>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left" }}>
                <th>Order</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} style={{ borderTop: "1px solid #eee" }}>
                  <td style={{ padding: "14px 0" }}>
                    <b>{o.id}</b>
                  </td>
                  <td>{o.customer}</td>
                  <td>{money(o.total)}</td>
                  <td>
                    <span
                      style={{
                        background: "#f6dde2",
                        padding: "6px 9px",
                        borderRadius: 20,
                        fontSize: 11,
                      }}
                    >
                      {o.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="card" style={{ padding: 24 }}>
          <h2 className="serif" style={{ fontSize: 26 }}>
            Best sellers
          </h2>
          {products.slice(0, 4).map((p, i) => (
            <p
              key={p.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                borderBottom: "1px solid #eee",
                paddingBottom: 12,
              }}
            >
              <span>
                <b>0{i + 1}</b> · {p.name}
              </span>
              <b>{p.stock}</b>
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
