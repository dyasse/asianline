import Link from "next/link";
import { Boxes, LayoutDashboard, Package, ShoppingCart, Tags, TicketPercent, Users, Star, Settings } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export function AdminNav() {
  const items = [
    [LayoutDashboard, "Dashboard", "/admin"],
    [Boxes, "Products", "/admin/products"],
    [Tags, "Categories", "/admin/categories"],
    [ShoppingCart, "Orders", "/admin/orders"],
    [Users, "Customers", "/admin/customers"],
    [Star, "Reviews", "/admin/reviews"],
    [TicketPercent, "Coupons", "/admin/coupons"],
    [Package, "Inventory", "/admin/products"],
    [Settings, "Settings", "/admin/settings"],
  ];
  return (
    <aside className="admin-panel" style={{ padding: 18, height: "fit-content", position: "sticky", top: 118 }}>
      <div style={{ padding: "4px 4px 18px", borderBottom: "1px solid rgba(93,15,85,.08)" }}>
        <BrandLogo compact />
        <p className="muted" style={{ fontSize: 11, margin: "10px 0 0", textAlign: "center" }}>Store command centre</p>
      </div>
      <nav style={{ display: "grid", gap: 5, marginTop: 16 }}>
        {items.map(([Icon, label, href]) => {
          const C = Icon as typeof Boxes;
          return <Link key={label as string} href={href as string} className="admin-nav-link"><C size={17} />{label as string}</Link>;
        })}
      </nav>
      <Link href="/admin/products/new" className="btn admin-primary" style={{ width: "100%", marginTop: 18 }}>+ Add product</Link>
    </aside>
  );
}
