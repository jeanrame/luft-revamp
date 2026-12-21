import { collectionModules, site } from "@/cms/config";
import { assets } from "@/lib/catalog";
import { SITE_SECTIONS } from "@/lib/sections";
import type { Role } from "@/cms/text";

export type Option = { value: string; label: string };

type FieldBase = {
  name: string;
  label: string;
  required?: boolean;
  help?: string;
  wide?: boolean;
  /** Los campos SEO se agrupan en su propia sección del formulario. */
  section?: "seo";
};

export type Field =
  | (FieldBase & { type: "text" | "textarea" | "slug" | "url" | "email"; i18n?: boolean; max?: number; rows?: number })
  | (FieldBase & { type: "number"; min?: number; max?: number })
  | (FieldBase & { type: "boolean"; defaultOn?: boolean })
  | (FieldBase & { type: "select"; options: Option[] })
  | (FieldBase & { type: "status" })
  | (FieldBase & { type: "datetime" })
  | (FieldBase & { type: "media"; kind?: "image" | "video"; fallback?: string })
  | (FieldBase & { type: "colors" });

export type Column = { key: string; label: string };

export type Resource = {
  key: string;
  title: string;
  singular: string;
  description: string;
  group: "content" | "settings";
  writeRole: Extract<Role, "editor" | "admin">;
  fields: Field[];
  columns: Column[];
  singleton?: boolean;
  pageKey?: string;
  entryType?: string;
  publicBase?: string;
};

const STATUS_FIELD: Field = {
  name: "status",
  label: "Estado",
  type: "status",
  required: true,
  help: "Solo lo publicado se ve en el sitio.",
};

const TITLE_FIELD: Field = {
  name: "title",
  label: "Título",
  type: "text",
  i18n: true,
  required: true,
  max: 200,
};

const SLUG_FIELD: Field = {
  name: "slug",
  label: "Slug (URL)",
  type: "slug",
  required: true,
  help: "Si lo dejas vacío, se arma con el título.",
};

const SUMMARY_FIELD: Field = {
  name: "summary",
  label: "Resumen",
  type: "textarea",
  i18n: true,
  max: 600,
  rows: 3,
  wide: true,
  help: "Texto corto para listados y SEO.",
};

const BODY_FIELD: Field = {
  name: "body",
  label: "Texto",
  type: "textarea",
  i18n: true,
  max: 20000,
  rows: 12,
  wide: true,
  help: "Una línea en blanco separa párrafos.",
};

const COVER_FIELD: Field = {
  name: "cover",
  label: "Portada",
  type: "media",
  wide: true,
  help: "JPG, PNG, WebP o GIF. Máximo 8 MB. El texto alternativo se escribe debajo de la imagen.",
};

const SEO_FIELDS: Field[] = [
  {
    name: "seo_title",
    label: "Título en buscadores",
    type: "text",
    i18n: true,
    max: 70,
    section: "seo",
    help: "Si lo dejas vacío, el sitio usa el título visible. Unos 70 caracteres se leen mejor en Google.",
  },
  {
    name: "seo_description",
    label: "Descripción en buscadores",
    type: "textarea",
    i18n: true,
    max: 160,
    rows: 3,
    wide: true,
    section: "seo",
    help: "Si la dejas vacía, el sitio usa el resumen o el subtítulo. Unos 160 caracteres caben en el resultado.",
  },
];

function collectionResource(
  module: ReturnType<typeof collectionModules>[number],
  description: string,
  extra: Field[],
  columns: Column[],
): Resource {
  return {
    key: module.key,
    title: module.label,
    singular: module.singular,
    description,
    group: "content",
    writeRole: "editor",
    entryType: module.entryType,
    publicBase: module.path,
    fields: [TITLE_FIELD, SLUG_FIELD, STATUS_FIELD, SUMMARY_FIELD, BODY_FIELD, COVER_FIELD, ...extra, ...SEO_FIELDS],
    columns: [{ key: "title", label: "Título" }, { key: "status", label: "Estado" }, ...columns],
  };
}

