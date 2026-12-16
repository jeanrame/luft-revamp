"use server";

import { revalidatePath } from "next/cache";
import { store } from "@/cms/store";

export type LeadResult = { ok: true } | { ok: false; error: string };

export async function submitContact(_prev: LeadResult | null, formData: FormData): Promise<LeadResult> {
  if (String(formData.get("website") ?? "").trim()) return { ok: true };

  const nombre = String(formData.get("nombre") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const empresa = String(formData.get("empresa") ?? "").trim();
  const tipo = String(formData.get("tipo") ?? "").trim();
  const interes = String(formData.get("interes") ?? "").trim();

  if (nombre.length < 1 || nombre.length > 160) return { ok: false, error: "Escribe tu nombre." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Escribe un correo válido." };
  if (!tipo) return { ok: false, error: "Selecciona el tipo de proyecto." };

  const message = [
    `Tipo de proyecto: ${tipo}`,
    empresa ? `Empresa: ${empresa}` : "",
    interes ? `Artículo de interés: ${interes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const saved = await store().saveLead({
    name: nombre,
    email,
    phone: "",
    message,
    source: "nosotros",
  });
  if (saved && typeof saved === "object" && "ok" in saved && saved.ok === false) {
    return { ok: false, error: saved.error };
  }
  revalidatePath("/admin/leads");
  return { ok: true };
}
