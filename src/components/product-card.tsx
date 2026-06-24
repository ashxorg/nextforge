import Link from "next/link";
import { SaveProductButton } from "@/components/save-product-button";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.07]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-cyan-300">
            {product.category}
          </p>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
            {product.name}
          </h2>
        </div>

        <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
          {product.pricing}
        </span>
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-200">
        {product.tagline}
      </p>

      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-400">
        {product.description}
      </p>

      <div className="mt-5 grid gap-3">
        {product.metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex items-center justify-between rounded-2xl bg-slate-950/60 px-4 py-3"
          >
            <span className="text-xs text-slate-500">{metric.label}</span>
            <span className="text-sm font-semibold text-slate-200">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {product.highlights.slice(0, 2).map((highlight) => (
          <span
            key={highlight}
            className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200"
          >
            {highlight}
          </span>
        ))}
      </div>

      <div className="mt-auto flex flex-wrap gap-3 pt-6">
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition group-hover:bg-cyan-300"
        >
          View details
        </Link>

        <SaveProductButton slug={product.slug} />
      </div>
    </article>
  );
}
