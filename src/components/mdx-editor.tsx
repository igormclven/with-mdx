"use client";

import type { MDXComponents, MDXContent } from "mdx/types";
import { Component, useCallback, useEffect, useId, useRef, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { CodeBlock } from "@/components/ui/code-block";
import { CodePre } from "@/components/ui/code-pre";
import { Counter } from "@/components/ui/counter";
import { Tab, Tabs } from "@/components/ui/tabs";
import { MAX_MDX_LENGTH, MDX_DEBOUNCE_MS, mdxTemplates } from "@/lib/mdx-templates";
import { validateSafeMdxTree, type SafeMdxError } from "@/lib/mdx-security";

type EditorStatus = "idle" | "compiling" | "ready" | "error";

const previewComponents: MDXComponents = {
  Button,
  Badge,
  Callout,
  CodeBlock,
  Counter,
  Tabs,
  Tab,
  pre: CodePre,
};

class PreviewBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // The boundary keeps a broken preview from taking down the editor.
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-5 text-sm text-amber-800 dark:text-amber-200">
          La vista previa encontró un error al renderizar. Revisa el documento e inténtalo de nuevo.
        </div>
      );
    }
    return this.props.children;
  }
}

function errorMessage(error: unknown) {
  if (error instanceof Error) return error.message;
  return "No se pudo compilar el documento.";
}

