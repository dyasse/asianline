const faqs = [
  [
    "Are Asianline products authentic?",
    "Asianline is designed around verified sourcing and clear supplier records. Product authenticity information can be managed for every item in the admin dashboard.",
  ],
  [
    "Where do you deliver?",
    "The platform is prepared for delivery throughout Morocco, with configurable regions, rates and free-shipping thresholds.",
  ],
  [
    "Can I return an item?",
    "Eligible unopened products can be returned under the published return policy. Hygiene-sensitive items may have restrictions.",
  ],
  [
    "How can I track my order?",
    "Signed-in customers can follow order status and tracking information from their account area.",
  ],
  [
    "Which payment methods are supported?",
    "The architecture supports cash on delivery and Stripe card payments, with additional providers available through modular integrations.",
  ],
];
export default function FaqPage() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 850 }}>
        <div className="eyebrow">Help centre</div>
        <h1 className="section-title">Frequently asked questions</h1>
        <div style={{ display: "grid", gap: 12 }}>
          {faqs.map(([q, a]) => (
            <details className="card" key={q} style={{ padding: 22 }}>
              <summary
                className="serif"
                style={{ fontSize: 21, cursor: "pointer", fontWeight: 700 }}
              >
                {q}
              </summary>
              <p className="muted" style={{ lineHeight: 1.8 }}>
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
