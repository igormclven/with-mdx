import { describe, expect, it, vi } from "vitest";

vi.mock("../src/content/configuracion.mdx", () => ({ default: () => null }));
vi.mock("../src/content/componentes.mdx", () => ({ default: () => null }));
vi.mock("../src/content/contenido.mdx", () => ({ default: () => null }));

import { getGuideBySlug, guides } from "@/content/guides";

describe("guide registry", () => {
  it("contains exactly three ordered guides with unique slugs", () => {
    expect(guides).toHaveLength(3);
    expect(new Set(guides.map((guide) => guide.slug)).size).toBe(3);
    expect(guides.map((guide) => guide.order)).toEqual([1, 2, 3]);
  });

  it.each(guides)("has complete metadata for $slug", (guide) => {
    expect(guide.title.length).toBeGreaterThan(5);
    expect(guide.description.length).toBeGreaterThan(10);
    expect(guide.topics.length).toBeGreaterThan(0);
    expect(guide.Content).toBeTypeOf("function");
  });

  it("finds guides by slug and returns undefined for unknown content", () => {
    expect(getGuideBySlug("configuracion")?.title).toContain("Configura");
    expect(getGuideBySlug("inexistente")).toBeUndefined();
  });
});
