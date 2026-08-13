import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
export function SiteFooter() {
  return (
    <footer style={{background:"#2f1829",color:"#fff4f7",padding:"66px 0 28px"}}>
      <div className="container footer-grid" style={{display:"grid",gridTemplateColumns:"2fr repeat(3,1fr)",gap:42}}>
        <div><BrandLogo/><p style={{color:"#dccbd3",maxWidth:340,lineHeight:1.8}}>Your destination for authentic Korean and Asian beauty, thoughtful rituals and everyday glow.</p><div style={{display:"flex",gap:12}}><Instagram/><Mail/></div></div>
        <div><b>Shop</b><p><Link href="/shop">All products</Link></p><p><Link href="/category/skincare">Skincare</Link></p><p><Link href="/category/makeup">Makeup</Link></p><p><Link href="/wishlist">Wishlist</Link></p></div>
        <div><b>Customer care</b><p><Link href="/contact">Contact us</Link></p><p><Link href="/faq">FAQ</Link></p><p><Link href="/policies/shipping">Shipping</Link></p><p><Link href="/policies/returns">Returns</Link></p></div>
        <div><b>Visit & contact</b><p style={{display:"flex",gap:9}}><MapPin size={18}/> Morocco</p><p style={{display:"flex",gap:9}}><Phone size={18}/> Customer support</p><p style={{display:"flex",gap:9}}><Mail size={18}/> Customer care</p></div>
      </div>
      <div className="container" style={{borderTop:"1px solid #654257",marginTop:48,paddingTop:22,display:"flex",justifyContent:"space-between",fontSize:12,color:"#d6c0cb"}}><span>© 2026 Asian Beauty Shop. All rights reserved.</span><span>Privacy · Terms · Cookies</span></div>
    </footer>
  );
}
