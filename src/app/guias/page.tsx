import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/page-header";
import { guides } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guías",
  description: "Tres guías prácticas para dominar MDX con Next.js, React y TypeScript.",
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ruta de aprendizaje"
        title={
          <>
            De cero a un documento <span className="gradient-text">vivo.</span>
          </>
        }
        description="Tres guías cortas y acumulativas. Empieza por la configuración, descubre los componentes y termina construyendo un sistema de contenido tipado."
      />
      <section className="page-width grid gap-4">
        {guides.map((guide) => (
          <Link
            key={guide.slug}
            href={`/guias/${guide.slug}`}
            className="surface group grid gap-5 rounded-3xl p-6 transition-transform hover:-translate-y-1 sm:grid-cols-[auto_1fr_auto] sm:items-center"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-500 font-mono text-lg font-black text-white">
              {String(guide.order).padStart(2, "0")}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-extrabold tracking-tight group-hover:text-[var(--accent-strong)]">
                  {guide.title}
                </h2>
                <Badge>{guide.level}</Badge>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {guide.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {guide.topics.map((topic) => (
                  <Badge key={topic}>{topic}</Badge>
                ))}
              </div>
            </div>
            <span
              aria-hidden="true"
              className="text-2xl text-[var(--accent)] transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        ))}
      </section>
    </>
  );
}
