"use client";

import { useMemo, useState } from "react";
import type { Product } from "@/types/product";

type CompareProductsProps = {
  products: Product[];
};

const maxSelectedProducts = 3;

export function CompareProducts({ products }: CompareProductsProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);

  const selectedProducts = useMemo(
    () =>
      selectedSlugs
        .map((slug) => products.find((product) => product.slug === slug))
        .filter((product): product is Product => Boolean(product)),
    [products, selectedSlugs],
  );

  function toggleProduct(slug: string) {
    setSelectedSlugs((currentSlugs) => {
      if (currentSlugs.includes(slug)) {
        return currentSlugs.filter((currentSlug) => currentSlug !== slug);
      }

      if (currentSlugs.length >= maxSelectedProducts) {
        return currentSlugs;
      }

      return [...currentSlugs, slug];
    });
  }

  const selectionLimitReached = selectedSlugs.length >= maxSelectedProducts;

  return (
    <section className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
      <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-white">Select products</h2>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-300">
            {selectedSlugs.length}/{maxSelectedProducts}
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Choose 2 to 3 products to compare core positioning, pricing, and
          capabilities.
        </p>

        {selectionLimitReached ? (
          <p className="mt-4 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-4 py-3 text-sm text-cyan-100">
            You can compare up to three products. Unselect one to choose
            another.
          </p>
        ) : null}

        <div className="mt-5 grid gap-3">
          {products.map((product) => {
            const selected = selectedSlugs.includes(product.slug);
            const disabled = !selected && selectionLimitReached;

            return (
              <button
                key={product.slug}
                type="button"
                onClick={() => toggleProduct(product.slug)}
                disabled={disabled}
                aria-pressed={selected}
                className={`rounded-2xl border px-4 py-3 text-left transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
                  selected
                    ? "border-cyan-300 bg-cyan-300/10 text-white"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:bg-white/[0.07]"
                } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
              >
                <span className="block font-semibold">{product.name}</span>
                <span className="mt-1 block text-sm text-slate-400">
                  {product.category} · {product.pricing}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-white">Comparison</h2>
            <p className="mt-2 text-sm text-slate-400">
              {selectedProducts.length >= 2
                ? "Compare product fit across the static catalog."
                : "Select at least two products to build a comparison table."}
            </p>
          </div>

          {selectedSlugs.length > 0 ? (
            <button
              type="button"
              onClick={() => setSelectedSlugs([])}
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Clear
            </button>
          ) : null}
        </div>

        {selectedProducts.length >= 2 ? (
          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr>
                  <th className="sticky left-0 z-10 rounded-tl-2xl border border-white/10 bg-slate-950 px-4 py-3 text-slate-300">
                    Attribute
                  </th>
                  {selectedProducts.map((product, index) => (
                    <th
                      key={product.slug}
                      className={`border-y border-r border-white/10 bg-slate-950 px-4 py-3 text-white ${
                        index === selectedProducts.length - 1
                          ? "rounded-tr-2xl"
                          : ""
                      }`}
                    >
                      {product.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <CompareRow
                  label="Category"
                  values={selectedProducts.map((product) => product.category)}
                />
                <CompareRow
                  label="Pricing"
                  values={selectedProducts.map((product) => product.pricing)}
                />
                <CompareRow
                  label="Difficulty"
                  values={selectedProducts.map((product) => product.difficulty)}
                />
                <CompareRow
                  label="Popularity"
                  values={selectedProducts.map(
                    (product) => `${product.popularity}/100`,
                  )}
                />
                <CompareRow
                  label="Best for"
                  values={selectedProducts.map((product) => product.bestFor)}
                />
                <CompareRow
                  label="Features"
                  values={selectedProducts.map((product) =>
                    product.features.join(", "),
                  )}
                  isLast
                />
              </tbody>
            </table>
          </div>
        ) : (
          <div className="mt-6 rounded-3xl border border-dashed border-white/20 bg-slate-950/50 p-8 text-center">
            <h3 className="text-2xl font-bold text-white">
              Build a side-by-side view
            </h3>
            <p className="mt-3 text-slate-300">
              Pick products from the list to compare categories, pricing,
              difficulty, popularity, ideal use cases, and features.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function CompareRow({
  label,
  values,
  isLast = false,
}: {
  label: string;
  values: string[];
  isLast?: boolean;
}) {
  return (
    <tr>
      <th
        className={`sticky left-0 z-10 border-x border-b border-white/10 bg-slate-950 px-4 py-3 align-top text-slate-300 ${
          isLast ? "rounded-bl-2xl" : ""
        }`}
      >
        {label}
      </th>
      {values.map((value, index) => (
        <td
          key={`${label}-${index}`}
          className={`border-b border-r border-white/10 bg-slate-900 px-4 py-3 align-top leading-6 text-slate-300 ${
            isLast && index === values.length - 1 ? "rounded-br-2xl" : ""
          }`}
        >
          {value}
        </td>
      ))}
    </tr>
  );
}
