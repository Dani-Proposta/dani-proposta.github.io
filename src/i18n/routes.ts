import type { Locale } from "./index";
export const homePath = (locale: Locale) => locale === "en" ? "/en/" : "/";
export const projectsPath = (locale: Locale) => locale === "en" ? "/en/projects/" : "/projetos/";
export const projectPath = (locale: Locale, id: string) => `${projectsPath(locale)}${id}/`;
export const servicePath = (locale: Locale, slug: string) => `${locale === "en" ? "/en/services/" : "/servicos/"}${slug}/`;
export function equivalentPath(path: string, locale: Locale): string | undefined {
  const clean = path.replace(/\/+$/, "") || "/";
  if (clean === "/" || clean === "/en") return homePath(locale);
  const project = clean.match(/^\/(?:projetos|en\/projects)(?:\/(.+))?$/);
  if (project) return project[1] ? projectPath(locale, project[1]) : projectsPath(locale);
  const service = clean.match(/^\/(?:servicos|en\/services)\/(.+)$/);
  if (service) return servicePath(locale, service[1]);
}
