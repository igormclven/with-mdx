# MDX.lab

Laboratorio visual para aprender MDX con Next.js 16, React 19 y TypeScript. Incluye guías MDX reales, una galería de componentes interactivos y un editor que compila en el navegador con un perfil de sintaxis seguro.

## Stack

- Next.js `16.5.3` · App Router · Turbopack
- React y React DOM `19.3.1`
- TypeScript `7.1.2` estricto
- MDX `3.1.1` · `@next/mdx 16.5.3`
- Tailwind CSS `4.3.5`
- Vitest `5.1.2` · Testing Library · Playwright `1.66.1`
- Oxlint `1.100.0` · Oxfmt `0.85.0`
- Node.js `26.15.1` · npm `12.2.3`

## Rutas

- `/` — portada y demostración.
- `/componentes` — galería de componentes utilizables en MDX.
- `/guias` — índice de aprendizaje.
- `/guias/configuracion` — integración de MDX en Next.js.
- `/guias/componentes` — componentes React dentro de MDX.
- `/guias/contenido` — registro tipado, rutas y metadatos.
- `/laboratorio` — editor MDX en vivo.

## Uso

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`.

### Scripts

```bash
npm run dev          # servidor de desarrollo
npm run build        # build de producción
npm run start        # servidor de producción
npm run typecheck    # tipos de rutas + TypeScript
npm run lint         # Oxlint
npm run format       # formatear
npm run format:check # comprobar formato
npm test             # pruebas unitarias y de componentes
npm run test:e2e     # Playwright contra build de producción
npm run audit        # auditoría de dependencias
npm run check        # formato, lint, tipos, pruebas y build
```

## Editor seguro

El editor compila MDX en el navegador mediante `@mdx-js/mdx`. Antes de evaluar el resultado, un validador AST aplica estas reglas:

- Markdown y GFM están permitidos.
- Se aceptan `Button`, `Counter`, `Callout`, `Tabs`, `Tab`, `CodeBlock` y `Badge`.
- Se aceptan etiquetas estructurales limitadas: `div`, `span`, `br`, `hr`, `section`, `details`, `summary`, `kbd`, `mark` y `a`.
- Se rechazan imports, exports, expresiones JavaScript, spreads, eventos, estilos inline, imágenes, `target` y URLs peligrosas.
- El borrador vive solo en memoria: no se guarda, no se comparte y no se envía a un servidor.
- Si un documento contiene errores, se conserva la última vista previa válida.

El MDX estático del repositorio es contenido confiable y puede importar componentes; el perfil restringido se aplica únicamente al texto introducido en el editor.

## Añadir contenido

1. Crea un archivo en `src/content`.
2. Importa su componente en `src/content/guides.ts`.
3. Añade un slug único y sus metadatos.
4. Ejecuta `npm run check`.

El índice, las rutas estáticas y el mapa del sitio se generan desde el mismo registro.

## Configuración

Copia `.env.example` a `.env.local` si necesitas una URL canónica:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.example
```

Sin esta variable, los metadatos utilizan `http://localhost:3000`.

## Decisiones de arquitectura

- `src/mdx-components.tsx` define el mapa global de componentes MDX.
- `src/content/guides.ts` es la fuente de verdad de las guías.
- `src/lib/mdx-security.ts` valida el AST del editor.
- `src/lib/mdx-templates.ts` contiene las plantillas y los límites del editor.
- No hay CMS, base de datos, servicios externos ni MDX remoto.
