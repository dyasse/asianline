import Link from "next/link";
import { Boxes, LayoutDashboard, Package, ShoppingCart, Users, Star, TicketPercent, Settings } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
export function AdminNav() {
  return (
    <aside className="admin-sidebar">
      <BrandLogo compact />
      <p className="muted admin-sidebar-caption">Store management</p>
      <nav className="admin-nav-list">
        {[
          [LayoutDashboard, "Dashboard", "/admin"],
          [Boxes, "Products", "/admin/products"],
          [Package, "Categories", "/admin/products"],
          [ShoppingCart, "Orders", "/admin/orders"],
          [Users, "Customers", "/admin/customers"],
          [Star, "Reviews", "/admin"],
          [TicketPercent, "Coupons", "/admin"],
          [Settings, "Settings", "/admin"],
        ].map(([Icon, label, href]) => {
          const C = Icon as typeof Boxes;
          return <Link key={label as string} href={href as string}><C size={18} />{label as string}</Link>;
        })}
      </nav>
      <div className="admin-sidebar-help"><b>Asian Beauty Shop</b><small>Catalog · Orders · Customers</small></div>
    </aside>
  );
}
