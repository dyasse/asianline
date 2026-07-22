export default function AdminCustomers() {
  return (
    <>
      <div className="eyebrow">Relationships</div>
      <h1 className="section-title" style={{ fontSize: 44 }}>
        Customers
      </h1>
      <div className="card" style={{ padding: 50, textAlign: "center" }}>
        <h2 className="serif">Customer profiles</h2>
        <p className="muted">
          Authenticated profiles, order totals and review history will populate
          securely from Supabase.
        </p>
      </div>
    </>
  );
}