function builtInResources(): Resource[] {
  const resources: Resource[] = [
    {
      key: "inicio",
      title: "Inicio",
      singular: "inicio",
      description: "Filosofía y video de la portada. El mosaico de soluciones se queda en el diseño.",
      group: "content",
      writeRole: "editor",
      singleton: true,
      pageKey: "home",
      fields: [
        { name: "eyebrow", label: "Antetítulo", type: "text", i18n: true, max: 80 },
        { ...TITLE_FIELD, help: "Frase de la sección de filosofía." },
        {
          name: "subtitle",
          label: "Texto",
          type: "textarea",
          i18n: true,
          max: 1200,
          rows: 5,
          wide: true,
        },
        {
          ...COVER_FIELD,
          help: "Imagen junto al texto. Si la dejas vacía, se conserva la foto actual.",
        },
        {
          name: "hero_video",
          label: "Video de inicio",
          type: "media",
          kind: "video",
          fallback: assets.hero,
          wide: true,
          help: "MP4 o WebM, hasta 20 MB. Si lo quitas, el sitio vuelve al video original.",
        },
        ...SEO_FIELDS,
      ],
      columns: [],
    },
    {
      key: "secciones",
      title: "Secciones",
      singular: "secciones",
      description: "Cada interruptor muestra u oculta esa sección en el menú y en el sitio. Apagada, su página deja de estar disponible.",
      group: "content",
      writeRole: "editor",
      singleton: true,
      pageKey: "sections",
      fields: SITE_SECTIONS.map((section) => ({
        name: section.key,
        label: section.label,
        type: "boolean" as const,
        defaultOn: true,
        wide: true,
        help: section.href,
      })),
      columns: [],
    },
    {
      key: "ajustes",
      title: "Ajustes del sitio",
      singular: "ajustes",
      description: "Nombre, contacto y redes. El pie y el encabezado leen estos datos.",
      group: "settings",
      writeRole: "admin",
      singleton: true,
      pageKey: "settings",
      fields: [
        { name: "site_name", label: "Nombre del sitio", type: "text", required: true, max: 80 },
        { name: "tagline", label: "Frase", type: "textarea", i18n: true, max: 240, rows: 2, wide: true },
        { name: "email", label: "Correo de contacto", type: "email" },
        { name: "phone", label: "Teléfono", type: "text", max: 40 },
        { name: "address", label: "Dirección", type: "text", max: 200, wide: true },
        { name: "instagram", label: "Instagram", type: "url", help: "URL completa, con https://." },
        { name: "facebook", label: "Facebook", type: "url", help: "URL completa, con https://." },
      ],
      columns: [],
    },
    {
      key: "seo",
      title: "SEO",
      singular: "SEO",
      description: "Cómo se presenta el sitio en Google y cuando alguien comparte el enlace.",
      group: "settings",
      writeRole: "admin",
      singleton: true,
      pageKey: "seo",
      fields: [
        {
          name: "title",
          label: "Título del sitio",
          type: "text",
          i18n: true,
          max: 70,
          help: "Sale en la pestaña del navegador y como título general en buscadores.",
        },
        {
          name: "description",
          label: "Descripción",
          type: "textarea",
          i18n: true,
          max: 160,
          rows: 3,
          wide: true,
          help: "El texto corto que aparece debajo del título en los resultados.",
        },
        {
          name: "cover",
          label: "Imagen al compartir",
          type: "media",
          wide: true,
          help: "Se muestra cuando el enlace se comparte en redes o mensajes.",
        },
      ],
      columns: [],
    },
  ];

  for (const module of collectionModules()) {
    if (module.entryType === "product") {
      resources.push(
        collectionResource(
          module,
          "Fichas del catálogo. Los colores marcados son los que se ofrecen. La vista previa muestra el modelo 3D cuando existe y, si no, la foto del catálogo.",
          [
            {
              name: "category",
              label: "Categoría",
              type: "select",
              required: true,
              options: [
                { value: "ceiling", label: "Ceiling" },
                { value: "wall", label: "Wall" },
                { value: "other", label: "Ready to use" },
              ],
            },
            { name: "category_label", label: "Etiqueta de categoría", type: "text", max: 80 },
            {
              name: "family",
              label: "Colección",
              type: "text",
              max: 80,
              help: "Slug de la colección, por ejemplo baffles o wall-panel-family.",
            },
            { name: "product_type", label: "Tipo de producto", type: "text", max: 160 },
            {
              name: "image",
              label: "Imagen de listado",
              type: "media",
              wide: true,
              help: "Si la dejas vacía, el sitio usa la portada.",
            },
            {
              name: "show_highlights",
              label: "Mostrar indicadores",
              type: "boolean",
              defaultOn: true,
              wide: true,
            },
            {
              name: "highlights",
              label: "Indicadores",
              type: "textarea",
              rows: 3,
              wide: true,
              help: "Los tres datos junto al título. Una línea por dato: Etiqueta: valor.",
            },
            {
              name: "show_colors",
              label: "Mostrar colores",
              type: "boolean",
              defaultOn: true,
              wide: true,
            },
            {
              name: "disabled_colors",
              label: "Colores disponibles",
              type: "colors",
              wide: true,
              help: "Desmarca los que este producto no ofrece. Essential, Signature y Print son categorías de precio. Un color nuevo se agrega aquí con su nombre, su categoría y una foto del fieltro.",
            },
            { name: "show_benefits", label: "Mostrar beneficios", type: "boolean", defaultOn: true, wide: true },
            { name: "benefits", label: "Beneficios", type: "textarea", rows: 5, wide: true, help: "Uno por línea." },
            { name: "install", label: "Sistema de instalación", type: "textarea", rows: 5, wide: true, help: "Uno por línea." },
            { name: "dimensions", label: "Dimensiones", type: "textarea", rows: 4, wide: true, help: "Una por línea." },
            { name: "peralte", label: "Espesor", type: "text", max: 120 },
            { name: "show_specs", label: "Mostrar datos técnicos", type: "boolean", defaultOn: true, wide: true },
            {
              name: "specs",
              label: "Ficha técnica",
              type: "textarea",
              rows: 8,
              wide: true,
              help: "Una línea por dato, con el formato Etiqueta: valor.",
            },
            { name: "show_designs", label: "Mostrar diseños", type: "boolean", defaultOn: true, wide: true },
            { name: "designs", label: "Diseños", type: "textarea", rows: 4, wide: true, help: "Uno por línea." },
            { name: "show_certifications", label: "Mostrar certificaciones", type: "boolean", defaultOn: true, wide: true },
            { name: "certifications", label: "Certificaciones", type: "textarea", rows: 5, wide: true, help: "Una por línea." },
            { name: "show_downloads", label: "Mostrar descargas", type: "boolean", defaultOn: true, wide: true },
            { name: "show_download_sheet", label: "Mostrar ficha técnica", type: "boolean", defaultOn: true, wide: true },
            { name: "show_download_cad", label: "Mostrar plano CAD", type: "boolean", defaultOn: true, wide: true },
            { name: "show_download_guide", label: "Mostrar guía de instalación", type: "boolean", defaultOn: true, wide: true },
            {
              name: "downloads",
              label: "Descargas",
              type: "textarea",
              rows: 4,
              wide: true,
              help: "Tres líneas, en este orden: ficha, CAD y guía. Formato Nombre: detalle.",
            },
            { name: "show_related", label: "Mostrar productos relacionados", type: "boolean", defaultOn: true, wide: true },
            {
              name: "show_description",
              label: "Mostrar descripción",
              type: "boolean",
              defaultOn: true,
              wide: true,
              help: "Controla el campo Texto.",
            },
          ],
          [{ key: "category", label: "Categoría" }],
        ),
      );
      const product = resources[resources.length - 1];
      const descriptionToggle = product.fields.find((field) => field.name === "show_description");
      if (descriptionToggle) {
        product.fields = product.fields.filter((field) => field.name !== "show_description");
        const bodyIndex = product.fields.findIndex((field) => field.name === "body");
        product.fields.splice(bodyIndex < 0 ? product.fields.length : bodyIndex, 0, descriptionToggle);
      }
    } else if (module.entryType === "family") {
      resources.push(
        collectionResource(
          module,
          "Colecciones de Ceilings y Walls. El orden de esta lista es el del catálogo y del menú.",
          [
            {
              name: "category",
              label: "Categoría",
              type: "select",
              required: true,
              options: [
                { value: "ceiling", label: "Ceiling" },
                { value: "wall", label: "Wall" },
              ],
            },
            {
              name: "product_ids",
              label: "Productos",
              type: "textarea",
              rows: 6,
              wide: true,
              help: "Un slug de producto por línea, en el orden del listado.",
            },
          ],
          [{ key: "category", label: "Categoría" }],
        ),
      );
    } else if (module.entryType === "project") {
      resources.push(
        collectionResource(
          module,
          "Obras publicadas. El orden de esta lista es el del portafolio.",
          [
            { name: "location", label: "Lugar", type: "text", max: 120 },
            { name: "diseno", label: "Diseño", type: "text", max: 200, wide: true },
            { name: "constructora", label: "Constructora", type: "text", max: 160 },
            { name: "panel", label: "Panel acústico", type: "text", max: 160 },
            { name: "soluciones", label: "Soluciones", type: "text", max: 200, wide: true },
            {
              name: "tags",
              label: "Filtros",
              type: "text",
              max: 80,
              help: "ceiling, wall o ambos, separados por coma.",
            },
            { name: "wide", label: "Tarjeta ancha en el listado", type: "boolean" },
          ],
          [{ key: "location", label: "Lugar" }],
        ),
      );
    } else if (module.entryType === "post") {
      resources.push(
        collectionResource(module, "Notas o artículos. El orden se cambia aquí o en Inicio. La portada muestra las dos primeras publicadas.", [
          { name: "published_at", label: "Fecha", type: "datetime", required: true },
        ], [{ key: "published_at", label: "Fecha" }]),
      );
    } else if (module.entryType === "event") {
      resources.push(
        collectionResource(module, "Agenda. El orden se cambia aquí o en Inicio. La portada muestra el primero publicado; la fecha solo informa cuándo es.", [
          { name: "starts_at", label: "Inicio", type: "datetime", required: true },
          { name: "ends_at", label: "Fin", type: "datetime" },
          { name: "city", label: "Ciudad", type: "text", max: 120 },
          { name: "venue", label: "Lugar", type: "text", max: 200, wide: true },
        ], [
          { key: "starts_at", label: "Inicio" },
          { key: "city", label: "Ciudad" },
        ]),
      );
    } else {
      resources.push(collectionResource(module, `Contenido de ${module.label.toLowerCase()}. El orden del listado se cambia en esta pantalla.`, [], []));
    }
  }

  return resources;
}

export function resources() {
  return builtInResources();
}

export function getResource(key: string) {
  return resources().find((resource) => resource.key === key) ?? null;
}

export function siteNameFrom(data: Record<string, unknown> | undefined) {
  const value = data?.site_name;
  return typeof value === "string" && value.trim() ? value.trim() : site.name;
}
