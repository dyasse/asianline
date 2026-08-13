import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/store/site-footer";
import { SiteHeader } from "@/components/store/site-header";
import { StoreProvider } from "@/components/store/store-provider";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://asianline.vercel.app"),
  title: { default: "Asian Beauty Shop — Korean & Asian Beauty", template: "%s | Asian Beauty Shop" },
  description: "Authentic Korean and Asian skincare, makeup, haircare and beauty essentials, curated with care.",
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  openGraph: { title: "Asian Beauty Shop", description: "Glow naturally. Discover authentic Korean & Asian beauty.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${playfair.variable}`}>
      <body style={{ fontFamily: "var(--font-montserrat),Arial,sans-serif" }}>
        <StoreProvider><SiteHeader /><main>{children}</main><SiteFooter /></StoreProvider>
      </body>
    </html>
  );
}
