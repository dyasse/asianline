export default function ContactPage() {
  return (
    <section className="section">
      <div
        className="container contact-grid"
        style={{ display: "grid", gridTemplateColumns: ".8fr 1.2fr", gap: 50 }}
      >
        <div>
          <div className="eyebrow">We are here to help</div>
          <h1 className="section-title">Let’s talk beauty.</h1>
          <p className="muted" style={{ lineHeight: 1.8 }}>
            Questions about an order, a product or your routine? Send us a
            message and our customer care team will get back to you.
          </p>
          <p>
            <b>Email</b>
            <br />
            hello@asianline.com
          </p>
          <p>
            <b>Service area</b>
            <br />
            Morocco
          </p>
        </div>
        <form
          action="/api/contact"
          method="post"
          className="card"
          style={{ padding: 30, display: "grid", gap: 14 }}
        >
          <input
            className="input"
            name="name"
            required
            placeholder="Your name"
          />
          <input
            className="input"
            name="email"
            type="email"
            required
            placeholder="Email address"
          />
          <input
            className="input"
            name="subject"
            required
            placeholder="Subject"
          />
          <textarea
            className="input"
            name="message"
            required
            minLength={10}
            placeholder="How can we help?"
            style={{ paddingTop: 14, minHeight: 150 }}
          />
          <button className="btn btn-primary">Send message</button>
        </form>
      </div>
    </section>
  );
}
