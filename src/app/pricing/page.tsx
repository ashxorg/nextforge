import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare fake pricing plans for the NextForge product hub.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Pricing
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
        Simple static pricing
      </h1>

      <p className="mt-4 max-w-2xl text-slate-300">
        This page will show pricing cards generated from local TypeScript data.
        No payments, no backend, and no database.
      </p>

      <div className="mt-10 rounded-3xl border border-dashed border-white/20 bg-white/5 p-8 text-slate-400">
        Pricing cards coming later.
      </div>
    </main>
  );
}