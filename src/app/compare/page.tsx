import type { Metadata } from "next";
import { CompareProducts } from "@/components/compare-products";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Compare",
  description:
    "Compare fictional developer tools from the static NextForge catalog.",
};

export default function ComparePage() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Compare
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Product comparison
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          Select a small set of products and compare the static catalog fields
          that matter for developer-tool evaluation.
        </p>
      </div>

      <CompareProducts products={products} />
    </main>
  );
}
