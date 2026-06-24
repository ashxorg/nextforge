import type { Metadata } from "next";
import Link from "next/link";
import { getAllDocs } from "@/lib/docs";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Browse static documentation for the NextForge product and documentation hub.",
};

export default function DocsPage() {
  const docs = getAllDocs();

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <section className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Documentation
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Documentation hub
          </h1>

          <p className="mt-4 max-w-2xl text-slate-300">
            Read implementation notes for the static-first product catalog,
            routing model, product pages, interactive features, and deployment
            workflow.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
          <p className="text-sm text-slate-400">Docs available</p>
          <p className="mt-1 text-3xl font-bold text-white">{docs.length}</p>
        </div>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {docs.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-cyan-300"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-medium text-cyan-300">
                {doc.category}
              </p>

              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
                {doc.readingTime}
              </span>
            </div>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-white">
              {doc.title}
            </h2>

            <p className="mt-3 flex-1 text-sm leading-6 text-slate-400">
              {doc.description}
            </p>

            <span className="mt-6 text-sm font-semibold text-cyan-300 transition group-hover:text-cyan-200">
              Read guide
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
