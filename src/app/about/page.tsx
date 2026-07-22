export default function AboutPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 850 }}>
        <div className="eyebrow">Our story</div>
        <h1 className="section-title">Beauty with intention.</h1>
        <p className="muted" style={{ fontSize: 18, lineHeight: 2 }}>
          Asianline is a modern cosmetics destination created around a simple
          belief: finding dependable beauty products should feel inspiring,
          clear and personal. We curate skincare, makeup, haircare, fragrance
          and tools with an eye for quality, authenticity and the small rituals
          that make a difference.
        </p>
        <div
          className="card"
          style={{ padding: 38, marginTop: 30, background: "#f6dde2" }}
        >
          <h2 className="serif" style={{ fontSize: 32 }}>
            Beauty. Care. Everywhere.
          </h2>
          <p className="muted" style={{ lineHeight: 1.9 }}>
            Our aim is to make thoughtful beauty accessible across Morocco while
            building a marketplace that earns trust through transparent
            information, responsible service and warm customer care.
          </p>
        </div>
      </div>
    </section>
  );
}
