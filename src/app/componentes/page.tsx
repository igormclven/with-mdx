import type { Metadata } from "next";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { CodeBlock } from "@/components/ui/code-block";
import { Counter } from "@/components/ui/counter";
import { DemoCard } from "@/components/ui/demo-card";
import { PageHeader } from "@/components/ui/page-header";
import { Tab, Tabs } from "@/components/ui/tabs";

export const metadata: Metadata = {
  title: "Componentes",
  description: "Componentes React accesibles y reutilizables dentro de documentos MDX.",
};

const examples = {
  counter: `<Counter label="Prueba el contador" initial={3} />`,
  callout: `<Callout tone="info" title="Ten en cuenta">
  Este bloque se renderiza como React.
</Callout>`,
  tabs: `<Tabs>
  <Tab title="Markdown">Contenido simple.</Tab>
  <Tab title="React">Contenido interactivo.</Tab>
</Tabs>`,
};

export default function ComponentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="System design para MDX"
        title={
          <>
            Componentes pequeños, <span className="gradient-text">posibilidades grandes.</span>
          </>
        }
        description="Cada pieza está escrita en TypeScript, funciona con React 19 y puede utilizarse dentro de un documento MDX."
      >
        <Link href="/laboratorio" className="button-primary">
          Probarlos en el editor
        </Link>
        <Link href="/guias/componentes" className="button-secondary">
          Leer la guía
        </Link>
      </PageHeader>

      <section className="page-width grid gap-4 md:grid-cols-2">
        <DemoCard
          title="Counter"
          description="Estado local con controles accesibles y salida anunciada."
        >
          <Counter label="Prueba el contador" initial={3} />
          <CodeBlock code={examples.counter} language="mdx" title="Counter" />
        </DemoCard>

        <DemoCard
          title="Callout"
          description="Destaca información sin depender únicamente del color."
        >
          <Callout tone="info" title="Ten en cuenta">
            Este bloque se renderiza como React dentro de MDX.
          </Callout>
          <CodeBlock code={examples.callout} language="mdx" title="Callout" />
        </DemoCard>

        <DemoCard
          title="Tabs"
          description="Muestra variantes relacionadas en una interfaz compacta."
        >
          <Tabs>
            <Tab title="Markdown">Contenido simple con sintaxis Markdown.</Tab>
            <Tab title="React">Contenido interactivo con componentes.</Tab>
          </Tabs>
          <CodeBlock code={examples.tabs} language="mdx" title="Tabs" />
        </DemoCard>

        <DemoCard
          title="Button y Badge"
          description="Primitivas visuales coherentes con el resto del laboratorio."
        >
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
            <Button variant="primary">Acción principal</Button>
            <Button variant="secondary">Secundaria</Button>
            <Button variant="ghost">Sutil</Button>
            <Badge>MDX 3</Badge>
          </div>
          <CodeBlock
            code={`<Button variant="primary">Acción principal</Button>\n<Badge>MDX 3</Badge>`}
            language="mdx"
            title="Primitivas"
          />
        </DemoCard>
      </section>

      <section className="page-width py-12">
        <div className="surface rounded-[2rem] p-6 sm:p-8">
          <h2 className="text-2xl font-black tracking-tight">Contrato del editor</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
            El editor en vivo permite Markdown y JSX estructural, pero bloquea imports, expresiones,
            eventos, estilos inline y componentes desconocidos. La interactividad se consigue
            mediante componentes permitidos, no ejecutando código del visitante.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Counter", "Callout", "Tabs", "Tab", "CodeBlock", "Badge", "Button"].map((name) => (
              <Badge key={name}>{name}</Badge>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
