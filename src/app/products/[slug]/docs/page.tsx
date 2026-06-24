import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProductDocSections } from "@/lib/product-docs";
import { getProductBySlug, getProductSlugs } from "@/lib/products";

type ProductDocsPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return getProductSlugs().map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductDocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Docs Not Found",
      description: "The requested product documentation could not be found.",
    };
  }

  return {
    title: `${product.name} Docs`,
    description: `Read documentation for ${product.name}, including overview, workflow, best practices, and static-first architecture notes.`,
  };
}

export default async function ProductDocsPage({
  params,
}: ProductDocsPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const docSections = getProductDocSections(product);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: product.name, href: `/products/${product.slug}` },
            { label: "Docs" },
          ]}
        />

        <Link
          href="/products"
          className="text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          Browse all products
        </Link>
      </div>

      <section className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Product documentation
        </p>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
          {product.name} Docs
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Learn how {product.name} works, what it is best used for, and how this
          documentation page is rendered through a nested Next.js route.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <span className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">
            {product.category}
          </span>

          <span className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300">
            {product.difficulty}
          </span>

          <span className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300">
            Static docs
          </span>
        </div>
      </section>

      <section className="mt-10 grid gap-6">
        {docSections.map((section, index) => (
          <article
            key={section.title}
            className="rounded-3xl border border-white/10 bg-slate-900 p-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-2xl font-bold text-white">
                {section.title}
              </h2>

              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-400">
                Section {index + 1}
              </span>
            </div>

            <p className="mt-4 leading-7 text-slate-300">{section.body}</p>

            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-6 text-slate-300"
                >
                  {bullet}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
