export type MdxTemplate = {
  id: "bienvenida" | "componentes" | "markdown";
  label: string;
  source: string;
};

export const MAX_MDX_LENGTH = 20_000;
export const MDX_DEBOUNCE_MS = 350;

export const mdxTemplates: MdxTemplate[] = [
  {
    id: "bienvenida",
    label: "Bienvenida",
    source: `# Hola desde MDX

Esto es **Markdown** con React dentro.

<Counter label="Una pequeña demo" initial="3" />

<Callout tone="info" title="Todo en el navegador">
  El editor valida el documento antes de compilarlo.
</Callout>`,
  },
  {
    id: "componentes",
    label: "Componentes",
    source: `# Componentes interactivos

MDX permite montar React sin escribir una página completa.

<Tabs>
  <Tab title="Markdown">Sintaxis sencilla para escribir.</Tab>
  <Tab title="React">Componentes con estado y props.</Tab>
</Tabs>

<Counter label="Cuenta las pruebas" />

<Badge>MDX 3</Badge> <Badge>React 19</Badge>`,
  },
  {
    id: "markdown",
    label: "Markdown",
    source: `# Markdown extendido

## Lista de tareas

- [x] Instalar Next.js
- [x] Configurar MDX
- [ ] Crear algo interesante

## Tabla

| Pieza | Lenguaje |
| --- | --- |
| Página | MDX |
| Estado | React |
| Tipos | TypeScript |

## Código

\`\`\`ts
const message = "Hola desde MDX";
console.log(message);
\`\`\``,
  },
];
