import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse fake developer tools built from local static data.",
};

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Products
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
        Product directory
      </h1>

      <p className="mt-4 max-w-2xl text-slate-300">
        This page will become a searchable, filterable directory of fake
        developer tools. In the next steps, we will add typed local product data
        and reusable product cards.
      </p>

      <div className="mt-10 rounded-3xl border border-dashed border-white/20 bg-white/5 p-8 text-slate-400">
        Product grid coming next.
      </div>
    </main>
  );
}