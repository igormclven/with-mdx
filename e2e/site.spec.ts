import { expect, test } from "@playwright/test";

function collectRuntimeErrors(page: import("@playwright/test").Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  return errors;
}

test("portada y navegación principal sin errores", async ({ page }) => {
  const errors = collectRuntimeErrors(page);
  await page.goto("/");

  await expect(page).toHaveTitle(/MDX\.lab/);
  await expect(page.getByRole("heading", { name: /Markdown que se vuelve/ })).toBeVisible();
  await expect(page.getByRole("link", { name: "Abrir editor" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Aprende haciendo" })).toBeVisible();
  expect(errors).toEqual([]);
});

test("las tres guías se generan y exponen metadatos", async ({ page }) => {
  const slugs = ["configuracion", "componentes", "contenido"];
  await page.goto("/guias");
  await expect(page.locator("a[href^='/guias/']")).toHaveCount(3);

  for (const slug of slugs) {
    const response = await page.goto(`/guias/${slug}`);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
      "href",
      new RegExp(`/guias/${slug}$`),
    );
  }
});

test("una ruta desconocida devuelve 404", async ({ page }) => {
  const response = await page.goto("/no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Esta página no existe" })).toBeVisible();
});

test("el tema cambia y persiste tras recargar", async ({ page }) => {
  await page.goto("/");
  const html = page.locator("html");
  const initial = await html.getAttribute("data-theme");
  const expected = initial === "dark" ? "light" : "dark";

  await page.getByRole("button", { name: "Cambiar entre tema claro y oscuro" }).click();
  await expect(html).toHaveAttribute("data-theme", expected);
  await page.reload();
  await expect(html).toHaveAttribute("data-theme", expected);
});

test("el editor compila y rechaza código arbitrario", async ({ page }) => {
  const errors = collectRuntimeErrors(page);
  await page.goto("/laboratorio");

  await expect(page.getByRole("heading", { name: "Hola desde MDX" })).toBeVisible();
  const editor = page.getByLabel("documento.mdx");

  await editor.fill('# Válido en navegador\n\n<Counter label="Prueba E2E" />');
  await expect(page.getByRole("heading", { name: "Válido en navegador" })).toBeVisible();

  await editor.fill('{window.alert("xss")}\n\n# No renderizar');
  await expect(page.getByText("Las expresiones JavaScript no están permitidas.")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Válido en navegador" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "No renderizar" })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("sitemap y robots incluyen las rutas del laboratorio", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("/laboratorio");
  expect(await sitemap.text()).toContain("/guias/configuracion");

  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap:");
});

test.describe("móvil", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("portada y editor no desbordan horizontalmente", async ({ page }) => {
    for (const route of ["/", "/laboratorio"]) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      const overflows = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1,
      );
      expect(overflows).toBe(false);
    }
  });
});
