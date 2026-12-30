"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="page-width grid min-h-[60vh] place-items-center py-16 text-center">
      <div className="surface max-w-xl rounded-3xl p-8">
        <h1 className="text-3xl font-black tracking-tight">Algo salió mal</h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
          No se pudo renderizar esta parte del laboratorio. Puedes intentarlo de nuevo.
        </p>
        <Button className="mt-6" onClick={reset}>
          Reintentar
        </Button>
      </div>
    </section>
  );
}
