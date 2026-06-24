import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getAllDocs, getDocBySlug } from "@/lib/docs";

type DocsCatchAllPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

function getSingleDocSlug(slug: string[]): string | undefined {
  if (slug.length !== 1) {
    return undefined;
  }

  return slug[0];
}

export function generateStaticParams() {
  return getAllDocs().map((doc) => ({
    slug: [doc.slug],
  }));
}

export async function generateMetadata({
  params,
}: DocsCatchAllPageProps): Promise<Metadata> {
  const { slug } = await params;
  const docSlug = getSingleDocSlug(slug);
  const doc = docSlug ? getDocBySlug(docSlug) : undefined;

  if (!doc) {
    return {
      title: "Documentation Not Found",
      description: "The requested documentation page could not be found.",
    };
  }

  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocsCatchAllPage({
  params,
}: DocsCatchAllPageProps) {
  const { slug } = await params;
  const docSlug = getSingleDocSlug(slug);
  const doc = docSlug ? getDocBySlug(docSlug) : undefined;

  if (!doc) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Docs", href: "/docs" },
            { label: doc.title },
          ]}
        />
      </div>

      <article>
        <header className="rounded-3xl border border-white/10 bg-white/[0.04] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            {doc.category}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
            {doc.title}
          </h1>

          <p className="mt-5 text-lg leading-8 text-slate-300">
            {doc.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">
              {doc.category}
            </span>

            <span className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-300">
              {doc.readingTime}
            </span>
          </div>
        </header>

        <section className="mt-10 grid gap-6">
          {doc.sections.map((section, index) => (
            <section
              key={section.heading}
              className="rounded-3xl border border-white/10 bg-slate-900 p-6"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold text-white">
                  {section.heading}
                </h2>

                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-slate-400">
                  Section {index + 1}
                </span>
              </div>

              <p className="mt-4 leading-7 text-slate-300">{section.body}</p>

              {section.bullets && section.bullets.length > 0 ? (
                <ul className="mt-6 grid gap-3">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm leading-6 text-slate-300"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </section>
      </article>
    </main>
  );
}
