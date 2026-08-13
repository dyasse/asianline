import { AdminNav } from "@/components/admin/admin-nav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <section className="section" style={{ background: "linear-gradient(135deg,#fffafa 0%,#fbf0f3 58%,#fffaf8 100%)", minHeight: "80vh" }}>
      <div className="container admin-shell">
        <AdminNav />
        <div>{children}</div>
      </div>
    </section>
  );
}
