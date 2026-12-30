import type { Node as UnistNode } from "unist";
import { visit } from "unist-util-visit";

export type SafeMdxError = {
  message: string;
  line: number | null;
};

export type SafeMdxValidationResult = { ok: true } | { ok: false; errors: SafeMdxError[] };

type AstPosition = {
  start?: { line?: number };
};

type AstAttribute = {
  type?: string;
  name?: string;
  value?: unknown;
  position?: AstPosition;
};

type AstNode = UnistNode & {
  type: string;
  name?: string | null;
  url?: string;
  attributes?: AstAttribute[];
  position?: AstPosition;
};

export const SAFE_MDX_COMPONENTS = [
  "Button",
  "Counter",
  "Callout",
  "Tabs",
  "Tab",
  "CodeBlock",
  "Badge",
] as const;

export const SAFE_MDX_TAGS = [
  "div",
  "span",
  "br",
  "hr",
  "section",
  "details",
  "summary",
  "kbd",
  "mark",
  "a",
] as const;

const allowedNames = new Set<string>([...SAFE_MDX_COMPONENTS, ...SAFE_MDX_TAGS]);
const blockedAttributes = new Set(["dangerouslysetinnerhtml", "srcdoc", "style", "target", "ref"]);
const commonAttributes = new Set([
  "classname",
  "id",
  "title",
  "role",
  "lang",
  "dir",
  "hidden",
  "tabindex",
]);
const allowedAttributes: Record<string, Set<string>> = {
  Button: new Set(["variant", "type", "disabled"]),
  Counter: new Set(["label", "initial"]),
  Callout: new Set(["tone", "title"]),
  Tabs: new Set(),
  Tab: new Set(["title"]),
  CodeBlock: new Set(["code", "language", "title"]),
  Badge: new Set(),
  a: new Set(["href", "rel"]),
  details: new Set(["open"]),
};

function isAllowedAttribute(componentName: string, attributeName: string) {
  if (commonAttributes.has(attributeName)) return true;
  if (attributeName.startsWith("aria-") || attributeName.startsWith("data-")) return true;
  return allowedAttributes[componentName]?.has(attributeName) ?? false;
}

function lineOf(node: AstNode) {
  return node.position?.start?.line ?? null;
}

function hasControlCharacters(value: string) {
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    if (code <= 31 || code === 127) return true;
  }
  return false;
}

function isSafeUrl(url: string) {
  const normalized = url.trim();
  if (!normalized) return true;
  if (hasControlCharacters(normalized)) return false;
  if (/^(?:https?|mailto):/i.test(normalized)) return true;
  if (/^[a-z][a-z0-9+.-]*:/i.test(normalized)) return false;
  return !normalized.startsWith("//");
}

export function validateSafeMdxTree(tree: unknown): SafeMdxValidationResult {
  if (!tree || typeof tree !== "object") {
    return {
      ok: false,
      errors: [{ message: "No se pudo analizar el documento MDX.", line: null }],
    };
  }

  const errors: SafeMdxError[] = [];

  visit(tree as UnistNode, (rawNode) => {
    const node = rawNode as AstNode;
    const line = lineOf(node);

    if (node.type === "mdxjsEsm") {
      errors.push({ message: "Los imports y exports no están permitidos.", line });
      return;
    }

    if (node.type === "mdxFlowExpression" || node.type === "mdxTextExpression") {
      errors.push({ message: "Las expresiones JavaScript no están permitidas.", line });
      return;
    }

    if (node.type === "html") {
      errors.push({ message: "El HTML sin procesar no está permitido.", line });
      return;
    }

    if (node.type === "image") {
      errors.push({ message: "Las imágenes no están permitidas en el editor.", line });
      return;
    }

    if ((node.type === "link" || node.type === "definition") && node.url) {
      if (!isSafeUrl(node.url)) {
        errors.push({ message: "El enlace contiene una URL no permitida.", line });
      }
    }

    if (node.type !== "mdxJsxFlowElement" && node.type !== "mdxJsxTextElement") {
      return;
    }

    if (node.name && !allowedNames.has(node.name)) {
      errors.push({
        message: `El componente o etiqueta <${node.name}> no está permitido.`,
        line,
      });
    }

    for (const attribute of node.attributes ?? []) {
      const attributeName = attribute.name?.toLowerCase() ?? "";
      const attributeLine = attribute.position?.start?.line ?? line;

      if (attribute.type === "mdxJsxExpressionAttribute") {
        errors.push({
          message: "Los spreads y atributos con expresiones no están permitidos.",
          line: attributeLine,
        });
        continue;
      }

      if (attributeName.startsWith("on") || blockedAttributes.has(attributeName)) {
        errors.push({
          message: `El atributo «${attribute.name}» no está permitido.`,
          line: attributeLine,
        });
        continue;
      }

      if (
        node.name &&
        allowedNames.has(node.name) &&
        !isAllowedAttribute(node.name, attributeName)
      ) {
        errors.push({
          message: `El atributo «${attribute.name}» no está permitido en <${node.name}>.`,
          line: attributeLine,
        });
        continue;
      }

      if (attribute.value && typeof attribute.value === "object") {
        errors.push({
          message: `El atributo «${attribute.name}» debe ser un valor literal.`,
          line: attributeLine,
        });
        continue;
      }

      if (
        attributeName === "href" &&
        typeof attribute.value === "string" &&
        !isSafeUrl(attribute.value)
      ) {
        errors.push({
          message: "El enlace contiene una URL no permitida.",
          line: attributeLine,
        });
      }
    }
  });

  return errors.length > 0 ? { ok: false, errors } : { ok: true };
}
