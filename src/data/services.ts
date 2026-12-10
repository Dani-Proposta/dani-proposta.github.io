
export interface Service {
  slug: string;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
}

export const services: Service[] = [
  {
    slug: "programacao",
    title: "Desenvolvimento de Software",
    summary: "Back-end, APIs, automações e sistemas web.",
    description:
      "Desenvolvimento e manutenção de soluções digitais, " +
      "com foco em funcionalidade, segurança e desempenho.",
    deliverables: [
      "Desenvolvimento back-end e APIs",
      "Automações e scripts",
      "Correção de bugs e manutenção",
      "Autenticação e validação de dados",
      "Integração entre sistemas"
    ]
  },
  {
    slug: "edicao-video",
    title: "Edição de Vídeo",
    summary: "Edição, cortes, legendas e pós-produção.",
    description:
      "Edição de conteúdos audiovisuais para plataformas " +
      "digitais, respeitando a proposta e identidade do projeto.",
    deliverables: [
      "Edição de vídeos curtos",
      "Cortes e organização de cenas",
      "Legendas e elementos gráficos",
      "Trilhas e ajustes de áudio",
      "Tratamento visual e finalização"
    ]
  }
];

const englishServices: Record<string, Omit<Service, "slug">> = {
  programacao: {
    title: "Software Development", summary: "Back-end development, APIs, automation, and web systems.",
    description: "Development and maintenance of digital solutions, with a focus on functionality, security, and performance.",
    deliverables: ["Back-end and API development", "Automation and scripting", "Bug fixes and maintenance", "Authentication and data validation", "Systems integration"],
  },
  "edicao-video": {
    title: "Video Editing", summary: "Editing, cuts, subtitles, and post-production.",
    description: "Video editing for digital platforms, respecting each project's goals and identity.",
    deliverables: ["Short-form video editing", "Cuts and scene organization", "Subtitles and graphics", "Soundtracks and audio adjustments", "Visual treatment and finishing"],
  },
};
export function getServices(locale: string): Service[] {
  return locale === "en" ? services.map(service => ({ ...service, ...englishServices[service.slug] })) : services;
}
