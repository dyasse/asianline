"use client";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, UserRound } from "lucide-react";
import { useState } from "react";
import { useStore } from "./store-provider";

const links = [
  ["Shop", "/shop"],
  ["New Arrivals", "/shop?sort=newest"],
  ["Skincare", "/category/skincare"],
  ["Makeup", "/category/makeup"],
  ["Haircare", "/category/haircare"],
  ["Fragrance", "/category/fragrance"],
  ["Offers", "/shop?discount=true"],
  ["Beauty Guide", "/about"],
];
export function SiteHeader() {
  const { cartCount, wishlist } = useStore();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div
        style={{
          background: "var(--charcoal)",
          color: "white",
          fontSize: 12,
          textAlign: "center",
          padding: "10px 14px",
        }}
      >
        Complimentary delivery from 600 MAD · Use <b>BEAUTY10</b> for 10% off
        your first order
      </div>
      <header
        style={{
          background: "rgba(255,250,246,.94)",
          backdropFilter: "blur(18px)",
          position: "sticky",
          top: 0,
          zIndex: 30,
          borderBottom: "1px solid rgba(43,43,43,.08)",
        }}
      >
        <div
          className="container"
          style={{
            minHeight: 82,
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <button
            aria-label="Open navigation"
            onClick={() => setOpen(!open)}
            className="btn btn-outline"
            style={{ padding: 10, minHeight: 42, display: "none" }}
          >
            <Menu />
          </button>
          <Link href="/" aria-label="Asianline homepage">
            <span
              className="serif"
              style={{ fontSize: 31, fontWeight: 700, letterSpacing: "-.04em" }}
            >
              Asianline
            </span>
            <span
              style={{
                display: "block",
                fontSize: 8,
                letterSpacing: ".3em",
                textTransform: "uppercase",
                textAlign: "center",
                color: "#a86e7b",
              }}
            >
              Beauty · Care · Everywhere
            </span>
          </Link>
        <form className="site-search" action="/search" style={{ flex: 1, position: "relative" }}>
            <Search
              size={18}
              style={{ position: "absolute", left: 16, top: 15, color: "#756" }}
            />
            <input
              className="input"
              name="q"
              aria-label="Search products"
              placeholder="Search products, brands and categories"
              style={{ paddingLeft: 44 }}
            />
          </form>
          <nav style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Link
              className="btn btn-outline"
              aria-label="Account"
              href="/account"
              style={{ padding: 12 }}
            >
              <UserRound size={20} />
            </Link>
            <Link
              className="btn btn-outline"
              aria-label={`Wishlist with ${wishlist.length} items`}
              href="/wishlist"
              style={{ padding: 12, position: "relative" }}
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <b
                  style={{
                    position: "absolute",
                    top: -5,
                    right: -4,
                    background: "var(--blush)",
                    width: 19,
                    height: 19,
                    borderRadius: 10,
                    fontSize: 11,
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {wishlist.length}
                </b>
              )}
            </Link>
            <Link className="btn btn-primary" href="/cart">
              <ShoppingBag size={18} />
              <span>{cartCount}</span>
            </Link>
          </nav>
        </div>
        <div
          className="container"
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 26,
            padding: "0 0 15px",
            fontSize: 13,
            fontWeight: 650,
            overflowX: "auto",
          }}
        >
          {links.map(([label, href]) => (
            <Link key={label} href={href}>
              {label}
            </Link>
          ))}
        </div>
      </header>
    </>
  );
}
