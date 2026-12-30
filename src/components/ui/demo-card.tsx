import type { ReactNode } from "react";

type DemoCardProps = {
  title: string;
  description: string;
  children: ReactNode;
};

export function DemoCard({ title, description, children }: DemoCardProps) {
  return (
    <article className="surface flex flex-col rounded-3xl p-5 sm:p-6">
      <h3 className="text-lg font-extrabold tracking-tight">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{description}</p>
      <div className="mt-5 flex-1">{children}</div>
    </article>
  );
}
