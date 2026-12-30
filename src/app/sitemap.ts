import type { MetadataRoute } from "next";

import { guides } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const routes = ["", "/componentes", "/guias", "/laboratorio"];

  return [
    ...routes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.7,
    })),
    ...guides.map((guide) => ({
      url: `${baseUrl}/guias/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
