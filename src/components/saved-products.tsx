"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types/product";

type SavedProductsProps = {
  products: Product[];
};

const storageKey = "nextforge:saved-products";
const savedProductsChangedEvent = "nextforge:saved-products-changed";

function readSavedProducts(): string[] {
  try {
    const value = window.localStorage.getItem(storageKey);
    const parsedValue = value ? JSON.parse(value) : [];

    return Array.isArray(parsedValue)
      ? parsedValue.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export function SavedProducts({ products }: SavedProductsProps) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    function syncSavedProducts() {
      setSavedSlugs(readSavedProducts());
    }

    syncSavedProducts();
    window.addEventListener("storage", syncSavedProducts);
    window.addEventListener(savedProductsChangedEvent, syncSavedProducts);

    return () => {
      window.removeEventListener("storage", syncSavedProducts);
      window.removeEventListener(savedProductsChangedEvent, syncSavedProducts);
    };
  }, []);

  const savedProducts = useMemo(
    () =>
      savedSlugs
        .map((slug) => products.find((product) => product.slug === slug))
        .filter((product): product is Product => Boolean(product)),
    [products, savedSlugs],
  );

  if (savedProducts.length === 0) {
    return (
      <section className="mt-10 rounded-3xl border border-dashed border-white/20 bg-white/[0.04] p-8 text-center">
        <h2 className="text-2xl font-bold text-white">No saved products yet</h2>
        <p className="mt-3 text-slate-300">
          Save products from the catalog to keep a local shortlist in this
          browser.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="mt-10">
      <p className="text-sm text-slate-300">
        Showing{" "}
        <span className="font-semibold text-white">{savedProducts.length}</span>{" "}
        saved products from localStorage.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {savedProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
