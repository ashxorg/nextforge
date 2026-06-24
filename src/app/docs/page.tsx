import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Docs",
  description: "Read static documentation pages for the NextForge platform.",
};

export default function DocsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Documentation
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
        Documentation hub
      </h1>

      <p className="mt-4 max-w-2xl text-slate-300">
        This page will become a mini documentation system. Later, we will add
        catch-all routes like /docs/getting-started and /docs/deployment.
      </p>

      <div className="mt-10 rounded-3xl border border-dashed border-white/20 bg-white/5 p-8 text-slate-400">
        Documentation sections coming soon.
      </div>
    </main>
  );
}