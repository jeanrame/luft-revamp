import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { notFound } from "next/navigation";
import { cache } from "react";
import { type SectionKey, sectionsFrom } from "@/lib/sections";
import { listPublished, readPage, readSettings } from "@/cms/content";
import { loadPalette } from "@/cms/palette";
import { store, storeMode } from "@/cms/store";
import { text, mediaValue } from "@/cms/text";
import type { Entry } from "@/cms/types";
import {
  assets,
  ceilingFamilies,
  getFamily,
  getProduct,
  getProject,
  otherProducts,
  products as catalogProducts,
  projects as catalogProjects,
  wallFamilies,
  type Family,
  type Product,
  type Project,
} from "@/lib/catalog";

const SETTINGS = {
  siteName: "Luft Acoustic Solutions",
  email: "hola@luft.eu",
  address: "Ciudad de México, MX",
  instagram: "https://www.instagram.com/luft.eu/",
  facebook: "https://www.facebook.com/",
};

const HOME = {
  eyebrow: "Nuestra filosofía",
  title: "Acústica funcional con intención estética.",
  body: "Somos una marca que ofrece soluciones acústicas fabricadas a base de paneles de fibra de poliéster con PET reciclado, en grosor de 12 mm, ideal para muros, plafones, particiones o incluso luminarias decorativas. Contamos con una amplia gama de colores y acabados con imitación de madera impresa, instalación sencilla, excelentes índices de NRC y certificaciones.",
  image: assets.philosophy,
  imageAlt: "Corporativo Farmacias del Ahorro — instalación Macrocell",
  video: assets.hero,
};

function linesOf(value: unknown) {
  if (typeof value !== "string") return [];
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function stringField(data: Record<string, unknown>, key: string, fallback = "") {
  if (!(key in data)) return fallback;
  const value = data[key];
  return typeof value === "string" ? value : fallback;
}

function specsOf(value: unknown) {
  return linesOf(value).map((line) => {
    const index = line.indexOf(":");
    if (index === -1) return { label: line, value: "" };
    return { label: line.slice(0, index).trim(), value: line.slice(index + 1).trim() };
  });
}

const DEFAULT_HIGHLIGHTS = [
  { label: "NRC", value: "0.55–0.60" },
  { label: "SCS", value: "V7-0" },
  { label: "Fuego", value: "B-s1,d0" },
];

const DOWNLOAD_IDS = ["sheet", "cad", "guide"] as const;

const DEFAULT_DOWNLOADS = [
  { id: "sheet" as const, label: "Ficha Técnica", sub: "PDF — 2.4 MB" },
  { id: "cad" as const, label: "Plano CAD (DWG)", sub: "DWG — 890 KB" },
  { id: "guide" as const, label: "Guía de Instalación", sub: "PDF — 1.8 MB" },
];

function highlightsOf(value: unknown) {
  const rows = specsOf(value).filter((row) => row.label && row.value);
  return rows.length ? rows : DEFAULT_HIGHLIGHTS;
}

function downloadsOf(value: unknown) {
  const rows = specsOf(value).filter((row) => row.label);
  const source = rows.length
    ? rows.map((row) => ({ label: row.label, sub: row.value }))
    : DEFAULT_DOWNLOADS;
  return source.slice(0, DOWNLOAD_IDS.length).map((row, index) => ({
    id: DOWNLOAD_IDS[index],
    label: row.label,
    sub: row.sub,
  }));
}

function productFrom(entry: Entry): Product {
  const base = getProduct(entry.slug);
  const cover = mediaValue(entry.data.cover)?.url || base?.coverImg || "";
  const image = mediaValue(entry.data.image)?.url || base?.imgSrc || cover;
  const category = entry.data.category;
  const safeCategory =
    category === "ceiling" || category === "wall" || category === "other"
      ? category
      : (base?.category ?? "ceiling");
  const benefits = linesOf(entry.data.benefits);
  const install = linesOf(entry.data.install);
  const dimensions = linesOf(entry.data.dimensions);
  const certifications = linesOf(entry.data.certifications);
  const specs = specsOf(entry.data.specs);

  return {
    id: entry.slug,
    name: text(entry.data.title) || base?.name || entry.slug,
    desc: text(entry.data.summary) || base?.desc || "",
    details: text(entry.data.body) || base?.details || "",
    imgSrc: image,
    coverImg: cover,
    category: safeCategory,
    categoryLabel: stringField(entry.data, "category_label", base?.categoryLabel ?? ""),
    productType: stringField(entry.data, "product_type", base?.productType ?? "") || undefined,
    benefits: benefits.length ? benefits : base?.benefits,
    installSystem: install.length ? install : base?.installSystem,
    dimensions: dimensions.length ? dimensions : base?.dimensions,
    peralte: stringField(entry.data, "peralte", base?.peralte ?? "") || undefined,
    designs: linesOf(entry.data.designs).length ? linesOf(entry.data.designs) : base?.designs,
    certifications: certifications.length ? certifications : base?.certifications,
    specsTable: specs.length ? specs : base?.specsTable,
    highlights: highlightsOf(entry.data.highlights),
    downloads: downloadsOf(entry.data.downloads),
    show: {
      highlights: entry.data.show_highlights !== false,
      colors: entry.data.show_colors !== false,
      description: entry.data.show_description !== false,
      benefits: entry.data.show_benefits !== false,
      specs: entry.data.show_specs !== false,
      designs: entry.data.show_designs !== false,
      certifications: entry.data.show_certifications !== false,
      downloads: entry.data.show_downloads !== false,
      downloadSheet: entry.data.show_download_sheet !== false,
      downloadCad: entry.data.show_download_cad !== false,
      downloadGuide: entry.data.show_download_guide !== false,
      related: entry.data.show_related !== false,
    },
    colorRenders: base?.colorRenders,
    ...(Array.isArray(entry.data.disabled_colors)
      ? {
          disabledColors: entry.data.disabled_colors.filter((item): item is string => typeof item === "string"),
        }
      : {}),
  };
}

function familyFrom(entry: Entry): Family {
  const base = getFamily(entry.slug);
  const ids = linesOf(entry.data.product_ids);
  const category = entry.data.category === "wall" || entry.data.category === "ceiling" ? entry.data.category : (base?.category ?? "ceiling");
  return {
    id: entry.slug,
    name: text(entry.data.title) || base?.name || entry.slug,
    category,
    coverImg: mediaValue(entry.data.cover)?.url || base?.coverImg || "",
    desc: text(entry.data.summary) || base?.desc || "",
    productIds: ids.length ? ids : (base?.productIds ?? []),
  };
}

function projectFrom(entry: Entry): Project {
  const base = getProject(entry.slug);
  const tags = stringField(entry.data, "tags")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const constructora = stringField(entry.data, "constructora", base?.constructora ?? "");
  return {
    id: entry.slug,
    name: text(entry.data.title) || base?.name || entry.slug,
    location: stringField(entry.data, "location", base?.location ?? ""),
    diseno: stringField(entry.data, "diseno", base?.diseno ?? ""),
    constructora: constructora || undefined,
    panelAcustico: stringField(entry.data, "panel", base?.panelAcustico ?? ""),
    soluciones: stringField(entry.data, "soluciones", base?.soluciones ?? ""),
    tags: tags.length ? tags : (base?.tags ?? []),
    imgSrc: mediaValue(entry.data.cover)?.url || base?.imgSrc || "",
    wide: typeof entry.data.wide === "boolean" ? entry.data.wide : (base?.wide ?? false),
    descripcion: text(entry.data.body) || base?.descripcion || "",
  };
}

async function cmsHasEntries(type: string) {
  // En remoto el público solo ve publicados. Si Supabase ya está conectado, el CMS es el catálogo
  // aunque todos los productos estén apagados.
  if (storeMode() === "remote") return true;
  return (await store().listEntries(type)).length > 0;
}

async function publishedOr<T>(type: string, map: (entry: Entry) => T, fallback: T[]) {
  const entries = await listPublished(type);
  if (entries.length === 0 && !(await cmsHasEntries(type))) return fallback;
  return entries.map(map);
}

export const loadColors = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  return loadPalette();
});

