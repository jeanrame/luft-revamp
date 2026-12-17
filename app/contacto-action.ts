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
  const color = String(formData.get("color") ?? "").trim();
  const ciudad = String(formData.get("ciudad") ?? "").trim();
  const pais = String(formData.get("pais") ?? "").trim();

  if (nombre.length < 1 || nombre.length > 160) return { ok: false, error: "Escribe tu nombre." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, error: "Escribe un correo válido." };
  if (!tipo) return { ok: false, error: "Selecciona el tipo de proyecto." };
  if (ciudad.length < 1 || ciudad.length > 80) return { ok: false, error: "Escribe tu ciudad." };
  if (pais.length < 1 || pais.length > 80) return { ok: false, error: "Escribe tu país." };
  if (formData.get("privacidad") !== "1") return { ok: false, error: "Acepta el aviso de privacidad para enviar." };

  const message = [
    `Tipo de proyecto: ${tipo}`,
    empresa ? `Empresa: ${empresa}` : "",
    `Ciudad: ${ciudad}`,
    `País: ${pais}`,
    interes ? `Artículo de interés: ${interes}` : "",
    color ? `Color: ${color.slice(0, 80)}` : "",
    "Aceptó el aviso de privacidad.",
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
