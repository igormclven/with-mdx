import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Callout } from "@/components/ui/callout";
import { CodeBlock } from "@/components/ui/code-block";
import { Counter } from "@/components/ui/counter";
import { DemoCard } from "@/components/ui/demo-card";
import { PageHeader } from "@/components/ui/page-header";

const editorExample = `# Hola desde MDX

Esto es **Markdown** con React dentro.

<Counter label="Una pequeña demo" />

<Callout tone="info">
  El editor valida la sintaxis antes de compilarla.
</Callout>`;

export default function HomePage() {
  return (
    <>
      <PageHeader
        eyebrow="Markdown + React, sin fricción"
        title={
          <>
            Markdown que se vuelve <span className="gradient-text">interactivo.</span>
          </>
        }
        description="Un laboratorio visual para aprender MDX con Next.js 16. Lee guías reales, explora componentes React y prueba tus ideas en un editor seguro."
      >
        <Link href="/laboratorio" className="button-primary">
          Probar el editor
        </Link>
        <Link href="/guias" className="button-secondary">
          Explorar las guías
        </Link>
      </PageHeader>

      <section className="page-width grid gap-4 py-4 md:grid-cols-3">
        {[
          ["01", "Escribe Markdown", "Párrafos, listas, tablas y código con GFM."],
          ["02", "Añade React", "Componentes con estado directamente en el documento."],
          ["03", "Compila con seguridad", "Un editor que rechaza código arbitrario."],
        ].map(([number, title, description]) => (
          <article key={number} className="surface rounded-3xl p-5">
            <span className="font-mono text-xs font-bold text-[var(--accent)]">{number}</span>
            <h2 className="mt-3 text-lg font-extrabold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{description}</p>
          </article>
        ))}
      </section>

      <section className="page-width grid items-start gap-5 py-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="surface overflow-hidden rounded-[2rem] p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-rose-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
            </div>
            <Badge>Vista previa</Badge>
          </div>
          <article className="prose-mdx rounded-2xl bg-[var(--surface-solid)] p-5 sm:p-7">
            <h1>Hola desde MDX</h1>
            <p>
              Esto es <strong>Markdown</strong> con React dentro.
            </p>
            <Counter label="Una pequeña demo" />
            <Callout tone="info">El editor valida la sintaxis antes de compilarla.</Callout>
          </article>
        </div>

        <div className="min-w-0 space-y-4">
          <CodeBlock code={editorExample} language="mdx" title="tu-primera-pagina.mdx" />
          <div className="surface rounded-3xl p-5">
            <h2 className="text-lg font-extrabold">Un ejemplo pequeño y profundo</h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              El repositorio demuestra las dos formas de usar MDX en Next.js: páginas MDX directas y
              contenido importado desde un registro tipado.
            </p>
          </div>
        </div>
      </section>

      <section className="page-width py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Dentro del laboratorio</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight">Aprende haciendo</h2>
          </div>
          <Link href="/componentes" className="button-secondary">
            Ver todos los componentes
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <DemoCard
            title="Editor en vivo"
            description="Escribe MDX y observa el resultado sin enviar datos a ningún servidor."
          >
            <Link href="/laboratorio" className="button-primary">
              Abrir laboratorio
            </Link>
          </DemoCard>
          <DemoCard
            title="Guías prácticas"
            description="Tres recorridos cortos por configuración, componentes y contenido."
          >
            <Link href="/guias" className="button-secondary">
              Leer guías
            </Link>
          </DemoCard>
          <DemoCard
            title="Galería React"
            description="Componentes accesibles que puedes reutilizar dentro de tus documentos."
          >
            <Link href="/componentes" className="button-secondary">
              Explorar galería
            </Link>
          </DemoCard>
        </div>
      </section>
    </>
  );
}
