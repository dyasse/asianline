"use client";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";
import { useStore } from "./store-provider";
import { BrandLogo } from "@/components/brand-logo";

const links = [
  ["New In", "/shop?sort=newest"],
  ["Skincare", "/category/skincare"],
  ["Makeup", "/category/makeup"],
  ["Haircare", "/category/haircare"],
  ["Body Care", "/category/body-care"],
  ["Tools & Accessories", "/category/beauty-tools"],
  ["Brands", "/shop"],
  ["Best Sellers", "/shop?sort=best-selling"],
  ["Sale", "/shop?discount=true"],
  ["Beauty Guide", "/about"],
];
export function SiteHeader() {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="announcement-bar">
        <span>✦ FREE SHIPPING from 600 MAD</span><span>10% OFF your first order · <b>BEAUTY10</b></span><span>Authentic Asian beauty</span>
      </div>
      <header className="site-header">
        <div className="container header-main">
          <button aria-label="Open navigation" onClick={() => setOpen(!open)} className="btn btn-outline mobile-menu-button"><Menu /></button>
          <BrandLogo />
          <form className="site-search" action="/search">
            <Search size={18} />
            <input name="q" aria-label="Search products" placeholder="Search products, brands, categories…" />
          </form>
          <nav className="header-actions">
            <Link className="header-icon" aria-label="Wishlist" href="/wishlist"><Heart size={21} />{wishlist.length > 0 && <b>{wishlist.length}</b>}<small>Wishlist</small></Link>
            <Link className="header-icon" aria-label="Account" href="/account"><UserRound size={21} /><small>Account</small></Link>
            <Link className="header-icon" aria-label="Cart" href="/cart"><ShoppingBag size={21} />{cartCount > 0 && <b>{cartCount}</b>}<small>Cart</small></Link>
          </nav>
        </div>
        <nav className={`container category-nav ${open ? "category-nav-open" : ""}`}>
          {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </nav>
      </header>
    </>
  );
}
