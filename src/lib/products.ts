import { products } from "@/data/products";
import type { Product, ProductCategory } from "@/types/product";

export function getAllProducts(): Product[] {
  return products;
}

export function getFeaturedProducts(): Product[] {
  return products
    .filter((product) => product.popularity >= 88)
    .sort((a, b) => b.popularity - a.popularity);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return products
    .filter(
      (currentProduct) =>
        currentProduct.category === product.category &&
        currentProduct.slug !== product.slug,
    )
    .slice(0, 3);
}