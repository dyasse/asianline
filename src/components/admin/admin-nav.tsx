import Link from "next/link";
import {
  Boxes,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
} from "lucide-react";
export function AdminNav() {
  return (
    <aside
      className="card"
      style={{
        padding: 22,
        height: "fit-content",
        position: "sticky",
        top: 140,
      }}
    >
      <div className="serif" style={{ fontSize: 25 }}>
        Asianline Admin
      </div>
      <p className="muted" style={{ fontSize: 12 }}>
        Commerce command centre
      </p>
      <nav style={{ display: "grid", gap: 8, marginTop: 24 }}>
        {[
          [LayoutDashboard, "Overview", "/admin"],
          [Boxes, "Products", "/admin/products"],
          [ShoppingCart, "Orders", "/admin/orders"],
          [Users, "Customers", "/admin/customers"],
          [Package, "Inventory", "/admin/products"],
        ].map(([Icon, label, href]) => {
          const C = Icon as typeof Boxes;
          return (
            <Link
              key={label as string}
              href={href as string}
              className="btn btn-outline"
              style={{ justifyContent: "flex-start" }}
            >
              <C size={17} />
              {label as string}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
