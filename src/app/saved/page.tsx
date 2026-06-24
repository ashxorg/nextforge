import type { Metadata } from "next";
import { SavedProducts } from "@/components/saved-products";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Saved Products",
  description: "View products saved locally in this browser.",
};

export default function SavedPage() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Saved
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Saved products
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          Keep a browser-local shortlist of products while exploring the static
          catalog.
        </p>
      </div>

      <SavedProducts products={products} />
    </main>
  );
}
