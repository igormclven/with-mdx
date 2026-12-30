"use client";

import { useState } from "react";

type CounterProps = {
  label?: string;
  initial?: number | string;
};

function parseInitial(value: number | string | undefined) {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.trunc(value);
  }
  if (typeof value === "string") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return Math.trunc(parsed);
  }
  return 0;
}

export function Counter({ label = "Contador", initial }: CounterProps) {
  const [count, setCount] = useState(() => parseInitial(initial));

  return (
    <div className="not-prose my-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-[var(--foreground)]">{label}</p>
          <p className="mt-1 text-xs text-[var(--muted)]">Estado de React viviendo dentro de MDX</p>
        </div>
        <output
          className="min-w-20 rounded-xl bg-[var(--surface-muted)] px-4 py-2 text-center font-mono text-2xl font-black text-[var(--accent-strong)]"
          aria-live="polite"
        >
          {count}
        </output>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          className="button-secondary"
          onClick={() => setCount((value) => value - 1)}
          aria-label="Restar uno"
        >
          −1
        </button>
        <button
          type="button"
          className="button-primary"
          onClick={() => setCount((value) => value + 1)}
          aria-label="Sumar uno"
        >
          +1
        </button>
        <button type="button" className="button-ghost" onClick={() => setCount(0)}>
          Reiniciar
        </button>
      </div>
    </div>
  );
}
