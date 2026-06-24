"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function DocsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Documentation
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white">
          Docs view unavailable
        </h1>

        <p className="mt-4 text-slate-300">
          The documentation page could not render correctly. You can retry or
          return to the docs hub.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Retry docs
          </button>

          <Link
            href="/docs"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Docs hub
          </Link>
        </div>
      </div>
    </main>
  );
}
