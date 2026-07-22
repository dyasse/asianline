export default function AdminOrders() {
  return (
    <>
      <div className="eyebrow">Fulfilment</div>
      <h1 className="section-title" style={{ fontSize: 44 }}>
        Orders
      </h1>
      <div className="card" style={{ padding: 50, textAlign: "center" }}>
        <h2 className="serif">Order management is database-ready</h2>
        <p className="muted">
          New orders appear here after the Supabase migration and payment
          provider are connected.
        </p>
      </div>
    </>
  );
}
