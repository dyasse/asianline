export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  price: number;
  compareAt?: number;
  rating: number;
  reviews: number;
  stock: number;
  badge?: string;
  image: string;
  featured?: boolean;
};
export type Category = {
  name: string;
  slug: string;
  image: string;
  count: number;
};
