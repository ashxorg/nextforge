import type { DocItem } from "@/types/docs";

export const docs: DocItem[] = [
  {
    slug: "getting-started",
    title: "Getting Started",
    description:
      "Learn how NextForge is organized and how the static product hub fits together.",
    category: "Foundations",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Project purpose",
        body: "NextForge is a portfolio-sized product and documentation hub for fictional developer tools. It is designed to demonstrate practical App Router patterns without needing a backend.",
        bullets: [
          "Local TypeScript data powers the catalog",
          "Pages render through Server Components by default",
          "Interactive features are isolated to Client Components",
        ],
      },
      {
        heading: "Core workflow",
        body: "Start with the product directory, open a product detail page, then move into product-specific docs or the general documentation hub.",
      },
    ],
  },
  {
    slug: "routing",
    title: "Routing",
    description:
      "Understand the static, dynamic, nested, and catch-all routes used by the project.",
    category: "Architecture",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Route structure",
        body: "The app uses the App Router with route folders under src/app. Product pages use a dynamic segment, product documentation is nested, and general docs use a catch-all segment.",
        bullets: [
          "/products lists the catalog",
          "/products/[slug] renders product details",
          "/products/[slug]/docs renders nested product docs",
          "/docs/[...slug] renders general documentation",
        ],
      },
      {
        heading: "Static paths",
        body: "Dynamic routes are generated from local data with generateStaticParams so the site stays static-first and predictable.",
      },
    ],
  },
  {
    slug: "static-data",
    title: "Static Data",
    description:
      "See how local TypeScript data keeps the product catalog typed, portable, and easy to review.",
    category: "Foundations",
    readingTime: "4 min read",
    sections: [
      {
        heading: "Typed records",
        body: "Product and documentation content is stored in local arrays and typed with shared TypeScript definitions.",
        bullets: [
          "No database is required",
          "No API route is required",
          "Build-time data access stays simple",
        ],
      },
      {
        heading: "Lookup helpers",
        body: "Small library functions expose common reads such as finding products by slug, sorting featured products, and loading docs by slug.",
      },
    ],
  },
  {
    slug: "product-pages",
    title: "Product Pages",
    description:
      "Review how product detail pages combine metadata, static generation, related products, and nested docs.",
    category: "Products",
    readingTime: "6 min read",
    sections: [
      {
        heading: "Detail pages",
        body: "Each product detail page is generated from its slug and includes category, pricing, difficulty, metrics, features, highlights, and related products.",
        bullets: [
          "generateMetadata creates product-specific titles",
          "notFound handles unknown product slugs",
          "Related products reuse the product card component",
        ],
      },
      {
        heading: "Nested documentation",
        body: "Product docs live below the product route, which demonstrates nested route structure while keeping content derived from the same local product data.",
      },
    ],
  },
  {
    slug: "client-interactivity",
    title: "Client Interactivity",
    description:
      "Learn where Client Components are used for local UI state, search params, and browser storage.",
    category: "Interactivity",
    readingTime: "5 min read",
    sections: [
      {
        heading: "Client boundaries",
        body: "Most pages remain Server Components. Client Components are introduced only where browser APIs or interactive state are needed.",
        bullets: [
          "Product filtering uses URL search params",
          "Saved products use localStorage",
          "Comparison selections use local UI state",
        ],
      },
      {
        heading: "Static-first behavior",
        body: "Interactivity enhances the static pages in the browser while the primary content still comes from local data.",
      },
    ],
  },
  {
    slug: "deployment",
    title: "Deployment",
    description:
      "Prepare the static-first app for production build checks and portfolio review.",
    category: "Release",
    readingTime: "3 min read",
    sections: [
      {
        heading: "Build readiness",
        body: "The project is structured to pass the Next.js production build using local data and route-level file conventions.",
        bullets: [
          "Run npm run build before review",
          "Keep route metadata accurate",
          "Avoid runtime dependencies that require a backend",
        ],
      },
      {
        heading: "Portfolio framing",
        body: "NextForge is positioned as a polished learning project that demonstrates App Router fluency, static generation, and thoughtful UI composition.",
      },
    ],
  },
];
