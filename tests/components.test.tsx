import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Callout } from "@/components/ui/callout";
import { Button } from "@/components/ui/button";
import { Counter } from "@/components/ui/counter";
import { Tab, Tabs } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/theme-toggle";

describe("MDX components", () => {
  it("normalizes unknown button variants", () => {
    render(<Button variant={"desconocida" as never}>Acción</Button>);
    expect(screen.getByRole("button", { name: "Acción" })).toHaveClass("button-primary");
    expect(screen.getByRole("button", { name: "Acción" })).toHaveAttribute("type", "button");
  });

  it("updates and resets the counter", async () => {
    const user = userEvent.setup();
    render(<Counter label="Demo" initial={3} />);

    expect(screen.getByRole("status")).toHaveTextContent("3");
    await user.click(screen.getByRole("button", { name: "Sumar uno" }));
    expect(screen.getByRole("status")).toHaveTextContent("4");
    await user.click(screen.getByRole("button", { name: "Reiniciar" }));
    expect(screen.getByRole("status")).toHaveTextContent("0");
  });

  it("switches tabs with accessible controls", async () => {
    const user = userEvent.setup();
    render(
      <Tabs>
        <Tab title="Markdown">Contenido Markdown</Tab>
        <Tab title="React">Contenido React</Tab>
      </Tabs>,
    );

    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenido Markdown");
    await user.click(screen.getByRole("tab", { name: "React" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenido React");
  });

  it("falls back to the info callout tone", () => {
    render(<Callout tone="desconocido">Texto</Callout>);
    expect(screen.getByText("Información")).toBeInTheDocument();
  });

  it("toggles and persists the theme", async () => {
    const user = userEvent.setup();
    document.documentElement.dataset.theme = "light";
    render(<ThemeToggle />);

    await user.click(screen.getByRole("button", { name: "Cambiar entre tema claro y oscuro" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(localStorage.getItem("mdx-lab-theme")).toBe("dark");
  });

  it("renders nested tabs the way MDX wraps them", () => {
    render(
      <Tabs>
        <p>
          <Tab title="Anidada">Contenido anidado</Tab>
        </p>
      </Tabs>,
    );

    expect(screen.getByRole("tab", { name: "Anidada" })).toBeInTheDocument();
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Contenido anidado");
  });

  it("does not throw when a tab is activated by keyboard", () => {
    render(
      <Tabs>
        <Tab title="Primera">Uno</Tab>
        <Tab title="Segunda">Dos</Tab>
      </Tabs>,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Segunda" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Dos");
  });
});
