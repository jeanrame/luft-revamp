import { assets, ceilingFamilies, products, projects, wallFamilies } from "@/lib/catalog";
import { site } from "@/cms/config";
import type { Entry, PageDoc } from "@/cms/types";

function es(value: string) {
  return { [site.locale]: value };
}

function media(url: string, alt: string) {
  return url ? { id: "", url, alt } : null;
}

function lines(items?: string[]) {
  return items?.join("\n") ?? "";
}

function specs(table?: { label: string; value: string }[]) {
  return table?.map((row) => `${row.label}: ${row.value}`).join("\n") ?? "";
}

function entry(type: string, slug: string, sort: number, data: Record<string, unknown>, stamp: string): Entry {
  return {
    id: crypto.randomUUID(),
    type,
    slug,
    status: "published",
    sort,
    coverId: null,
    data,
    createdAt: stamp,
    updatedAt: stamp,
  };
}

/** Catálogo inicial del modo local. Al conectar Supabase el panel arranca vacío hasta migrar estos registros. */
export function seedContent(stamp = new Date().toISOString()): {
  entries: Entry[];
  pages: Record<string, PageDoc>;
} {
  const families = [...ceilingFamilies, ...wallFamilies];
  const familyOf = new Map<string, string>();
  for (const family of families) {
    for (const id of family.productIds) familyOf.set(id, family.id);
  }

  const entries: Entry[] = [
    ...products.map((product, index) =>
      entry(
        "product",
        product.id,
        index,
        {
          title: es(product.name),
          summary: es(product.desc),
          body: es(product.details),
          cover: media(product.coverImg, product.name),
          image: media(product.imgSrc, product.name),
          category: product.category,
          category_label: product.categoryLabel,
          family: familyOf.get(product.id) ?? "",
          product_type: product.productType ?? "",
          highlights: "NRC: 0.55–0.60\nSCS: V7-0\nFuego: B-s1,d0",
          show_highlights: true,
          show_colors: true,
          show_description: true,
          benefits: lines(product.benefits),
          show_benefits: true,
          install: lines(product.installSystem),
          dimensions: lines(product.dimensions),
          peralte: product.peralte ?? "",
          specs: specs(product.specsTable),
          show_specs: true,
          designs: lines(product.designs),
          show_designs: true,
          certifications: lines(product.certifications),
          show_certifications: true,
          downloads: "Ficha Técnica: PDF — 2.4 MB\nPlano CAD (DWG): DWG — 890 KB\nGuía de Instalación: PDF — 1.8 MB",
          show_downloads: true,
          show_download_sheet: true,
          show_download_cad: true,
          show_download_guide: true,
          show_related: true,
        },
        stamp,
      ),
    ),
    ...families.map((family, index) =>
      entry(
        "family",
        family.id,
        index,
        {
          title: es(family.name),
          summary: es(family.desc),
          body: es(""),
          cover: media(family.coverImg, family.name),
          category: family.category,
          product_ids: family.productIds.join("\n"),
        },
        stamp,
      ),
    ),
    ...projects.map((project, index) =>
      entry(
        "project",
        project.id,
        index,
        {
          title: es(project.name),
          summary: es(project.location),
          body: es(project.descripcion),
          cover: media(project.imgSrc, project.name),
          location: project.location,
          diseno: project.diseno,
          constructora: project.constructora ?? "",
          panel: project.panelAcustico,
          soluciones: project.soluciones,
          tags: project.tags.join(", "),
          wide: project.wide,
        },
        stamp,
      ),
    ),
  ];

  return {
    entries,
    pages: {
      settings: {
        key: "settings",
        data: {
          site_name: "Luft Acoustic Solutions",
          tagline: es("Soluciones acústicas de fibra de poliéster con PET reciclado."),
          email: "hola@luft.eu",
          phone: "",
          address: "Ciudad de México, MX",
          instagram: "https://www.instagram.com/luft.eu/",
          facebook: "https://www.facebook.com/",
        },
        updatedAt: stamp,
      },
      home: {
        key: "home",
        data: {
          eyebrow: es("Nuestra filosofía"),
          title: es("Acústica funcional con intención estética."),
          subtitle: es(
            "Somos una marca que ofrece soluciones acústicas fabricadas a base de paneles de fibra de poliéster con PET reciclado, en grosor de 12 mm, ideal para muros, plafones, particiones o incluso luminarias decorativas. Contamos con una amplia gama de colores y acabados con imitación de madera impresa, instalación sencilla, excelentes índices de NRC y certificaciones.",
          ),
          cover: media(assets.philosophy, "Corporativo Farmacias del Ahorro — instalación Macrocell"),
        },
        updatedAt: stamp,
      },
    },
  };
}
