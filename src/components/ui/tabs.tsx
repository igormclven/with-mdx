"use client";

import { isValidElement, useId, useState } from "react";
import type { ReactNode } from "react";

export type TabProps = {
  title: string;
  children: ReactNode;
};

export function Tab({ children }: TabProps) {
  return <>{children}</>;
}

function collectTabs(node: ReactNode): React.ReactElement<TabProps>[] {
  if (isValidElement<TabProps>(node) && node.type === Tab) return [node];
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return collectTabs(node.props.children);
  }
  if (Array.isArray(node)) return node.flatMap(collectTabs);
  return [];
}

export function Tabs({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = collectTabs(children);
  const safeActive = Math.min(active, Math.max(tabs.length - 1, 0));

  if (tabs.length === 0) return null;

  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div
        role="tablist"
        aria-label="Pestañas de ejemplo"
        className="flex flex-wrap gap-1 border-b border-[var(--border)] bg-[var(--surface-muted)] p-1.5"
      >
        {tabs.map((tab, index) => (
          <button
            key={`${id}-${index}`}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={safeActive === index}
            aria-controls={`${id}-panel-${index}`}
            onClick={() => setActive(index)}
            className={`rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${safeActive === index ? "bg-[var(--surface-solid)] text-[var(--accent-strong)] shadow-sm" : "text-[var(--muted)] hover:text-[var(--foreground)]"}`}
          >
            {tab.props.title || `Pestaña ${index + 1}`}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={`${id}-panel-${index}`}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={safeActive !== index}
          className="p-5 text-sm leading-relaxed text-[var(--muted)]"
        >
          {tab.props.children}
        </div>
      ))}
    </div>
  );
}
