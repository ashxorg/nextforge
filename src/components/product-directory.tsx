"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { productCategories, type Product } from "@/types/product";

type SortOption = "popular" | "name" | "difficulty";
type PricingFilter = "All" | Product["pricing"];

type ProductDirectoryProps = {
  products: Product[];
};

const pricingOptions: PricingFilter[] = [
  "All",
  "Free",
  "Starter",
  "Pro",
  "Enterprise",
];

const difficultyRank: Record<Product["difficulty"], number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

function isPricingFilter(value: string | null): value is PricingFilter {
  return pricingOptions.includes(value as PricingFilter);
}

function isSortOption(value: string | null): value is SortOption {
  return value === "popular" || value === "name" || value === "difficulty";
}

function isCategoryFilter(value: string | null): boolean {
  return value === "All" || productCategories.includes(value as Product["category"]);
}

export function ProductDirectory({ products }: ProductDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialPricing = searchParams.get("pricing");
  const initialSort = searchParams.get("sort");
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(
    isCategoryFilter(initialCategory) && initialCategory ? initialCategory : "All",
  );
  const [pricing, setPricing] = useState<PricingFilter>(
    isPricingFilter(initialPricing) ? initialPricing : "All",
  );
  const [sort, setSort] = useState<SortOption>(
    isSortOption(initialSort) ? initialSort : "popular",
  );

  useEffect(() => {
    const params = new URLSearchParams();
    const trimmedQuery = query.trim();

    if (trimmedQuery) {
      params.set("q", trimmedQuery);
    }

    if (category !== "All") {
      params.set("category", category);
    }

    if (pricing !== "All") {
      params.set("pricing", pricing);
    }

    if (sort !== "popular") {
      params.set("sort", sort);
    }

    const nextUrl = params.toString() ? `${pathname}?${params}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [category, pathname, pricing, query, router, sort]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return products
      .filter((product) => {
        const matchesQuery =
          normalizedQuery.length === 0 ||
          [
            product.name,
            product.tagline,
            product.description,
            product.category,
          ].some((value) => value.toLowerCase().includes(normalizedQuery));
        const matchesCategory =
          category === "All" || product.category === category;
        const matchesPricing = pricing === "All" || product.pricing === pricing;

        return matchesQuery && matchesCategory && matchesPricing;
      })
      .sort((a, b) => {
        if (sort === "name") {
          return a.name.localeCompare(b.name);
        }

        if (sort === "difficulty") {
          return difficultyRank[a.difficulty] - difficultyRank[b.difficulty];
        }

        return b.popularity - a.popularity;
      });
  }, [category, pricing, products, query, sort]);

  const hasActiveFilters =
    query.trim().length > 0 || category !== "All" || pricing !== "All";

  function clearFilters() {
    setQuery("");
    setCategory("All");
    setPricing("All");
    setSort("popular");
  }

  return (
    <section className="mt-10">
      <div className="rounded-3xl border border-white/10 bg-slate-900 p-5">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-200">
              Search
            </span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, category, or use case"
              className="min-h-11 rounded-2xl border border-white/10 bg-slate-950 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
            />
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-200">
              Category
            </span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="min-h-11 rounded-2xl border border-white/10 bg-slate-950 px-4 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              <option value="All">All categories</option>
              {productCategories.map((currentCategory) => (
                <option key={currentCategory} value={currentCategory}>
                  {currentCategory}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-200">
              Pricing
            </span>
            <select
              value={pricing}
              onChange={(event) =>
                setPricing(event.target.value as PricingFilter)
              }
              className="min-h-11 rounded-2xl border border-white/10 bg-slate-950 px-4 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              {pricingOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All" ? "All pricing" : option}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-200">Sort</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="min-h-11 rounded-2xl border border-white/10 bg-slate-950 px-4 text-sm text-white outline-none transition focus:border-cyan-300"
            >
              <option value="popular">Popularity high to low</option>
              <option value="name">Name A-Z</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-300">
            Showing{" "}
            <span className="font-semibold text-white">
              {filteredProducts.length}
            </span>{" "}
            of {products.length} products
          </p>

          {hasActiveFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-3xl border border-dashed border-white/20 bg-white/[0.04] p-8 text-center">
          <h2 className="text-2xl font-bold text-white">No products found</h2>
          <p className="mt-3 text-slate-300">
            Try a different search term, category, pricing tier, or reset the
            filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 rounded-full bg-cyan-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
          >
            Reset directory
          </button>
        </div>
      )}
    </section>
  );
}
