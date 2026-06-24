"use client";

import { useEffect, useState } from "react";

type SaveProductButtonProps = {
  slug: string;
};

const storageKey = "nextforge:saved-products";
const savedProductsChangedEvent = "nextforge:saved-products-changed";

function readSavedProducts(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const value = window.localStorage.getItem(storageKey);
    const parsedValue = value ? JSON.parse(value) : [];

    return Array.isArray(parsedValue)
      ? parsedValue.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

function writeSavedProducts(slugs: string[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(slugs));
  window.dispatchEvent(new Event(savedProductsChangedEvent));
}

export function SaveProductButton({ slug }: SaveProductButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    function syncSavedState() {
      setSaved(readSavedProducts().includes(slug));
    }

    syncSavedState();
    window.addEventListener("storage", syncSavedState);
    window.addEventListener(savedProductsChangedEvent, syncSavedState);

    return () => {
      window.removeEventListener("storage", syncSavedState);
      window.removeEventListener(savedProductsChangedEvent, syncSavedState);
    };
  }, [slug]);

  function toggleSaved() {
    const savedProducts = readSavedProducts();
    const nextSavedProducts = savedProducts.includes(slug)
      ? savedProducts.filter((savedSlug) => savedSlug !== slug)
      : [...savedProducts, slug];

    writeSavedProducts(nextSavedProducts);
    setSaved(nextSavedProducts.includes(slug));
  }

  return (
    <button
      type="button"
      onClick={toggleSaved}
      aria-pressed={saved}
      className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-cyan-300 ${
        saved
          ? "border-cyan-300 bg-cyan-300 text-slate-950 hover:bg-cyan-200"
          : "border-white/15 text-white hover:bg-white/10"
      }`}
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}
