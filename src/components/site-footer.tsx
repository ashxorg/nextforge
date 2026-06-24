import Link from "next/link";
import { mainNavLinks } from "@/lib/navigation";

const nextSkills = [
  "App Router",
  "Static Generation",
  "Dynamic Routes",
  "SEO Metadata",
  "Client Components",
  "LocalStorage",
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-slate-950">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 md:grid-cols-[1.3fr_0.7fr_0.7fr]">
        <div>
          <h2 className="text-lg font-bold text-white">NextForge</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            A medium-level Next.js project built to demonstrate routing,
            rendering, static data, SEO, interactivity, and clean component
            architecture without a backend or database.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Routes
          </h3>

          <div className="mt-4 flex flex-col gap-3">
            {mainNavLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 transition hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
            Skills shown
          </h3>

          <div className="mt-4 flex flex-col gap-3">
            {nextSkills.map((skill) => (
              <p key={skill} className="text-sm text-slate-400">
                {skill}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Built with Next.js, TypeScript, and Tailwind CSS.</p>
          <p>No backend. No database. Local static data only.</p>
        </div>
      </div>
    </footer>
  );
}