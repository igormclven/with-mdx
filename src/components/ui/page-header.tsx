import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-width pb-10 pt-14 sm:pb-14 sm:pt-20">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-[-0.045em] sm:text-6xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--muted)] sm:text-lg">
        {description}
      </p>
      {children ? <div className="mt-7 flex flex-wrap gap-3">{children}</div> : null}
    </section>
  );
}
