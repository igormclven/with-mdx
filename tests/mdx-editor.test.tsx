import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { MdxEditor } from "@/components/mdx-editor";

describe("MdxEditor", () => {
  it("rejects documents over the size limit", async () => {
    render(<MdxEditor />);
    const editor = screen.getByLabelText("documento.mdx");

    fireEvent.change(editor, {
      target: { value: "a".repeat(20_001) },
    });

    expect(await screen.findByText(/supera el límite/)).toBeInTheDocument();
  }, 20_000);

  it("compiles valid MDX and keeps the last valid preview after an error", async () => {
    render(<MdxEditor />);

    expect(await screen.findByRole("heading", { name: "Hola desde MDX" })).toBeInTheDocument();

    const editor = screen.getByLabelText("documento.mdx");
    fireEvent.change(editor, {
      target: { value: '# Documento válido\n\n<Counter label="Prueba" />' },
    });

    expect(await screen.findByRole("heading", { name: "Documento válido" })).toBeInTheDocument();

    fireEvent.change(editor, {
      target: { value: '{window.alert("xss")}\n\n# Bloqueado' },
    });

    expect(
      await screen.findByText(/Las expresiones JavaScript no están permitidas\./),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Documento válido" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Bloqueado" })).not.toBeInTheDocument();
  }, 20_000);
});
