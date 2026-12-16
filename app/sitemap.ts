import type { MetadataRoute } from "next";
import { areas } from "@/lib/areas";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/sobre",
    "/areas",
    "/artigos",
    "/faq",
    "/contato",
    "/agendamento",
    "/privacidade",
    ...areas.map((area) => `/areas/${area.slug}`),
    ...articles.map((article) => `/artigos/${article.slug}`),
  ];

  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date("2026-12-15"),
    changeFrequency: path === "" ? "monthly" : "yearly",
    priority: path === "" ? 1 : 0.7,
  }));
}
