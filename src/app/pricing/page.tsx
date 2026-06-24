import type { Metadata } from "next";

const pricingPlans = [
  {
    name: "Starter",
    price: "$19",
    description: "For small static product catalogs and portfolio builds.",
    features: ["Static pages", "Product directory", "Docs hub"],
  },
  {
    name: "Pro",
    price: "$49",
    description: "For richer demos with comparison and saved-item workflows.",
    features: ["Client filters", "Compare workflow", "Saved products"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For architecture reviews and larger documentation systems.",
    features: ["Nested routes", "Metadata strategy", "Build readiness"],
  },
];

export const metadata: Metadata = {
  title: "Pricing",
  description: "Compare fake pricing plans for the NextForge product hub.",
};

export default function PricingPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
        Pricing
      </p>

      <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
        Simple static pricing
      </h1>

      <p className="mt-4 max-w-2xl text-slate-300">
        Pricing is represented as local static content. There are no payments,
        checkout flows, customer accounts, backend services, or databases.
      </p>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {pricingPlans.map((plan) => (
          <article
            key={plan.name}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"
          >
            <p className="text-sm font-semibold text-cyan-300">{plan.name}</p>
            <h2 className="mt-4 text-4xl font-bold text-white">
              {plan.price}
            </h2>
            <p className="mt-4 min-h-20 text-sm leading-6 text-slate-400">
              {plan.description}
            </p>

            <ul className="mt-6 grid gap-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="rounded-2xl border border-white/10 bg-slate-950/60 px-4 py-3 text-sm text-slate-300"
                >
                  {feature}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}
