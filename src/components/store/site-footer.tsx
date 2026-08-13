import Link from "next/link";
import { Instagram, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export function SiteFooter() {
  return (
    <footer style={{ background: "#3f123d", color: "#fff7fa", padding: "64px 0 26px" }}>
      <div className="container footer-grid" style={{ display: "grid", gridTemplateColumns: "2fr repeat(3,1fr)", gap: 42 }}>
        <div>
          <div style={{ display: "inline-block", background: "#fffaf8", padding: "14px 18px", borderRadius: 18 }}>
            <BrandLogo compact />
          </div>
          <p style={{ color: "#e7cfd9", maxWidth: 350, lineHeight: 1.8 }}>
            Authentic Korean and Asian beauty essentials, selected for simple routines, trusted formulas and everyday glow.
          </p>
          <Instagram size={21} />
        </div>
        <div>
          <b>Shop</b>
          <p><Link href="/shop">All products</Link></p>
          <p><Link href="/category/skincare">Skincare</Link></p>
          <p><Link href="/category/makeup">Makeup</Link></p>
          <p><Link href="/category/haircare">Haircare</Link></p>
          <p><Link href="/wishlist">Wishlist</Link></p>
        </div>
        <div>
          <b>Customer care</b>
          <p><Link href="/contact">Contact us</Link></p>
          <p><Link href="/faq">FAQ</Link></p>
          <p><Link href="/policies/shipping">Shipping</Link></p>
          <p><Link href="/policies/returns">Returns</Link></p>
          <p><Link href="/policies/privacy">Privacy</Link></p>
        </div>
        <div>
          <b>Visit & support</b>
          <p style={{ display: "flex", gap: 9 }}><MapPin size={18} /> Morocco</p>
          <p style={{ display: "flex", gap: 9 }}><Phone size={18} /> Customer support</p>
          <p style={{ color: "#e7cfd9", lineHeight: 1.7 }}>Questions about products, orders or routines? Our support area is ready for your store contact details.</p>
        </div>
      </div>
      <div className="container" style={{ borderTop: "1px solid rgba(255,255,255,.16)", marginTop: 46, paddingTop: 22, display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", fontSize: 12, color: "#e7cfd9" }}>
        <span>© 2026 Asian Beauty Shop. All rights reserved.</span>
        <span>Privacy · Terms · Cookies</span>
      </div>
    </footer>
  );
}
