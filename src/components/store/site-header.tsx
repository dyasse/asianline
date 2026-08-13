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
];

export function SiteHeader() {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="announcement-bar">✦ Free delivery from 600 MAD · 10% off your first order with <b>BEAUTY10</b></div>
      <header className="site-header">
        <div className="container header-main">
          <button aria-label="Open navigation" onClick={() => setOpen(!open)} className="btn btn-outline mobile-menu-btn"><Menu size={20} /></button>
          <BrandLogo />
          <form className="site-search" action="/search">
            <Search size={18} className="search-icon" />
            <input className="input" name="q" aria-label="Search products" placeholder="Search products, brands and categories" />
          </form>
          <nav className="header-actions">
            <Link className="header-icon" aria-label="Wishlist" href="/wishlist"><Heart size={20} /><span className="header-icon-label">Wishlist</span>{wishlist.length > 0 && <b className="count-badge">{wishlist.length}</b>}</Link>
            <Link className="header-icon" aria-label="Account" href="/account"><UserRound size={20} /><span className="header-icon-label">Account</span></Link>
            <Link className="header-icon" aria-label="Cart" href="/cart"><ShoppingBag size={20} /><span className="header-icon-label">Cart</span>{cartCount > 0 && <b className="count-badge">{cartCount}</b>}</Link>
          </nav>
        </div>
        <div className={`container header-links ${open ? "header-links-open" : ""}`}>{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>
      </header>
    </>
  );
}
