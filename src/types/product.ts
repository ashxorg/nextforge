export const productCategories = [
  "AI Assistant",
  "Deployment",
  "Monitoring",
  "Security",
  "Data",
  "Design",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type ProductMetric = {
  label: string;
  value: string;
};

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: ProductCategory;
  pricing: "Free" | "Starter" | "Pro" | "Enterprise";
  popularity: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  bestFor: string;
  features: string[];
  highlights: string[];
  metrics: ProductMetric[];
};