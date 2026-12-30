import type { Metadata, Viewport } from "next";

import { SiteShell } from "@/components/site-shell";
import { ThemeScript } from "@/components/theme-script";
import "../styles/globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MDX.lab — Markdown que se vuelve interactivo",
    template: "%s · MDX.lab",
  },
  description:
    "Laboratorio visual para aprender MDX con Next.js: componentes React, guías prácticas y un editor seguro en el navegador.",
  applicationName: "MDX.lab",
  openGraph: {
    title: "MDX.lab — Markdown que se vuelve interactivo",
    description: "Componentes, guías y un editor MDX seguro para experimentar en el navegador.",
    locale: "es_ES",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f5ff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0a16" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
