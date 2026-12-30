import { createProcessor } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";

import { validateSafeMdxTree } from "@/lib/mdx-security";

function validate(source: string) {
  const processor = createProcessor({
    format: "mdx",
    remarkPlugins: [remarkGfm],
  });
  return validateSafeMdxTree(processor.parse(source));
}

describe("validateSafeMdxTree", () => {
  it.each([
    ["Markdown simple", "# Hola\n\nTexto con **énfasis**."],
    ["GFM", "| A | B |\n| --- | --- |\n| 1 | 2 |"],
    ["Componentes permitidos", '<Counter label="Demo" initial="3" />'],
    ["JSX estructural", '<div className="caja"><span>Texto</span></div>'],
    ["Enlaces seguros", "[Next.js](https://nextjs.org) y [guía](/guias)"],
    ["Pestañas", '<Tabs>\n  <Tab title="A">Uno</Tab>\n  <Tab title="B">Dos</Tab>\n</Tabs>'],
    ["Botón", '<Button variant="secondary" disabled>Acción</Button>'],
    ["Bloque de código", '<CodeBlock code="const x = 1" language="ts" title="Demo" />'],
  ])("acepta %s", (_name, source) => {
    expect(validate(source)).toEqual({ ok: true });
  });

  it.each([
    ["imports", 'import X from "x"\n\n<X />', "imports y exports"],
    ["exports", "export const x = 1", "imports y exports"],
    ["expresiones de flujo", '{window.alert("xss")}', "expresiones JavaScript"],
    ["expresiones de texto", "Hola {name}", "expresiones JavaScript"],
    ["spreads", "<Counter {...props} />", "spreads"],
    ["eventos", "<Counter onClick={alert} />", "atributo «onClick»"],
    ["componentes desconocidos", "<Unknown />", "no está permitido"],
    [
      "atributos desconocidos",
      '<Counter href="https://example.com" />',
      "no está permitido en <Counter>",
    ],
    [
      "atributos de red",
      '<a href="https://example.com" ping="https://example.com">x</a>',
      "no está permitido en <a>",
    ],
    ["scripts", "<script>alert(1)</script>", "no está permitido"],
    ["estilos inline", '<div style="color:red">Texto</div>', "atributo «style»"],
    ["target", '<a href="https://example.com" target="_blank">x</a>', "atributo «target»"],
    ["URL javascript", "[x](javascript:alert(1))", "URL no permitida"],
    ["URL javascript en JSX", '<a href="javascript:alert(1)">x</a>', "URL no permitida"],
    ["URL file", "[x](file:///etc/passwd)", "URL no permitida"],
    ["imágenes", "![alt](https://example.com/image.png)", "imágenes"],
  ])("rechaza %s", (_name, source, message) => {
    const result = validate(source);
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.some((error) => error.message.includes(message))).toBe(true);
      expect(result.errors[0].line).toBeTypeOf("number");
    }
  });
});
