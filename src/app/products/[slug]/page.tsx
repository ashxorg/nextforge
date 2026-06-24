import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { SaveProductButton } from "@/components/save-product-button";
import {
  getProductBySlug,
  getProductSlugs,
  getRelatedProducts,
} from "@/lib/products";

type ProductDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  const slugs = getProductSlugs();

  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.name },
          ]}
        />
      </div>

      <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            {product.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
            {product.name}
          </h1>

          <p className="mt-5 text-xl font-semibold text-slate-200">
            {product.tagline}
          </p>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">
              {product.pricing}
            </span>

            <span className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300">
              {product.difficulty}
            </span>

            <span className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300">
              Popularity: {product.popularity}/100
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
  <Link
    href={`/products/${product.slug}/docs`}
    className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
  >
    Read documentation
  </Link>

          <Link
            href="/docs"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Docs hub
          </Link>

          <SaveProductButton slug={product.slug} />
        </div>

        <aside className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
          <h2 className="text-xl font-bold text-white">Best for</h2>

          <p className="mt-3 leading-7 text-slate-300">{product.bestFor}</p>

          <div className="mt-6 grid gap-3">
            {product.metrics.map((metric) => (
              <div
                key={metric.label}
                className="flex items-center justify-between rounded-2xl bg-slate-950/70 px-4 py-3"
              >
                <span className="text-sm text-slate-400">{metric.label}</span>
                <span className="text-sm font-semibold text-white">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold text-white">Key features</h2>

          <ul className="mt-6 space-y-4">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-slate-300"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold text-white">Highlights</h2>

          <ul className="mt-6 space-y-4">
            {product.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-5 py-4 text-cyan-100"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
              Related
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white">
              Similar products
            </h2>
          </div>

          <Link
            href="/products"
            className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
          >
            Browse all products →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {relatedProducts.map((relatedProduct) => (
            <ProductCard key={relatedProduct.slug} product={relatedProduct} />
          ))}
        </div>
      </section>
    </main>
  );
}
