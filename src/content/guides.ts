import type { MDXContent } from "mdx/types";

import Configuracion from "./configuracion.mdx";
import Componentes from "./componentes.mdx";
import Contenido from "./contenido.mdx";

export type GuideLevel = "inicial" | "intermedio";

export type GuideMeta = {
  slug: "configuracion" | "componentes" | "contenido";
  title: string;
  description: string;
  order: number;
  level: GuideLevel;
  topics: string[];
};

export type GuideEntry = GuideMeta & {
  Content: MDXContent;
};

export const guides: GuideEntry[] = [
  {
    slug: "configuracion",
    title: "Configura MDX en Next.js",
    description:
      "Instala la integración oficial, configura Turbopack y crea tu primera página MDX.",
    order: 1,
    level: "inicial",
    topics: ["Next.js 16", "MDX 3", "Turbopack"],
    Content: Configuracion,
  },
  {
    slug: "componentes",
    title: "Componentes que viven dentro de MDX",
    description: "Contadores, pestañas y llamadas de atención con estado, props y accesibilidad.",
    order: 2,
    level: "inicial",
    topics: ["React 19", "Estado", "Accesibilidad"],
    Content: Componentes,
  },
  {
    slug: "contenido",
    title: "Contenido, rutas y metadatos",
    description:
      "Construye un registro tipado y genera rutas estáticas sin CMS ni runtime de archivos.",
    order: 3,
    level: "intermedio",
    topics: ["Rutas", "Metadatos", "TypeScript"],
    Content: Contenido,
  },
];

export function getGuideBySlug(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
