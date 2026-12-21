export const SITE_SECTIONS = [
  { key: "soluciones", label: "Soluciones Acústicas", href: "/soluciones" },
  { key: "productos", label: "Productos", href: "/productos" },
  { key: "configurador", label: "Configurador", href: "/configurador" },
  { key: "proyectos", label: "Proyectos", href: "/proyectos" },
  { key: "sustentabilidad", label: "Sustentabilidad y Manufactura", href: "/sustentabilidad" },
  { key: "nosotros", label: "Nosotros", href: "/nosotros" },
] as const;

export type SectionKey = (typeof SITE_SECTIONS)[number]["key"];
export type SiteSections = Record<SectionKey, boolean>;

export const sectionsOn: SiteSections = {
  soluciones: true,
  productos: true,
  configurador: true,
  proyectos: true,
  sustentabilidad: true,
  nosotros: true,
};

export function sectionsFrom(data: Record<string, unknown> | undefined): SiteSections {
  const next = { ...sectionsOn };
  if (!data) return next;
  for (const section of SITE_SECTIONS) {
    const value = data[section.key];
    if (typeof value === "boolean") next[section.key] = value;
  }
  return next;
}
