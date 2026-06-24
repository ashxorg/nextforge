import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        404
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
        Page not found
      </h1>

      <p className="mt-5 text-lg leading-8 text-slate-300">
        This route does not exist in the static NextForge app. Try one of the
        main sections below.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
        >
          Home
        </Link>

        <Link
          href="/products"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Products
        </Link>

        <Link
          href="/docs"
          className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          Docs
        </Link>
      </div>
    </main>
  );
}
