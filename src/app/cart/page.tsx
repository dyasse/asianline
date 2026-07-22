"use client";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2 } from "lucide-react";
import { money } from "@/lib/data/seed";
import { useStore } from "@/components/store/store-provider";
export default function CartPage() {
  const { cart, removeFromCart, setQuantity } = useStore();
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">Your selection</div>
        <h1 className="section-title">Shopping bag</h1>
        {!cart.length ? (
          <div className="card" style={{ padding: 70, textAlign: "center" }}>
            <h2 className="serif">Your bag is waiting</h2>
            <p className="muted">
              Discover something special for your next beauty ritual.
            </p>
            <Link className="btn btn-primary" href="/shop">
              Explore the shop
            </Link>
          </div>
        ) : (
            <div className="cart-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 360px",
              gap: 28,
            }}
          >
            <div style={{ display: "grid", gap: 14 }}>
              {cart.map((item) => (
                <article
                  className="card"
                  key={item.id}
                  style={{
                    padding: 14,
                    display: "grid",
                    gridTemplateColumns: "110px 1fr auto",
                    gap: 18,
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: 1,
                      borderRadius: 16,
                      overflow: "hidden",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div>
                    <small className="eyebrow">{item.brand}</small>
                    <h2
                      className="serif"
                      style={{ fontSize: 21, margin: "6px 0" }}
                    >
                      {item.name}
                    </h2>
                    <b>{money(item.price)}</b>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        marginTop: 12,
                      }}
                    >
                      <button
                        className="btn btn-outline"
                        style={{ padding: 8, minHeight: 36 }}
                        onClick={() => setQuantity(item.id, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <b>{item.quantity}</b>
                      <button
                        className="btn btn-outline"
                        style={{ padding: 8, minHeight: 36 }}
                        onClick={() => setQuantity(item.id, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    aria-label="Remove"
                    className="btn btn-outline"
                    style={{ padding: 10 }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </article>
              ))}
            </div>
            <aside
              className="card"
              style={{
                padding: 26,
                height: "fit-content",
                position: "sticky",
                top: 140,
              }}
            >
              <h2 className="serif" style={{ fontSize: 28, marginTop: 0 }}>
                Order summary
              </h2>
              <p style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Subtotal</span>
                <b>{money(subtotal)}</b>
              </p>
              <p style={{ display: "flex", justifyContent: "space-between" }}>
                <span>Delivery</span>
                <span>
                  {subtotal >= 600 ? "Complimentary" : "Calculated next"}
                </span>
              </p>
              <hr style={{ border: 0, borderTop: "1px solid #eee" }} />
              <p
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 20,
                }}
              >
                <b>Total</b>
                <b>{money(subtotal)}</b>
              </p>
              <Link
                href="/checkout"
                className="btn btn-primary"
                style={{ width: "100%" }}
              >
                Secure checkout
              </Link>
              <Link
                href="/shop"
                className="btn btn-outline"
                style={{ width: "100%", marginTop: 10 }}
              >
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
