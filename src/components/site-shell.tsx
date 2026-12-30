import Link from "next/link";

import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "/componentes", label: "Componentes" },
  { href: "/guias", label: "Guías" },
  { href: "/laboratorio", label: "Laboratorio" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[color-mix(in_srgb,var(--background)_82%,transparent)] backdrop-blur-xl">
        <div className="page-width flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-2.5 font-extrabold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-violet-600 via-fuchsia-500 to-cyan-400 text-sm text-white shadow-lg shadow-violet-500/25 transition-transform group-hover:-rotate-6">
              M
            </span>
            <span>
              MDX<span className="gradient-text">.lab</span>
            </span>
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-2 text-sm font-semibold text-[var(--muted)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/laboratorio" className="button-primary hidden sm:inline-flex">
              Abrir editor
            </Link>
          </div>
        </div>
        <nav
          aria-label="Navegación móvil"
          className="flex gap-1 overflow-x-auto border-t border-[var(--border)] px-4 py-2 md:hidden"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-bold text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--foreground)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-20 border-t border-[var(--border)]">
        <div className="page-width flex flex-col gap-4 py-8 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Un laboratorio pequeño para entender MDX a fondo.</p>
          <p className="font-mono text-xs">Next.js 16 · React 19 · MDX 3</p>
        </div>
      </footer>
    </div>
  );
}
