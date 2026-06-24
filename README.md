# NextForge

NextForge is a static-first Next.js App Router project that presents a fictional catalog of developer tools, product documentation, comparison workflows, and browser-local saved products.

## Why This Project Exists

This project is built as a medium-level portfolio piece for demonstrating practical Next.js application structure without relying on a backend. It focuses on routing, static generation, metadata, reusable components, and client-side interactivity that works on top of local TypeScript data.

## Features

- Static product directory powered by typed local data
- Product detail pages generated from dynamic slugs
- Product-specific nested documentation pages
- General documentation hub with catch-all docs routes
- Search, category filtering, pricing filtering, and sorting
- URL-synced product directory filters
- Product comparison workflow for 2 to 3 products
- Saved products using localStorage
- Route-level loading states
- Route-level error boundaries
- Global and product-level not-found pages
- Responsive app shell, header, footer, cards, and content layouts

## Next.js Concepts Demonstrated

- App Router file conventions
- Server Components by default
- Client Components for browser-only state
- Dynamic routes with `generateStaticParams`
- Catch-all routes with `/docs/[...slug]`
- Nested routes with `/products/[slug]/docs`
- Static generation from local data
- Route metadata with `metadata` and `generateMetadata`
- URL search params with `useSearchParams`
- Navigation hooks with `useRouter` and `usePathname`
- `notFound()` handling
- `loading.tsx` route fallbacks
- `error.tsx` route boundaries

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Local TypeScript data
- localStorage

## Folder Structure

```text
src/
  app/
    compare/
    docs/
      [...slug]/
    products/
      [slug]/
        docs/
    saved/
    pricing/
  components/
  data/
  lib/
  types/
```

## Static-First Architecture

NextForge keeps content in local TypeScript modules under `src/data`. Server pages read that data through small helpers in `src/lib`, then render static pages through the App Router. Dynamic product and documentation routes are generated at build time with `generateStaticParams`.

Interactive features are added only where the browser is required. Product filters use URL search params in a Client Component, saved products use localStorage, and comparison state is held locally in the browser.

There is no backend, database, authentication, payment flow, API route, server action, or external data service.

## Routes

- `/` - Project overview and featured products
- `/products` - Searchable, filterable, sortable product directory
- `/products/[slug]` - Static product detail page
- `/products/[slug]/docs` - Nested product documentation
- `/docs` - Documentation landing page
- `/docs/[...slug]` - Catch-all documentation article route
- `/compare` - Product comparison workflow
- `/saved` - Browser-local saved products
- `/pricing` - Static pricing cards

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Build

```bash
npm run build
```

## What Was Learned

- How to model static product and documentation data with TypeScript
- How to keep pages as Server Components while isolating browser behavior
- How App Router dynamic, nested, and catch-all routes fit together
- How URL state improves shareability for client-side filters
- How localStorage can add persistence without changing the static architecture
- How loading, error, and not-found files improve route resilience

## Future Improvements

- Add keyboard-focused comparison shortcuts
- Add richer documentation navigation within articles
- Add persisted compare selections through URL params
- Add automated accessibility checks
- Add component-level tests for client workflows

## Resume Bullets

- Built a static-first Next.js App Router catalog with dynamic product pages, nested routes, catch-all documentation routes, and typed local data.
- Implemented client-side search, filtering, sorting, URL-synced state, comparison workflows, and localStorage saved products without a backend.
- Added production-oriented route metadata, loading states, error boundaries, not-found pages, and responsive UI polish.
