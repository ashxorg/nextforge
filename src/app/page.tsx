import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { getFeaturedProducts } from "@/lib/products";

const learningGoals = [
  "App Router pages and layouts",
  "Dynamic routes with static generation",
  "SEO metadata per page",
  "Server and Client Component separation",
  "Search, filter, sort, compare, and saved items",
  "Loading, error, and not-found states",
];

const plannedRoutes = [
  { href: "/products", label: "Product Directory" },
  { href: "/docs", label: "Documentation" },
  { href: "/compare", label: "Compare" },
  { href: "/saved", label: "Saved" },
  { href: "/pricing", label: "Pricing" },
];

export default function HomePage() {
  const featuredProducts = getFeaturedProducts().slice(0, 3);

  return (
    <main>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Next.js portfolio project
          </p>

          <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white md:text-6xl">
            Build, compare, and document developer tools in one static-first
            Next.js app.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            NextForge is a product and documentation hub designed to prove
            practical Next.js skill without using a backend or database.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/products"
              className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              View Products
            </Link>

            <Link
              href="/docs"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Read Docs
            </Link>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-cyan-950/30">
          <p className="text-sm font-semibold text-slate-300">
            What this project will demonstrate
          </p>

          <ul className="mt-5 space-y-3">
            {learningGoals.map((goal) => (
              <li
                key={goal}
                className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 text-sm text-slate-200"
              >
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold text-white">Project routes</h2>
          <p className="mt-2 text-slate-400">
            The app is organized around static routes, dynamic product pages,
            nested docs, and client-enhanced utility views.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {plannedRoutes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-300"
              >
                <p className="font-semibold text-white">{route.label}</p>
                <p className="mt-2 text-sm text-slate-400">{route.href}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Featured tools
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white">
              Popular products
            </h2>
          </div>

          <Link
            href="/products"
            className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            Browse all products
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
