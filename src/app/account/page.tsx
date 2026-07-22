import Link from "next/link";
import { Heart, MapPin, Package, Settings, Star } from "lucide-react";
export default function AccountPage() {
  return (
    <section className="section">
      <div className="container">
        <div className="eyebrow">My Asianline</div>
        <h1 className="section-title">Your account</h1>
        <div className="account-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 18,
          }}
        >
          {[
            [Package, "Orders", "Track and review your purchases"],
            [Heart, "Wishlist", "Your saved beauty edit"],
            [MapPin, "Addresses", "Manage delivery addresses"],
            [Star, "Reviews", "Your product feedback"],
            [Settings, "Security", "Password and preferences"],
          ].map(([Icon, title, text]) => {
            const C = Icon as typeof Package;
            return (
              <Link
                key={title as string}
                href={title === "Wishlist" ? "/wishlist" : "#"}
                className="card"
                style={{ padding: 28 }}
              >
                <C color="#a86e7b" />
                <h2 className="serif">{title as string}</h2>
                <p className="muted">{text as string}</p>
              </Link>
            );
          })}
        </div>
        <p className="muted" style={{ marginTop: 30 }}>
          Sign in to synchronize orders, addresses and favourites across
          devices.
        </p>
        <Link href="/auth" className="btn btn-primary">
          Sign in or create an account
        </Link>
      </div>
    </section>
  );
}
