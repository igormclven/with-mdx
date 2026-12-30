import type { ReactNode } from "react";

type CalloutProps = {
  tone?: string;
  title?: string;
  children: ReactNode;
};

const tones: Record<string, { label: string; className: string }> = {
  info: {
    label: "Información",
    className: "border-violet-400/40 bg-violet-500/10 text-violet-700 dark:text-violet-200",
  },
  success: {
    label: "Consejo",
    className: "border-emerald-400/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200",
  },
  warning: {
    label: "Atención",
    className: "border-amber-400/40 bg-amber-500/10 text-amber-800 dark:text-amber-200",
  },
};

export function Callout({ tone = "info", title, children }: CalloutProps) {
  const safeTone = tones[tone] ? tone : "info";
  const style = tones[safeTone];

  return (
    <aside className={`not-prose my-6 rounded-2xl border p-5 ${style.className}`}>
      <p className="text-sm font-extrabold">{title ?? style.label}</p>
      <div className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{children}</div>
    </aside>
  );
}
