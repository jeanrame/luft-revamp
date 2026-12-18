import "server-only";

import { readPage } from "@/cms/content";
import { store } from "@/cms/store";
import { colors as catalogColors, isColorCategory, type ColorCategory, type Swatch } from "@/lib/catalog";

const LABEL = /^[\p{L}\p{N}][\p{L}\p{N} .'-]*$/u;

export function normalizeColorLabel(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

export function isColorLabel(value: string) {
  return value.length >= 1 && value.length <= 40 && LABEL.test(value);
}

function swatchUrl(value: unknown) {
  return typeof value === "string" && (value.startsWith("/") || value.startsWith("https://"));
}

export function parseStoredColors(data: unknown) {
  if (!data || typeof data !== "object" || !("colors" in data) || !Array.isArray(data.colors)) return [];
  const seen = new Set(catalogColors.map((color) => color.label.toLowerCase()));
  const extra: { label: string; swatch: string; category: ColorCategory }[] = [];
  for (const item of data.colors) {
    if (!item || typeof item !== "object") continue;
    const label = normalizeColorLabel("label" in item ? String(item.label ?? "") : "");
    const swatch = "swatch" in item ? item.swatch : "";
    const rawCategory = "category" in item ? String(item.category ?? "") : "";
    const category = isColorCategory(rawCategory) ? rawCategory : "essential";
    const key = label.toLowerCase();
    if (!isColorLabel(label) || !swatchUrl(swatch) || seen.has(key)) continue;
    seen.add(key);
    extra.push({ label, swatch, category });
  }
  return extra;
}

export function mergePalette(extra: { label: string; swatch: string; category: ColorCategory }[]): Swatch[] {
  return [
    ...catalogColors.map((color) => ({
      label: color.label,
      swatch: color.swatch,
      category: color.category,
      custom: false as const,
    })),
    ...extra.map((color) => ({ ...color, custom: true as const })),
  ];
}

export async function loadPalette() {
  const page = await readPage("palette");
  return mergePalette(parseStoredColors(page?.data));
}

export async function savePalette(extra: { label: string; swatch: string; category: ColorCategory }[]) {
  return store().savePage("palette", { colors: extra });
}
