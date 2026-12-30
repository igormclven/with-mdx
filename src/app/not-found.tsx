import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-width grid min-h-[60vh] place-items-center py-16 text-center">
      <div>
        <p className="font-mono text-sm font-bold text-[var(--accent)]">404</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
          Esta página no existe
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[var(--muted)]">
          Puede que el enlace haya cambiado o que el documento todavía no esté en el laboratorio.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="button-primary">
            Volver al inicio
          </Link>
          <Link href="/guias" className="button-secondary">
            Ver guías
          </Link>
        </div>
      </div>
    </section>
  );
}
