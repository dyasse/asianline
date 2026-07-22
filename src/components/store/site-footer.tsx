import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
export function SiteFooter() {
  return (
    <footer
      style={{
        background: "#2b2526",
        color: "#f8eeee",
        padding: "70px 0 28px",
      }}
    >
      <div
        className="container footer-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "2fr repeat(3,1fr)",
          gap: 44,
        }}
      >
        <div>
          <div className="serif" style={{ fontSize: 34 }}>
            Asianline
          </div>
          <p style={{ color: "#cfc2c4", maxWidth: 340, lineHeight: 1.8 }}>
            A carefully curated destination for authentic cosmetics, thoughtful
            rituals and everyday beauty.
          </p>
          <div style={{ display: "flex", gap: 12 }}>
            <Instagram />
            <Mail />
          </div>
        </div>
        <div>
          <b>Shop</b>
          <p>
            <Link href="/shop">All products</Link>
          </p>
          <p>
            <Link href="/category/skincare">Skincare</Link>
          </p>
          <p>
            <Link href="/category/makeup">Makeup</Link>
          </p>
          <p>
            <Link href="/wishlist">Wishlist</Link>
          </p>
        </div>
        <div>
          <b>Customer care</b>
          <p>
            <Link href="/contact">Contact us</Link>
          </p>
          <p>
            <Link href="/faq">FAQ</Link>
          </p>
          <p>
            <Link href="/policies/shipping">Shipping</Link>
          </p>
          <p>
            <Link href="/policies/returns">Returns</Link>
          </p>
        </div>
        <div>
          <b>Visit & contact</b>
          <p style={{ display: "flex", gap: 9 }}>
            <MapPin size={18} /> Morocco
          </p>
          <p style={{ display: "flex", gap: 9 }}>
            <Phone size={18} /> Customer support
          </p>
          <p style={{ display: "flex", gap: 9 }}>
            <Mail size={18} /> hello@asianline.com
          </p>
        </div>
      </div>
      <div
        className="container"
        style={{
          borderTop: "1px solid #4d4446",
          marginTop: 50,
          paddingTop: 24,
          display: "flex",
          justifyContent: "space-between",
          fontSize: 12,
          color: "#cfc2c4",
        }}
      >
        <span>© 2026 Asianline. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}
