import { AdminNav } from "@/components/admin/admin-nav";
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="admin-stage">
      <div className="admin-shell">
        <AdminNav />
        <main className="admin-content">{children}</main>
      </div>
    </section>
  );
}
