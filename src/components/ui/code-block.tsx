"use client";

import { useState } from "react";

type CodeBlockProps = {
  code?: string;
  language?: string;
  title?: string;
};

export function CodeBlock({ code = "", language = "text", title }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="not-prose code-frame overflow-hidden rounded-2xl border border-white/10 bg-[#0d1120]">
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 text-xs text-slate-400">
        <span className="font-mono">{title ?? language}</span>
        <button
          type="button"
          className="code-copy !relative !top-auto !right-auto"
          onClick={copyCode}
        >
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <pre className="!m-0 !rounded-none !border-0">
        <code>{code}</code>
      </pre>
    </div>
  );
}
