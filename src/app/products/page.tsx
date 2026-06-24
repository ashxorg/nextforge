import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductDirectory } from "@/components/product-directory";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse fake developer tools built from local static data.",
};

export default function ProductsPage() {
  const products = getAllProducts();

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Products
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
            Product directory
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Browse a static catalog of developer tools. The data comes from
            local TypeScript files, so this page does not need a backend,
            database, or API route.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
          <p className="text-sm text-slate-400">Total products</p>
          <p className="mt-1 text-3xl font-bold text-white">
            {products.length}
          </p>
        </div>
      </div>

      <Suspense
        fallback={
          <div className="mt-10 rounded-3xl border border-white/10 bg-slate-900 p-6 text-slate-300">
            Loading product directory...
          </div>
        }
      >
        <ProductDirectory products={products} />
      </Suspense>
    </main>
  );
}
