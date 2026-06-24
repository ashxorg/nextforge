import type { Product } from "@/types/product";

export type ProductDocSection = {
  title: string;
  body: string;
  bullets: string[];
};

export function getProductDocSections(product: Product): ProductDocSection[] {
  return [
    {
      title: "Overview",
      body: `${product.name} is designed for ${product.bestFor.toLowerCase()}. This documentation page explains the product purpose, main workflow, and ideal usage pattern.`,
      bullets: [
        product.tagline,
        `Category: ${product.category}`,
        `Difficulty level: ${product.difficulty}`,
      ],
    },
    {
      title: "Core workflow",
      body: `The main workflow focuses on helping users move from a clear problem to a structured outcome using ${product.name}.`,
      bullets: product.features,
    },
    {
      title: "Best practices",
      body: `Use ${product.name} when you want a focused tool that supports practical developer productivity without requiring backend setup.`,
      bullets: product.highlights,
    },
    {
      title: "Static-first architecture",
      body: `In this project, ${product.name} is rendered from local TypeScript data. There is no backend, database, API route, authentication, or server action.`,
      bullets: [
        "Product content comes from local static data",
        "The page is generated through the App Router",
        "The route is nested under the dynamic product route",
      ],
    },
  ];
}