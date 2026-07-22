import { AdminNav } from "@/components/admin/admin-nav";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="section" style={{ background: "#f6f2f1" }}>
      <div
        className="container admin-shell"
        style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 24 }}
      >
        <AdminNav />
        <div>{children}</div>
      </div>
    </section>
  );
}
