import { notFound } from "next/navigation";
const policies: Record<string, { title: string; body: string[] }> = {
  shipping: {
    title: "Shipping Policy",
    body: [
      "Orders are prepared with care and dispatched to the delivery address provided at checkout.",
      "Delivery times and costs are confirmed before the order is placed and may vary by region.",
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    body: [
      "Eligible unused and unopened products may be returned within the period displayed at checkout.",
      "For hygiene and safety, some opened cosmetics cannot be returned unless defective.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      "Asianline collects only the information needed to provide accounts, orders, support and a secure shopping experience.",
      "Customers may request access to or correction of their personal data through customer support.",
    ],
  },
  terms: {
    title: "Terms & Conditions",
    body: [
      "By using Asianline, customers agree to provide accurate order and contact information.",
      "Prices, availability and promotions are confirmed securely when an order is submitted.",
    ],
  },
  cookies: {
    title: "Cookie Policy",
    body: [
      "Essential cookies maintain sessions and shopping functionality.",
      "Optional analytics or marketing cookies should only be enabled after consent.",
    ],
  },
};
export function generateStaticParams() {
  return Object.keys(policies).map((slug) => ({ slug }));
}
export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const p = policies[(await params).slug];
  if (!p) notFound();
  return (
    <section className="section">
      <article className="container" style={{ maxWidth: 850 }}>
        <div className="eyebrow">Asianline policies</div>
        <h1 className="section-title">{p.title}</h1>
        <p className="muted">Last updated: July 2026</p>
        {p.body.map((text) => (
          <p key={text} style={{ lineHeight: 2 }}>
            {text}
          </p>
        ))}
      </article>
    </section>
  );
}
