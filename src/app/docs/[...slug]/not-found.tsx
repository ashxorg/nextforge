import Link from "next/link";

export default function DocsNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Documentation
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
          Guide not found
        </h1>

        <p className="mt-4 text-slate-300">
          This documentation page does not exist in the local static docs data.
        </p>

        <Link
          href="/docs"
          className="mt-8 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Back to docs
        </Link>
      </div>
    </main>
  );
}