export function MdxEditor() {
  const [source, setSource] = useState(mdxTemplates[0].source);
  const [activeTemplate, setActiveTemplate] = useState<(typeof mdxTemplates)[number]["id"] | null>(
    mdxTemplates[0].id,
  );
  const [content, setContent] = useState<MDXContent | null>(null);
  const [errors, setErrors] = useState<SafeMdxError[]>([]);
  const [status, setStatus] = useState<EditorStatus>("idle");
  const [version, setVersion] = useState(0);
  const [copied, setCopied] = useState(false);
  const sourceId = useId();
  const statusId = useId();
  const errorId = useId();
  const compileSequence = useRef(0);

  const updateSource = useCallback((value: string) => {
    setSource(value);
    setActiveTemplate(null);
    setStatus((current) => (current === "error" ? "idle" : current));
  }, []);

  useEffect(() => {
    let cancelled = false;
    const sequence = ++compileSequence.current;

    const timer = window.setTimeout(async () => {
      if (source.length > MAX_MDX_LENGTH) {
        setErrors([
          {
            message: `El documento supera el límite de ${MAX_MDX_LENGTH.toLocaleString("es")} caracteres.`,
            line: null,
          },
        ]);
        setStatus("error");
        return;
      }

      setStatus("compiling");

      try {
        const [{ createProcessor, evaluate }, runtime, { default: remarkGfm }] = await Promise.all([
          import("@mdx-js/mdx"),
          import("react/jsx-runtime"),
          import("remark-gfm"),
        ]);

        const processor = createProcessor({
          format: "mdx",
          remarkPlugins: [remarkGfm],
        });
        const tree = processor.parse(source);
        const validation = validateSafeMdxTree(tree);

        if (!validation.ok) {
          if (!cancelled && sequence === compileSequence.current) {
            setErrors(validation.errors);
            setStatus("error");
          }
          return;
        }

        const mdxModule = await evaluate(source, {
          ...runtime,
          remarkPlugins: [remarkGfm],
          development: false,
        });

        if (!cancelled && sequence === compileSequence.current) {
          setContent(() => mdxModule.default);
          setErrors([]);
          setStatus("ready");
          setVersion((value) => value + 1);
        }
      } catch (error) {
        if (!cancelled && sequence === compileSequence.current) {
          setErrors([{ message: errorMessage(error), line: null }]);
          setStatus("error");
        }
      }
    }, MDX_DEBOUNCE_MS);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [source]);

  function selectTemplate(id: MdxTemplateId) {
    const template = mdxTemplates.find((item) => item.id === id);
    if (!template) return;
    setSource(template.source);
    setActiveTemplate(template.id);
    setErrors([]);
  }

  async function copySource() {
    try {
      await navigator.clipboard.writeText(source);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  const statusLabel = {
    idle: "Esperando cambios",
    compiling: "Compilando…",
    ready: "Vista previa actualizada",
    error: "Hay errores que revisar",
  }[status];

  const PreviewContent = content;

  return (
    <div className="space-y-4">
      <div className="surface flex flex-wrap items-center justify-between gap-3 rounded-2xl p-3">
        <div className="flex flex-wrap gap-1.5" aria-label="Plantillas del editor">
          {mdxTemplates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => selectTemplate(template.id)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${activeTemplate === template.id ? "bg-[var(--accent)] text-white" : "bg-[var(--surface-muted)] text-[var(--muted)] hover:text-[var(--foreground)]"}`}
            >
              {template.label}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={copySource}>
            {copied ? "Copiado" : "Copiar"}
          </Button>
          <Button
            variant="secondary"
            onClick={() => selectTemplate(activeTemplate ?? "bienvenida")}
          >
            Reiniciar
          </Button>
        </div>
      </div>

      <div className="editor-grid">
        <section
          className="surface editor-pane overflow-hidden rounded-3xl"
          aria-label="Editor de código MDX"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
            <label htmlFor={sourceId} className="text-sm font-extrabold">
              documento.mdx
            </label>
            <span className="font-mono text-xs text-[var(--muted)]">
              {source.length.toLocaleString("es")} / {MAX_MDX_LENGTH.toLocaleString("es")}
            </span>
          </div>
          <textarea
            id={sourceId}
            value={source}
            onChange={(event) => updateSource(event.target.value)}
            maxLength={MAX_MDX_LENGTH}
            spellCheck={false}
            className="editor-textarea block w-full p-4"
            aria-describedby={`${statusId} ${errors.length > 0 ? errorId : ""}`.trim()}
          />
        </section>

        <section
          className="surface editor-pane overflow-hidden rounded-3xl"
          aria-label="Vista previa de MDX"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3">
            <span className="text-sm font-extrabold">Vista previa</span>
            <output
              id={statusId}
              aria-live="polite"
              className={`text-xs font-bold ${status === "error" ? "text-amber-700 dark:text-amber-300" : "text-[var(--muted)]"}`}
            >
              {statusLabel}
            </output>
          </div>
          <div className="editor-preview p-4 sm:p-6">
            {errors.length > 0 ? (
              <div
                id={errorId}
                role="alert"
                className="mb-5 rounded-2xl border border-rose-400/40 bg-rose-500/10 p-4 text-sm text-rose-800 dark:text-rose-200"
              >
                <p className="font-extrabold">No se pudo actualizar la vista previa</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {errors.map((error, index) => (
                    <li key={`${error.line ?? "sin-linea"}-${index}`}>
                      {error.line ? `Línea ${error.line}: ` : ""}
                      {error.message}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs opacity-80">
                  Se conserva la última vista válida mientras corriges el documento.
                </p>
              </div>
            ) : null}

            {PreviewContent ? (
              <PreviewBoundary key={version}>
                <div className="prose-mdx">
                  <PreviewContent components={previewComponents} />
                </div>
              </PreviewBoundary>
            ) : (
              <div className="grid min-h-80 place-items-center text-center text-sm text-[var(--muted)]">
                La vista previa aparecerá aquí después de compilar el documento.
              </div>
            )}
          </div>
        </section>
      </div>

      <Callout tone="warning" title="Perfil seguro">
        Puedes usar Markdown y los componentes permitidos. No se aceptan imports, exports,
        expresiones JavaScript, eventos, estilos inline, imágenes ni URLs peligrosas. El borrador no
        se guarda ni se envía a ningún servidor.
      </Callout>
    </div>
  );
}

type MdxTemplateId = (typeof mdxTemplates)[number]["id"];
