import type { MetadataRoute } from "next";
import { categories, products } from "@/lib/data/seed";
export default function sitemap(): MetadataRoute.Sitemap {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://asianline.vercel.app";
  const routes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/faq",
    "/policies/privacy",
    "/policies/terms",
    "/policies/shipping",
    "/policies/returns",
  ];
  return [
    ...routes.map((url) => ({
      url: `${base}${url}`,
      lastModified: new Date(),
    })),
    ...categories.map((c) => ({
      url: `${base}/category/${c.slug}`,
      lastModified: new Date(),
    })),
    ...products.map((p) => ({
      url: `${base}/product/${p.slug}`,
      lastModified: new Date(),
    })),
  ];
}