export const loadProducts = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  return publishedOr("product", productFrom, catalogProducts);
});

export const loadFamilies = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  return publishedOr("family", familyFrom, [...ceilingFamilies, ...wallFamilies]);
});

export const loadProjects = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  return publishedOr("project", projectFrom, catalogProjects);
});

export const loadNav = cache(async () => {
  const [families, products] = await Promise.all([loadFamilies(), loadProducts()]);
  const ready = products.find((product) => product.category === "other") ?? otherProducts[0];
  return {
    ceiling: families.filter((family) => family.category === "ceiling"),
    wall: families.filter((family) => family.category === "wall"),
    ready: ready
      ? {
          id: ready.id,
          name: ready.name,
          desc: ready.desc,
          coverImg: ready.coverImg || assets.wallsCover,
        }
      : {
          id: "table-screens",
          name: "Table Screens",
          desc: "Divisor acústico curvo de fieltro para espacios de trabajo",
          coverImg: assets.wallsCover,
        },
  };
});

export const loadSections = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  const page = await readPage("sections");
  return sectionsFrom(page?.data);
});

export async function requireSection(key: SectionKey) {
  const sections = await loadSections();
  if (!sections[key]) notFound();
}

export const loadSettings = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  const data = await readSettings();
  if (!data || Object.keys(data).length === 0) return SETTINGS;
  return {
    siteName: stringField(data, "site_name", SETTINGS.siteName) || SETTINGS.siteName,
    email: stringField(data, "email", SETTINGS.email),
    address: stringField(data, "address", SETTINGS.address),
    instagram: stringField(data, "instagram", SETTINGS.instagram),
    facebook: stringField(data, "facebook", SETTINGS.facebook),
  };
});

export const loadHome = cache(async () => {
  "use cache";
  cacheTag("cms");
  cacheLife("minutes");
  const page = await readPage("home");
  const data = page?.data;
  if (!data) return HOME;
  const cover = mediaValue(data.cover);
  const video = mediaValue(data.hero_video);
  return {
    eyebrow: text(data.eyebrow) || HOME.eyebrow,
    title: text(data.title) || HOME.title,
    body: text(data.subtitle) || HOME.body,
    image: cover?.url || HOME.image,
    imageAlt: cover?.alt || HOME.imageAlt,
    video: video?.url || HOME.video,
  };
});

export async function loadProduct(slug: string) {
  const items = await loadProducts();
  return items.find((product) => product.id === slug) ?? null;
}

export async function loadProject(slug: string) {
  const items = await loadProjects();
  return items.find((project) => project.id === slug) ?? null;
}

export async function loadFamily(slug: string) {
  const items = await loadFamilies();
  return items.find((family) => family.id === slug) ?? null;
}

export function productsIn(family: Family, products: Product[]) {
  return family.productIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product));
}

export function productsByCategory(products: Product[]) {
  return {
    ceiling: products.filter((product) => product.category === "ceiling"),
    wall: products.filter((product) => product.category === "wall"),
    other: products.filter((product) => product.category === "other"),
  };
}
