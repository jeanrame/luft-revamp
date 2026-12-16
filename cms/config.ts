/**
 * Identidad de Luft y módulos del panel.
 * Las colecciones viven en `cms_entries` (un tipo por módulo). Las rutas públicas
 * las resuelven las páginas de esta web: /producto, /productos, /proyectos.
 */

export type CollectionModule = {
  enabled: boolean;
  /** Nombre en el menú del panel. */
  label: string;
  /** Singular, para «Nuevo producto». */
  singular: string;
  /** Ruta pública. Tiene que empezar con /. */
  path: string;
  /** Valor de `cms_entries.type`. Estable: no lo cambies después de cargar contenido. */
  entryType: string;
};

export const site = {
  name: "Luft",
  description: "Soluciones acústicas de fibra de poliéster con PET reciclado.",
  locale: "es",
  locales: ["es"] as const,
  modules: {
    products: {
      enabled: true,
      label: "Productos",
      singular: "producto",
      path: "/producto",
      entryType: "product",
    },
    families: {
      enabled: true,
      label: "Colecciones",
      singular: "colección",
      path: "/productos",
      entryType: "family",
    },
    projects: {
      enabled: true,
      label: "Proyectos",
      singular: "proyecto",
      path: "/proyectos",
      entryType: "project",
    },
    posts: {
      enabled: false,
      label: "Noticias",
      singular: "noticia",
      path: "/noticias",
      entryType: "post",
    },
    events: {
      enabled: false,
      label: "Eventos",
      singular: "evento",
      path: "/eventos",
      entryType: "event",
    },
    leads: {
      enabled: true,
      label: "Mensajes",
      singular: "mensaje",
      path: "/nosotros",
      entryType: "lead",
    },
  } satisfies Record<string, CollectionModule>,
};

export type Locale = (typeof site.locales)[number];
export type ModuleKey = keyof typeof site.modules;

export const localeLabels: Record<string, string> = {
  es: "Español",
  en: "English",
  pt: "Portugués",
};

export function localeLabel(locale: string) {
  return localeLabels[locale] ?? locale.toUpperCase();
}

export function collectionModules() {
  return (Object.entries(site.modules) as [ModuleKey, CollectionModule][])
    .filter(([, module]) => module.enabled && module.entryType !== "lead")
    .map(([key, module]) => ({ key, ...module }));
}

export function moduleBySection(section: string) {
  return collectionModules().find((module) => module.path === `/${section}`) ?? null;
}

export function moduleByType(entryType: string) {
  return collectionModules().find((module) => module.entryType === entryType) ?? null;
}
