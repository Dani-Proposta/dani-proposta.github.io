import type { APIRoute } from "astro";
import { getProjects } from "../data/projects";
import { services } from "../data/services";
import { homePath, projectsPath, projectPath, servicePath } from "../i18n/routes";
export const prerender = true;
export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL("https://dani-proposta.github.io/");
  const esc = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const url = (path: string) => esc(new URL(path, base).href);
  const entries: string[] = [];
  function pair(pt: string, en?: string) {
    const alternate = `<xhtml:link rel="alternate" hreflang="pt-BR" href="${url(pt)}"/><xhtml:link rel="alternate" hreflang="x-default" href="${url(pt)}"/>${en ? `<xhtml:link rel="alternate" hreflang="en" href="${url(en)}"/>` : ""}`;
    for (const path of en ? [pt, en] : [pt]) entries.push(`<url><loc>${url(path)}</loc>${alternate}</url>`);
  }
  pair(homePath("pt-br"), homePath("en"));
  pair(projectsPath("pt-br"), projectsPath("en"));
  for (const service of services) pair(servicePath("pt-br", service.slug), servicePath("en", service.slug));
  for (const project of await getProjects("pt-br")) pair(projectPath("pt-br", project.id), project.hasEnglish ? projectPath("en", project.id) : undefined);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries.join("")}</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
